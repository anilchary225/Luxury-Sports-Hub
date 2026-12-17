import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import SEO from "@/components/SEO";
import FAQSection, { FAQItem } from "@/components/FAQSection";
import VideoHighlights from "@/components/VideoHighlights";

/**
 * Lightweight animated number counter.
 *
 * Replaces GSAP + ScrollTrigger for the homepage statistics.
 * The animation starts only when the number enters the viewport.
 */
const AnimatedCounter = ({
  target,
  duration = 2000,
  className = "",
}: {
  target: number;
  duration?: number;
  className?: string;
}) => {
  const elementRef = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) return;

    let animationFrameId: number;
    let hasStarted = false;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const animateCounter = () => {
      if (prefersReducedMotion) {
        setValue(target);
        return;
      }

      const startTime = performance.now();

      const update = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease-out curve
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        const nextValue = Math.round(target * easedProgress);

        setValue(nextValue);

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(update);
        } else {
          setValue(target);
        }
      };

      animationFrameId = requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (entry.isIntersecting && !hasStarted) {
          hasStarted = true;
          animateCounter();
          observer.disconnect();
        }
      },
      {
        rootMargin: "0px 0px -15% 0px",
        threshold: 0,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, [target, duration]);

  return (
    <span ref={elementRef} className={className}>
      {value}
    </span>
  );
};

const SPORTS_OVERVIEW = [
  {
    id: "cricket",
    title: "Cricket",
    img: "/images/home-sport-cricket.webp",
    heroImage: "/images/home-sport-cricket-gold.webp",
    heroAlt: "Cricket batter in a gold-lit action pose",
  },
  {
    id: "pickleball",
    title: "Pickleball",
    img: "/images/home-sport-pickleball.webp",
    heroImage: "/images/home-sport-pickleball-gold.webp",
    heroAlt: "Pickleball player reaching for the ball",
  },
  {
    id: "volleyball",
    title: "Volleyball",
    img: "/images/home-sport-volleyball.webp",
    heroImage: "/images/home-sport-volleyball-gold.webp",
    heroAlt: "Volleyball player jumping for a spike",
  },
  {
    id: "chess",
    title: "Chess",
    img: "/images/home-sport-chess.webp",
    heroImage: "/images/home-sport-chess-gold.webp",
    heroAlt: "Chess player studying the board",
  },
  {
    id: "zumba",
    title: "Zumba",
    img: "/images/home-sport-zumba.webp",
    heroImage: "/images/home-sport-zumba-gold.webp",
    heroAlt: "Dancer moving in a Zumba pose",
  },
  {
    id: "table-tennis",
    title: "Table Tennis",
    img: "/images/home-sport-table-tennis.webp",
    heroImage: "/images/home-sport-table-tennis-gold.webp",
    heroAlt: "Table tennis player returning a shot",
  },
  {
    id: "foosball",
    title: "Foosball",
    img: "/images/home-sport-foosball.webp",
    heroImage: "/images/home-sport-foosball-gold.webp",
    heroAlt: "Player controlling a foosball table",
  },
  {
    id: "carrom",
    title: "Carrom",
    img: "/images/home-sport-carrom.webp",
    heroImage: "/images/home-sport-carrom-gold.webp",
    heroAlt: "Carrom player lining up a shot",
  },
  {
    id: "air-hockey",
    title: "Air Hockey",
    img: "/images/home-sport-air-hockey.webp",
    heroImage: "/images/home-sport-air-hockey-gold.webp",
    heroAlt: "Air hockey table in the arcade",
  },
  {
    id: "vr-cricket",
    title: "VR Cricket",
    img: "/images/home-sport-vr-cricket.webp",
    heroImage: "/images/home-sport-vr-cricket-gold.webp",
    heroAlt: "VR cricket player swinging a bat",
  },
  {
    id: "badminton-outdoor",
    title: "Badminton",
    img: "/images/home-sport-badminton.webp",
    heroImage: "/images/home-sport-badminton-gold.webp",
    heroAlt: "Badminton player jumping to hit the shuttlecock",
  },
];

