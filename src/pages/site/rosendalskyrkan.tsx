import { TextLink } from "@/components/base/text-link";
import { BreathingHero } from "@/components/breathing-hero/breathing-hero";
import { ContactDetails } from "@/components/contact-details/contact-details";
import { ContactDetailsForm } from "@/components/contact-details/contact-details-form";
import { EmblemBand, Doorway } from "@/components/emblem-band/emblem-band";
import { MenuList } from "@/components/menu-list/menu-list";
import { QuoteRow } from "@/components/quote-row/quote-row";
import { ProgramList, ProgramCondenced } from "@/components/program-list/program-list";
import { SplitBlock } from "@/components/split-block/split-block";
import { RosendalLogo } from "@/components/site-header/site-header";
import { StatementSection } from "@/components/statement-section/statement-section";
import type { TeamPerson } from "@/components/team-grid/team-grid";
import { TeamGrid } from "@/components/team-grid/team-grid";
import { ValueColumns } from "@/components/value-columns/value-columns";
import { Rosendalskyrkan } from "@/style-packs/rosendalskyrkan";
import { Reveal } from "@/lib/animations/reveal";
import efsLogo from "@/assets/rosendal/partners/EFS_RGG.svg";
import svenskaKyrkanLogo from "@/assets/rosendal/partners/svenska_kyrkan_logo_pos_RGB.svg";

import { home as h } from "./media";
import type { SiteContent } from "./types";
import { Img } from "./parts";
import { programEvents } from "./program-events";

const MOSS = "#263a2e";
const OAT = "#f4eee4";
const PEACH = "#f4c4a6";
const SAGE = "#cdd8c1";
const BUTTER = "#ead9a0";

