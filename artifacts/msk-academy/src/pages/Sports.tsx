import React from "react";
import { motion, Variants } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import FAQSection from "@/components/FAQSection";
import { SPORTS_FAQS } from "@/constants/faqs";
import SEO from "@/components/SEO";
import { SPORT_SEO } from "@/data/seo";

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

/* =========================================================
   SEO METADATA
   ========================================================= */

const SEO_METADATA: Record<
  string,
  {
    title: string;
    description: string;
    keywords?: string;
  }
> = {
  cricket: {
    title: "Box Cricket Near Me Miyapur | Turf & Booking | Zenithh",
    description:
      "Looking for box cricket near me in Miyapur? Book Zenithh's box cricket turf for exciting games with friends, teams, and groups. Reserve your slot today!",
    keywords: "box cricket near me miyapur",
  },

  pickleball: {
    title: "Pickleball Court Near Me Miyapur | Book Court | Zenithh",
    description:
      "Looking for a pickleball court near me in Miyapur? Book Zenithh's premium pickleball court for exciting games, great facilities, and easy slot booking today!",
    keywords: "Pickleball court near me Miyapur",
  },

  volleyball: {
    title: "Volleyball Court Near Me Miyapur | Book Court | Zenithh",
    description:
      "Looking for a volleyball court near me in Miyapur? Book Zenithh for quality volleyball facilities, exciting games, and easy slot booking for teams and groups!",
    keywords: "Volleyball Court Near Me Miyapur",
  },

  chess: {
    title: "Chess Club Near Me Miyapur | Play Chess at Zenithh",
    description:
      "Looking for a chess club near me in Miyapur? Play chess at Zenithh with friends and fellow players in a fun, engaging environment. Join us today!",
    keywords: "Chess Club Near Me Miyapur",
  },

  zumba: {
    title: "Zumba Studio Near Me | Zumba Fitness & Classes | Zenithh",
    description:
      "Looking for a Zumba studio near me? Join Zenithh for energetic Zumba fitness sessions, fun workouts, and engaging classes designed to keep you active.",
    keywords: "Zumba Studio Near Me",
  },

  "table-tennis": {
    title: "Table Tennis Court Near Me Miyapur | Book Court | Zenithh",
    description:
      "Looking for a table tennis court near me in Miyapur? Book Zenithh for exciting games, quality facilities, and easy slot booking for friends and players!",
    keywords: "Table Tennis Court Near Me Miyapur",
  },

  foosball: {
    title: "Foosball Near Me Miyapur | Play Foosball | Zenithh",
    description:
      "Looking for foosball near me in Miyapur? Play foosball at Zenithh with friends and enjoy a fun indoor game experience. Book your slot today!",
    keywords: "Foosball Near Me Miyapur",
  },

  carrom: {
    title: "Indoor Games Near Me Miyapur | Play & Book | Zenithh",
    description:
      "Looking for indoor games near me in Miyapur? Enjoy chess, carrom, foosball, table tennis and more at Zenithh. Play with friends and book today!",
    keywords: "Indoor Games Near Me Miyapur",
  },

  "air-hockey": {
    title: "Air Hockey Table Near Me Miyapur | Play & Book | Zenithh",
    description:
      "Looking for an air hockey table near me in Miyapur? Play at Zenithh with friends and enjoy an exciting indoor gaming experience. Book your slot today!",
    keywords: "Air Hockey Table Near Me Miyapur",
  },

  "vr-cricket": {
    title: "VR Cricket Game Near Me Miyapur | Play & Book | Zenithh",
    description:
      "Looking for a VR cricket game near me in Miyapur? Experience immersive VR cricket at Zenithh with friends and family. Play, have fun and book today!",
    keywords: "VR Cricket Game Near Me Miyapur",
  },

  "badminton-outdoor": {
    title: "Badminton Court Near Me Miyapur | Book Court | Zenithh",
    description:
      "Looking for a badminton court near me in Miyapur? Book Zenithh for badminton games, quality facilities and easy court booking for friends, teams and players!",
    keywords: "Badminton Court Near Me Miyapur",
  },
};

/* =========================================================
   SEO-FRIENDLY SPORT SLUGS
   Internal sport IDs remain unchanged.
   ========================================================= */

const SPORT_SLUGS: Record<string, string> = Object.fromEntries(
  Object.entries(SPORT_SEO).map(([sportId, seo]) => [sportId, seo.slug])
);

/* =========================================================
   SPORTS DATA
   ========================================================= */

