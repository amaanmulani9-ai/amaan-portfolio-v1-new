import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GitHubCalendar } from "react-github-calendar";
import { startTransition, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ContactForm } from "./components/ContactForm";
import { CursorTrail } from "./components/CursorTrail";
import { Magnetic } from "./components/Magnetic";
import { portfolioContent } from "./content/portfolio";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" }
];

const featuredLogos = [
  { label: "React", mark: "R", tone: "lime" },
  { label: "Python", mark: "Py", tone: "red" },
  { label: "AWS", mark: "A", tone: "steel" },
  { label: "Django", mark: "Dj", tone: "lime" },
  { label: "GitHub", mark: "GH", tone: "red" }
] as const;

function LogoBadge({
  label,
  mark,
  tone = "steel",
  size = "md"
}: {
  label: string;
  mark: string;
  tone?: "lime" | "red" | "steel";
  size?: "sm" | "md";
}) {
  return (
    <div className={`logo-badge logo-${tone} logo-${size}`} data-cursor>
      <span className="logo-mark">{mark}</span>
      <span className="logo-label">{label}</span>
    </div>
  );
}

const SCRAMBLE_CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function getGitHubUsername(href: string) {
  try {
    return new URL(href).pathname.replace(/^\/+|\/+$/g, "").split("/")[0] ?? "";
  } catch {
    return href.replace(/^https?:\/\/github\.com\//i, "").split("/")[0] ?? "";
  }
}

function runScramble(
  target: string,
  setter: (value: string) => void,
  cleanupIds: number[],
  options?: {
    startDelay?: number;
    intervalMs?: number;
    progressStep?: number;
  }
) {
  const startDelay = options?.startDelay ?? 0;
  const intervalMs = options?.intervalMs ?? 40;
  const progressStep = options?.progressStep ?? 0.5;

  const startId = window.setTimeout(() => {
    let progress = 0;
    const intervalId = window.setInterval(() => {
      progress += progressStep;
      setter(
        target
          .split("")
          .map((letter, index) =>
            index < progress
              ? letter
              : SCRAMBLE_CHARSET[Math.floor(Math.random() * SCRAMBLE_CHARSET.length)]
          )
          .join("")
      );

      if (progress >= target.length) {
        window.clearInterval(intervalId);
        setter(target);
      }
    }, intervalMs);

    cleanupIds.push(intervalId);
  }, startDelay);

  cleanupIds.push(startId);
}

function MarqueeStrip({
  items,
  reversed = false
}: {
  items: string[];
  reversed?: boolean;
}) {
  const repeated = [...items, ...items];

  return (
    <div
      aria-hidden="true"
      className={`marquee-strip ${reversed ? "is-reversed" : ""}`}
    >
      <div className="marquee-track">
        {repeated.map((item, index) => (
          <span className="marquee-item" key={`${item}-${index}`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [activeProject, setActiveProject] = useState(0);
  const [journeyIndex, setJourneyIndex] = useState(0);
  const [lowPowerMode, setLowPowerMode] = useState(false);
  const [displayFirstName, setDisplayFirstName] = useState(portfolioContent.hero.firstName);
  const [displayLastName, setDisplayLastName] = useState(portfolioContent.hero.lastName);
  const [roleText, setRoleText] = useState(portfolioContent.hero.motionPhrases[0]);
  const pageRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const heroSceneRef = useRef<HTMLDivElement | null>(null);
  const heroNameLockupRef = useRef<HTMLDivElement | null>(null);
  const heroFirstNameRef = useRef<HTMLHeadingElement | null>(null);
  const heroLastNameRef = useRef<HTMLHeadingElement | null>(null);
  const heroSweepFxRef = useRef<HTMLDivElement | null>(null);
  const heroDetailsRef = useRef<HTMLDivElement | null>(null);
  const aboutMediaRef = useRef<HTMLDivElement | null>(null);
  const journeySceneRef = useRef<HTMLDivElement | null>(null);
  const journeyCardsRef = useRef<Array<HTMLElement | null>>([]);
  const projectRowsRef = useRef<Array<HTMLElement | null>>([]);
  const projectPreviewRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const motionReady = introDone && !prefersReducedMotion;
  const emailMethod =
    portfolioContent.contact.methods.find((method) => method.label === "Email")?.value ??
    "Amaanmulani9@gmail.com";
  const githubProfileHref =
    portfolioContent.about.githubActivity.profileHref ??
    portfolioContent.contact.socials.find((social) => social.label === "GitHub")?.href ??
    "https://github.com/amaan0920";
  const githubUsername = getGitHubUsername(githubProfileHref);
  const activeProjectData = portfolioContent.projects.items[activeProject];
  const activeProjectLogos = activeProjectData.category
    .split("/")
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 3)
    .map((label, index) => ({
      label,
      mark: label.slice(0, Math.min(2, label.length)).replace(/\s+/g, ""),
      tone: (index === 0 ? "lime" : index === 1 ? "red" : "steel") as
        | "lime"
        | "red"
        | "steel"
    }));
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    setLowPowerMode(
      (navigator.hardwareConcurrency ?? 8) <= 4 ||
        ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 4
    );
  }, []);

  useEffect(() => {
    document.title = portfolioContent.meta.title;

    const description =
      document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) {
      description.content = portfolioContent.meta.description;
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    const minimumDelay = prefersReducedMotion ? 150 : 950;
    const portraitReady = new Promise<void>((resolve) => {
      const image = new Image();
      image.src = portfolioContent.about.portraitSrc;
      if (image.complete) {
        resolve();
        return;
      }
      image.onload = () => resolve();
      image.onerror = () => resolve();
    });

    Promise.all([
      portraitReady,
      new Promise<void>((resolve) => {
        window.setTimeout(resolve, minimumDelay);
      })
    ]).then(() => {
      if (!cancelled) {
        setIntroDone(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    document.body.style.overflow = introDone ? "" : "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [introDone]);

  useEffect(() => {
    if (!motionReady) {
      setDisplayFirstName(portfolioContent.hero.firstName);
      setDisplayLastName(portfolioContent.hero.lastName);
      return;
    }

    const charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    const cleanupIds: number[] = [];

    const runScramble = (
      target: string,
      setter: (value: string) => void,
      startDelay: number
    ) => {
      const startId = window.setTimeout(() => {
        let progress = 0;
        const intervalId = window.setInterval(() => {
          progress += 0.5;
          setter(
            target
              .split("")
              .map((letter, index) =>
                index < progress
                  ? letter
                  : charset[Math.floor(Math.random() * charset.length)]
              )
              .join("")
          );

          if (progress >= target.length) {
            window.clearInterval(intervalId);
            setter(target);
          }
        }, 40);

        cleanupIds.push(intervalId);
      }, startDelay);

      cleanupIds.push(startId);
    };

    runScramble(portfolioContent.hero.firstName, setDisplayFirstName, 180);
    runScramble(portfolioContent.hero.lastName, setDisplayLastName, 380);

    return () => {
      cleanupIds.forEach((id) => {
        window.clearTimeout(id);
        window.clearInterval(id);
      });
    };
  }, [motionReady]);

  useEffect(() => {
    if (!motionReady) {
      setRoleText(portfolioContent.hero.motionPhrases[0]);
      return;
    }

    const phrases = portfolioContent.hero.motionPhrases;
    let charIndex = 0;
    let deleting = false;
    let phraseIndex = 0;
    let timeoutId = 0;

    const tick = () => {
      const phrase = phrases[phraseIndex];

      if (!deleting) {
        charIndex += 1;
        setRoleText(phrase.slice(0, charIndex));

        if (charIndex === phrase.length) {
          deleting = true;
          timeoutId = window.setTimeout(tick, 1400);
          return;
        }

        timeoutId = window.setTimeout(tick, 56);
        return;
      }

      charIndex -= 1;
      setRoleText(phrase.slice(0, charIndex));

      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        timeoutId = window.setTimeout(tick, 240);
        return;
      }

      timeoutId = window.setTimeout(tick, 34);
    };

    setRoleText("");
    timeoutId = window.setTimeout(tick, 760);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [motionReady]);

  useEffect(() => {
    if (!motionReady) {
      return;
    }

    const lenis = new Lenis({
      duration: lowPowerMode ? 0.85 : 0.95,
      smoothWheel: true,
      touchMultiplier: 1.04
    });

    let frameId = 0;

    const onFrame = (time: number) => {
      lenis.raf(time);
      frameId = window.requestAnimationFrame(onFrame);
    };

    frameId = window.requestAnimationFrame(onFrame);

    return () => {
      window.cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, [lowPowerMode, motionReady]);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!visible) {
          return;
        }

        startTransition(() => {
          setActiveSection(visible.target.id);
        });
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.2, 0.35, 0.55]
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const scene = journeySceneRef.current;
    if (!scene) {
      return;
    }

    const total = portfolioContent.journey.stages.length;
    const progress = total <= 1 ? 1 : journeyIndex / (total - 1);
    scene.style.setProperty("--journey-progress", progress.toFixed(3));
  }, [journeyIndex]);

  useLayoutEffect(() => {
    if (!pageRef.current || !introDone) {
      return;
    }

    const ctx = gsap.context(() => {
      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            transformOrigin: "left center",
            scrollTrigger: {
              trigger: document.documentElement,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.6
            }
          }
        );
      }

      if (!lowPowerMode) {
        gsap.to("[data-orb='one']", {
          xPercent: -16,
          yPercent: 20,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 1
          }
        });

        gsap.to("[data-orb='two']", {
          xPercent: 14,
          yPercent: -18,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.2
          }
        });
      }

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 40, scale: 0.985 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true
            }
          }
        );
      });

      if (heroNameLockupRef.current) {
        gsap.fromTo(
          heroNameLockupRef.current,
          {
            autoAlpha: 0,
            y: 42,
            clipPath: "inset(0 0 28% 0)"
          },
          {
            autoAlpha: 1,
            y: 0,
            clipPath: "inset(0 0 0% 0)",
            duration: 1.1,
            delay: 0.06,
            ease: "power4.out"
          }
        );
      }

      if (heroSweepFxRef.current && !lowPowerMode && !prefersReducedMotion) {
        gsap.fromTo(
          heroSweepFxRef.current,
          {
            xPercent: -140,
            yPercent: -8,
            rotate: -10,
            autoAlpha: 0
          },
          {
            xPercent: 132,
            yPercent: 8,
            rotate: -6,
            autoAlpha: 1,
            duration: 1.35,
            ease: "power2.inOut",
            repeat: -1,
            repeatDelay: 1.55
          }
        );
      }

      gsap.utils.toArray<HTMLElement>(".section-intro").forEach((intro) => {
        const kicker = intro.querySelector<HTMLElement>(".section-kicker");
        const title = intro.querySelector<HTMLElement>(".section-title");
        const copy = intro.querySelector<HTMLElement>(".section-copy");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: intro,
            start: "top 86%",
            once: true
          }
        });

        if (kicker) {
          tl.fromTo(
            kicker,
            { autoAlpha: 0, x: -28 },
            { autoAlpha: 1, x: 0, duration: 0.55, ease: "power2.out" },
            0
          );
        }

        if (title) {
          tl.fromTo(
            title,
            {
              autoAlpha: 0,
              yPercent: 42,
              skewY: 5,
              letterSpacing: "0.18em"
            },
            {
              autoAlpha: 1,
              yPercent: 0,
              skewY: 0,
              letterSpacing: "0.08em",
              duration: 0.95,
              ease: "power4.out"
            },
            0.02
          );
        }

        if (copy) {
          tl.fromTo(
            copy,
            { autoAlpha: 0, y: 24 },
            { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" },
            0.18
          );
        }
      });

      gsap.utils.toArray<HTMLElement>("[data-counter]").forEach((element) => {
        const value = Number(element.dataset.counter ?? 0);
        const suffix = element.dataset.suffix ?? "";
        const counter = { value: 0 };

        gsap.to(counter, {
          value,
          duration: 1.35,
          ease: "power2.out",
          scrollTrigger: {
            trigger: element,
            start: "top 90%",
            once: true
          },
          onUpdate: () => {
            element.textContent = `${Math.round(counter.value)}${suffix}`;
          }
        });
      });

      if (heroFirstNameRef.current && !lowPowerMode) {
        gsap.to(heroFirstNameRef.current, {
          yPercent: -14,
          ease: "none",
          scrollTrigger: {
            trigger: "#home",
            start: "top top",
            end: "bottom top",
            scrub: 0.9
          }
        });
      }

      if (heroLastNameRef.current && !lowPowerMode) {
        gsap.to(heroLastNameRef.current, {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: "#home",
            start: "top top",
            end: "bottom top",
            scrub: 1
          }
        });
      }

      if (heroDetailsRef.current && !lowPowerMode) {
        gsap.to(heroDetailsRef.current, {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: "#home",
            start: "top top",
            end: "bottom top",
            scrub: 0.9
          }
        });
      }

      if (aboutMediaRef.current && !lowPowerMode) {
        gsap.to(aboutMediaRef.current, {
          yPercent: -7,
          ease: "none",
          scrollTrigger: {
            trigger: "#about",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.9
          }
        });
      }

      if (aboutMediaRef.current) {
        const portrait = aboutMediaRef.current.querySelector<HTMLElement>(".about-portrait");

        if (portrait) {
          gsap.fromTo(
            portrait,
            { scale: 1.08, autoAlpha: 0.78 },
            {
              scale: 1,
              autoAlpha: 1,
              duration: 1.1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: aboutMediaRef.current,
                start: "top 82%",
                once: true
              }
            }
          );
        }
      }

      if (!lowPowerMode) {
        gsap.utils.toArray<HTMLElement>(".portrait-logo-item").forEach((item, index) => {
          gsap.to(item, {
            xPercent: index % 3 === 0 ? 4 : -3,
            yPercent: index % 2 === 0 ? -8 : 8,
            rotate: index % 2 === 0 ? -2.2 : 2.2,
            duration: 2.8 + index * 0.18,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1
          });
        });
      }

      if (projectPreviewRef.current) {
        gsap.fromTo(
          projectPreviewRef.current,
          { autoAlpha: 0, y: 36 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: projectPreviewRef.current,
              start: "top 88%",
              once: true
            }
          }
        );
      }

      if (projectPreviewRef.current && !lowPowerMode) {
        gsap.to(projectPreviewRef.current, {
          yPercent: -4,
          ease: "none",
          scrollTrigger: {
            trigger: "#projects",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8
          }
        });
      }

      const contactDisplay = document.querySelector<HTMLElement>(".contact-display");

      if (contactDisplay) {
        gsap.fromTo(
          contactDisplay,
          {
            autoAlpha: 0,
            yPercent: 38,
            letterSpacing: "0.18em"
          },
          {
            autoAlpha: 1,
            yPercent: 0,
            letterSpacing: "0.08em",
            duration: 1,
            ease: "power4.out",
            scrollTrigger: {
              trigger: contactDisplay,
              start: "top 88%",
              once: true
            }
          }
        );
      }

      const media = gsap.matchMedia();

      media.add("(min-width: 1024px)", () => {
        projectRowsRef.current.forEach((row, index) => {
          if (!row) {
            return;
          }

          ScrollTrigger.create({
            trigger: row,
            start: "top center",
            end: "bottom center",
            onEnter: () => {
              startTransition(() => {
                setActiveProject(index);
              });
            },
            onEnterBack: () => {
              startTransition(() => {
                setActiveProject(index);
              });
            }
          });
        });

        if (journeySceneRef.current && !prefersReducedMotion) {
          const cards = journeyCardsRef.current.filter(Boolean) as HTMLElement[];

          cards.forEach((card, index) => {
            ScrollTrigger.create({
              trigger: card,
              start: "top 70%",
              end: "bottom 45%",
              onEnter: () => {
                startTransition(() => {
                  setJourneyIndex(index);
                });
              },
              onEnterBack: () => {
                startTransition(() => {
                  setJourneyIndex(index);
                });
              }
            });
          });
        }
      });

      return () => {
        media.revert();
      };
    }, pageRef);

    return () => {
      ctx.revert();
    };
  }, [introDone, lowPowerMode, prefersReducedMotion]);

  useEffect(() => {
    if (!motionReady || lowPowerMode || window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const heroScene = heroSceneRef.current;
    if (!heroScene) {
      return;
    }

    const animatedNodes = [
      { element: heroFirstNameRef.current, x: -20, y: -14 },
      { element: heroLastNameRef.current, x: 18, y: 12 },
      { element: heroDetailsRef.current, x: 12, y: 8 }
    ].map((item) => ({
      ...item,
      xTo: item.element
        ? gsap.quickTo(item.element, "x", {
            duration: 0.8,
            ease: "power3.out",
            overwrite: true
          })
        : null,
      yTo: item.element
        ? gsap.quickTo(item.element, "y", {
            duration: 0.8,
            ease: "power3.out",
            overwrite: true
          })
        : null
    }));

    const rotateXTo = gsap.quickTo(heroScene, "rotateX", {
      duration: 0.8,
      ease: "power3.out",
      overwrite: true
    });
    const rotateYTo = gsap.quickTo(heroScene, "rotateY", {
      duration: 0.8,
      ease: "power3.out",
      overwrite: true
    });

    const handleMove = (event: MouseEvent) => {
      const rect = heroScene.getBoundingClientRect();
      const normalizedX = (event.clientX - rect.left) / rect.width - 0.5;
      const normalizedY = (event.clientY - rect.top) / rect.height - 0.5;

      rotateXTo(normalizedY * -4);
      rotateYTo(normalizedX * 5);

      animatedNodes.forEach(({ x, y, xTo, yTo }) => {
        if (!xTo || !yTo) {
          return;
        }

        xTo(normalizedX * x);
        yTo(normalizedY * y);
      });
    };

    const handleLeave = () => {
      rotateXTo(0);
      rotateYTo(0);

      animatedNodes.forEach(({ xTo, yTo }) => {
        xTo?.(0);
        yTo?.(0);
      });
    };

    heroScene.addEventListener("mousemove", handleMove);
    heroScene.addEventListener("mouseleave", handleLeave);

    return () => {
      heroScene.removeEventListener("mousemove", handleMove);
      heroScene.removeEventListener("mouseleave", handleLeave);
    };
  }, [lowPowerMode, motionReady]);

  useLayoutEffect(() => {
    if (!motionReady || !projectPreviewRef.current) {
      return;
    }

    const previewCard =
      projectPreviewRef.current.querySelector<HTMLElement>(".project-preview-card");

    if (!previewCard) {
      return;
    }

    const animatedBits = [
      previewCard.querySelector<HTMLElement>(".project-preview-top"),
      previewCard.querySelector<HTMLElement>(".project-logo-row"),
      previewCard.querySelector<HTMLElement>("h3"),
      previewCard.querySelector<HTMLElement>(".project-preview-description"),
      previewCard.querySelector<HTMLElement>(".project-tags"),
      previewCard.querySelector<HTMLElement>(".project-preview-note"),
      previewCard.querySelector<HTMLElement>(".project-preview-action")
    ].filter(Boolean) as HTMLElement[];

    const tl = gsap.timeline({
      defaults: {
        ease: "power3.out"
      }
    });

    tl.fromTo(
      previewCard,
      {
        autoAlpha: 0.88,
        y: 20,
        clipPath: "inset(0 0 16% 0 round 1.6rem)"
      },
      {
        autoAlpha: 1,
        y: 0,
        clipPath: "inset(0 0 0% 0 round 1.6rem)",
        duration: 0.42
      }
    ).fromTo(
      animatedBits,
      {
        autoAlpha: 0,
        y: 22
      },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.56,
        stagger: 0.06
      },
      0.06
    );

    return () => {
      tl.kill();
    };
  }, [activeProject, motionReady]);

  function handleNavClick() {
    setMenuOpen(false);
  }

  return (
    <div className={`site-root ${lowPowerMode ? "is-low-power" : ""}`} ref={pageRef}>
      <CursorTrail active={introDone && !lowPowerMode} />
      <div className={`page-loader ${introDone ? "is-hidden" : ""}`}>
        <div className="page-loader-inner">
          <p className="loader-kicker">Spider Red Portfolio</p>
          <h1 className="loader-title">Amaan Mulani</h1>
          <p className="loader-copy">Loading scenes, motion, and portfolio content.</p>
        </div>
      </div>

      <div className={`page-cover ${introDone ? "is-hidden" : ""}`} />
      <div className="ambient-orb ambient-orb-one" data-orb="one" />
      <div className="ambient-orb ambient-orb-two" data-orb="two" />
      <div className="page-noise" />

      <div className="page-progress">
        <div className="page-progress-fill" ref={progressRef} />
      </div>

      <header className="site-header">
        <div className="shell header-shell">
          <a className="brand" href="#home" onClick={handleNavClick}>
            Amaan Mulani
          </a>
          <button
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            className="menu-toggle"
            data-cursor
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
          <nav className={`site-nav ${menuOpen ? "is-open" : ""}`}>
            {navItems.map((item) => (
              <Magnetic className="nav-magnetic" key={item.id} strength={0.18}>
                <a
                  className={`nav-link ${activeSection === item.id ? "is-active" : ""}`}
                  href={`#${item.id}`}
                  onClick={handleNavClick}
                >
                  {item.label}
                </a>
              </Magnetic>
            ))}
            <Magnetic strength={0.18}>
              <a
                className="button button-ghost header-resume"
                href={portfolioContent.hero.resumeHref}
                rel="noreferrer"
                target="_blank"
              >
                Resume
              </a>
            </Magnetic>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="shell hero-shell">
            <div className="hero-stage" ref={heroSceneRef}>
              <div className="hero-topline" data-reveal>
                <div className="hero-availability">
                  <span className="status-dot" />
                  <span>{portfolioContent.hero.availability}</span>
                </div>
                <span className="hero-year">{portfolioContent.hero.yearLabel}</span>
              </div>

              <div className="hero-grid">
                <div className="hero-title-block">
                  <p className="hero-eyebrow" data-reveal>
                    {portfolioContent.hero.eyebrow}
                  </p>
                  <div className="hero-name-lockup" ref={heroNameLockupRef}>
                    <h1
                      className="display-name display-name-primary"
                      data-text={displayFirstName}
                      ref={heroFirstNameRef}
                    >
                      {displayFirstName}
                    </h1>
                    <h1
                      className="display-name display-name-secondary"
                      data-text={displayLastName}
                      ref={heroLastNameRef}
                    >
                      {displayLastName}
                    </h1>
                    <div aria-hidden="true" className="hero-sweep-glow" ref={heroSweepFxRef} />
                    <div aria-hidden="true" className="hero-sweep-line" />
                  </div>
                  <p className="hero-role-line" data-reveal>
                    {roleText}
                    <span className="typing-cursor">_</span>
                  </p>
                </div>

                <div className="hero-details" ref={heroDetailsRef}>
                  <p className="hero-summary" data-reveal>
                    {portfolioContent.hero.intro}
                  </p>

                  <ul className="hero-points" data-reveal>
                    {portfolioContent.hero.bullets.map((bullet) => (
                      <li className="hero-point" key={bullet}>
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  <div className="hero-actions" data-reveal>
                    <Magnetic strength={0.2}>
                      <a className="button button-primary" href="#projects">
                        View projects
                      </a>
                    </Magnetic>
                    <Magnetic strength={0.2}>
                      <a
                        className="button button-secondary"
                        href={portfolioContent.hero.resumeHref}
                        rel="noreferrer"
                        target="_blank"
                      >
                        Open resume
                      </a>
                    </Magnetic>
                    <Magnetic strength={0.2}>
                      <a
                        className="button button-ghost"
                        download
                        href={portfolioContent.hero.resumeHref}
                      >
                        Download PDF
                      </a>
                    </Magnetic>
                  </div>

                  <div className="hero-card-grid">
                    <article className="hero-card" data-reveal>
                      <span className="mini-label">Resume snapshot</span>
                      <ul className="resume-list">
                        {portfolioContent.hero.resumeSummary.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </article>

                    <article className="hero-card" data-reveal>
                      <span className="mini-label">Connect</span>
                      <div className="hero-social-row">
                        {portfolioContent.contact.socials.map((social) => (
                          <Magnetic key={social.label} strength={0.18}>
                            <a
                              className="social-chip"
                              href={social.href}
                              rel="noreferrer"
                              target="_blank"
                            >
                              {social.label}
                            </a>
                          </Magnetic>
                        ))}
                      </div>
                      <p className="mini-copy">{portfolioContent.hero.role}</p>
                    </article>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="shell">
            <div className="section-intro">
              <p className="section-kicker">{portfolioContent.about.eyebrow}</p>
              <h2 className="section-title">{portfolioContent.about.title}</h2>
              <p className="section-copy">{portfolioContent.about.description}</p>
            </div>

            <div className="about-grid">
              <div className="about-visual-panel" data-reveal ref={aboutMediaRef}>
                <img
                  alt={portfolioContent.about.portraitAlt}
                  className="about-portrait"
                  decoding="async"
                  loading="lazy"
                  src={portfolioContent.about.portraitSrc}
                />
                <div className="portrait-logo-cluster" aria-hidden="true">
                  {featuredLogos.map((logo, index) => (
                    <div
                      className={`portrait-logo-item portrait-logo-item-${index + 1}`}
                      key={logo.label}
                    >
                      <LogoBadge label={logo.label} mark={logo.mark} size="sm" tone={logo.tone} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="about-content-panel">
                <p className="about-lead" data-reveal>
                  {portfolioContent.about.leadQuote}
                </p>

                <div className="fact-grid" data-reveal>
                  {portfolioContent.about.profileFacts.map((fact) => (
                    <article className="fact-card" key={fact.label}>
                      <span className="mini-label">{fact.label}</span>
                      <strong>{fact.value}</strong>
                    </article>
                  ))}
                </div>

                <div className="github-panel" data-reveal>
                  <div className="panel-title-row">
                    <h3>{portfolioContent.about.githubActivity.title}</h3>
                    <a
                      className="panel-link"
                      data-cursor
                      href={githubProfileHref}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {githubUsername}
                    </a>
                  </div>
                  <div className="github-calendar-wrap">
                    <GitHubCalendar
                      blockMargin={3}
                      blockRadius={3}
                      blockSize={10}
                      className="github-live-calendar"
                      colorScheme="dark"
                      errorMessage="Unable to load GitHub activity right now."
                      fontSize={11}
                      labels={{
                        months: portfolioContent.about.githubActivity.months,
                        weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
                      }}
                      showColorLegend={false}
                      showTotalCount={false}
                      showWeekdayLabels={["mon", "wed", "fri"]}
                      theme={{
                        dark: [
                          "#10210a",
                          "#2e5c1f",
                          "#4a8f25",
                          "#68cf2d",
                          "#caff00"
                        ]
                      }}
                      username={githubUsername}
                      year="last"
                    />
                  </div>
                </div>

                <div className="stack-panel" data-reveal>
                  <div className="panel-title-row">
                    <h3>Tech Stack</h3>
                  </div>
                  <div className="stack-cloud">
                    {portfolioContent.about.skills.map((skill) => (
                      <span className="stack-pill" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="stats-grid">
              {portfolioContent.about.stats.map((stat) => (
                <article className="stat-card" data-reveal key={stat.label}>
                  <strong
                    className="stat-value"
                    data-counter={stat.value}
                    data-suffix={stat.suffix ?? ""}
                  >
                    0
                  </strong>
                  <span className="stat-label">{stat.label}</span>
                </article>
              ))}
            </div>

            <div className="summary-grid">
              {portfolioContent.about.summaryCards.map((card) => (
                <article className="summary-card" data-reveal key={card.title}>
                  <span className="mini-label">Profile note</span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>

            <div className="capability-grid">
              {portfolioContent.about.capabilityCards.map((card) => (
                <article className="capability-card" data-reveal key={card.id}>
                  <span className="capability-kicker">{card.kicker}</span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="projects-section" id="projects">
          <div className="shell">
            <div className="section-intro">
              <p className="section-kicker">{portfolioContent.projects.eyebrow}</p>
              <h2 className="section-title">{portfolioContent.projects.title}</h2>
              <p className="section-copy">{portfolioContent.projects.description}</p>
            </div>

            <div className="project-showcase">
              <div className="project-list-column">
                {portfolioContent.projects.items.map((project, index) => (
                  <article
                    className={`project-row ${activeProject === index ? "is-active" : ""}`}
                    data-cursor
                    key={project.id}
                    onClick={() => setActiveProject(index)}
                    onFocus={() => setActiveProject(index)}
                    onMouseEnter={() => setActiveProject(index)}
                    ref={(element) => {
                      projectRowsRef.current[index] = element;
                    }}
                    tabIndex={0}
                  >
                    <span className="project-index">{project.indexLabel}</span>
                    <div className="project-row-copy">
                      <h3>{project.title}</h3>
                      <p>{project.category}</p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="project-preview-column">
                <div className="project-preview-sticky" ref={projectPreviewRef}>
                  <article className="project-preview-card">
                    <div className="project-preview-top">
                      <span className="project-preview-year">{activeProjectData.year}</span>
                      <span className="project-preview-badge">{activeProjectData.category}</span>
                    </div>
                    <div className="project-logo-row" aria-hidden="true">
                      {activeProjectLogos.map((logo) => (
                        <LogoBadge
                          key={`${activeProjectData.id}-${logo.label}`}
                          label={logo.label}
                          mark={logo.mark}
                          size="sm"
                          tone={logo.tone}
                        />
                      ))}
                    </div>
                    <h3>{activeProjectData.title}</h3>
                    <p className="project-preview-description">
                      {activeProjectData.description}
                    </p>
                    <div className="project-tags">
                      {activeProjectData.tags.map((tag) => (
                        <span className="stack-pill" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="project-preview-note">{activeProjectData.note}</p>
                    <div className="project-preview-action">
                      <Magnetic strength={0.18}>
                        <a
                          className="button button-secondary"
                          href={portfolioContent.hero.resumeHref}
                          rel="noreferrer"
                          target="_blank"
                        >
                          See resume project
                        </a>
                      </Magnetic>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="journey-section" id="journey">
          <div className="shell">
            <div className="section-intro">
              <p className="section-kicker">{portfolioContent.journey.eyebrow}</p>
              <h2 className="section-title">{portfolioContent.journey.title}</h2>
              <p className="section-copy">{portfolioContent.journey.description}</p>
            </div>

            <div className="journey-scene" ref={journeySceneRef}>
              <div className="journey-card-track">
                {portfolioContent.journey.stages.map((stage, index) => (
                  <article
                    className={`journey-card tone-${stage.badgeVariant} ${
                      journeyIndex === index ? "is-active" : ""
                    }`}
                    data-reveal
                    key={stage.id}
                    onClick={() => setJourneyIndex(index)}
                    ref={(element) => {
                      journeyCardsRef.current[index] = element;
                    }}
                  >
                    <div className="journey-card-top">
                      <span className="journey-id">{stage.id}</span>
                      <span className={`journey-badge badge-${stage.badgeVariant}`}>
                        {stage.status}
                      </span>
                    </div>
                    <h3>{stage.title}</h3>
                    <p className="journey-subtitle">{stage.subtitle}</p>
                    <div className="journey-divider" />
                    <p className="journey-description">{stage.description}</p>
                    <div className="journey-meta">
                      <span>{stage.period}</span>
                      {stage.accentLabel ? <span>{stage.accentLabel}</span> : null}
                    </div>
                  </article>
                ))}
              </div>

              <div className="journey-rail">
                <div className="journey-rail-base" />
                <div className="journey-rail-progress" />
                <div className="journey-rail-grid">
                  {portfolioContent.journey.stages.map((stage, index) => (
                    <div
                      className={`journey-stop ${journeyIndex === index ? "is-active" : ""}`}
                      key={stage.id}
                    >
                      <span className={`journey-stop-dot badge-${stage.badgeVariant}`} />
                      <span className="journey-stop-label">{stage.period}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="credentials-section">
          <div className="shell">
            <div className="section-intro section-intro-compact">
              <p className="section-kicker">Certificates and stack</p>
              <h2 className="section-title">Bootcamps, momentum, and continuous learning</h2>
            </div>
            <MarqueeStrip items={portfolioContent.journey.certificates} />
            <MarqueeStrip items={portfolioContent.marqueeItems} reversed />
            <div className="certificate-cloud" data-reveal>
              {portfolioContent.journey.certificates.map((certificate) => (
                <span className="certificate-pill" key={certificate}>
                  {certificate}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="shell contact-shell">
            <MarqueeStrip items={portfolioContent.marqueeItems} />

            <div className="contact-hero" data-reveal>
              <h2 className="contact-display">{portfolioContent.contact.leadTitle}</h2>
              <div className="contact-availability">
                <span className="status-dot" />
                <span>{portfolioContent.hero.availability}</span>
              </div>
            </div>

            <div className="contact-grid">
              <div className="contact-copy" data-reveal>
                <p className="section-kicker">{portfolioContent.contact.eyebrow}</p>
                <h3 className="contact-heading">{portfolioContent.contact.title}</h3>
                <p className="contact-description">{portfolioContent.contact.description}</p>

                <div className="contact-method-list">
                  {portfolioContent.contact.methods.map((method) => (
                    <Magnetic block key={method.label} strength={0.12}>
                      <a className="contact-method" href={method.href}>
                        <span className="mini-label">{method.label}</span>
                        <strong>{method.value}</strong>
                      </a>
                    </Magnetic>
                  ))}
                </div>

                <div className="social-card-grid">
                  {portfolioContent.contact.socialCards.map((social) => (
                    <Magnetic block key={social.label} strength={0.14}>
                      <a
                        className="social-card"
                        href={social.href}
                        rel="noreferrer"
                        target="_blank"
                      >
                        <span className="social-card-title">{social.label}</span>
                        <span className="social-card-handle">{social.handle}</span>
                      </a>
                    </Magnetic>
                  ))}
                </div>
              </div>

              <ContactForm email={emailMethod} />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-shell">
          <span>{currentYear} Amaan Mulani</span>
          <span>Built with React, GSAP, Lenis, and Vite</span>
          <span>{`${portfolioContent.footer.role} | ${portfolioContent.footer.location}`}</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
