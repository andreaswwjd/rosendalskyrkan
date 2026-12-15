// @vitest-environment jsdom

import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";

import type { ProgramEvent } from "@/pages/site/program-events";

import { ProgramCondenced, ProgramList } from "./program-list";

const events: ProgramEvent[] = [
  { id: "later", date: "2027-02-01", time: "19:00", title: "Senare träff", description: "Senare beskrivning", place: "Rosendal", tags: [ "Äktenskapskurs" ] },
  { id: "past", date: "2026-12-01", time: "18:00", title: "Tidigare träff", description: "Beskrivning", place: "Rosendal", tags: [ "Bibelkurs" ] },
  { id: "week", date: "2026-12-17", time: "18:30", title: "Veckans träff", description: "Veckans beskrivning", place: "Rosendal", tags: [ "Mässa / Gudstjänst" ], action: { label: "Anmäl dig", href: "/contact" }, image: { src: "/icon.png", alt: "En liten ikon" } },
  { id: "soon", date: "2027-01-25", time: "18:30", title: "Första träffen", description: "Första beskrivning", place: "Rosendal", tags: [ "Bibelkurs" ] },
];

function renderProgram( component: React.ReactNode ) {
  vi.useFakeTimers();
  vi.setSystemTime( new Date( "2026-12-15T12:00:00Z" ) );
  return render( <MemoryRouter future={ { v7_startTransition: true, v7_relativeSplatPath: true } }>{ component }</MemoryRouter> );
}

afterEach( () => vi.useRealTimers() );

describe( "Program components", () => {
  it( "shows sorted future events and filters the full list by tag", () => {
    renderProgram( <ProgramList events={ events } /> );
    const program = screen.getByRole( "region", { name: "Kommande träffar" } );

    expect( screen.queryByText( "Tidigare träff" ) ).not.toBeInTheDocument();
    expect( within( program ).getAllByRole( "heading", { level: 3 } ).map( heading => heading.textContent ) )
      .toEqual( [ "Veckans träff", "Första träffen", "Senare träff" ] );
    expect( within( program ).getByText( /17 december 2026 · 18:30/ ) ).toBeInTheDocument();
    expect( within( program ).getByRole( "img", { name: "En liten ikon" } ) ).toBeInTheDocument();
    expect( within( program ).getByRole( "link", { name: /Anmäl dig/ } ) ).toHaveAttribute( "href", "/contact" );

    fireEvent.click( screen.getByRole( "button", { name: "Bibelkurs" } ) );
    expect( screen.getByRole( "button", { name: "Bibelkurs" } ) ).toHaveAttribute( "aria-pressed", "true" );
    expect( within( program ).getByText( "Första träffen" ) ).toBeInTheDocument();
    expect( within( program ).queryByText( "Senare träff" ) ).not.toBeInTheDocument();
    expect( within( program ).queryByText( "Veckans träff" ) ).not.toBeInTheDocument();
  } );

  it( "shows only the next seven days in the compact accordion", () => {
    renderProgram( <ProgramCondenced events={ events } /> );
    const week = screen.getByRole( "region", { name: "Närmaste veckan" } );
    const trigger = within( week ).getByRole( "button", { name: /Veckans träff/ } );

    expect( trigger ).toHaveAttribute( "aria-expanded", "false" );
    expect( within( week ).queryByText( "Första träffen" ) ).not.toBeInTheDocument();
    expect( within( week ).queryByText( "Tidigare träff" ) ).not.toBeInTheDocument();
    expect( within( week ).getByRole( "img", { name: "En liten ikon" } ) ).toBeInTheDocument();

    fireEvent.click( trigger );
    expect( trigger ).toHaveAttribute( "aria-expanded", "true" );
    expect( within( week ).getByText( "Veckans beskrivning" ) ).toBeInTheDocument();
    expect( within( week ).getByRole( "link", { name: /Anmäl dig/ } ) ).toHaveAttribute( "href", "/contact" );
  } );
} );