const SPORT_SLUGS: Record<string, string> = {
  cricket: "box-cricket-near-me-miyapur",
  pickleball: "pickleball-court-near-me-miyapur",
  volleyball: "volleyball-court-near-me-miyapur",
  chess: "chess-club-near-me-miyapur",
  zumba: "zumba-studio-near-me",
  "table-tennis": "table-tennis-court-near-me-miyapur",
  foosball: "foosball-near-me-miyapur",
  carrom: "indoor-games-near-me-miyapur",
  "air-hockey": "air-hockey-table-near-me-miyapur",
  "vr-cricket": "vr-cricket-game-near-me-miyapur",
  "badminton-outdoor": "badminton-court-near-me-miyapur",
};

const WHY_FEATURES = [
  "World-class multi-sport infrastructure under one roof",
  "Certified coaches with national & international experience",
  "Structured programs from beginner to competitive level",
  "Science-backed strength & conditioning programs",
  "Video analysis & biomechanical feedback",
  "Mental performance & sports psychology coaching",
  "Flexible batch timings: morning, afternoon & evening",
  "Perfect for tier-1 schools & colleges in Hyderabad",
];

const TESTIMONIALS = [
  {
    text: "Had a really good experience at Zenith Sports Arena near Miyapur Metro Station. We visited this place around 3 to 4 times along with my children and their friends, and every visit has been a pleasant experience. All of us are genuinely satisfied with the facilities, staff behavior, and the overall atmosphere of the arena. The arena offers multiple sports facilities including a big indoor cricket setup, cricket nets, volleyball courts, and pickleball courts. It is a great place for kids, families, friends, and even corporate groups. The quality of the cricket nets, mats, boundaries, and overall safety arrangements is clearly noticeable. Highly recommended for anyone looking for a safe, clean, and quality sports environment with supportive staff and excellent facilities.",
    author: "Prajesh Dasari",
    role: "Regular Visitor",
  },
  {
    text: "Before joining Ignite Summer Camp, I didn't know how to play pickleball or many other games. After joining, I learned many rules and developed new skills. The coaches trained us really well, and I enjoyed every moment. Thanks to Ignite!",
    author: "Avani",
    role: "Ignite Summer Camp Student",
  },
];

const HOME_FAQS: FAQItem[] = [
  {
    q: "What sports are available at Zenithh Sports Arena?",
    a: "Zenithh Sports Arena offers cricket, pickleball, volleyball, chess, Zumba, table tennis, foosball, carrom, air hockey, VR cricket, and badminton.",
  },
  {
    q: "Where is Zenithh Sports Arena located?",
    a: "Zenithh Sports Arena is near Miyapur Metro Station in Hyderabad, Telangana.",
  },
  {
    q: "Does Zenithh offer cricket coaching?",
    a: "Yes. Zenithh offers structured cricket coaching and professional practice facilities through its sports programs and MSK Prasad International Cricket Academy collaboration.",
  },
  {
    q: "Can I book courts and sports facilities at Zenithh?",
    a: "Yes. Visitors can enquire about trial sessions, coaching programs, and facility bookings through the Zenithh registration and contact options.",
  },
  {
    q: "What are Zenithh Sports Arena's operating hours?",
    a: "Current operating hours are 7:00 AM to 10:00 AM and 5:00 PM to 8:00 PM, subject to seasonal changes.",
  },
];

