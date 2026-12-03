import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap";

export function splitWords(el, { start = "top 85%", delay = 0 } = {}) {
    return SplitText.create(el, {
        type: "words",
        autoSplit: true,
        onSplit(self) {
            return gsap.from(self.words, {
                yPercent: 70,
                opacity: 0,
                rotate: 3,
                duration: 0.9,
                delay,
                ease: "power3.out",
                stagger: 0.06,
                scrollTrigger: { trigger: el, start },
            });
        },
    });
}

export function revealCards(cards) {
    if (!cards.length) return;

    gsap.set(cards, { y: 70, opacity: 0 });

    ScrollTrigger.batch(cards, {
        start: "top 88%",
        once: true,
        onEnter: (batch) => {
            gsap.to(batch, {
                y: 0,
                opacity: 1,
                duration: 0.9,
                ease: "power3.out",
                stagger: 0.12,
                clearProps: "transform,opacity",
            });
            batch.forEach((card, i) => {
                const img = card.querySelector("img");
                if (!img) return;
                gsap.fromTo(
                    img,
                    { scale: 1.3 },
                    {
                        scale: 1,
                        duration: 1.5,
                        delay: i * 0.12,
                        ease: "power2.out",
                        clearProps: "transform",
                    }
                );
            });
        },
    });
}
