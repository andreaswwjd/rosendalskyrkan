import type { SitePhoto } from "./media";
import { home as photos } from "./media";

export const programTags = [ "Bibelkurs", "Äktenskapskurs", "Mässa / Gudstjänst" ] as const;
export type ProgramTag = typeof programTags[number];

export interface ProgramEvent {
  id: string;
  date: string; // YYYY-MM-DD, svensk lokal tid
  time: string; // HH:mm, svensk lokal tid
  title: string;
  description: string;
  place: string;
  tags: ProgramTag[];
  image?: SitePhoto;
  action?: { label: string; href: string };
}

// Exempeldata. Byt ut datum, tider och beskrivningar när programmet är fastställt.
export const programEvents: ProgramEvent[] = [
  {
    id: "bibelkurs-prova-pa", date: "2026-12-17", time: "18:30",
    title: "Prova på bibelkurs",
    description: "En introduktion till vårens bibelläsning. Vi läser en kort text och samtalar över fika.",
    place: "Rosendal, Uppsala", tags: [ "Bibelkurs" ], //image: photos.nt26Bok,
    action: { label: "Läs om bibelkursen", href: "/bibelkurs" },
  },
  {
    id: "adventsmassa", date: "2026-12-20", time: "16:00",
    title: "Adventsmässa",
    description: "En stilla stund med bön, sång och gemenskap i adventstid.",
    place: "Rosendal, Uppsala", tags: [ "Mässa / Gudstjänst" ], //image: photos.oblat,
  },
  {
    id: "bibelkurs-start", date: "2027-01-25", time: "18:30",
    title: "Bibelkurs: första träffen",
    description: "Vi börjar läsa Nya testamentet tillsammans. Du behöver inga förkunskaper.",
    place: "Rosendal, Uppsala", tags: [ "Bibelkurs" ], //image: photos.nt26Bok,
    action: { label: "Mer om bibelkursen", href: "/bibelkurs" },
  },
  {
    id: "aktenskapskurs-intro", date: "2027-01-28", time: "19:00",
    title: "Introduktion till äktenskapskursen",
    description: "En kväll för par som är nyfikna på att stärka sin relation.",
    place: "Rosendal, Uppsala", tags: [ "Äktenskapskurs" ], //image: photos.aktenskap,
    action: { label: "Anmäl intresse", href: "/contact" },
  },
  {
    id: "bibelkurs-fortsattning", date: "2027-02-01", time: "18:30",
    title: "Bibelkurs: berättelserna fortsätter",
    description: "Vi läser vidare och pratar om det som väcker nyfikenhet.",
    place: "Rosendal, Uppsala", tags: [ "Bibelkurs" ],
  },
  {
    id: "sondagsmassa", date: "2027-02-07", time: "16:00",
    title: "Söndagsmässa",
    description: "Vi samlas till bön, nattvard och fika tillsammans.",
    place: "Rosendal, Uppsala", tags: [ "Mässa / Gudstjänst" ], //image: photos.oblat,
  },
  {
    id: "aktenskapskurs-start", date: "2027-02-11", time: "19:00",
    title: "Äktenskapskurs: första kvällen",
    description: "En kväll med samtal och enkla övningar för er som par.",
    place: "Rosendal, Uppsala", tags: [ "Äktenskapskurs" ], //image: photos.aktenskap,
    action: { label: "Anmäl intresse", href: "/contact" },
  },
];