function ChurchAffiliation() {
  return (
    <section aria-labelledby="church-affiliation-heading" data-header="solid" className="bg-background px-[var(--grid-margin)] py-16 text-foreground lg:py-24">
      <Reveal>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-6">
            <p className="m-0 text-meta">Vår kyrkliga gemenskap</p>
            <h2 id="church-affiliation-heading" className="m-0 max-w-[18ch] text-h2">Svenska kyrkan och EFS</h2>
          </div>
          <div className="flex flex-col gap-6 lg:pt-12">
            <p className="m-0 text-large">Rosendalskyrkan har anknytning till både Svenska kyrkan och EFS. Med stöd från Svenska kyrkan i Gottsunda och Lötenkyrkan växer en kristen gemenskap fram här i Rosendal.</p>
            <p className="m-0">EFS är en missionsrörelse inom Svenska kyrkan. Vår anknytning till båda är en del av den gemenskap vi vill bygga – med utrymme för tro, frågor och livet tillsammans.</p>
            <div className="mt-4 grid gap-10 border-t border-current/20 pt-10 grid-cols-2">
              <a href="https://www.svenskakyrkan.se/" aria-label="Besök Svenska kyrkans webbplats" className="flex min-h-24 items-center rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8">
                <img src={ svenskaKyrkanLogo } alt="Svenska kyrkan" className="h-16 w-auto max-w-full object-contain" />
              </a>
              <a href="https://www.efs.nu/" aria-label="Besök EFS webbplats" className="flex min-h-24 items-center rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8">
                <img src={ efsLogo } alt="EFS – en missionsrörelse i Svenska kyrkan" className="h-16 w-auto max-w-full object-contain" />
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

const people: TeamPerson[] = [
  { id: "stefan", name: "Stefan Holmström", pronouns: "präst", role: "PENSIONERAD PRÄST, EFS", tags: [  ], photo: <Img photo={ h.StefanHolmstrom } />, bio: <><p>Varit med i uppstarten av den kristna gemenskapen i Rosendal.</p></> },
  { id: "christoffer", name: "Christoffer Abrahamsson", pronouns: "präst", role: "SAMARBETSKYRKOPRÄST, LÖTENKYRKAN", tags: [ ], photo: <Img photo={ h.ChristofferAbrahamsson } />, bio: <><p>Övergripande ansvar för arbetet i och genom Rosendalskyrkan.</p></> },
  { id: "david", name: "David Midhages", pronouns: "lokal kontaktperson", role: "BOENDE I ROSENDAL", tags: [ ], photo: <Img photo={ h.DavidMidhages } />, bio: <><p>Bor i Rosendal och varit med i uppstarten av den kristna gemenskapen i Rosendal.</p><p>Plats: Bor i Rosendal.</p></> },
  // { id: "marcus", name: "Marcus Apelthun", pronouns: "präst", role: "PRÄST, LÖTENKYRKAN", tags: [  ], photo: <Img photo={ h.MarcusApelthun } />, bio: <><p></p></> },
];

const linked = ( list: TeamPerson[] ) => list.map( person => ( { ...person, href: `/team#${ person.id }` } ) );

const quotes = [
  { id: "a", text: "”Denna gemenskap var verkligen ett Guds svar på bön för mig! ”", who: "NYINFLYTTAD I ROSENDAL" },
  // { id: "b", text: "”Första samlingen satt jag tyst. Nu ett halvår senare längtar jag till varje träff.”", who: "KRISTEN SEDAN 2 ÅR" },
  // { id: "c", text: "”Måndagskvällen är den veckoaktivitet jag aldrig flyttar.”", who: "MEDLEM, BIBELSTUDIEGRUPPEN" }
];

const sessions_bibelkurs = [
  { id: "sessions", label: "Sessions", items: [
    { id: "clarity", name: "Klarhet och kontext", text: "En överskådlig tidslinje och tydliga ingångar till olika texter." },
    { id: "individual", name: "Personlig relevans", text: "Verktyg för att koppla berättelserna till dagens livsfrågor." },
    { id: "reflection", name: "Trygg reflektion", text: "Strukturerade samtalsfrågor som uppmuntrar till öppenhet och respekt." },
    { id: "exercises", name: "Praktiska övningar", text: "Enkla läsövningar och reflektioner som kan testas hemma." }
  ] }
];

const questions_bibelkurs = [
  { id: "faq", label: "Frågor & svar", items: [
    { id: "start", name: "Hur anmäler man sig?", text: "Maila Christoffer Abrahamsson på christoffer.abrahamsson@svenskakyrkan.se. Ingen anmälan är bindande." },
    { id: "cancel", name: "Är anmälan bindande?", text: "Nej, du behöver inte känna dig tvingad att komma om du anmält dig. Och skulle du känna att det inte är för dig så är det inga problem att hoppa av. Vi rekommenderar dock att du går ett par gånger innan du bestämmer dig." },
    { id: "faith", name: "Måste man vara kristen för att få komma?", text: "Nej, du måste inte definiera dig som kristen för att få gå kursen. Det finns många anledningar att vilja bekanta sig med bibeln. Kom som du är. Alla är välkomna!" },
    { id: "late", name: "25 januari har varit, får jag komma ändå?", text: "Kursen startar den 25 januari 2027. Skulle du vara sen med anmälan så är det inget att oroa sig för. Varje tillfälle är någolunda enskilld och du kan haka på mitt under terminen utan att du behöver känna att du halkar efter." },
    { id: "commitment", name: "Måste jag gå varje gång?", text: "Nej, om du får andra planer en vecka är du såklart fri att hoppa över en vecka." },
    { id: "material", name: "Vilket material använder ni?", text: "Vi kommer utgå ifrån material som Svenska Bibelsällskapet tagit fram. Se länken nedan för med information. Svenska Bibelsällskapet är de som varit med om att ta fram den nya översättningen." },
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
  pack: Rosendalskyrkan,
  layout: "margin",
  header: {
    name: "Rosendalskyrkan",
    logo: <RosendalLogo />,
    home: "/",
    start: [
      { label: "Om oss", href: "/about" },
      // { label: "Kontaktpersoner", href: "/team" },
      // { label: "Program", href: "/program" },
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
      action={ <span className="flex flex-wrap gap-x-6 gap-y-2"><TextLink href={ "/about" }>Läs mer om Rosendalskyrkan →</TextLink></span> }
      // media={ <></> }
      // media={ <Img photo={ h.cafe } /> }
      media={ <Img photo={ h.cafeEmpty } /> }
    />
  ),
  footer: {
    variant: "evangelieboken",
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
        links={ [ { label: "Hör av dig på WhatsApp", href: "https://chat.whatsapp.com/H6rtCHlXhSy8Y2xgOI8Q7Y?mode=gi_t"}, { label: "Läs bibeln med oss", href: "/bibelkurs" } ] }
      />
      {/* <ProgramCondenced title="Händer i veckan" events={ programEvents } /> */}
      <SplitBlock variant="full" ground={ PEACH } ink={ MOSS } text="Bibelkurs"
        byline={ <p>Välkommen på Bibelsällskapets bibelkurs om nya översättningen. Startdatum 25 januari 2027. </p> }
        action={ <TextLink href={ "/bibelkurs" } underline="hover">Läs mer och anmäl dig →</TextLink> }
        media={ <Img photo={ h.nt26Reeding } /> }
      />
      <SplitBlock variant="full" side="right" ground={ SAGE } ink={ MOSS } text="Äktenskapskurs"
        byline={ <p>Är du och din partner intresserad så gör en intresseanmälan så hoppas vi kunna starta igång detta i mån av intresse. </p> }
        // media={ <Img photo={ h.trCouple } /> }
        media={ <Img photo={ h.aktenskap } /> }
        action={ <><TextLink href={ "https://alphasverige.se/the-marriage-course/" } underline="hover">Vad är Äktenskapsalpha? →</TextLink> <br/> <TextLink href={ "/contact" } underline="hover">Gör en intresseanmälan →</TextLink></> }
      />
      <SplitBlock variant="full" ground={ BUTTER } ink={ MOSS } text="Bryta bröd tillsammans"
        byline={ <p>Vår längtan är att fira kvällsmässor och gudstjänster tillsammans. Förmodad uppstart vårterminen 2027.</p> }
        media={ <Img photo={ h.oblat } /> }
        action={ <TextLink href={ "/contact" } underline="hover">Prata med en av våra präster →</TextLink> }
      />
      <ChurchAffiliation />
      <TeamGrid
        title="Kontaktpersoner"
        people={ linked( people.slice( 0, 2 ) ) }
        bios="inline"
        action={ <TextLink href={ "/contact" } underline="hover">Kontakta gärna oss! →</TextLink> }
      />
      <QuoteRow label="VAD BETYDER KYRKAN I ROSENDAL FÖR DIG?" size="display" quotes={ quotes } />
    </>
  ),
  pages: {
    team: {
      title: "Kontaktpersoner",
      content: (
        <>
        <BreathingHero
          size="page"
          title="Kontaktpersoner"
          // lede=""
          // action={ <TextLink href={ "/contact" }>Ta kontakt →</TextLink> }
          media={ <Img photo={ h.trNotes } /> }
        />
        <TeamGrid
          title="Kontaktpersoner"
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
            title="Läs nya översättningen med oss!"
            lede="En ny översättning av nya testamentet är här och vi vill välkomna dig på bibelkurs om nya översättningen. Vi kommer utgå ifrån nytt material från Bibelsällskapet och träffas måndagar med start 25 januari. Alla är välkomna oavsett tro eller tidigare kunskaper! "
            // action={ <TextLink href={ "/contact" }>Frågor och anmälan →</TextLink> }
            media={ <Img photo={ h.nt26Reeding } /> }
          />
          {/* <MenuList groups={ sessions_bibelkurs } note="Fees are per session. Ask about the sliding scale on your first call." /> */}
          {/* <SplitBlock variant="full" side="right" ground={ PEACH } ink={ MOSS } text="“I stopped rehearsing before each session”" media={ <Img photo={ h.trDiscuss } /> } action={ <span className="text-meta">Client, individual therapy</span> } /> */}
          <MenuList groups={ questions_bibelkurs } />
          <SplitBlock variant="full" ground={ "#072531" } ink={ OAT }
            text="Ny bibelkurs i 6 delar"
            byline="Utformat av Svenska Bibelsällskapet."
            media={
            <div className="absolute inset-0 flex items-center justify-center p-[2em]" style={ { background: "#072531" } }>
              <iframe
                className="aspect-video w-full"
                src="https://www.youtube.com/embed/9dn5EGOvzwM?si=Tkk8EK-B3KcV-NIo&autoplay=1&mute=1&playsinline=1"
                title="Ny bibelkurs i 6 delar"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            }
            action={ <TextLink href={ "/contact" } underline="hover">Läs mer om materialet →</TextLink> }
          />
          <ValueColumns
            title="Vad får du som deltagare?"
            values={ [
              { id: "clarity", title: "Klarhet och kontext", text: "En överskådlig tidslinje och tydliga ingångar till olika texter.", ground: PEACH },
              { id: "individual", title: "Personlig relevans", text: "Verktyg för att koppla berättelserna till dagens livsfrågor.", ground: SAGE },
              { id: "reflection", title: "Trygg reflektion", text: "Strukturerade samtalsfrågor som uppmuntrar till öppenhet och respekt.", ground: BUTTER },
              { id: "exercises", title: "Praktiska övningar", text: "Enkla läsövningar och reflektioner som kan testas hemma.", ground: PEACH },
            ] }
          />
          {/* <EmblemBand
            title="Anmäl dig!"
            lede="Skriv ett mail med namn och kontaktuppgifter till Christoffer Abrahamsson på christoffer.abrahamsson@svenskakyrkan.se. Ingen anmälan är bindande."
            // action={ <TextLink href={ "/contact" }>Frågor och anmälan →</TextLink> }
            ground={ OAT }
            ink={ MOSS }
          /> */}
          <SplitBlock variant="full" ground={ OAT } ink={ MOSS }
            text="Anmäl dig!"
            byline={ <>
              <p>Skriv ett mail med namn och kontaktuppgifter till Christoffer Abrahamsson. Ingen anmälan är bindande.</p>
              <br/>
              <TextLink className="inline" href="mailto:christoffer.abrahamsson@svenskakyrkan.se">christoffer.abrahamsson@svenskakyrkan.se</TextLink>
            </> }
            media={ <Img photo={ h.ChristofferAbrahamsson } /> }
          />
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
            lede={ <p>Om du har varit i Rosendal så kanske du har lagt märke till att det inte finns någon kyrkbyggnad.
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
          <ChurchAffiliation />
          <TeamGrid title="Kontaktpersoner" people={ linked( people.slice( 0, 4 ) ) } />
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
            media={ <Img photo={ h.contact } /> }
            rows={ [
              { id: "mail", label: "Mail", content: <><p>Vill du prata med en präst kan du höra av dig till Christoffer Abrahamsson på: <TextLink href="mailto:christoffer.abrahamsson@svenskakyrkan.se">christoffer.abrahamsson@svenskakyrkan.se</TextLink></p></> },
              { id: "whatsapp", label: "WhatsApp", content: <p>Du kan också gå in och ställa dina funderingar i vår frågechat: <TextLink href="https://chat.whatsapp.com/H6rtCHlXhSy8Y2xgOI8Q7Y?mode=gi_t">Rosendalskyrkans WhatsApp-frågechat</TextLink></p> },
              { id: "facebook", label: "Facebook", content: <p>Se också vår facebook grupp: <TextLink href="https://www.facebook.com/share/g/19gPwbZLhQ">Rosendalskyrkans facebook-grupp</TextLink></p> },
              { id: "call", label: "Kontaktformulär", content: <><p>Fyll i formuläret och berätta lite vem du är och vad du längtar efter så återkommer vi till dig så snart vi kan.</p><ContactDetailsForm subject="First call" /></> },
            ] }
          />

          <TeamGrid
            title="Kontaktpersoner"
            people={ linked( people ) }
            bios="inline"
          />
          {/* <MenuList groups={ fees } note="We are in network with Aetna and Cigna. Everyone else gets a receipt for out-of-network claims." /> */}
        </>
      )
    },
    // program: {
    //   title: "Program",
    //   content: (
    //     <>
    //       <BreathingHero
    //         size="page"
    //         title="Program"
    //         lede="Träffar för gemenskap, bibelläsning och samtal i Rosendal."
    //         media={ <Img photo={ h.bordGemenskap } /> }
    //       />
    //       <ProgramList events={ programEvents } />
    //     </>
    //   )
    // }
  }
};

