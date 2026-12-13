import Link from "next/link";
import Image from "next/image";
import { UnifrakturCook, Playfair_Display, Newsreader } from "next/font/google";
import NavbarKazart from "@/components/NavbarKazart";

const gothic = UnifrakturCook({ weight: "700", subsets: ["latin"] });
const display = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"] });
const text = Newsreader({ subsets: ["latin"], style: ["normal", "italic"] });

const ink = "text-[#2a1215]";
const rule = "border-[#2a1215]";

export default function AboutPage() {
  const date = new Date().toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <main className={`min-h-screen w-full overflow-x-hidden bg-[#f3ebe4] ${ink} ${text.className}`}>
      <NavbarKazart />

      <article className="w-full px-5 pb-24 pt-28 md:px-10 md:pt-32 lg:px-14 xl:px-20">
        {/* MASTHEAD */}
        <header className="text-center">
          <div className={`flex items-center justify-between border-b pb-2 text-[13px] italic ${rule}`}>
            <span>Édition de Rouen</span>
            <span className="hidden sm:inline first-letter:uppercase">{date}</span>
            <span>Gratuit, comme les bonnes idées</span>
          </div>

          <Link
            href="/"
            className={`${gothic.className} block py-5 text-[clamp(4rem,14vw,9.5rem)] leading-none`}
          >
            Kazart
          </Link>

          <div className={`border-y-[3px] border-double py-1.5 text-sm ${rule}`}>
            <span className="italic">Le journal des ateliers, des rencontres et des gens qui créent</span>
          </div>
        </header>

        {/* HEADLINE */}
        <section className="pb-10 pt-12 text-center md:pt-16">
          <p className="text-sm italic text-[#a43c59]">Portrait · À la une</p>

          <h1
            className={`${display.className} mx-auto mt-4 max-w-4xl text-[clamp(2.4rem,6.2vw,5.2rem)] font-black leading-[1.02] tracking-[-0.02em]`}
          >
            Deux amies rouennaises décident de créer autrement
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-xl italic leading-snug text-[#2a1215]/75 md:text-2xl">
            Faute d’activités près de chez elles, Fiona et Kaïna ont fondé
            KAZART, une association qui fait de la créativité une occasion
            de se rencontrer.
          </p>

          <div className={`mx-auto mt-8 flex max-w-2xl items-center justify-center gap-4 border-y py-2 text-sm ${rule}`}>
            <span>Par la rédaction de KAZART</span>
            <span aria-hidden>|</span>
            <span>Rouen, France</span>
          </div>
        </section>

        {/* PHOTO */}
        <figure>
          <div className="relative aspect-[16/9] lg:aspect-[21/9] w-full overflow-hidden bg-[#d9c9bf]">
            <Image
              src="/kazart/group.png"
              alt="Fiona et Kaïna, à l'origine de KAZART"
              fill
              priority
              sizes="100vw"
              className="object-cover grayscale-[35%] sepia-[15%] contrast-105"
            />
          </div>
          <figcaption className={`mt-2 flex justify-between gap-6 border-b border-[#2a1215]/30 pb-3 text-[13px] italic`}>
            <span>Fiona et Kaïna, les deux fondatrices de KAZART.</span>
            <span className="hidden sm:inline">Photo : KAZART</span>
          </figcaption>
        </figure>

        {/* CORPS : INTRO + ORIGINE */}
        <section className="grid gap-10 pt-12 lg:grid-cols-[1fr_300px]">
          <div
            className="text-[18px] leading-[1.75] md:columns-2 xl:columns-3 md:gap-10 md:text-justify"
            style={{ columnRule: "1px solid rgba(42,18,21,.25)", hyphens: "auto" }}
            lang="fr"
          >
            <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[5.4rem] first-letter:font-black first-letter:leading-[0.8] first-letter:font-[inherit]">
              À Rouen, deux amies ont décidé de faire exister les expériences
              qu’elles auraient aimé trouver près de chez elles. De cette
              envie est née KAZART : une association qui imagine des ateliers
              créatifs, des rencontres et des moments à partager, dans une
              atmosphère accessible et conviviale.
            </p>

            <p className="mt-4">
              Derrière ce projet, il y a surtout une conviction : la
              créativité peut rapprocher les gens et donner naissance à de
              beaux moments.
            </p>

            <h2 className={`${display.className} mt-7 mb-3 break-after-avoid text-[1.7rem] font-bold leading-tight`}>
              Tout est parti d’une phrase
            </h2>

            <p>
              « Il n’y a rien à faire à Rouen. » Fiona et Kaïna l’entendaient
              souvent. Deux amies rouennaises qui partageaient le même
              constat : pour découvrir certaines expériences et activités, il
              fallait parfois aller jusqu’à Paris.
            </p>

            <p className="mt-4">
              Plutôt que de continuer à chercher ailleurs ce qui leur
              manquait ici, elles ont décidé de prendre les choses en main.
              Pourquoi ne pas créer elles-mêmes les activités qu’elles
              auraient aimé trouver à Rouen ?
            </p>

            <p className="mt-4">
              C’est ainsi qu’est née KAZART, une association imaginée pour
              proposer des ateliers créatifs, culturels et des moments de
              partage.
            </p>
          </div>

          {/* ENCADRÉ */}
          <aside className={`h-fit border-2 p-5 ${rule} bg-[#ee9eb5]/35`}>
            <h3 className={`${display.className} border-b pb-2 text-xl font-bold ${rule}`}>
              KAZART en bref
            </h3>
            <dl className="mt-3 space-y-3 text-[15px] leading-snug">
              <div>
                <dt className="font-bold">Quoi</dt>
                <dd>Une association d’ateliers créatifs et culturels.</dd>
              </div>
              <div>
                <dt className="font-bold">Où</dt>
                <dd>Cafés, restaurants et lieux partenaires, à Rouen.</dd>
              </div>
              <div>
                <dt className="font-bold">Pour qui</dt>
                <dd>Principalement les femmes de 16 ans et plus, et toute personne curieuse de créer.</dd>
              </div>
              <div>
                <dt className="font-bold">Par qui</dt>
                <dd>Fiona, pâtissière, et Kaïna, professeure de danse.</dd>
              </div>
            </dl>
          </aside>
        </section>

        {/* CITATION */}
        <blockquote className={`my-16 border-y-[3px] border-double py-10 text-center ${rule}`}>
          <p className={`${display.className} mx-auto max-w-3xl text-3xl font-bold italic leading-tight md:text-5xl`}>
            « Pourquoi ne pas créer elles-mêmes les activités qu’elles
            auraient aimé trouver à Rouen ? »
          </p>
        </blockquote>

        {/* FONDATRICES */}
        <section>
          <h2 className={`${display.className} text-center text-3xl font-black md:text-5xl`}>
            Deux parcours, une même envie
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg italic text-[#2a1215]/75">
            KAZART est le fruit de deux sensibilités qui se complètent. La
            cuisine, la danse et les pratiques artistiques se rencontrent
            dans une vision commune : proposer des expériences où chacun peut
            s’exprimer et trouver sa place.
          </p>

          <div className="mt-10 grid gap-0 md:grid-cols-2">
            <div className={`border-t pt-6 md:pr-10 ${rule}`}>
              <h3 className={`${display.className} text-3xl font-bold italic text-[#a43c59]`}>Fiona</h3>
              <p className="mt-1 text-sm italic">Pâtissière diplômée</p>
              <p className="mt-4 text-[17px] leading-[1.7]">
                Diplômée en pâtisserie, Fiona apporte son savoir-faire
                gourmand et son expérience de la création d’expériences
                autour de la cuisine.
              </p>
            </div>

            <div className={`mt-10 border-t pt-6 md:mt-0 md:border-l md:pl-10 ${rule}`}>
              <h3 className={`${display.className} text-3xl font-bold italic text-[#a43c59]`}>Kaïna</h3>
              <p className="mt-1 text-sm italic">Professeure de danse</p>
              <p className="mt-4 text-[17px] leading-[1.7]">
                Passionnée par la création, Kaïna apporte son énergie
                artistique et son goût pour les expériences qui rassemblent.
              </p>
            </div>
          </div>
        </section>

        {/* PHILOSOPHIE */}
        <section className="mt-20">
          <div className={`border-y-[3px] border-double py-3 text-center ${rule}`}>
            <h2 className={`${display.className} text-2xl font-black md:text-4xl`}>
              Créer, découvrir et partager
            </h2>
          </div>

          <p className="mx-auto mt-8 max-w-2xl text-center text-[18px] leading-[1.75]">
            Un atelier est bien plus qu’une activité à réaliser. C’est une
            parenthèse dans le quotidien, un espace pour essayer quelque
            chose de nouveau, apprendre à son rythme et faire des
            rencontres.
          </p>

          <div className="mt-10 grid md:grid-cols-3">
            {[
              ["La créativité", "Oser expérimenter, personnaliser, peindre, imaginer et repartir avec une création qui nous ressemble."],
              ["La découverte", "Explorer de nouvelles pratiques, rencontrer des univers différents et se laisser surprendre."],
              ["Le partage", "Venir entre amies, en famille, en couple ou seule, et profiter d’un moment avec d’autres personnes."],
            ].map(([title, body], i) => (
              <div
                key={title}
                className={`border-t py-6 md:px-7 ${rule} ${i > 0 ? "md:border-l" : "md:pl-0"} ${i < 2 ? "" : "md:pr-0"}`}
              >
                <h3 className={`${display.className} text-2xl font-bold italic text-[#a43c59]`}>{title}</h3>
                <p className="mt-3 text-[17px] leading-[1.7]">{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ANCRAGE LOCAL */}
        <section className="mt-16 grid gap-10 lg:grid-cols-[320px_1fr]">
          <h2 className={`${display.className} text-3xl font-black leading-tight md:text-4xl`}>
            Une aventure ancrée dans la vie locale
          </h2>

          <div
            className="text-[18px] leading-[1.75] md:columns-2 xl:columns-3 md:gap-10 md:text-justify"
            style={{ columnRule: "1px solid rgba(42,18,21,.25)", hyphens: "auto" }}
            lang="fr"
          >
            <p>
              KAZART imagine ses ateliers dans des cafés, des restaurants et
              différents lieux partenaires. L’objectif : faire découvrir ces
              établissements autrement et créer de nouvelles occasions de les
              fréquenter.
            </p>
            <p className="mt-4">
              Cette démarche repose sur la rencontre et la collaboration.
              L’association souhaite travailler avec les commerçants, les
              artistes, les créateurs et les acteurs locaux pour faire
              émerger de nouvelles idées et donner vie à des événements
              ouverts au public.
            </p>
            <p className="mt-4">
              KAZART s’adresse principalement aux femmes de 16 ans et plus,
              tout en accueillant toutes les personnes qui ont envie de
              découvrir, de créer et de partager.
            </p>
          </div>
        </section>

        {/* AMBITION */}
        <section className={`mt-20 border-2 bg-[#ee9eb5] px-6 py-12 text-center md:px-16 md:py-16 ${rule}`}>
          <p className="text-sm italic">Et demain ?</p>
          <h2
            className={`${display.className} mx-auto mt-3 max-w-3xl text-4xl font-black leading-[1.05] md:text-6xl`}
          >
            De Rouen, vers de nouveaux horizons
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-[1.7]">
            Ce qui a commencé à Rouen avec deux amies et une envie de
            changement a vocation à aller plus loin : faire grandir KAZART,
            développer de nouvelles collaborations et faire naître des
            expériences créatives dans d’autres villes de France.
          </p>
          <p className={`${display.className} mt-6 text-2xl italic`}>
            Une idée locale, avec l’envie de la faire voyager.
          </p>
        </section>

        {/* CONCLUSION */}
        <section className="mt-16 text-center">
          <h2 className={`${display.className} text-3xl font-black md:text-5xl`}>
            L’histoire continue, et elle se construit avec vous.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-lg italic">
            Découvrez les prochains ateliers et venez prendre part à
            l’aventure KAZART.
          </p>
          <Link
            href="/ateliers"
            className={`mt-8 inline-block border-2 bg-[#2a1215] px-8 py-3 text-lg text-[#f3ebe4] transition hover:bg-[#a43c59] ${rule}`}
          >
            Voir les ateliers, page suivante
          </Link>
        </section>

        {/* FOOTER */}
        <footer className={`mt-20 border-t-[3px] border-double pt-5 ${rule}`}>
          <div className="flex flex-col items-center justify-between gap-4 text-sm md:flex-row">
            <Link href="/" className={`${gothic.className} text-3xl`}>
              Kazart
            </Link>
            <nav className="flex gap-6 italic">
              <Link href="/" className="hover:text-[#a43c59]">Accueil</Link>
              <Link href="/ateliers" className="hover:text-[#a43c59]">Ateliers</Link>
              <Link href="/a-propos" className="hover:text-[#a43c59]">À propos</Link>
            </nav>
            <span className="italic">© {new Date().getFullYear()} KAZART</span>
          </div>
        </footer>
      </article>
    </main>
  );
}