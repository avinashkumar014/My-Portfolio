import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import type { PointerEvent as ReactPointerEvent } from "react";

export default function About() {
  const [ref, visible] = useScrollAnimation<HTMLDivElement>();

  const handleCardPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    event.currentTarget.style.setProperty("--card-rotate-x", `${(0.5 - y) * 10}deg`);
    event.currentTarget.style.setProperty("--card-rotate-y", `${(x - 0.5) * 10}deg`);
    event.currentTarget.style.setProperty("--card-glare-x", `${x * 100}%`);
    event.currentTarget.style.setProperty("--card-glare-y", `${y * 100}%`);
  };

  const resetCardTilt = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--card-rotate-x", "0deg");
    event.currentTarget.style.setProperty("--card-rotate-y", "0deg");
    event.currentTarget.style.setProperty("--card-glare-x", "50%");
    event.currentTarget.style.setProperty("--card-glare-y", "50%");
  };

  return (
    <section id="about" className="px-4 py-16 md:px-8 md:py-24 overflow-hidden">
      <div
        ref={ref}
        className={`container mx-auto max-w-6xl overflow-hidden rounded-sm bg-card shadow-[0_20px_60px_rgba(15,23,42,0.12)] transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="grid md:grid-cols-[42%_58%]">
          <aside className="about-visual-stage relative flex min-h-[430px] flex-col overflow-hidden bg-[#f5ede3] md:min-h-[620px]">
            <div
              className="about-visual-card"
              onPointerMove={handleCardPointerMove}
              onPointerLeave={resetCardTilt}
            >
              <div className="about-visual-photo">
                <img
                  src="/image.jpeg"
                  alt="Avinash Kumar"
                  className="h-full w-full object-cover object-[50%_38%]"
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = "/placeholder.svg";
                  }}
                />
              </div>
              <div className="about-visual-business-card">
                <img
                  src="/premium-black-gold-reference.webp"
                  alt="Avinash Kumar - Software Developer business card"
                  className="h-full w-full object-cover object-[50%_75%]"
                  loading="lazy"
                />
              </div>
            </div>
          </aside>

          <article className="flex items-center px-7 py-12 md:px-14 lg:px-16 md:py-16">
            <div className="max-w-xl">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.28em] text-primary">
                About Me
              </p>
              <h1 className="text-5xl font-black leading-[1.02] tracking-tight text-foreground md:text-6xl lg:text-[68px]">
                Hi, I&apos;m
                <br />
                Avinash!
              </h1>

              <p className="mt-7 max-w-lg text-lg font-bold leading-relaxed text-foreground md:text-xl">
                I&apos;m a passionate software developer who enjoys turning complex problems into
                scalable, user-focused digital experiences.
              </p>

              <div className="my-7 h-px w-full max-w-lg bg-border" />

              <div className="max-w-lg space-y-4 text-[15px] leading-7 text-muted-foreground md:text-base">
                <p>
                  I&apos;m a B.Tech graduate in Information Technology from BIET Jhansi with a strong
                  foundation in Java, Data Structures &amp; Algorithms, and full-stack web development.
                  I enjoy solving challenging problems and have solved 1000+ DSA problems across
                  LeetCode and GeeksforGeeks.
                </p>
                <p>
                  I build practical software using React.js, Node.js, Express.js, MongoDB, REST APIs,
                  and AI integrations. I focus on clean, maintainable code and creating products that
                  deliver a smooth and meaningful user experience.
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