const SPORTS = [
  {
    id: "cricket",
    title: "Cricket",
    seoKeyword: "box cricket near me miyapur",
    img: "/images/home-sport-cricket-portrait.webp",
    tagline: "The Home of Elite Cricket Coaching in Hyderabad",
    description:
      "Cricket is more than just a sport in India - it is a passion and a life-defining dream. At Zenithh Sports Arena, we channel that passion into precision performance. Our professional net facilities and structured performance pathways transform every aspiring cricketer into a confident, competition-ready athlete. Players searching for box cricket near me miyapur can enjoy quality turf practice, training, and competitive sessions at Zenithh. Our box cricket near me miyapur experience is designed for friends, teams, and aspiring players.",
    features: [
      "Professional batting, bowling & fielding coaching",
      "Structured modules: Beginner → Intermediate → Advanced",
      "Cricket-specific strength & conditioning",
      "Net practice & pitch simulation",
      "Video analysis & biomechanical feedback",
      "Mental toughness & match temperament training",
      "Internal tournaments & competitive exposure",
    ],
    programs: [
      {
        name: "Beginner",
        desc: "Grip, stance, footwork, batting posture, basic bowling action, and fielding fundamentals. Every session builds confidence and a love for the game.",
      },
      {
        name: "Intermediate",
        desc: "Batting shot selection, bowling variations (pace, swing, spin), fielding agility, structured drill sessions, practice matches, and sports psychology.",
      },
      {
        name: "Advanced",
        desc: "High-intensity conditioning, position-specific mastery, video analysis, opposition strategy reading, and intensive match simulation at professional academy standards.",
      },
    ],
  },

  {
    id: "pickleball",
    title: "Pickleball",
    seoKeyword: "Pickleball court near me Miyapur",
    img: "/images/home-sport-pickleball-portrait.webp",
    tagline: "The Fastest Growing Sport in Hyderabad",
    description:
      "A dynamic sport brilliantly blending tennis, badminton, and table tennis - played on a badminton-sized court with a solid paddle and a perforated plastic ball. At Zenithh Sports Arena, we have built one of Hyderabad's premier pickleball training facilities to meet the rapidly growing demand for professional coaching. Players searching for Pickleball court near me Miyapur can enjoy professional facilities and structured play at Zenithh. Our Pickleball court near me Miyapur experience is suitable for recreational and competitive players.",
    features: [
      "World-class pickleball courts with professional surfaces",
      "Certified coaches: technique, footwork & game strategy",
      "Programs for all levels - beginner to competitive",
      "Strokes, dinking, volleying & court positioning",
      "Agility & fitness specific to pickleball movement",
      "Group classes, private coaching & drill sessions",
      "Suitable for all ages including juniors & seniors",
    ],
    programs: [
      {
        name: "Beginner",
        desc: "Court dimensions, basic strokes (forehand, backhand, serve), and scoring system. Sessions make learning fun and build a solid technical foundation from day one.",
      },
      {
        name: "Intermediate",
        desc: "Stroke consistency, the 'third shot drop,' mastering the kitchen (non-volley zone), improved footwork, and strategic shot placements with accuracy.",
      },
      {
        name: "Advanced Competitive",
        desc: "Aggressive net play, speed-up drills, erne shots, ATP (around-the-post) techniques, full match simulations, and performance analysis.",
      },
    ],
  },

  {
    id: "volleyball",
    title: "Volleyball",
    seoKeyword: "Volleyball Court Near Me Miyapur",
    img: "/images/home-sport-volleyball-portrait.webp",
    tagline: "Build Your Volleyball Game with Zenithh",
    description:
      "Volleyball demands explosive athleticism, razor-sharp reflexes, and seamless teamwork. At Zenithh Sports Arena Hyderabad, our volleyball training program develops all these qualities - from grassroots beginners to competitive players targeting district and state representation. If you are searching for Volleyball Court Near Me Miyapur, Zenithh offers quality facilities for practice, matches, and team sessions. Our Volleyball Court Near Me Miyapur experience is designed for players of different skill levels.",
    features: [
      "Expert coaches with competitive credentials",
      "Serving, passing, setting, spiking & blocking training",
      "Court-specific conditioning: explosive power & agility",
      "Team dynamics, positioning & tactical strategy",
      "Individual skill assessment & personalized plans",
      "Internal matches & competitive league participation",
      "Programs for school students, college & adults",
    ],
    programs: [
      {
        name: "Foundation",
        desc: "Court orientation, forearm passing (bump), serve technique, and introductory setting. Builds genuine technical confidence before advancing.",
      },
      {
        name: "Intermediate",
        desc: "Powerful spike approaches, back-row attack techniques, jump serving, libero defensive skills, positional rotations, and reading opponent attacks.",
      },
      {
        name: "Advanced Competitive",
        desc: "Elite-level conditioning, position-mastery drills, video analysis, match simulation, and mental performance training for district and state competitions.",
      },
    ],
  },

  {
    id: "chess",
    title: "Chess",
    seoKeyword: "Chess Club Near Me Miyapur",
    img: "/images/home-sport-chess-portrait.webp",
    tagline: "Develop Strategic Brilliance at Zenithh",
    description:
      "Chess is the ultimate test of strategic thinking, patience, and mental discipline. At Zenithh Sports Arena, our chess program develops cognitive excellence - from opening theory and tactical patterns to endgame mastery - helping students compete at scholastic, collegiate, and competitive levels. For anyone searching for Chess Club Near Me Miyapur, Zenithh provides an engaging environment for practice and competitive play. Our Chess Club Near Me Miyapur experience supports beginners through serious players.",
    features: [
      "Structured curriculum: openings, middlegame & endgame",
      "Tactical pattern recognition training",
      "Tournament preparation & competitive exposure",
      "Game analysis sessions with expert coaches",
      "Blitz, Rapid & Classical time control training",
      "Mental resilience & decision-making development",
      "Suitable for all ages from beginners to competitors",
    ],
    programs: [
      {
        name: "Beginner",
        desc: "Piece movements, basic rules, checkmate patterns, and fundamental openings. Builds logical thinking and introduces the joy of strategic play.",
      },
      {
        name: "Intermediate",
        desc: "Opening theory, tactical motifs (pins, forks, skewers), positional understanding, and structured game analysis to build competitive awareness.",
      },
      {
        name: "Advanced Tournament",
        desc: "Deep opening preparation, complex endgame technique, psychological approach to competitions, and full game analysis for serious competitive chess.",
      },
    ],
  },

  {
    id: "zumba",
    title: "Zumba",
    seoKeyword: "Zumba Studio Near Me",
    img: "/images/home-sport-zumba-portrait.webp",
    tagline: "Dance, Fitness & Energy - All in One",
    description:
      "Zumba at Zenithh Sports Arena is where fitness meets dance in the most energizing way possible. Our certified Zumba instructors combine Latin-inspired dance rhythms with aerobic exercise principles to deliver high-energy sessions that improve fitness, coordination, and mental well-being. If you are searching for a Zumba Studio Near Me, Zenithh offers energetic sessions in an engaging environment. Our Zumba Studio Near Me classes are designed for different fitness levels.",
    features: [
      "Certified Zumba® licensed instructors",
      "Latin dance rhythms: Salsa, Merengue, Cumbia & more",
      "Full-body cardiovascular workout in every session",
      "Beginner to advanced choreography levels",
      "Stress relief through rhythmic movement",
      "Burns 400–600 calories per session",
      "Inclusive atmosphere for all fitness levels",
    ],
    programs: [
      {
        name: "Foundation Zumba",
        desc: "Basic rhythms, simple choreography, and fundamental footwork for complete beginners. Focus on enjoyment, coordination, and building aerobic stamina.",
      },
      {
        name: "Intermediate",
        desc: "More complex choreography sequences, faster rhythm combinations, body conditioning elements, and increased cardiovascular intensity.",
      },
      {
        name: "Zumba Toning",
        desc: "Incorporates light weights and toning sticks alongside dance to simultaneously build muscular endurance and cardiovascular fitness.",
      },
    ],
  },

  {
    id: "table-tennis",
    title: "Table Tennis",
    seoKeyword: "Table Tennis Court Near Me Miyapur",
    img: "/images/home-sport-table-tennis-portrait.webp",
    tagline: "Precision, Speed & Reflexes Perfected",
    description:
      "Table Tennis at Zenithh Sports Arena is coached to a high competitive standard. Our professional tables, certified coaches, and structured training methodology develop players who can compete from club level all the way to collegiate and state competitions. Players searching for Table Tennis Court Near Me Miyapur can train and play at Zenithh with quality facilities. Our Table Tennis Court Near Me Miyapur experience is suitable for casual players and competitive athletes.",
    features: [
      "Professional competition-grade tables",
      "Certified TT coaches with competitive experience",
      "Stroke technique: forehand, backhand, serve & return",
      "Spin recognition and counter-spin training",
      "Footwork patterns & positional play",
      "Match tactics, reading opponent patterns",
      "Multi-ball training drills for rapid improvement",
    ],
    programs: [
      {
        name: "Beginner",
        desc: "Table rules, grip technique, forehand drive, backhand push, and basic serve. Builds consistent ball control and the fundamentals of rally play.",
      },
      {
        name: "Intermediate",
        desc: "Topspin techniques, loop shots, sidespin serves, footwork patterns, and structured point-play training to develop match competence.",
      },
      {
        name: "Advanced",
        desc: "High-speed rally training, advanced serve-and-attack combinations, deceptive spin play, and full competitive match simulation with video analysis.",
      },
    ],
  },

  {
    id: "foosball",
    title: "Foosball",
    seoKeyword: "Foosball Near Me Miyapur",
    img: "/images/home-sport-foosball-portrait.webp",
    tagline: "Competitive Table Football at Its Best",
    description:
      "Foosball (table football) at Zenithh Sports Arena goes beyond casual recreation. We coach the technical skills, strategic thinking, and reflexive control that competitive foosball demands - making it a serious sport within our multi-sport facility. If you are searching for Foosball Near Me Miyapur, Zenithh offers an exciting indoor gaming experience. Our Foosball Near Me Miyapur sessions are ideal for friends, groups, and competitive fun.",
    features: [
      "Professional-standard foosball tables",
      "Singles and doubles competitive formats",
      "Rod control, shooting accuracy & ball control coaching",
      "Defensive wall techniques & counter-attack play",
      "Internal league play & tournaments",
      "Suitable for all ages - great for group bonding",
      "Cognitive benefits: reaction time & spatial awareness",
    ],
    programs: [
      {
        name: "Beginner",
        desc: "Basic rod control, shooting mechanics, goalie technique, and fundamental offensive and defensive positioning for new players.",
      },
      {
        name: "Intermediate",
        desc: "Advanced ball control (snake shot, pull shot), defensive walls, counter-attack strategies, and 2-player team coordination for doubles play.",
      },
      {
        name: "Competitive",
        desc: "Match-speed drills, shot accuracy under pressure, tournament tactics, and mental composure training for competitive foosball environments.",
      },
    ],
  },

  {
    id: "carrom",
    title: "Carrom",
    seoKeyword: "Indoor Games Near Me Miyapur",
    img: "/images/home-sport-carrom-portrait.webp",
    tagline: "Master India's Beloved Board Sport",
    description:
      "Carrom is one of India's most beloved traditional sports - a game of precision, angles, and strategic thinking. At Zenithh Sports Arena, our carrom program provides professional coaching on competition-grade boards, helping players develop the accuracy, technique, and tactical awareness needed for high-level competitive play. If you are searching for Indoor Games Near Me Miyapur, Zenithh offers chess, carrom, foosball, table tennis and more. Our Indoor Games Near Me Miyapur experience is ideal for friends, families, and players.",
    features: [
      "Competition-grade carrom boards",
      "Professional striking technique coaching",
      "Angle calculation & positional strategy",
      "Individual and doubles competitive formats",
      "Board management & opponent strategy reading",
      "Internal tournaments & competitive exposure",
      "Suitable for all ages - deeply rooted in Indian culture",
    ],
    programs: [
      {
        name: "Beginner",
        desc: "Proper striker grip, basic striking technique, coin positioning, and fundamental board sense. Introduces the joy and depth of carrom to new players.",
      },
      {
        name: "Intermediate",
        desc: "Advanced angle play, cover disc techniques, defensive carrom positioning, and structured match play for competitive development.",
      },
      {
        name: "Advanced",
        desc: "Precision shot mastery, cut shots, thumb shots, board reading under competitive pressure, and full tournament simulation.",
      },
    ],
  },

  {
    id: "air-hockey",
    title: "Astro Air Hockey Arcade",
    seoKeyword: "Air Hockey Table Near Me Miyapur",
    img: "/images/home-sport-air-hockey-portrait.webp",
    tagline: "Lightning Reflexes. Unstoppable Action.",
    description:
      "Zenithh Sports Arena's Astro Air Hockey Arcade brings one of the most thrilling arcade sports experiences to Hyderabad. Fast-paced, reflex-driven, and endlessly competitive - our air hockey setup provides the ultimate recreational sports experience alongside our elite training programs. If you are searching for Air Hockey Table Near Me Miyapur, Zenithh offers an exciting indoor gaming experience. Our Air Hockey Table Near Me Miyapur sessions are ideal for friends, families, and groups.",
    features: [
      "Professional air hockey arcade tables",
      "Fast-paced competitive gameplay",
      "Reflexes, hand-eye coordination & reaction training",
      "Singles and doubles play formats",
      "Perfect for recreational play & competitive fun",
      "Suitable for all ages",
      "Ideal for group events & campus recreation",
    ],
    programs: [
      {
        name: "Recreational Play",
        desc: "Open-play sessions for individuals and groups. Perfect for campus recreation, stress relief, and building competitive spirit in a fun environment.",
      },
      {
        name: "Competitive Training",
        desc: "Focused reflex drills, mallet control technique, defensive wall strategies, and shot placement accuracy for competitive air hockey play.",
      },
    ],
  },

  {
    id: "vr-cricket",
    title: "VR Cricket",
    seoKeyword: "VR Cricket Game Near Me Miyapur",
    img: "/images/home-sport-vr-cricket-portrait.webp",
    tagline: "Immersive Virtual Reality Cricket Experience",
    description:
      "Step into the ultimate virtual reality cricket experience at Zenithh Sports Arena. Face international-level pacers and spinners in hyper-realistic stadiums using state-of-the-art VR technology. Perfect for honing your reflexes, shot selection, and match awareness in a fully controlled digital environment. Players searching for VR Cricket Game Near Me Miyapur can experience immersive cricket at Zenithh. Our VR Cricket Game Near Me Miyapur experience is ideal for friends and family looking for interactive entertainment.",
    features: [
      "Hyper-realistic VR cricket simulation technology",
      "Face bowling speeds from 60kmph to 150kmph+",
      "Multiple international stadium environments",
      "Real-time shot analysis and impact feedback",
      "Progress tracking and reflex improvement",
      "Ideal for both professional practice and entertainment",
      "Safe, weather-proof, immersive training",
    ],
    programs: [
      {
        name: "VR Basic Experience",
        desc: "Introduction to VR technology, basic stance adjustment, and facing medium-pace deliveries in a virtual environment.",
      },
      {
        name: "Pro Match Simulation",
        desc: "Face specific bowling styles (left-arm pace, leg-spin, off-spin) and practice reading the bowler's hand and release points.",
      },
    ],
  },

  {
    id: "badminton-outdoor",
    title: "Badminton Outdoor",
    seoKeyword: "Badminton Court Near Me Miyapur",
    img: "/images/home-sport-badminton-portrait.webp",
    tagline: "High-Energy Outdoor Badminton Action",
    description:
      "Experience the thrill of outdoor badminton at Zenithh Sports Arena. Specifically designed for all-weather recreational and competitive play, our outdoor badminton courts offer an exhilarating environment to improve fitness, agility, and racquet skills under the open sky. Players searching for Badminton Court Near Me Miyapur can book quality badminton sessions at Zenithh. Our Badminton Court Near Me Miyapur facility is suitable for friends, teams, and players.",
    features: [
      "Premium outdoor all-weather surfaces",
      "Professional lighting for evening play",
      "Singles and doubles court configurations",
      "Improves agility, reflexes, and cardiovascular health",
      "Available for casual booking and structured coaching",
      "Open ventilation and natural environment training",
      "Perfect for early morning and evening fitness routines",
    ],
    programs: [
      {
        name: "Recreational Play",
        desc: "Court bookings for friends and families looking to enjoy casual games in an energetic outdoor setting.",
      },
      {
        name: "Foundational Coaching",
        desc: "Focuses on grip, footwork, basic clears, drops, and serves to build a strong badminton foundation.",
      },
    ],
  },
];

