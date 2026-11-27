import type { ReactNode } from "react";
import type { MediaAsset } from "@/types/content";
import { Eyebrow } from "@/components/ui/Primitives";
import { Photo, PhotoCredit } from "./Photo";

/** Full-bleed, image-led hero (03, section C: dark gradient over the text only). */
export function ImageHero({
  asset,
  eyebrow,
  title,
  children,
  actions,
  size = "lg",
}: {
  asset: MediaAsset;
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
  size?: "lg" | "md";
}) {
  return (
    <section className="relative isolate overflow-hidden bg-midnight text-white">
      <div className={`relative ${size === "lg" ? "min-h-[min(88svh,860px)]" : "min-h-[min(70svh,640px)]"}`}>
        {/* On wide screens the photo sits to the right so the text never covers its subject. */}
        <div className="absolute inset-0 -z-20 lg:left-[34%]">
          {/* Portrait screens crop a landscape photo, so request roughly twice the viewport width. */}
          <Photo asset={asset} sizes="(min-width: 1024px) 66vw, 220vw" priority className="kenburns motion-reduce:animate-none" />
          <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-1/2 bg-gradient-to-r from-midnight to-transparent lg:block" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight via-midnight/85 to-midnight/60 lg:hidden" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 hidden h-1/4 bg-gradient-to-t from-midnight/70 to-transparent lg:block" />
        {/* 06 concept 01: three red race stripes, plus faint speed lines */}
        <div aria-hidden="true" className="speed-lines absolute inset-0 -z-10 opacity-60 mix-blend-overlay" />
        <div aria-hidden="true" className="stripes-in absolute top-0 right-[6%] -z-10 hidden h-[46%] w-28 skew-x-[-18deg] gap-3 opacity-90 md:flex">
          <span className="h-full w-[38%] bg-red" />
          <span className="h-full w-[38%] bg-red" />
          <span className="h-full w-[16%] bg-red" />
        </div>

        <div className={`container-site flex flex-col justify-end ${size === "lg" ? "min-h-[min(88svh,860px)]" : "min-h-[min(70svh,640px)]"} pt-24 pb-14 md:pb-20`}>
          <div className="max-w-4xl">
            <div className="hero-fade">
              <Eyebrow tone="light">{eyebrow}</Eyebrow>
            </div>
            <h1 className="display hero-line mt-5 text-[2.35rem] drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)] sm:text-5xl lg:text-[4.25rem]">{title}</h1>
            {children && <div className="hero-fade mt-6 max-w-xl text-lg leading-relaxed text-white/90">{children}</div>}
            {actions && <div className="hero-fade mt-9 flex flex-wrap gap-3">{actions}</div>}
          </div>
          <PhotoCredit asset={asset} className="mt-10 self-end text-right" />
        </div>
      </div>
    </section>
  );
}

/** Compact masthead for inner pages, in the 06 navy-panel style. */
export function PageHero({
  eyebrow,
  title,
  lead,
  asset,
  actions,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  asset?: MediaAsset;
  actions?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-midnight text-white">
      {asset && (
        <>
          <Photo asset={asset} sizes="100vw" priority className="-z-20 opacity-60" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-midnight via-midnight/85 to-midnight/30" />
        </>
      )}
      {!asset && <div aria-hidden="true" className="bg-race absolute inset-0 -z-20" />}
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10 [mask-image:linear-gradient(to_right,black,transparent_80%)]" />
      <div aria-hidden="true" className="stripes-in absolute top-0 right-[8%] -z-10 hidden h-full w-24 skew-x-[-18deg] gap-2.5 opacity-80 md:flex">
        <span className="h-full w-[38%] bg-red" />
        <span className="h-full w-[38%] bg-red/70" />
        <span className="h-full w-[16%] bg-red/40" />
      </div>
      <div aria-hidden="true" className="absolute top-0 bottom-0 left-0 w-2 bg-red md:w-3" />
      <div className="container-site py-20 md:py-28">
        <div className="max-w-3xl">
          <div className="hero-fade">
            <Eyebrow tone="light">{eyebrow}</Eyebrow>
          </div>
          <h1 className="display hero-line mt-5 text-4xl sm:text-5xl lg:text-6xl">{title}</h1>
          {lead && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">{lead}</div>}
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
