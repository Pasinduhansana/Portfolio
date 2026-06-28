import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useHeroParallax() {
  const bgRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          y: 120,
          ease: "none",
          scrollTrigger: {
            trigger: bgRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
      if (contentRef.current) {
        gsap.to(contentRef.current, {
          y: 80,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top top",
            end: "60% top",
            scrub: true,
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return { bgRef, contentRef };
}

export function useAlternatingTimeline(sectionRef, progressRef, spermRef, itemRefs) {
  useEffect(() => {
    const section = sectionRef.current;
    const progress = progressRef.current;
    const sperm = spermRef.current;
    if (!section || !progress) return;

    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: section,
        start: "top 55%",
        end: "bottom 45%",
        scrub: 0.6,
        onUpdate: (self) => {
          const pct = self.progress * 100;
          progress.style.height = `${pct}%`;
          if (sperm) {
            sperm.style.top = `${pct}%`;
          }
        },
      });

      itemRefs.current.forEach((item, i) => {
        if (!item) return;

        ScrollTrigger.create({
          trigger: item,
          start: "top 70%",
          end: "bottom 30%",
          onEnter: () => item.classList.add("active"),
          onLeave: () => item.classList.remove("active"),
          onEnterBack: () => item.classList.add("active"),
          onLeaveBack: () => item.classList.remove("active"),
        });

        const fromX = i % 2 === 0 ? -40 : 40;
        gsap.from(item.querySelector(".timeline-card"), {
          opacity: 0,
          x: fromX,
          y: 20,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        });
      });

      if (sperm) {
        gsap.to(sperm.querySelector(".timeline-sperm-tail"), {
          rotate: 8,
          duration: 0.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        gsap.to(sperm.querySelector(".timeline-sperm-head"), {
          x: 3,
          duration: 0.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      return () => st.kill();
    }, section);

    return () => ctx.revert();
  }, [sectionRef, progressRef, spermRef, itemRefs]);
}

export function useSectionParallax() {
  useEffect(() => {
    const layers = document.querySelectorAll("[data-parallax]");
    if (!layers.length) return;

    const ctx = gsap.context(() => {
      layers.forEach((layer) => {
        const speed = parseFloat(layer.dataset.parallax) || 0.2;
        gsap.to(layer, {
          y: () => speed * 80,
          ease: "none",
          scrollTrigger: {
            trigger: layer.closest("section") || layer,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);
}

export { gsap, ScrollTrigger };