const SPORT_CARD_OBJECTS: Record<string, string> = {
  cricket: "/images/sport-hero-objects/cards/cricket-bat-card.webp",
  pickleball: "/images/sport-hero-objects/cards/pickleball-paddle-card.webp",
  volleyball: "/images/sport-hero-objects/cards/volleyball-card.webp",
  chess: "/images/sport-hero-objects/cards/chess-king-card.webp",
  zumba: "/images/sport-hero-objects/cards/zumba-sneaker-card.webp",
  "table-tennis": "/images/sport-hero-objects/cards/table-tennis-paddle-card.webp",
  foosball: "/images/sport-hero-objects/cards/foosball-rod-card.webp",
  carrom: "/images/sport-hero-objects/cards/carrom-striker-card.webp",
  "air-hockey": "/images/sport-hero-objects/cards/air-hockey-red-paddle-card.webp",
  "vr-cricket": "/images/sport-hero-objects/cards/vr-headset-card.webp",
  "badminton-outdoor": "/images/sport-hero-objects/cards/badminton-racket-card.webp",
};

/* =========================================================
   SPORTS PAGE
   ========================================================= */

export default function SportsPage() {
  const currentPath = window.location.pathname.replace(/\/$/, "");
  const sportSlug = currentPath.startsWith("/sports/")
    ? currentPath.split("/").filter(Boolean)[1]
    : undefined;

    const resolvedSportId = sportSlug
    ? Object.keys(SPORT_SLUGS).find(
        (id) => SPORT_SLUGS[id] === sportSlug
      ) || sportSlug
    : undefined;

  const currentSEO = resolvedSportId
    ? SEO_METADATA[resolvedSportId]
    : undefined;

  const canonicalSlug = resolvedSportId
    ? SPORT_SLUGS[resolvedSportId]
    : undefined;

  /* =========================================================
     KEYWORD HIGHLIGHTING
     ========================================================= */

  const renderKeyword = (
    text: string,
    keyword?: string
  ): React.ReactNode => {
    if (!keyword) {
      return text;
    }

    const escapedKeyword = keyword.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );

    const parts = text.split(
      new RegExp(`(${escapedKeyword})`, "gi")
    );

    return parts.map((part, index) =>
      part.toLowerCase() === keyword.toLowerCase() ? (
        <strong
          key={index}
          className="font-bold text-[var(--text-primary)]"
        >
          {part}
        </strong>
      ) : (
        <React.Fragment key={index}>
          {part}
        </React.Fragment>
      )
    );
  };

  return (
    <>
      {/* =====================================================
          SEO
          ===================================================== */}

      {currentSEO && sportSlug && (
        <SEO
          title={currentSEO.title}
          description={currentSEO.description}
          keywords={currentSEO.keywords}
          canonical={`https://www.zenithh.com/sports/${canonicalSlug}`}
        />
      )}
      {!currentSEO && (
        <SEO
          title="Sports Academy & Courts Near Miyapur | Zenithh"
          description="Explore cricket, pickleball, volleyball, badminton, table tennis, fitness, and indoor games at Zenithh Sports Arena near Miyapur."
          keywords="sports academy Miyapur, sports courts Miyapur, cricket, pickleball, badminton, volleyball"
          canonical="https://www.zenithh.com/sports"
        />
      )}

      {/* =====================================================
          PAGE
          ===================================================== */}

      <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] selection:bg-primary selection:text-[var(--text-inverse)]">

        {/* ===================================================
            PAGE HERO
            =================================================== */}

        <section className="relative flex min-h-screen min-h-[100svh] items-center justify-center overflow-hidden bg-grain pt-24 pb-12">
          <div className="absolute inset-0 z-0">
            <img
              src="/images/sports-page-hero-bg.webp"
              alt="Indoor multi-sport arena at Zenithh"
              className="w-full h-full object-cover object-top"
              style={{
                filter: "brightness(var(--hero-brightness))",
              }}
            />

            <div className="absolute inset-0 hero-contrast-scrim" />
            <div className="absolute inset-0 hero-bottom-fade" />
          </div>

          <div className="container mx-auto px-6 relative z-10 text-center">
            <motion.span
              initial={{
                opacity: 0,
                translateY: "10px",
              }}
              animate={{
                opacity: 1,
                translateY: 0,
              }}
              className="text-primary font-bold tracking-[0.4em] uppercase text-[10px] block mb-6"
            >
              THE ZENITHH ACADEMY
            </motion.span>

            <motion.h1
              initial={{
                opacity: 0,
                translateY: "20px",
              }}
              animate={{
                opacity: 1,
                translateY: 0,
              }}
              transition={{
                delay: 0.1,
              }}
              className="mb-8 text-4xl font-black uppercase leading-[1.15] text-white md:text-5xl"
            >
              <span className="block sm:inline">OUR</span>
              <span className="mt-2 block sm:mt-0 sm:ml-4 sm:inline text-primary italic">
                DISCIPLINES
              </span>
            </motion.h1>

            <motion.p
              initial={{
                opacity: 0,
                translateY: "20px",
              }}
              animate={{
                opacity: 1,
                translateY: 0,
              }}
              transition={{
                delay: 0.2,
              }}
              className="text-white/80 text-lg max-w-2xl mx-auto font-light leading-relaxed"
            >
              11 Disciplines · Professional Coaching ·
              World-Class Infrastructure. Explore our
              high-performance training programs in Hyderabad.
            </motion.p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Link to="/contact" className="btn-primary min-h-11 justify-center text-center">BOOK A TRIAL</Link>
              <a href="#sports-overview" className="btn-secondary min-h-11 justify-center text-center">EXPLORE SPORTS</a>
            </div>
          </div>
        </section>

        {/* ===================================================
            SPORTS GRID OVERVIEW
            =================================================== */}

        <section id="sports-overview" className="scroll-mt-24 py-32 bg-[var(--bg-primary)] relative border-y border-[var(--border-light)]">
          <div className="container mx-auto px-6">

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
              }}
              variants={staggerContainer}
              className="text-center mb-24"
            >
              <motion.h2
                variants={fadeIn}
                className="text-3xl md:text-5xl font-black uppercase mb-6 text-[var(--text-primary)]"
              >
                SELECT YOUR{" "}
                <span className="text-primary italic">
                  ARENA
                </span>
              </motion.h2>

              <div className="w-20 h-[2px] bg-primary mx-auto mb-8" />

              <motion.p
                variants={fadeIn}
                className="text-muted max-w-2xl mx-auto text-lg font-light leading-relaxed"
              >
                Discover our comprehensive range of
                programs, each designed to push athletic
                boundaries and build championship character.
              </motion.p>
            </motion.div>

            <div className="sports-arena-grid grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-[1400px] mx-auto">

              {SPORTS.map((sport, i) => (
                <motion.div
                  key={sport.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{
                    once: true,
                    amount: 0.45,
                  }}
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: {
                        duration: 0.15,
                        delayChildren: 0.08,
                        staggerChildren: 0.36,
                      },
                    },
                  }}
                >
                  <Link
                    to={`/sports/${SPORT_SLUGS[sport.id]}`}
                    className={`sports-arena-card group relative flex w-full items-center justify-center ${i % 2 === 0 ? "sports-arena-card-tilt-left" : "sports-arena-card-tilt-right"}`}
                  >
                    <motion.img
                      aria-hidden="true"
                      loading={i < 4 ? "eager" : "lazy"}
                      fetchPriority={i < 4 ? "high" : "auto"}
                      decoding="async"
                      src={SPORT_CARD_OBJECTS[sport.id]}
                      alt=""
                      className="sports-arena-card-object"
                      variants={{
                        hidden: { scale: 0.72, rotate: -5 },
                        visible: {
                          scale: 1,
                          rotate: 0,
                          transition: { duration: 0.42, ease: "easeOut" },
                        },
                      }}
                    />
                    <motion.div
                      className="sports-arena-card-heading"
                      variants={{
                        hidden: { width: 0, opacity: 0 },
                        visible: {
                          width: "auto",
                          opacity: 1,
                          transition: { duration: 0.48, ease: "easeOut" },
                        },
                      }}
                    >
                      <h3 className="sports-arena-card-name">{sport.title}</h3>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}

            </div>
          </div>
        </section>

        {/* ===================================================
            INDIVIDUAL SPORT SECTIONS
            =================================================== */}

        {SPORTS.map((sport, i) => (
          <section
            key={sport.id}
            id={sport.id}
            className={`py-32 relative overflow-hidden ${
              i % 2 === 0
                ? "bg-[var(--bg-primary)]"
                : "bg-[var(--bg-secondary)]"
            }`}
          >
            <div className="container mx-auto px-6 max-w-7xl">

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  margin: "-100px",
                }}
                variants={staggerContainer}
                className={`flex flex-col ${
                  i % 2 === 0
                    ? "lg:flex-row"
                    : "lg:flex-row-reverse"
                } gap-10 lg:gap-20 items-start`}
              >

                {/* =========================================
                    IMAGE & PROGRAMS
                    ========================================= */}

                <motion.div
                  variants={fadeIn}
                  className="w-full lg:w-1/2 flex-shrink-0"
                >
                  <div className="premium-image-hover relative overflow-hidden border border-[var(--border-medium)] aspect-[4/3] group mb-6 lg:mb-12">

                    <img
                      src={sport.img}
                      alt={sport.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src =
                          "/images/about-arena.webp";
                      }}
                    />

                    <div className="absolute top-6 left-6 bg-primary text-[var(--text-inverse)] text-[10px] font-black uppercase tracking-[0.3em] px-4 py-2">
                      {sport.title}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted mb-6">
                      Structured Programs
                    </h4>

                    <div className="grid grid-cols-1 gap-4">

                      {sport.programs.map(
                        (prog, pi) => (
                          <div
                            key={pi}
                            className="p-5 sm:p-6 bg-[var(--bg-secondary)] border border-[var(--border-light)] hover:border-primary/20 transition-all duration-300"
                          >
                            <div className="flex items-center gap-3 mb-3">
                              <span className="w-1.5 h-1.5 bg-primary rotate-45 flex-shrink-0" />

                              <h5 className="font-black text-xs text-[var(--text-primary)] uppercase tracking-widest">
                                {prog.name}
                              </h5>
                            </div>

                            <p className="text-muted text-sm leading-relaxed font-light">
                              {prog.desc}
                            </p>
                          </div>
                        )
                      )}

                    </div>
                  </div>
                </motion.div>

                {/* =========================================
                    CONTENT
                    ========================================= */}

                <div className="flex-1">

                  <motion.span
                    variants={fadeIn}
                    className="text-primary font-bold tracking-[0.5em] uppercase text-[10px] block mb-6"
                  >
                    DISCIPLINE OVERVIEW
                  </motion.span>

                  <motion.h2
                    variants={fadeIn}
                    className="text-3xl md:text-5xl font-black uppercase mb-4 lg:mb-8 text-[var(--text-primary)] leading-tight"
                  >
                    {sport.tagline}
                  </motion.h2>

                  <div className="w-16 h-[2px] bg-primary mb-6 lg:mb-10" />

                  <motion.p
                    variants={fadeIn}
                    className="text-muted text-lg leading-relaxed mb-6 lg:mb-12 font-light"
                  >
                    {renderKeyword(
                      sport.description,
                      sport.seoKeyword
                    )}
                  </motion.p>

                  <motion.div
                    variants={fadeIn}
                    className="mb-6 lg:mb-12"
                  >
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted mb-4 lg:mb-8">
                      Discipline Highlights
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">

                      {sport.features.map(
                        (feat, fi) => (
                          <div
                            key={fi}
                            className="flex items-start gap-4 group"
                          >
                            <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5 opacity-40 group-hover:opacity-100 transition-opacity" />

                            <span className="text-[var(--text-muted)] text-sm font-medium group-hover:text-[var(--text-primary)] transition-colors">
                              {feat}
                            </span>
                          </div>
                        )
                      )}

                    </div>
                  </motion.div>

                  {/* =======================================
                      BUTTONS
                      ======================================= */}

                  <motion.div
                    variants={fadeIn}
                    className="mt-8 lg:mt-16 flex flex-col sm:flex-row gap-4 sm:gap-6"
                  >
                    <Link
                      to={`/sports/${SPORT_SLUGS[sport.id]}`}
                      className="btn-secondary"
                    >
                      VIEW DETAILS
                    </Link>

                    <a
                      href="https://docs.google.com/forms/d/e/1FAIpQLScxSW3CxICNVxvRtKCAJnJFk1FDjap4rkQ9vcBOS_fo0JJ9Gg/viewform?usp=header"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                    >
                      REGISTER NOW
                    </a>
                  </motion.div>

                </div>
              </motion.div>

              {/* ===========================================
                  FAQ
                  =========================================== */}

              {SPORTS_FAQS[sport.id] && (
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 30,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.6,
                  }}
                  className="mt-20"
                >
                  <FAQSection
                    faqs={SPORTS_FAQS[sport.id]}
                    sportName={sport.title}
                  />
                </motion.div>
              )}

            </div>
          </section>
        ))}

        {/* ===================================================
            BOTTOM CTA
            =================================================== */}

        <section className="py-32 relative overflow-hidden bg-primary">

          <div className="absolute inset-0 bg-grain opacity-20" />

          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-[var(--color-gold-bright)]" />

          <div className="container mx-auto px-6 text-center relative z-10">

            <h2 className="text-3xl md:text-7xl font-black uppercase text-[var(--text-inverse)] mb-8 leading-[1.3] tracking-widest">
              READY TO START YOUR
              <br />
              CAMPUS ATHLETICS JOURNEY?
            </h2>

            <p className="text-[var(--text-inverse)]/60 text-lg mb-12 max-w-2xl mx-auto font-medium">
              Join Zenithh Sports Arena today -
              Hyderabad's premier multi-sport training
              facility for schools, colleges, and serious
              athletes.
            </p>

            <Link
              to="/contact"
              className="btn-highlight"
            >
              BOOK A TRIAL
            </Link>

          </div>
        </section>

      </div>
    </>
  );
}