export default function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isLoading, setIsLoading] = useState(() => !sessionStorage.getItem("zenithh-intro-seen"));
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(() => {
      sessionStorage.setItem("zenithh-intro-seen", "1");
      setIsLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) =>
        prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--bg-primary)]">
        <div className="relative">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "200px" }}
            transition={{
              duration: 1,
              ease: "easeInOut",
            }}
            className="h-[1px] bg-[var(--color-gold-primary)] mb-4"
          />

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[var(--color-gold-primary)] text-2xl font-black tracking-[0.5em] uppercase text-center"
          >
            ZENITHH
          </motion.h1>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEO
        title="Zenithh Sports Arena | Sports & Fitness Near Miyapur"
        description="Zenithh Sports Arena in Hyderabad offers cricket, pickleball, volleyball, badminton, table tennis, fitness and sports coaching near Miyapur."
        keywords="sports arena Miyapur, cricket turf Miyapur, pickleball Miyapur, badminton Miyapur, sports academy Hyderabad"
        canonical="https://www.zenithh.com/"
      />

      <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] selection:bg-primary selection:text-[var(--text-inverse)]">

        {/* ═══ HERO ═══ */}

        <section
          id="home"
          className="hero-section relative w-full overflow-hidden bg-[var(--bg-primary)]"
        >
          <div aria-hidden="true" className="sports-marquee-viewport w-full overflow-hidden">
            <div className="sports-marquee-track flex w-max">
              {[0, 1].map((copy) => (
                <div key={copy} className="sports-marquee-group flex shrink-0">
                  {SPORTS_OVERVIEW.filter((sport) => sport.id !== "air-hockey").map((sport, i) => (
                    <div key={`${copy}-${sport.id}`} className="sports-marquee-panel relative h-[30svh] min-h-0 w-auto aspect-[9/16] shrink-0 overflow-hidden md:h-[34svh] md:min-h-[220px] md:max-h-[420px]">
                      <img
                        src={sport.heroImage}
                        alt=""
                        loading={copy === 0 && i < 4 ? "eager" : "lazy"}
                        decoding="async"
                        className="sports-athlete-image absolute left-1/2 top-1/2 z-[1] h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 object-contain"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="container mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center px-5 py-3 text-center sm:py-4 md:px-10 md:py-5 lg:px-16">
              <span className="hero-eyebrow hero-animate-in mb-3 inline-flex rounded-full bg-[var(--bg-secondary)] px-5 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--text-primary)] sm:mb-4 sm:text-xs sm:tracking-[0.28em]">
                ZENITHH SPORTS ARENA · MIYAPUR, HYDERABAD
              </span>

              <div className="hero-heading-animate mb-3 w-full sm:mb-4">
                <h1 className="hero-heading text-[clamp(1.125rem,4.8vw,3.75rem)] font-black uppercase leading-[1.22] tracking-[0.01em] text-[var(--text-primary)] sm:leading-[1.06]">
                  <span className="block sm:inline">Play more.</span>{" "}<span className="block sm:inline italic text-[var(--color-gold-primary)]">Play better.</span>
                </h1>
              </div>

              <p className="hero-desc hero-subtitle hero-description-animate mb-4 max-w-[720px] text-sm font-light leading-relaxed text-[var(--text-muted)] sm:mb-5 md:mb-6 sm:text-base md:text-lg">
                Your place for great games, expert coaching, and time well spent. Explore 11 sports and activities at one welcoming arena.
              </p>

              <div className="hero-buttons hero-buttons-animate mb-4 flex flex-col items-stretch justify-center gap-3 sm:mb-5 sm:flex-row sm:items-center sm:gap-4">
                <Link to="/contact" className="btn-primary justify-center text-center">
                  BOOK A TRIAL SESSION
                </Link>
                <Link to="/sports" className="btn-secondary justify-center text-center">
                  EXPLORE SPORTS
                </Link>
              </div>

              <p className="text-xs font-medium tracking-wide text-[var(--text-muted)] sm:text-sm">
                11 SPORTS <span className="mx-2 text-[var(--color-gold-primary)]">·</span> 15 EXPERT COACHES <span className="mx-2 text-[var(--color-gold-primary)]">·</span> 500+ ATHLETES
              </p>
          </div>
        </section>

        {/* ═══ MSK ACADEMY FEATURED ═══ */}

        <section className="py-24 bg-[var(--bg-secondary)] relative overflow-hidden border-b border-[var(--border-light)]">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 1,
              }}
              viewport={{
                once: true,
              }}
              className="flex flex-col lg:flex-row items-center gap-16 border border-[var(--color-gold-primary)]/20 p-6 md:p-12 bg-[var(--bg-card)] backdrop-blur-sm"
            >
              <div className="w-full lg:w-3/5">
                <span className="text-[var(--color-gold-primary)] font-black tracking-[0.4em] uppercase text-xs mb-6 block">
                  Premium Collaboration
                </span>

                <h2 className="text-3xl md:text-5xl font-black uppercase text-[var(--text-primary)] mb-6 leading-tight">
                  MSK PRASAD’S
                  <br />
                  <span className="text-[var(--color-gold-primary)] italic text-2xl md:text-4xl">
                    INTERNATIONAL CRICKET ACADEMY
                  </span>
                </h2>

                <p className="text-[var(--text-muted)] text-lg md:text-xl font-light leading-relaxed mb-10 max-w-2xl">
                  Delivering elite cricket coaching through expert
                  knowledge, structured training, and world-class
                  facilities in collaboration with Zenithh Sports Arena.
                </p>

                <Link
                  to="/msk-prasad-international-cricket-academy"
                  className="group inline-flex items-center gap-4 text-[var(--color-gold-primary)] font-black uppercase tracking-widest text-sm py-4 px-8 border border-[var(--color-gold-primary)] hover:bg-[var(--color-gold-primary)] hover:text-black transition-all"
                >
                  Explore MSK Academy
                  <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>

              <div className="w-full lg:w-2/5">
                <div className="premium-image-hover aspect-video md:aspect-[4/3] border border-[var(--color-gold-primary)]/30">
                  <img
                    loading="lazy"
                    decoding="async"
                    src="/images/msk_cricket_academy.webp"
                    alt="MSK Cricket Academy"
                    width="800"
                    height="600"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <VideoHighlights
          eyebrow="Inside Zenithh"
          title="The Arena in Action"
          videos={[
            { src: "/videos/cricket-boys-1.webm", title: "Cricket Training", poster: "/images/cricket-1.webp" },
            { src: "/videos/volleyball-boys.webm", title: "Volleyball Rally", poster: "/images/volley-ball-1.webp" },
            { src: "/videos/handball-2.webm", title: "Handball in Motion", poster: "/images/handball-2.webp" },
          ]}
        />

        {/* ═══ SPORTS GRID ═══ */}

        <section
          id="sports"
          className="sports-section py-32 bg-[var(--bg-primary)] relative overflow-hidden"
        >
          <div className="container mx-auto px-6 relative z-10">
            <div className="text-center mb-24">
              <h2 className="text-3xl md:text-5xl font-black uppercase text-[var(--text-primary)] mb-4">
                SELECT{" "}
                <span className="text-[var(--color-gold-primary)] italic">
                  YOUR ARENA
                </span>
              </h2>

              <div className="section-title-line h-[1px] bg-linear-to-r from-transparent via-[var(--color-gold-primary)] to-transparent w-48 mx-auto mb-8" />

              <p className="text-[var(--text-muted)] max-w-2xl mx-auto text-lg font-light leading-relaxed">
                Choose a game and explore the courts, coaching, and activities available at Zenithh.
              </p>
            </div>

            <div className="sports-grid-wrapper">
              {SPORTS_OVERVIEW.map((sport, i) => (
                <motion.div
                  key={sport.id}
                  initial={reduceMotion ? false : { opacity: 0, x: i % 2 === 0 ? -42 : 42 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: reduceMotion ? 0 : 1.25,
                    delay: reduceMotion ? 0 : i * 0.28,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Link
                    to={`/sports/${SPORT_SLUGS[sport.id]}`}
                    className={`sport-card group ${i % 2 === 1 ? "sport-card-reverse" : ""}`}
                  >
                    <div className="sport-card-heading">
                      <span className="sport-card-name">{sport.title}</span>
                    </div>
                    <div className="sport-card-image">
                      <img
                        src={sport.img}
                        alt={sport.title + " at Zenithh Sports Arena"}
                        loading="lazy"
                        decoding="async"
                        width="640"
                        height="480"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "/images/gallery-hero.webp";
                        }}
                      />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-20">
              <Link to="/sports" className="btn-secondary">
                VIEW FULL ACADEMY
              </Link>
            </div>
          </div>
        </section>

        {/* ═══ STATS BAR ═══ */}

        <section className="stats-bar relative z-10 border-y border-[var(--border-medium)] bg-[var(--bg-secondary)] py-12 md:py-16">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 md:flex md:flex-row md:flex-wrap md:justify-center lg:flex-nowrap items-center gap-y-10 gap-x-6 md:gap-10 lg:gap-8 xl:gap-12 max-w-4xl lg:max-w-6xl mx-auto">

              {/* Disciplines */}

              <div className="stat-item text-center shrink-0">
                <AnimatedCounter
                  target={11}
                  className="stat-number text-4xl sm:text-5xl md:text-7xl font-black text-[var(--color-gold-primary)] mb-2 block"
                />

                <span className="stat-label text-[10px] md:text-xs text-[var(--text-muted)] font-bold uppercase tracking-[0.25em] block whitespace-nowrap">
                  Sports Disciplines
                </span>
              </div>

              <div className="hidden md:block w-[1px] h-16 bg-[var(--bg-inverse)]/10 shrink-0" />

              {/* Athletes */}

              <div className="stat-item text-center shrink-0">
                <div className="flex items-end justify-center mb-2">
                  <AnimatedCounter
                    target={500}
                    className="stat-number text-4xl sm:text-5xl md:text-7xl font-black text-[var(--color-gold-primary)]"
                  />

                  <span className="text-2xl sm:text-3xl md:text-4xl font-black text-[var(--color-gold-primary)] mb-1 ml-1">
                    +
                  </span>
                </div>

                <span className="stat-label text-[10px] md:text-xs text-[var(--text-muted)] font-bold uppercase tracking-[0.25em] block whitespace-nowrap">
                  Active Athletes
                </span>
              </div>

              <div className="hidden md:block w-[1px] h-16 bg-[var(--bg-inverse)]/10 shrink-0" />

              {/* Coaches */}

              <div className="stat-item text-center shrink-0">
                <AnimatedCounter
                  target={15}
                  className="stat-number text-4xl sm:text-5xl md:text-7xl font-black text-[var(--color-gold-primary)] mb-2 block"
                />

                <span className="stat-label text-[10px] md:text-xs text-[var(--text-muted)] font-bold uppercase tracking-[0.25em] block whitespace-nowrap">
                  Expert Coaches
                </span>
              </div>

              <div className="hidden md:block w-[1px] h-16 bg-[var(--bg-inverse)]/10 shrink-0" />

              {/* Facilities */}

              <div className="stat-item text-center shrink-0">
                <AnimatedCounter
                  target={1}
                  className="stat-number text-4xl sm:text-5xl md:text-7xl font-black text-[var(--color-gold-primary)] mb-2 block"
                />

                <span className="stat-label text-[10px] md:text-xs text-[var(--text-muted)] font-bold uppercase tracking-[0.25em] block whitespace-nowrap">
                  World-Class Facility
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ HIGH PERFORMANCE SHOWCASE ═══ */}

        <section className="py-24 bg-[var(--bg-secondary)] relative overflow-hidden border-b border-[var(--border-light)]">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <span className="text-[var(--color-gold-primary)] font-black tracking-[0.4em] uppercase text-xs mb-4 block">
                Our Training Ecosystem
              </span>

              <h2 className="text-3xl md:text-5xl font-black uppercase text-[var(--text-primary)] leading-[1.3]">
                HIGH-PERFORMANCE{" "}
                <span className="text-[var(--color-gold-primary)] italic">
                  SPORTS PROGRAMS
                </span>
              </h2>

              <div className="section-title-line h-[1px] bg-linear-to-r from-transparent via-[var(--color-gold-primary)] to-transparent w-48 mx-auto mt-6" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

              <div className="p-8 bg-[var(--bg-card)] border border-[var(--border-light)] hover:border-[var(--color-gold-primary)]/40 transition-all duration-300 rounded-lg">
                <span className="text-4xl mb-6 block">
                  🏏
                </span>

                <h3 className="text-lg font-black uppercase tracking-wider text-[var(--text-primary)] mb-4">
                  Elite Youth Academy Coaching
                </h3>

                <p className="text-[var(--text-muted)] text-sm font-light leading-relaxed">
                  Our flagship youth developmental sports programs are
                  structured to take athletes from beginner level to
                  competitive state and national levels. With specialized,
                  international-standard coaching curriculums for Cricket,
                  Volleyball, and Chess, we prioritize motor-skill
                  advancement, physical conditioning, and structural
                  discipline.
                </p>
              </div>

              <div className="p-8 bg-[var(--bg-card)] border border-[var(--border-light)] hover:border-[var(--color-gold-primary)]/40 transition-all duration-300 rounded-lg">
                <span className="text-4xl mb-6 block">
                  🏸
                </span>

                <h3 className="text-lg font-black uppercase tracking-wider text-[var(--text-primary)] mb-4">
                  Professional Multi-Sport Facilities
                </h3>

                <p className="text-[var(--text-muted)] text-sm font-light leading-relaxed">
                  Enjoy premium sports bookings at Miyapur's best-equipped
                  arena. Featuring high-grade indoor cricket nets,
                  professional pickleball courts with premium synthetic
                  mats, tournament-standard volleyball courts, and leisure
                  zones for table tennis, carrom, and air hockey. Perfect
                  for daily practice and corporate sports leagues.
                </p>
              </div>

              <div className="p-8 bg-[var(--bg-card)] border border-[var(--border-light)] hover:border-[var(--color-gold-primary)]/40 transition-all duration-300 rounded-lg">
                <span className="text-4xl mb-6 block">
                  🏢
                </span>

                <h3 className="text-lg font-black uppercase tracking-wider text-[var(--text-primary)] mb-4">
                  Corporate Sports & Event Hosting
                </h3>

                <p className="text-[var(--text-muted)] text-sm font-light leading-relaxed">
                  We organize comprehensive corporate sports tournaments,
                  high-performance coaching camps, and community
                  tournaments. Partner with us to customize packages for
                  corporate leagues, school sports events, facility tours,
                  and weekend high-intensity workout and sports training
                  sessions.
                </p>
                <Link
                  to="/events"
                  className="inline-flex items-center text-[var(--color-gold-primary)] text-xs font-black uppercase tracking-widest hover:translate-x-1 transition-transform"
                >
                  Explore Events →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ WHY ZENITHH ═══ */}

        <section
          id="about"
          className="py-20 bg-[var(--bg-primary)] overflow-hidden"
        >
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row gap-20 items-center">

              {/* CONTENT LEFT */}

              <div className="w-full lg:w-3/5 order-2 lg:order-1">
                <span className="text-[var(--color-gold-primary)] font-bold tracking-[0.5em] uppercase text-xs block mb-4">
                  WHY ZENITHH
                </span>

                <h2 className="text-3xl md:text-5xl font-black uppercase leading-[1.2] text-[var(--text-primary)] tracking-widest mb-6">
                  WHERE{" "}
                  <span className="text-[var(--color-gold-primary)] italic tracking-widest">
                    LIMITS END,
                  </span>
                  <br className="hidden md:block" /> CHAMPIONS BEGIN
                </h2>

                <div className="section-title-line h-[1px] bg-linear-to-r from-[var(--color-gold-primary)] to-transparent w-48 mb-6" />

                <p className="text-[var(--text-muted)] text-lg leading-relaxed mb-10 font-light max-w-xl">
                  Zenithh Sports Arena is Hyderabad's most comprehensive
                  multi-sport training facility - built for tier-1 schools,
                  colleges, and serious athletes who demand world-class
                  infrastructure.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-6 mb-12">
                  {WHY_FEATURES.map((feat, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-4 group"
                    >
                      <div className="w-6 h-6 rounded-full bg-[var(--color-gold-primary)]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--color-gold-primary)] transition-colors duration-500">
                        <CheckCircle className="w-3.5 h-3.5 text-[var(--color-gold-primary)] group-hover:text-black transition-colors" />
                      </div>

                      <span className="text-[var(--text-muted)] text-[13px] font-bold uppercase tracking-widest group-hover:text-[var(--text-primary)] transition-colors">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-6">
                  <Link
                    to="/about"
                    className="btn-primary"
                  >
                    ABOUT ARENA
                  </Link>

                  <Link
                    to="/facilities"
                    className="btn-secondary"
                  >
                    VIEW FACILITIES
                  </Link>
                </div>
              </div>

              {/* IMAGE RIGHT */}

              <div className="w-full lg:w-2/5 order-1 lg:order-2 relative group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[var(--border-medium)] bg-[var(--bg-card)]">
                  <img
                    src="/images/about-arena.webp"
                    alt="Zenithh Sports Arena Facilities"
                    loading="lazy"
                    decoding="async"
                    width="800"
                    height="1000"
                    className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700 hover:scale-105"
                  />

                  {/* Minimalist accents */}

                  <div className="absolute top-2 left-2 w-12 h-12 border-t border-l border-[var(--color-gold-primary)] opacity-40" />

                  <div className="absolute bottom-2 right-2 w-12 h-12 border-b border-r border-[var(--color-gold-primary)] opacity-40" />
                </div>

                {/* Floating Background Ornament */}

                <div className="absolute -top-10 -right-10 w-40 h-40 bg-[var(--color-gold-primary)]/5 -z-10 rounded-full blur-3xl" />
              </div>
            </div>
          </div>
        </section>

        {/* ═══ TESTIMONIALS ═══ */}

        <section className="py-16 sm:py-24 md:py-32 bg-[var(--bg-secondary)] relative overflow-hidden border-y border-[var(--border-light)]">
          <div className="container mx-auto px-4 sm:px-6 relative z-10">
            <div className="max-w-5xl mx-auto text-center">

              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black uppercase leading-[1.4] mb-10 sm:mb-16 md:mb-20 text-[var(--text-primary)] tracking-[0.1em] sm:tracking-[0.2em]">
                WHAT OUR
                <br />
                <span className="text-[var(--color-gold-primary)] italic">
                  COMMUNITY SAYS
                </span>
              </h2>

              <div className="relative min-h-[400px] sm:min-h-[350px] md:min-h-[300px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTestimonial}
                    initial={{
                      opacity: 0,
                      y: 20,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                      y: -20,
                    }}
                    transition={{
                      duration: 0.6,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="absolute inset-0 flex flex-col items-center overflow-y-auto"
                  >
                    <div className="flex-1 flex items-start justify-center">
                      <p className="text-sm sm:text-lg md:text-xl lg:text-2xl font-light italic leading-relaxed sm:leading-relaxed mb-8 sm:mb-12 text-[var(--text-primary)] max-w-4xl px-2">
                        "{TESTIMONIALS[activeTestimonial].text}"
                      </p>
                    </div>

                    <div className="flex flex-col items-center flex-shrink-0 mt-auto">
                      <p className="font-black uppercase text-sm sm:text-lg tracking-[0.1em] sm:tracking-[0.2em] text-[var(--text-primary)]">
                        {TESTIMONIALS[activeTestimonial].author}
                      </p>

                      <p className="text-[var(--color-gold-primary)] uppercase text-[9px] sm:text-[10px] font-bold tracking-[0.2em] sm:tracking-[0.4em] mt-2 opacity-60">
                        {TESTIMONIALS[activeTestimonial].role}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex justify-center gap-6 sm:gap-8 mt-16 sm:mt-24">

                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() =>
                    setActiveTestimonial((prev) =>
                      prev === 0
                        ? TESTIMONIALS.length - 1
                        : prev - 1
                    )
                  }
                  className="text-[var(--text-primary)]/20 hover:text-[var(--color-gold-primary)] transition-colors"
                >
                  <ChevronLeft size={28} />
                </button>

                <div className="flex items-center gap-3">
                  {TESTIMONIALS.map((_, i) => (
                    <button
                      type="button"
                      key={i}
                      aria-label={`Go to testimonial ${i + 1}`}
                      onClick={() => setActiveTestimonial(i)}
                      className={`h-[2px] transition-all duration-500 ${
                        i === activeTestimonial
                          ? "bg-[var(--color-gold-primary)] w-10 sm:w-12"
                          : "bg-[var(--text-primary)]/10 w-5 sm:w-6"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() =>
                    setActiveTestimonial((prev) =>
                      prev === TESTIMONIALS.length - 1
                        ? 0
                        : prev + 1
                    )
                  }
                  className="text-[var(--text-primary)]/20 hover:text-[var(--color-gold-primary)] transition-colors"
                >
                  <ChevronRight size={28} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ FAQ ═══ */}

        <section className="py-24 bg-[var(--bg-primary)]">
          <div className="container mx-auto px-6 max-w-5xl">
            <FAQSection
              title="Zenithh Sports Arena FAQs"
              subtitle="Helpful answers about sports, coaching, bookings, and visiting Zenithh Sports Arena near Miyapur."
              faqs={HOME_FAQS}
            />
          </div>
        </section>

        {/* ═══ CTA ═══ */}

        <section className="cta-section py-20 md:py-28 relative overflow-hidden bg-[var(--bg-secondary)] !bg-none">

          {/* Animated noise pattern */}

          <div className="absolute inset-0 bg-grain opacity-20 pointer-events-none z-10" />

          <div className="container mx-auto px-6 relative z-20 text-center">

            <h2 className="text-2xl sm:text-3xl md:text-5xl font-black uppercase tracking-wider mb-6 text-[var(--text-primary)] leading-[1.25] max-w-4xl mx-auto">
              <span className="block">
                TRANSFORM YOUR CAMPUS
              </span>

              <span className="block text-[var(--color-gold-primary)] mt-1">
                WITH A HUB OF ATHLETICS
              </span>

              <span className="block mt-1">
                TODAY
              </span>
            </h2>

            <p className="text-[var(--text-muted)] text-base md:text-lg mb-10 max-w-2xl mx-auto font-medium">
              Partner with Zenithh Sports Arena - Hyderabad's most
              comprehensive multi-sport facility.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center max-w-sm mx-auto sm:max-w-none">

              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLScxSW3CxICNVxvRtKCAJnJFk1FDjap4rkQ9vcBOS_fo0JJ9Gg/viewform?usp=header"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-highlight w-full sm:w-auto text-center justify-center"
              >
                REGISTER NOW
              </a>

              <Link
                to="/sports"
                className="btn-secondary w-full sm:w-auto text-center justify-center"
              >
                EXPLORE SPORTS
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
