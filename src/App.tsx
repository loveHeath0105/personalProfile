import { useEffect, useRef, useState } from "react";
import { ColorBends } from "@components/ColorBends";
import { GooeyNav } from "@components/GooeyNav";
import ProfileCard from "@components/ProfileCard";

const navItems = [
  { label: "Works", href: "#works" },
  { label: "Places", href: "#places" },
  { label: "People", href: "#people" },
  { label: "About", href: "#about" },
];

const profileFacts = [
  {
    label: "学校",
    labelEn: "EDUCATION",
    zh: "城市空间科学与数据方向背景，关注城市、空间、社会关系与数字系统之间的连接。",
    en: "An academic background in urban spatial science and data-driven city research, with attention to cities, space, social relations, and digital systems.",
  },
  {
    label: "兴趣",
    labelEn: "INTERESTS",
    zh: "音乐、摄影、旅行、城市观察、社交网络，以及那些尚未完成但值得保留的问题。",
    en: "Music, photography, travel, city observation, social networks, and unfinished questions worth keeping.",
  },
  {
    label: "从事工作",
    labelEn: "WORK",
    zh: "围绕 AI 产品、城市数据分析、可视化界面与实验性网页形态展开工作。",
    en: "Working across AI products, urban data analysis, visual interfaces, and experimental web experiences.",
  },
];

