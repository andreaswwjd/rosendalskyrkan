import { TextLink } from "@/components/base/text-link";
import { BreathingHero } from "@/components/breathing-hero/breathing-hero";
import { ContactDetails } from "@/components/contact-details/contact-details";
import { ContactDetailsForm } from "@/components/contact-details/contact-details-form";
import { EmblemBand, Doorway } from "@/components/emblem-band/emblem-band";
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
  { id: "david", name: "David Midhages", pronouns: "ledamot", role: "SITTER I ROSENDAL STYRELSE", tags: [ ], photo: <Img photo={ h.DavidMidhages } />, bio: <><p>Yrke och bakgrund: Han arbetar som BIM-samordnare, projektör inom husbyggnad och utbildningsledare. Han har tidigare studerat BIM och digital projektsamordning på Nackademin i Solna och arbetat på Tengbom.</p><p>Plats: Bor i Rosendal.</p></> },
  { id: "christoffer", name: "Christoffer Abrahamsson", pronouns: "präst", role: "PRÄST, LÖTENKYRKAN", tags: [ ], photo: <Img photo={ h.ChristofferAbrahamsson } />, bio: <><p>Christoffer Abrahamsson är en svensk präst och författare som tjänstgör i Lötenkyrkan i Uppsala. Han är verksam inom Svenska kyrkan och EFS (Gamla Uppsala församling) och är bland annat uppmärksammad för sina böcker om andlighet och skärmfrihet.</p></> },
  { id: "stefan", name: "Stefan Holmström", pronouns: "präst", role: "PENSIONÄR, EFS", tags: [  ], photo: <Img photo={ h.StefanHolmstrom } />, bio: <><p>Karl Stefan Holmström, född 25 september 1952 i Resteröds församling, är en svensk präst i Svenska kyrkan som är mest känd för sin tid som missionsföreståndare för Evangeliska fosterlandsstiftelsen (EFS) mellan 2009 och 2017.</p></> },
  // { id: "marcus", name: "Marcus Apelthun", pronouns: "präst", role: "PRÄST, LÖTENKYRKAN", tags: [  ], photo: <Img photo={ h.MarcusApelthun } />, bio: <><p></p></> },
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
    start: [
      { label: "Om oss", href: "/about" },
      // { label: "Program", href: "/team" },
      { label: "Bibelkurs", href: "/bibelkurs" },
    ],
    end: [
      { label: "Kontakt", href: "/contact" }
    ]
  },
  hero: (
    <BreathingHero
      title="Rosendals Kristna Gemenskap"
      className="em"
      lede="Dela livet, erfarenheter och tron tillsammans, i Rosendal, varje vecka. "
      action={ <span className="flex flex-wrap gap-x-6 gap-y-2"><TextLink href={ "/contact" }>Hör av dig till oss →</TextLink></span> }
      media={ <Img photo={ h.cafe } /> }
    />
  ),
  footer: {
    // contact: { label: "Nyfiken på bibeln?", text: "Välkommen på Bibelsällskapets bibelkurs om nya översättningen.", action: <TextLink href={ "/bibelkurs" }>Anmäl dig eller dyk bara upp</TextLink> },
    contact: { label: "Ta kontakt", text: "Kontakta oss!", action: <TextLink href={ "/contact" }>Hör av dig till oss →</TextLink> },
    address: { label: "Svenska kyrkan / EFS", lines: [ "Rosendalskyrkan" ], action: <TextLink href="mailto:hej@rosendalskyrkan.se">hej@rosendalskyrkan.se</TextLink> },
    photos: [
      // <Img key="0" photo={ h.trArmchair } />,
      // <Img key="1" photo={ h.trLivingRoom } />,
      <Img key="1" photo={ h.bordGemenskap } />,
      // <Img key="2" photo={ h.trBlueChair } />
    ],
    social: <>{ [ [ "Facebook", "https://www.facebook.com/share/g/19gPwbZLhQ" ], [ "WhatsApp", "https://chat.whatsapp.com/H6rtCHlXhSy8Y2xgOI8Q7Y?mode=gi_t" ],  ].map( ( [ label, href ] ) => <TextLink key={ href } href={ href }>{ label }</TextLink> ) }</>,
    copyright: "© Rosendalskyrkan, 2026"
  },
  after: (
    <>
      <EmblemBand
        ground={ MOSS }
        ink={ OAT }
        title="En liten gemenskap, med en öppen dörr"
        lede="Är du nyfiken på kristen tro, eller har du nyss upptäckt en tro? Då är du extra välkommen. Hos oss är vi många som funnit en tro i vuxen ålder och vi vill att du också ska trivas med oss."
        links={ [ { label: "Hör av dig på WhatsApp", href: "/contact" }, { label: "Läs bibeln med oss", href: "/bibelkurs" } ] }
      />
      <SplitBlock variant="full" ground={ PEACH } ink={ MOSS } text="Bibelkurs"
        byline={ <p>Välkommen på Bibelsällskapets bibelkurs om nya översättningen. </p> }
        action={ <TextLink href={ "/bibelkurs" } underline="hover">Läs bibeln med oss →</TextLink> }
        media={ <Img photo={ h.nt26Bok } /> }
      />
      <SplitBlock variant="full" side="right" ground={ SAGE } ink={ MOSS } text="Äktenskapskurs"
        byline={ <p>Är du och din partner intresserad så gör en intresseanmälan så hoppas vi kunna starta igång detta i mån av intresse. </p> }
        media={ <Img photo={ h.trCouple } /> }
        action={ <><TextLink href={ "https://alphasverige.se/the-marriage-course/" } underline="hover">Vad är Äktenskapsalpha? →</TextLink> <br/> <TextLink href={ "/contact" } underline="hover">Kontakt →</TextLink></> }
      />
      <SplitBlock variant="full" ground={ BUTTER } ink={ MOSS } text="Bryta bröd tillsammans"
        byline={ <p>Vår längtan är att så småningom kunna ha gudstjänster tillsammans. Mer info kommer.</p> }
        media={ <Img photo={ h.oblat } /> }
        action={ <TextLink href={ "/contact" } underline="hover">Prata med en präst →</TextLink> }
      />
      <TeamGrid
        title="Ledningen"
        intro="Med stöd från Lötenkyrkan och Svenska kyrkan i Gottsunda är visionen en kristen gudstjänstfirande gemenskap i Rosendal."
        action={ <TextLink href={ "/team" } underline="hover">Bekanta dig med oss →</TextLink> }
        people={ linked( people.slice( 0, 4 ) ) }
      />
      <QuoteRow label="VAD BETYDER KYRKAN I ROSENDAL FÖR DIG?" size="display" quotes={ quotes } />
      {/* <SplitBlock variant="full" side="right" ground={ PEACH } ink={ MOSS } text="Besök oss" media={ <Img photo={ h.trArmchair } /> } action={ <TextLink href={ "/contact" } underline="hover">Torgny Segerstedts Allé 48 →</TextLink> } /> */}
    </>
  ),
  pages: {
    team: {
      title: "Ledning",
      content: (
        <>
        <BreathingHero
          size="page"
          title="Möt några ur vår ledningsgrupp"
          // lede=""
          // action={ <TextLink href={ "/contact" }>Ta kontakt →</TextLink> }
          media={ <Img photo={ h.trNotes } /> }
        />
        <TeamGrid
          title="Ledningsgrupp"
          intro="Kontakta gärna oss."
          people={ people }
          bios="inline"
          bookHref={ "/contact" }
        />
        </>
      )
    },
    bibelkurs: {
      title: "Bibelkurs",
      content: (
        <>
          <BreathingHero
            size="page"
            title="Läs Nya Testamentet med oss!"
            lede="Välkommen på Bibelsällskapets bibelkurs om nya översättningen. Vi träffas måndagar med start 25 januari. Alla är välkomna oavsett tro eller tidigare kunskaper! "
            action={ <TextLink href={ "/contact" }>Frågor och anmälan →</TextLink> }
            media={ <Img photo={ h.nt26Bok } /> }
          />
          {/* <MenuList groups={ sessions } note="Fees are per session. Ask about the sliding scale on your first call." /> */}
          {/* <ValueColumns
            title="Why people choose us"
            values={ [
              { id: "matched", title: "Matched, not assigned", text: <p>A first call with a real person, who matches you with the clinician who fits, not whoever has a gap.</p>, ground: PEACH },
              { id: "affordable", title: "Within reach", text: <p>A third of our hours are on a sliding scale, and we are in network with Aetna and Cigna.</p>, ground: SAGE },
              { id: "near", title: "Near and online", text: <p>A quiet room on Atlantic Avenue, or a private video link anywhere in New York and New Jersey.</p>, ground: BUTTER }
            ] }
          /> */}
          {/* <SplitBlock variant="full" side="right" ground={ PEACH } ink={ MOSS } text="“I stopped rehearsing before each session”" media={ <Img photo={ h.trDiscuss } /> } action={ <span className="text-meta">Client, individual therapy</span> } /> */}
          {/* <MenuList groups={ questions } /> */}
          {/* <SplitBlock variant="full" ground={ SAGE } ink={ MOSS } text="Not sure where to start?" media={ <Img photo={ h.trSmile } /> } action={ <TextLink href={ "/contact" } underline="hover">Book a free first call →</TextLink> } /> */}
        </>
      )
    },
    about: {
      title: "Om oss",
      content: (
        <>
          <BreathingHero
            size="page"
            title="Finns det en kyrka i Rosendal? "
            lede={ <p>Om du har varit i Rosendal så kanske du har lagt märke till att det inte finns nån kyrkbyggnad.
            Med stöd från Svenska kyrkan i Gottsunda och Lötenkyrkan har däremot en liten gemenskap vuxit fram.<br/><br/>
            Vi samlas just nu i en föreningslokal på Grindstugegatan och längtar efter att så småningom starta <b>öppen förskola</b>, <b>bibelkurs</b> och en <b>gudstjänstfirande gemenskap</b>.<br/><br/>
            Är du nyfiken på kristen tro, eller har du nyss upptäckt en tro? Då är du extra välkommen. Hos oss är vi många som funnit en tro i vuxen ålder och vi tror att du kommer trivas bra med oss.
            </p> }
            action={ <TextLink href={ "/contact" }>Ta kontakt →</TextLink> }
            media={ <Img photo={ h.kyrka } /> }
            // media={ <Img photo={ h.trSofa } /> }
          />
          <EmblemBand ground={ MOSS } ink={ OAT } title="Kom som du är!" />
          {/* <ValueColumns
            title="Värderingar"
            values={ [
              { id: "slow", title: "Slow", text: <p>We go at your pace, and nobody is rushed toward a diagnosis or a deadline.</p>, ground: PEACH },
              { id: "seen", title: "Seen", text: <p>Most of our clinicians share the communities they work with, so you start from understanding, not explaining.</p>, ground: SAGE },
              { id: "open", title: "Open", text: <p>A third of our hours are on a sliding scale, because good care shouldn’t depend on your job.</p>, ground: BUTTER }
            ] }
          /> */}
          <TeamGrid title="Ledningen" people={ linked( people.slice( 0, 4 ) ) } />
          <QuoteRow label="Vad betyder Rosendalskyrkan för dig?" size="display" quotes={ quotes } />
          {/* <SplitBlock variant="full" side="right" ground={ PEACH } ink={ MOSS } text="Amara Okafor, founder" media={ <Img photo={ h.trAmara } /> } action={ <TextLink href={ "/team" } underline="hover">Meet the team →</TextLink> } /> */}
        </>
      )
    },
    contact: {
      title: "Kontakt",
      content: (
        <>
          <ContactDetails
            title="Hör av dig!"
            // media={
            //     <div className="mx-auto aspect-[400/480] w-full max-w-[30rem] rounded-[18px] p-[4em]" style={ { backgroundColor: MOSS, color: OAT } }><Doorway /></div>
            // }
            // media={ <Img photo={ h.bordGemenskap } /> }
            media={ <Img photo={ h.trLivingRoom } /> }
            rows={ [
              { id: "mail", label: "Mail", content: <><p>Vill du prata med en präst kan du höra av dig till Christoffer Abrahamsson på: <TextLink href="mailto:christoffer.abrahamsson@svenskakyrkan.se">christoffer.abrahamsson@svenskakyrkan.se</TextLink></p></> },
              { id: "whatsapp", label: "WhatsApp", content: <p>Du kan också gå in och ställa dina funderingar i vår frågechat: <TextLink href="https://chat.whatsapp.com/H6rtCHlXhSy8Y2xgOI8Q7Y?mode=gi_t">Rosendalskyrkans WhatsApp-frågechat</TextLink></p> },
              { id: "facebook", label: "Facebook", content: <p>Se också vår facebook grupp: <TextLink href="https://www.facebook.com/share/g/19gPwbZLhQ">Rosendalskyrkans facebook-grupp</TextLink></p> },
              { id: "call", label: "Kontaktformulär", content: <><p>Fyll i formuläret och berätta lite vem du är och vad du längtar efter så återkommer vi till dig så snart vi kan.</p><ContactDetailsForm subject="First call" /></> },
            ] }
          />
          {/* <MenuList groups={ fees } note="We are in network with Aetna and Cigna. Everyone else gets a receipt for out-of-network claims." /> */}
        </>
      )
    }
  }
};

