import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const slides = [
  {
    src: "/imgs/img2.jpg",
    label: "I. O Olhar",
    caption: "Onde tudo começa — antes mesmo da palavra.",
  },
  {
    src: "/imgs/img3.jpg",
    label: "II. O Voto",
    caption: "A promessa que silencia o mundo.",
  },
  {
    src: "/imgs/img4.jpg",
    label: "III. O Beijo",
    caption: "O instante em que dois se tornam um.",
  },
  {
    src: "/imgs/img5.jpg",
    label: "IV. A Celebração",
    caption: "A noite que se recusa a terminar.",
  },
];

export default function CinematicGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const slideEls = gsap.utils.toArray<HTMLElement>(".vibe-slide");
      const textEls = gsap.utils.toArray<HTMLElement>(".vibe-slide-text");
      const ease = "power2.inOut";

      // initial state
      slideEls.forEach((el, i) => {
        gsap.set(el, {
          opacity: i === 0 ? 1 : 0,
          scale: i === 0 ? 1 : 1.05,
        });
      });
      textEls.forEach((el, i) => {
        gsap.set(el, {
          opacity: i === 0 ? 1 : 0,
          y: i === 0 ? 0 : 20,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${(slides.length - 0.5) * 100}%`,
          scrub: true,
          pin: true,
          anticipatePin: 1,
        },
      });

      // build transitions between consecutive slides
      slideEls.forEach((_, i) => {
        if (i === slideEls.length - 1) return;
        const from = slideEls[i];
        const to = slideEls[i + 1];
        const fromText = textEls[i];
        const toText = textEls[i + 1];

        tl.to(
          from,
          { opacity: 0, scale: 1.05, ease, duration: 1 },
          i,
        )
          .to(
            to,
            { opacity: 1, scale: 1, ease, duration: 1 },
            i,
          )
          .to(
            fromText,
            { opacity: 0, y: -20, ease, duration: 0.6 },
            i,
          )
          .to(
            toText,
            { opacity: 1, y: 0, ease, duration: 0.8 },
            i + 0.2,
          );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-black"
      aria-label="Galeria cinematográfica"
    >
      <div ref={containerRef} className="relative h-full w-full">
        {/* Stacked images */}
        <div className="absolute inset-0">
          {slides.map((slide, i) => (
            <div
              key={i}
              className="vibe-slide absolute inset-0 will-change-[opacity,transform]"
            >
              <img
                src={slide.src}
                alt={slide.label}
                loading={i === 0 ? "eager" : "lazy"}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>

        {/* Cinematic vignette + radial overlay */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.75)_100%)]" />
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_18vw_rgba(0,0,0,0.95)]" />
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/40 via-transparent to-black/60" />

        {/* Synced text overlays */}
        <div className="absolute inset-0 flex flex-col justify-end pb-24 md:pb-32 px-8 md:px-20 pointer-events-none">
          <div className="relative h-40">
            {slides.map((slide, i) => (
              <div
                key={i}
                className="vibe-slide-text absolute inset-0 will-change-[opacity,transform] max-w-2xl"
              >
                <p className="font-sans text-[10px] tracking-[0.5em] uppercase opacity-60 mb-3">
                  {slide.label}
                </p>
                <h3 className="font-serif italic text-3xl md:text-5xl leading-tight">
                  {slide.caption}
                </h3>
              </div>
            ))}
          </div>
        </div>

        {/* Top meta */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 pointer-events-none">
          <p className="font-sans text-[10px] tracking-[0.6em] uppercase opacity-50">
            Sequência Cinematográfica
          </p>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 right-8 pointer-events-none">
          <p className="font-sans text-[9px] tracking-[0.4em] uppercase opacity-40">
            Scroll
          </p>
        </div>
      </div>
    </section>
  );
}
