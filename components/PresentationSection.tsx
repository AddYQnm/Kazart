import Image from "next/image";

type Props = {
  kickerLeft?: string;
  kickerCenter?: string;
  kickerRight?: string;
  title: string;
  subtitle?: string;
  intro?: string;
  colText1?: string;
  colText2?: string;
  bullets?: string[];
  imageRight: string;

  imageBottomLeft?: string;
  imageBottomRight?: string;
};

export function PresentationSection({
  kickerLeft = "LA CHRYSALIDE PARIS",
  kickerCenter = "ATELIERS • EXPERIENCE",
  kickerRight = "MADE IN PARIS",
  title,
  subtitle = "THE BEGINNING OF SOMETHING NEW",
  intro = "Un espace créatif immersif. Une esthétique. Une matière. Un geste.",
  colText1 = "Des ateliers pensés comme des pages de magazine : visuels forts, détails précis, et une expérience claire.",
  colText2 = "Chaque session est construite pour être simple à rejoindre, mais mémorable à vivre — du rythme, du style, et du sens.",
  bullets = [
    "Ateliers mensuels",
    "Petits groupes",
    "Matériaux inclus",
    "Ambiance studio",
    "Créations uniques",
    "Paris",
  ],
  imageRight,
  imageBottomLeft,
  imageBottomRight,
}: Props) {
  return (
    <section className="w-full bg-[#f6f4ef] text-black">
      {/* Top line (comme ton inspi) */}
      <div className="mx-auto max-w-6xl px-4 pt-10">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-black/60">
          <span>{kickerLeft}</span>
          <span className="hidden sm:block">{kickerCenter}</span>
          <span>{kickerRight}</span>
        </div>
        <div className="mt-6 h-px w-full bg-black/10" />
      </div>

      {/* Grid principale */}
      <div className="mx-auto grid max-w-6xl grid-cols-12 gap-6 px-4 py-10">
        {/* Col gauche */}
        <div className="col-span-12 md:col-span-5">
          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
            {title}
          </h2>

          <div className="mt-6 grid grid-cols-12 gap-4">
            <div className="col-span-12 sm:col-span-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-black/70">
                {subtitle}
              </p>
            </div>
            <div className="col-span-12 sm:col-span-7">
              <p className="text-sm leading-relaxed text-black/70">
                {intro}
              </p>
            </div>
          </div>
        </div>

        {/* Col milieu (texte + liste en 2 colonnes) */}
        <div className="col-span-12 md:col-span-4">
          <div className="space-y-4 text-sm leading-relaxed text-black/70">
            <p>{colText1}</p>
            <p>{colText2}</p>
          </div>

          <div className="mt-6">
            <div className="h-px w-full bg-black/10" />
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-[13px] text-black/75">
              {bullets.map((b) => (
                <div key={b} className="flex items-center justify-between gap-3">
                  <span className="truncate">{b}</span>
                  <span className="h-px flex-1 bg-black/10" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Col droite (image verticale) */}
        <div className="col-span-12 md:col-span-3">
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-black/5">
            <Image
              src={imageRight}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 25vw"
              priority={false}
            />
          </div>
        </div>

{imageBottomLeft && imageBottomRight ? (
  <div className="col-span-12 md:col-span-7 md:col-start-6">
    <div className="mt-2 grid grid-cols-2 gap-4">
      <div className="relative aspect-[16/7] w-full overflow-hidden bg-black/5">
        <Image
          src={imageBottomLeft}
          alt=""
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 30vw"
        />
      </div>

      <div className="relative aspect-[16/7] w-full overflow-hidden bg-black/5">
        <Image
          src={imageBottomRight}
          alt=""
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 30vw"
        />
      </div>
    </div>
  </div>
) : null}
      </div>

      {/* Bottom line */}
      <div className="mx-auto max-w-6xl px-4 pb-12">
        <div className="h-px w-full bg-black/10" />
      </div>
    </section>
  );
}