const workItems = [
  {
    id: "urban-memory",
    index: "01",
    title: "Urban Memory Interface",
    meta: "School Work",
    status: "Material pending",
    imageUrl: "/assets/heath-about-photo.jpg",
    href: "#urban-memory",
  },
  {
    id: "spatial-network",
    index: "02",
    title: "Spatial Network Study",
    meta: "Research Archive",
    status: "Image to be installed",
    imageUrl: "/assets/heath-mini-source.jpg",
    href: "#spatial-network",
  },
  {
    id: "data-atlas",
    index: "03",
    title: "Data Atlas Prototype",
    meta: "Interface Prototype",
    status: "Archive entry empty",
    imageUrl: "/assets/heath-profile.png",
    href: "#data-atlas",
  },
  {
    id: "city-observation",
    index: "04",
    title: "City Observation Log",
    meta: "Field Notes",
    status: "Preview unavailable",
    imageUrl: "/assets/zehao-profile.jpg",
    href: "#city-observation",
  },
];

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [aboutEntered, setAboutEntered] = useState(false);
  const aboutEnteredRef = useRef(false);

  useEffect(() => {
    const updateProgress = () => {
      const viewportHeight = window.innerHeight || 1;
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / viewportHeight)));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  useEffect(() => {
    aboutEnteredRef.current = aboutEntered;
  }, [aboutEntered]);

  useEffect(() => {
    let touchStartY = 0;
    let isReturning = false;
    let wheelAccumulator = 0;
    let wheelResetTimer: number | undefined;

    const returnToCard = () => {
      if (isReturning) return;
      isReturning = true;
      wheelAccumulator = 0;
      setAboutEntered(false);
      requestAnimationFrame(() => {
        document.getElementById("about")?.scrollIntoView({ block: "start" });
      });
      window.setTimeout(() => {
        isReturning = false;
      }, 700);
    };

    const isInsideAboutScene = () => {
      const worksSection = document.getElementById("works");
      return !worksSection || window.scrollY < worksSection.offsetTop - 80;
    };

    const handleWheel = (event: globalThis.WheelEvent) => {
      if (!aboutEnteredRef.current) return;
      if (!isInsideAboutScene()) return;
      if (event.deltaY >= 0) {
        wheelAccumulator = 0;
        return;
      }

      event.preventDefault();
      wheelAccumulator += Math.abs(event.deltaY);
      if (wheelResetTimer) window.clearTimeout(wheelResetTimer);
      wheelResetTimer = window.setTimeout(() => {
        wheelAccumulator = 0;
      }, 180);

      if (wheelAccumulator >= 4 || Math.abs(event.deltaY) >= 12) {
        returnToCard();
      }
    };

    const handleTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0]?.clientY ?? 0;
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (!aboutEnteredRef.current) return;
      if (!isInsideAboutScene()) return;
      const currentY = event.touches[0]?.clientY ?? touchStartY;
      if (currentY - touchStartY <= 10) return;
      event.preventDefault();
      returnToCard();
    };

    window.addEventListener("wheel", handleWheel, { passive: false, capture: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true, capture: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: false, capture: true });

    return () => {
      window.removeEventListener("wheel", handleWheel, { capture: true });
      window.removeEventListener("touchstart", handleTouchStart, { capture: true });
      window.removeEventListener("touchmove", handleTouchMove, { capture: true });
      if (wheelResetTimer) window.clearTimeout(wheelResetTimer);
    };
  }, []);

  const heroOpacity = Math.max(0, 1 - scrollProgress * 1.35);
  const heroTransform = `translate3d(0, ${scrollProgress * -7}vh, 0)`;
  const dynamicBgOpacity = Math.max(0, 1 - scrollProgress * 1.1);
  const staticBgOpacity = Math.min(1, scrollProgress * 1.1);

  return (
    <main className="min-h-[300vh] overflow-x-hidden bg-archive text-primary selection:bg-primary selection:text-black">
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{ opacity: dynamicBgOpacity }}
      >
        <ColorBends
          color="#A855F7"
          speed={0.2}
          frequency={1.0}
          noise={0.15}
          bandWidth={0.14}
          rotation={90}
          fadeTop={0.75}
          iterations={1}
          intensity={1.3}
          className="absolute inset-0 h-screen w-screen"
        />
      </div>
      <div
        className="pointer-events-none fixed inset-0 static-color-bends"
        style={{ opacity: staticBgOpacity }}
      />
      <div className="pointer-events-none fixed inset-0 texture" />
      <div className="pointer-events-none fixed inset-0 ambient" />

      <section className="sticky top-0 z-10 flex h-screen flex-col px-5 py-5 sm:px-8 lg:px-12">
        <div
          className="flex h-full flex-col"
          style={{
            opacity: heroOpacity,
            transform: heroTransform,
            transition: "opacity 120ms linear, transform 120ms linear",
          }}
        >
          <header className="flex justify-end">
            <GooeyNav
              items={navItems}
              particleCount={12}
              particleDistances={[54, 8]}
              particleR={72}
              initialActiveIndex={0}
              animationTime={520}
              timeVariance={220}
              colors={[1, 2, 2, 3, 1, 4]}
            />
          </header>

          <div className="flex flex-1 items-center py-12 lg:py-0">
            <div className="max-w-5xl">
              <h1 className="max-w-[11ch] text-[clamp(4rem,12vw,10.6rem)] font-light uppercase leading-[0.82] tracking-normal text-primary">
                The archive
                <br />
                waits for
                <br />
                its image.
              </h1>

              <p className="mt-8 max-w-xl text-sm leading-7 tracking-[0.03em] text-secondary sm:text-base">
                A quiet entrance for works, photographs, social traces, music,
                cities, and unfinished forms.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="about"
        className="about-section relative z-10 min-h-screen px-5 py-24 sm:px-8 lg:px-12"
        aria-label="Profile"
      >
        <div
          className={`about-card-scene ${aboutEntered ? "about-card-scene--hidden" : ""}`}
          aria-hidden={aboutEntered}
        >
          <ProfileCard
            avatarUrl="/assets/heath-profile.png"
            miniAvatarUrl="/assets/heath-mini-avatar.jpg"
            iconUrl="/assets/profile-card-watermark.svg"
            name="Heath Lu"
            title="Urban Data / AI"
            handle="Heath"
            status="Guangzhou"
            contactText="About"
            showUserInfo
            enableTilt
            behindGlowEnabled
            innerGradient="linear-gradient(145deg, rgba(32, 20, 42, 0.92) 0%, rgba(168, 85, 247, 0.24) 100%)"
            onContactClick={() => setAboutEntered(true)}
          />
        </div>

        <div
          className={`about-info-scene ${aboutEntered ? "about-info-scene--visible" : ""}`}
        >
          <div className="about-photo-panel">
            <img src="/assets/heath-about-photo.jpg" alt="Heath Lu in London" />
          </div>

          <div className="about-glass-bubble">
            <p className="about-kicker">PERSONAL BACKGROUND</p>
            <h2>Heath Lu</h2>
            <div className="about-facts">
              {profileFacts.map((fact) => (
                <section key={fact.label} className="about-fact">
                  <div className="about-fact-label">
                    <span>{fact.label}</span>
                    <small>{fact.labelEn}</small>
                  </div>
                  <div className="about-fact-copy">
                    <p lang="zh-CN">{fact.zh}</p>
                    <p lang="en">{fact.en}</p>
                  </div>
                </section>
              ))}
            </div>
          </div>

          <button
            className="about-scroll-cue"
            type="button"
            aria-label="View works"
            onClick={() => document.getElementById("works")?.scrollIntoView({ behavior: "smooth" })}
          >
            <span />
          </button>
        </div>
      </section>

      <section
        id="works"
        className="works-section relative z-10 min-h-screen px-5 py-24 sm:px-8 lg:px-12"
        aria-label="Works"
      >
        <div className="works-shell">
          <div className="works-heading">
            <p>SELECTED SCHOOL WORKS</p>
            <h2>Works</h2>
          </div>

          <div className="works-cards" aria-label="School works archive">
            {workItems.map((work) => (
              <a
                key={work.id}
                className="work-card"
                href={work.href}
                aria-label={`Open ${work.title}`}
              >
                <span className="work-card-image">
                  <img src={work.imageUrl} alt="" loading="lazy" />
                  <span className="work-card-index">{work.index}</span>
                </span>
                <span className="work-card-body">
                  <span className="work-card-title">{work.title}</span>
                  <span className="work-card-meta">{work.meta}</span>
                  <span className="work-card-status">{work.status}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
