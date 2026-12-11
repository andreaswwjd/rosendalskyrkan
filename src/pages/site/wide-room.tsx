import { TextLink } from "@/components/base/text-link";
import { BreathingHero } from "@/components/breathing-hero/breathing-hero";
import { ContactDetails } from "@/components/contact-details/contact-details";
import { ContactDetailsForm } from "@/components/contact-details/contact-details-form";
import { EmblemBand } from "@/components/emblem-band/emblem-band";
import { MenuList } from "@/components/menu-list/menu-list";
import { QuoteRow } from "@/components/quote-row/quote-row";
import { SplitBlock } from "@/components/split-block/split-block";
import { StatementSection } from "@/components/statement-section/statement-section";
import type { TeamPerson } from "@/components/team-grid/team-grid";
import { TeamGrid } from "@/components/team-grid/team-grid";
import { ValueColumns } from "@/components/value-columns/value-columns";
import { wideRoom } from "@/style-packs/wide-room";

import { home as h } from "./media";
import type { SiteContent } from "./types";
import { Img } from "./parts";

const MOSS = "#263a2e";
const OAT = "#f4eee4";
const PEACH = "#f4c4a6";
const SAGE = "#cdd8c1";
const BUTTER = "#ead9a0";

const people: TeamPerson[] = [
  { id: "amara", name: "David Midhages ", pronouns: "she/her", role: "SITTER I ROSENDAL STYRELSE", tags: [ "anxiety", "identity" ], photo: <Img photo={ h.trAmara } />, bio: <><p>Amara started Wide Room in 2019 after ten years in community mental health. She works with adults who feel they have to leave part of themselves at the door.</p><p>She sees clients in Brooklyn on Tuesdays and Thursdays, and online the rest of the week.</p></> },
  { id: "dana", name: "Christoffer Abrahamsson", pronouns: "she/they", role: "PRÄST, LÖTENKYRKAN", tags: [ "couples", "identity" ], photo: <Img photo={ h.trDana } />, bio: <><p>Dana works with couples and polycules on trust, conflict and the conversations that keep getting put off.</p><p>Sessions in person or online, evenings included.</p></> },
  { id: "lucia", name: "Stefan Holmström", pronouns: "she/her", role: "PENSIONÄR, EFS", tags: [ "anxiety", "grief" ], photo: <Img photo={ h.trLucia } />, bio: <><p>Lucía helps people with anxiety, panic and grief, in English and Spanish.</p><p>She uses ACT and EMDR, and leads the Tuesday grief group.</p></> },
  { id: "nia", name: "Marcus Apelthun ", pronouns: "she/her", role: "PRÄST, LÖTENKYRKAN", tags: [ "identity", "anxiety" ], photo: <Img photo={ h.trNia } />, bio: <><p>Nia works with Black and queer adults on identity, family and burnout.</p><p>Online only, across New York and New Jersey.</p></> },
  { id: "rosa", name: "Rosa Lindgren", pronouns: "they/them", role: "Associate therapist, LMSW", tags: [ "couples", "grief" ], photo: <Img photo={ h.trRosa } />, bio: <><p>Rosa sees individuals and couples through big changes: a move, a breakup, a loss.</p><p>Lower fees, supervised by Amara.</p></> },
  { id: "maya", name: "Maya Patel", pronouns: "she/her", role: "Therapist, PsyD", tags: [ "anxiety" ], photo: <Img photo={ h.trMaya } />, bio: <><p>Maya specialises in OCD and anxiety, using exposure work at a pace you agree to.</p><p>In person in Brooklyn on Mondays and Fridays.</p></> },
  { id: "jo", name: "Jo Adebayo", pronouns: "they/them", role: "Group facilitator, LMSW", tags: [ "identity", "grief" ], photo: <Img photo={ h.trJo } />, bio: <><p>Jo runs the practice's groups: the Thursday identity group and the monthly grief circle.</p><p>Groups meet in Brooklyn, with one online group each season.</p></> }
];

const linked = ( list: TeamPerson[] ) => list.map( person => ( { ...person, href: `/team#${ person.id }` } ) );

const quotes = [
  { id: "a", text: "”Denna gemenskap var verkligen ett Guds svar på bön för mig! ”", who: "NYINFLYTTAD I ROSENDAL" },
  { id: "b", text: "”Första samlingen satt jag tyst. Nu ett halvår senare längtar jag till varje träff.”", who: "KRISTEN SEDAN 2 ÅR" },
  { id: "c", text: "”Måndagskvällen är den veckoaktivitet jag aldrig flyttar.”", who: "MEDLEM, BIBELSTUDIEGRUPPEN" }
];

const sessions = [
  { id: "sessions", label: "Sessions", items: [
    { id: "individual", name: "Individual therapy", price: "$180", text: "Fifty minutes, weekly or every other week, in Brooklyn or online. Most people start within a week." },
    { id: "couples", name: "Couples and relationships", price: "$220", text: "Seventy-five minutes for couples and polycules, in person or online." },
    { id: "groups", name: "Groups", price: "$60", text: "Ninety minutes, six to eight people, weekly for ten weeks. Identity on Thursdays, grief on the first Sunday of the month." },
    { id: "workshops", name: "Workshops for teams", price: "From $900", text: "Half-day sessions for workplaces and schools on burnout, boundaries and inclusive care." }
  ] }
];

const questions = [
  { id: "faq", label: "Questions", items: [
    { id: "start", name: "How do I start?", text: "Book a free fifteen-minute call. We talk about what you are looking for and match you with someone on the team." },
    { id: "insurance", name: "Do you take insurance?", text: "We are in network with Aetna and Cigna, and give a receipt for out-of-network claims to everyone else." },
    { id: "sliding", name: "Is there a sliding scale?", text: "Yes, a third of our hours cost between $60 and $120. Ask on your first call." },
    { id: "online", name: "Can I do therapy online?", text: "Yes, anywhere in New York and New Jersey, on a private video link." },
    { id: "who", name: "Who do you work with?", text: "Adults, couples and polycules, with a focus on queer, trans and BIPOC clients. Everyone is welcome." },
    { id: "cancel", name: "What if I need to cancel?", text: "Cancel up to a day before at no cost. Later than that, the session is charged." }
  ] }
];

const fees = [
  { id: "fees", label: "Fees", items: [
    { id: "individual", name: "Individual session", price: "$180", text: "Fifty minutes." },
    { id: "couples", name: "Couples session", price: "$220", text: "Seventy-five minutes." },
    { id: "group", name: "Group session", price: "$60", text: "Ninety minutes." },
    { id: "sliding", name: "Sliding scale", price: "$60–120", text: "A third of our hours, for anyone who needs it." }
  ] }
];

export const siteContent: SiteContent = {
  name: "rosendalskyrkan",
  title: "Rosendalskyrkan",
  pack: wideRoom,
  layout: "margin",
  header: {
    name: "Rosendalskyrkan",
    home: "/",
    start: [ { label: "Program", href: "/team" }, { label: "Hitta gemenskap", href: "/offerings" }, { label: "Om oss", href: "/about" } ],
    end: [ { label: "Kontakt", href: "/contact" } ]
  },
  hero: (
    <BreathingHero
      title="Rosendals Kristna Gemenskap"
      className="em"
      lede="Dela livet, erfarenheter och tron tillsammans, i Rosendal och online, varje vecka. "
      action={ <span className="flex flex-wrap gap-x-6 gap-y-2"><TextLink href={ "/contact" }>Kom på en av våra samlingar →</TextLink></span> }
      media={ <Img photo={ h.trTwoWomen } /> }
    />
  ),
  footer: {
    contact: { label: "Gör så här:", text: "Kom till en av våra gudstjänster", action: <TextLink href={ "/contact" }>Hör av dig till vår kontaktansvarig</TextLink> },
    address: { label: "Svenska kyrkan / EFS", lines: [ "Rosendals Kristna Gemenskap", "Torgny Segerstedts Allé 48 , Våning 4", "75644 Uppsala" ], action: <TextLink href="mailto:hej@rosendals.example">hej@rosendals.example</TextLink> },
    photos: [ <Img key="0" photo={ h.trArmchair } />, <Img key="1" photo={ h.trLivingRoom } />, <Img key="2" photo={ h.trBlueChair } /> ],
    social: <>{ [ [ "X", "https://twitter.com/Lovable" ], [ "Discord", "https://discord.com/invite/lovable-dev" ], [ "Reddit", "https://reddit.com/r/lovable" ], [ "YouTube", "https://www.youtube.com/@lovable" ], [ "LinkedIn", "https://www.linkedin.com/company/lovable-dev/" ] ].map( ( [ label, href ] ) => <TextLink key={ href } href={ href }>{ label }</TextLink> ) }</>,
    copyright: "© Wide Room Therapy, 2026"
  },
  after: (
    <>
      <EmblemBand
        ground={ MOSS }
        ink={ OAT }
        title="En liten gemenskap, med en öppen dörr"
        lede="Ensamstående, pensionär eller barnfamilj? Om du har en nyfunnen kristen tro är du särskilt varmt välkommen. Hos oss är vi är många som kommit till tro i vuxen ålder och vi tror du kommer känna dig som hemma."
        links={ [ { label: "Hör av dig på WhatsApp", href: "/offerings" }, { label: "Kom på våra bibelstudier", href: "/offerings" }, { label: "Gudstjänster", href: "/offerings" } ] }
      />
      <SplitBlock variant="full" ground={ PEACH } ink={ MOSS } text="Individuell bikt och förbön" media={ <Img photo={ h.trTalk } /> } action={ <TextLink href={ "/offerings" } underline="hover">Prata med en präst →</TextLink> } />
      <SplitBlock variant="full" side="right" ground={ SAGE } ink={ MOSS } text="Äktenskaps-kurs" media={ <Img photo={ h.trCouple } /> } action={ <TextLink href={ "/offerings" } underline="hover">Bygg en stabil grund →</TextLink> } />
      <SplitBlock variant="full" ground={ BUTTER } ink={ MOSS } text="Bibelstudier" media={ <Img photo={ h.trGroup } /> } action={ <TextLink href={ "/offerings" } underline="hover">Läs bibeln med oss →</TextLink> } />
      <TeamGrid
        title="Ledningen"
        intro="Med stöd från Lötenkyrkan och Svenska kyrkan i Gottsunda är visionen en kristen gudstjänstfirande gemenskap i Rosendal."
        action={ <TextLink href={ "/team" } underline="hover">Bekanta dig med oss →</TextLink> }
        people={ linked( people.slice( 0, 4 ) ) }
      />
      <QuoteRow label="VAD BETYDER KYRKAN I ROSENDAL FÖR DIG?" size="display" quotes={ quotes } />
      <SplitBlock variant="full" side="right" ground={ PEACH } ink={ MOSS } text="Besök oss" media={ <Img photo={ h.trArmchair } /> } action={ <TextLink href={ "/contact" } underline="hover">Torgny Segerstedts Allé 48 →</TextLink> } />
    </>
  ),
  pages: {
    team: {
      title: "Team",
      content: (
        <>
        <BreathingHero
          size="page"
          title="Our care team"
          lede="Seven therapists and group facilitators who honour every part of who you are."
          action={ <TextLink href={ "/contact" }>Book a free first call →</TextLink> }
          media={ <Img photo={ h.trNotes } /> }
        />
        <TeamGrid
          title="Find the right person"
          intro="Every clinician, in their own words."
          people={ people }
          bios="inline"
          bookHref={ "/contact" }
        />
        </>
      )
    },
    offerings: {
      title: "Offerings",
      content: (
        <>
          <BreathingHero
            size="page"
            title="Ways to work with us"
            lede="Weekly sessions, couples work, groups and workshops, and every first call is free."
            action={ <TextLink href={ "/contact" }>Book a free first call →</TextLink> }
            media={ <Img photo={ h.trSupport } /> }
          />
          <MenuList groups={ sessions } note="Fees are per session. Ask about the sliding scale on your first call." />
          <ValueColumns
            title="Why people choose us"
            values={ [
              { id: "matched", title: "Matched, not assigned", text: <p>A first call with a real person, who matches you with the clinician who fits, not whoever has a gap.</p>, ground: PEACH },
              { id: "affordable", title: "Within reach", text: <p>A third of our hours are on a sliding scale, and we are in network with Aetna and Cigna.</p>, ground: SAGE },
              { id: "near", title: "Near and online", text: <p>A quiet room on Atlantic Avenue, or a private video link anywhere in New York and New Jersey.</p>, ground: BUTTER }
            ] }
          />
          <SplitBlock variant="full" side="right" ground={ PEACH } ink={ MOSS } text="“I stopped rehearsing before each session”" media={ <Img photo={ h.trDiscuss } /> } action={ <span className="text-meta">Client, individual therapy</span> } />
          <MenuList groups={ questions } />
          <SplitBlock variant="full" ground={ SAGE } ink={ MOSS } text="Not sure where to start?" media={ <Img photo={ h.trSmile } /> } action={ <TextLink href={ "/contact" } underline="hover">Book a free first call →</TextLink> } />
        </>
      )
    },
    about: {
      title: "About",
      content: (
        <>
          <BreathingHero
            size="page"
            title="About the practice"
            lede="Wide Room opened in 2019 with one room, and seven clinicians now see two hundred people a week."
            action={ <TextLink href={ "/team" }>Meet the team →</TextLink> }
            media={ <Img photo={ h.trSofa } /> }
          />
          <EmblemBand ground={ MOSS } ink={ OAT } title="Bring every part of you" />
          <ValueColumns
            title="What we hold to"
            values={ [
              { id: "slow", title: "Slow", text: <p>We go at your pace, and nobody is rushed toward a diagnosis or a deadline.</p>, ground: PEACH },
              { id: "seen", title: "Seen", text: <p>Most of our clinicians share the communities they work with, so you start from understanding, not explaining.</p>, ground: SAGE },
              { id: "open", title: "Open", text: <p>A third of our hours are on a sliding scale, because good care shouldn’t depend on your job.</p>, ground: BUTTER }
            ] }
          />
          <TeamGrid title="Who leads the practice" people={ linked( people.slice( 0, 4 ) ) } />
          <QuoteRow label="In their words" size="display" quotes={ quotes } />
          <SplitBlock variant="full" side="right" ground={ PEACH } ink={ MOSS } text="Amara Okafor, founder" media={ <Img photo={ h.trAmara } /> } action={ <TextLink href={ "/team" } underline="hover">Meet the team →</TextLink> } />
        </>
      )
    },
    contact: {
      title: "Contact",
      content: (
        <>
          <ContactDetails
            title="Book a free first call"
            media={ <Img photo={ h.trLivingRoom } /> }
            rows={ [
              { id: "call", label: "A first call", content: <><p>Fifteen minutes, free, on the phone or by video. Tell us a little about what you are looking for and we will match you with someone on the team.</p><ContactDetailsForm subject="First call" /></> },
              { id: "visit", label: "Visit", content: <><p>214 Atlantic Avenue, Floor 3, Brooklyn, NY 11201. Step-free, with a quiet waiting room.</p><p>Monday to Friday, 8:00 to 20:00. Saturday, 9:00 to 14:00.</p></> },
              { id: "crisis", label: "In a crisis", content: <><p>We are not an emergency service. If you are in danger, call or text 988, or go to your nearest emergency room.</p></> }
            ] }
          />
          <MenuList groups={ fees } note="We are in network with Aetna and Cigna. Everyone else gets a receipt for out-of-network claims." />
        </>
      )
    }
  }
};

