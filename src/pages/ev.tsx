import { useEffect, useRef, useState } from "react";
import SiteCredit from "~/components/sitecredit";
import ev_car from "../public/images/EV/ev_car.webp";
import ev_hero_background from "../public/images/EV/ev_hero_background.webp";
import middle_background from "../public/images/EV/ev_middle_background.webp";
import ev_compete_background from "../public/images/EV/bottom_background.webp";
import NavBar from "~/components/navbar";

// ── Sponsor Imports ───────────────────────────────────────────────────────────
import SponsorAboutEnergy from "../public/images/EV/sponsors/Title/about_energy.webp";
import SponsorAltium from "../public/images/EV/sponsors/Title/altium.webp";
import SponsorFJB from "../public/images/EV/sponsors/Title/fjb.webp";
import SponsorUMDECE from "../public/images/EV/sponsors/Title/umd_ece.webp";

import SponsorCardinal from "../public/images/EV/sponsors/Platinum/cardinal_scientific.webp";
import SponsorHerrmann from "../public/images/EV/sponsors/Platinum/herrmann_ultrasonics.webp";
import SponsorTesla from "../public/images/EV/sponsors/Platinum/tesla.webp";

import SponsorGeneHaas from "../public/images/EV/sponsors/Gold/gene_haas_foundation.webp";
import SponsorGoEngineer from "../public/images/EV/sponsors/Gold/go_engineer.webp";
import SponsorPreciscion from "../public/images/EV/sponsors/Gold/precision_auto_research.webp";
import SponsorProtocase from "../public/images/EV/sponsors/Gold/protocase.webp";
import SponsorTerrapinWorks from "../public/images/EV/sponsors/Gold/terrapin_works.webp";
import SponsorTexasInst from "../public/images/EV/sponsors/Gold/texas_instruments.webp";

import SponsorEastPlating from "../public/images/EV/sponsors/Silver/eastern_plating_company.webp";
import SponsorIzze from "../public/images/EV/sponsors/Silver/izze.webp";
import SponsorMohr from "../public/images/EV/sponsors/Silver/mohr_composites.webp";
import SponsorRapidHarness from "../public/images/EV/sponsors/Silver/rapid_harness.webp";
import SponsorTTControl from "../public/images/EV/sponsors/Silver/tt_control.webp";

import SponsorBender from "../public/images/EV/sponsors/Bronze/bender.webp";
import SponsorGoodwinds from "../public/images/EV/sponsors/Bronze/goodwinds_composites.webp";
import SponsorProwireUSA from "../public/images/EV/sponsors/Bronze/prowire_usa.webp";
import SponsorVR3 from "../public/images/EV/sponsors/Bronze/vr3_engineering.webp";

function EVParagraph({ text }: { text: string }) {
  return (
    <p
      className="mb-8 md:mb-12 max-w-xl"
      style={{
        color: "rgb(var(--tr-fg) / 0.8)",
        fontFamily: "var(--font-body)",
        lineHeight: 1.8,
        fontSize: "0.875rem",
      }}
    >
      {text}
    </p>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────

function HeroSection() {
  const [mounted, setMounted] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="tr-on-dark relative w-full min-h-screen bg-tr-ink overflow-hidden flex items-center mt-10">
      {/* Background */}
      <img
        src={ev_hero_background}
        alt="background"
        className="absolute inset-0 z-0 w-full h-full object-cover"
        style={{ filter: "brightness(0.7) saturate(1.4)" }}
      />

      {/* Grid overlay */}
      <div
        ref={gridRef}
        className="absolute inset-0 z-10 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgb(var(--tr-fg) / 0.15) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--tr-fg) / 0.15) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(105deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 40%, transparent 70%)",
        }}
      />

      {/* Scanlines */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.08) 3px, rgba(0,0,0,0.08) 4px)",
        }}
      />

      {/* Car — hidden on mobile, shown md+ */}
      <div
        className="hidden md:flex absolute right-0 z-20 w-3/5 h-full items-center justify-end"
        style={{
          transform: mounted ? "translateX(0)" : "translateX(8%)",
          opacity: mounted ? 1 : 0,
          transition:
            "transform 1.1s cubic-bezier(0.16,1,0.3,1), opacity 1.1s ease",
        }}
      >
        <img
          src={ev_car}
          alt="Terps Racing EV Car"
          className="absolute right-0 w-full object-contain"
          style={{
            maxHeight: "85vh",
            mixBlendMode: "lighten",
            top: "50%",
            transform: "translateY(-55%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-30 w-full max-w-6xl mx-auto px-[clamp(20px,5vw,80px)] py-16 flex flex-col justify-center">
        {/* Eyebrow */}
        <div
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(16px)",
            transition: "opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s",
          }}
        >
          <span
            className="text-xs font-bold uppercase mb-6 block"
            style={{
              color: "var(--tr-red-ink)",
              fontFamily: "var(--font-mono)",
              letterSpacing: "0.28em",
            }}
          >
            University of Maryland
          </span>
        </div>

        {/* Heading */}
        <div
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.9s ease 0.25s, transform 0.9s ease 0.25s",
          }}
        >
          <h1
            className="text-white leading-none mb-8 select-none"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 900,
              fontSize: "clamp(3rem, 10vw, 8rem)",
              lineHeight: 0.95,
              letterSpacing: "-0.02em",
              textShadow:
                "0 0 80px rgba(192,16,10,0.35), 0 4px 32px rgba(0,0,0,0.8)",
            }}
          >
            Terps
            <br />
            <span
              style={{
                WebkitTextStroke: "2px rgb(var(--tr-fg) / 0.9)",
                color: "transparent",
                textShadow: "none",
              }}
            >
              Racing
            </span>{" "}
            <span style={{ color: "var(--tr-red-ink)" }}>EV</span>
          </h1>
        </div>

        {/* Divider */}
        <div
          className="mb-8"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "scaleX(1)" : "scaleX(0)",
            transformOrigin: "left",
            transition: "opacity 0.8s ease 0.5s, transform 0.8s ease 0.5s",
          }}
        >
          <div
            className="h-px w-48"
            style={{
              background:
                "linear-gradient(90deg, var(--tr-red-deep), transparent)",
            }}
          />
        </div>

        {/* Body */}
        <div
          className="max-w-xs"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(16px)",
            transition: "opacity 0.9s ease 0.65s, transform 0.9s ease 0.65s",
          }}
        >
          <p
            className="text-sm leading-relaxed"
            style={{
              color: "rgb(var(--tr-fg) / 0.82)",
              fontFamily: "var(--font-body)",
              lineHeight: 1.75,
              fontSize: "0.85rem",
            }}
          >
            Founded in 2019, Terps Racing Formula SAE is Terps Racing's newest
            branch, and is faced with a modern challenge: convert the classic
            formula-style experience that has been around for decades into
            something sustainable and clean.
          </p>
        </div>
      </div>

      {/* Corner accents */}
      <div className="absolute top-0 left-0 z-30 w-20 h-1 bg-red-600" />
      <div className="absolute top-0 left-0 z-30 w-1 h-20 bg-red-600" />
    </section>
  );
}

// ─── About ───────────────────────────────────────────────────────────────────

const IconElectrical = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
    <path
      d="M23 4L8 22h13l-4 14 15-18H19L23 4z"
      fill="#ffd200"
      stroke="#ffd200"
      strokeWidth="0.5"
      strokeLinejoin="round"
    />
  </svg>
);
const IconAero = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
    <path
      d="M4 14 Q14 10 26 16 Q34 20 38 14"
      stroke="#ffd200"
      strokeWidth="2.5"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M4 20 Q14 16 26 22 Q34 26 38 20"
      stroke="#ffd200"
      strokeWidth="2.5"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M4 26 Q14 22 26 28 Q34 32 38 26"
      stroke="#ffd200"
      strokeWidth="2.5"
      strokeLinecap="round"
      fill="none"
    />
    <polygon points="34,11 40,14 34,17" fill="#ffd200" />
  </svg>
);
const IconMechanical = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
    <circle
      cx="15"
      cy="15"
      r="6"
      stroke="#ffd200"
      strokeWidth="2.5"
      fill="none"
    />
    <line
      x1="19"
      y1="19"
      x2="36"
      y2="36"
      stroke="#ffd200"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <line
      x1="9"
      y1="15"
      x2="2"
      y2="15"
      stroke="#ffd200"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <line
      x1="15"
      y1="9"
      x2="15"
      y2="2"
      stroke="#ffd200"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <line
      x1="21"
      y1="9"
      x2="23"
      y2="4"
      stroke="#ffd200"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <line
      x1="9"
      y1="21"
      x2="4"
      y2="23"
      stroke="#ffd200"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);
const IconBusiness = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
    <rect
      x="3"
      y="18"
      width="8"
      height="18"
      rx="1"
      fill="none"
      stroke="#ffd200"
      strokeWidth="2"
    />
    <rect
      x="16"
      y="10"
      width="8"
      height="26"
      rx="1"
      fill="none"
      stroke="#ffd200"
      strokeWidth="2"
    />
    <rect
      x="29"
      y="4"
      width="8"
      height="32"
      rx="1"
      fill="none"
      stroke="#ffd200"
      strokeWidth="2"
    />
    <polyline
      points="5,16 18,8 31,2"
      stroke="#ffd200"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <polyline
      points="27,2 31,2 31,6"
      stroke="#ffd200"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
  visible: boolean;
}

const FeatureCard = ({
  icon,
  title,
  description,
  delay,
  visible,
}: FeatureCardProps) => (
  <div
    className="tr-card tr-card-glow p-5"
    style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(24px)",
      transition: `opacity 0.8s var(--tr-ease) ${delay}s, transform 0.8s var(--tr-ease) ${delay}s`,
    }}
  >
    <div className="mb-4">{icon}</div>
    <h3
      className="text-base font-bold mb-3"
      style={{
        color: "var(--tr-gold-ink)",
        fontFamily: "var(--font-mono)",
        letterSpacing: "0.05em",
      }}
    >
      {title}
    </h3>
    <p
      className="text-sm leading-relaxed"
      style={{
        color: "rgb(var(--tr-fg) / 0.78)",
        fontFamily: "var(--font-body)",
        lineHeight: 1.75,
        fontSize: "0.82rem",
      }}
    >
      {description}
    </p>
  </div>
);

const features = [
  {
    icon: <IconElectrical />,
    title: "Electrical",
    description:
      "Our car is powered by a team-built, team-made battery pack with a 3-phase electric motor and inductor, outputting over 55 kilowatts at the driveshaft.",
  },
  {
    icon: <IconAero />,
    title: "Aerodynamics",
    description:
      "Custom carbon fiber parts are manufactured from CFD analysis to develop a dedicated aerodynamics package, generating over 100 pounds of downforce.",
  },
  {
    icon: <IconMechanical />,
    title: "Mechanical",
    description:
      "For each vehicle made, our team develops and manufactures a chassis and suspension package — featuring both independent front and rear suspension — to both optimize performance and driver safety.",
  },
  {
    icon: <IconBusiness />,
    title: "Business",
    description:
      "We manage sponsor relations (engaging with existing and prospective organizations), financial planning, budgeting and supply chain logistics, and assist with procurement, ensuring the team's operations run smoothly.",
  },
];

function AboutSection() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="tr-on-dark relative w-full min-h-screen bg-tr-ink overflow-hidden flex items-stretch"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={middle_background}
          alt="EV background"
          className="w-full h-full object-cover object-center"
          style={{ filter: "brightness(0.55) saturate(0.9)" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(0,0,0,0.0) 0%, rgba(0,0,0,0.2) 40%, rgba(0,0,0,0.7) 65%, rgba(0,0,0,0.92) 85%)",
          }}
        />
        {/* On mobile, also darken from top so text is readable */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 30%, transparent 60%)",
          }}
        />
      </div>

      {/* Top-left label */}
      <div className="absolute top-8 left-6 sm:left-8 z-20">
        <span
          className="text-xs font-bold tracking-widest uppercase"
          style={{
            color: "var(--tr-gold-ink)",
            fontFamily: "var(--font-mono)",
            letterSpacing: "0.25em",
          }}
        >
          About TREV
        </span>
      </div>

      {/* Content:
          - Mobile: full width, centered, padded
          - md+: right 60%, pushed to the right
      */}
      <div className="relative z-10 w-full flex">
        {/* Spacer — only on md+ */}
        <div className="hidden md:block md:w-2/5 shrink-0" />

        <div className="w-full md:w-3/5 px-[clamp(20px,5vw,80px)] pt-24 pb-16 flex flex-col justify-center">
          {/* Heading */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s",
            }}
          >
            <h2
              className="font-black leading-tight mb-6"
              style={{
                color: "var(--tr-gold-ink)",
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.6rem, 4vw, 3rem)",
                lineHeight: 1.15,
                letterSpacing: "-0.01em",
              }}
            >
              What sets the Terps Racing
              <br />
              EV team apart from the rest?
            </h2>
          </div>

          {/* Body */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(16px)",
              transition: "opacity 0.8s ease 0.25s, transform 0.8s ease 0.25s",
            }}
          >
            <EVParagraph text="With a fully electric, performance-oriented platform, Terps Racing's Formula SAE Electric contender is designed to push the limits of what is currently possible in electric racing. Powered by a custom battery pack and 3 phase electric motor, our vehicle outputs over 55 kilowatts at the driveshaft. With a dedicated aerodynamics package and independent front and rear suspension, our vehicle remains planted at speeds in excess of 100km/h through the tight turns of a race track." />
          </div>

          {/* Divider */}
          <div
            className="mb-8 md:mb-10"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "scaleX(1)" : "scaleX(0)",
              transformOrigin: "left",
              transition: "opacity 0.8s ease 0.35s, transform 0.8s ease 0.35s",
            }}
          >
            <div
              className="h-px w-32"
              style={{
                background:
                  "linear-gradient(90deg, var(--tr-gold), transparent)",
              }}
            />
          </div>

          {/* Feature grid — 1 col on mobile, 2 on sm+ */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8 md:gap-x-16 md:gap-y-12 max-w-xl">
            {features.map((feature, i) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                delay={0.45 + i * 0.1}
                visible={visible}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Compete ─────────────────────────────────────────────────────────────────

const ctaLinks = [
  { label: "Our Email", href: "mailto:terpsracingev@gmail.com" },
  { label: "Instagram", href: "https://www.instagram.com/terpsracing" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/93344451" },
  { label: "Newsletter Sign-Up", href: "http://eepurl.com/iAS00Q" },
];

function CompeteSection() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="tr-on-dark relative w-full min-h-screen bg-tr-ink overflow-hidden flex items-center"
    >
      {/* Background */}
      <img
        src={ev_compete_background}
        alt="background"
        className="absolute inset-0 z-0 w-full h-full object-cover object-center"
        style={{ filter: "brightness(0.85)" }}
      />

      {/* Dark overlay on mobile so text is readable over the busy background */}
      <div
        className="absolute inset-0 z-10 md:hidden"
        style={{ background: "rgba(0,0,0,0.45)" }}
      />

      {/* Content — centered, constrained width */}
      <div className="relative z-20 w-full max-w-2xl mx-auto px-[clamp(20px,5vw,80px)] py-16 md:py-20 flex flex-col">
        {/* Heading */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s",
          }}
        >
          <h2
            className="font-black leading-tight mb-4"
            style={{
              color: "var(--tr-gold-ink)",
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.6rem, 3.5vw, 2.5rem)",
              letterSpacing: "-0.01em",
            }}
          >
            Where does TREV compete?
          </h2>
        </div>

        {/* Intro */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(16px)",
            transition: "opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s",
          }}
        >
          <EVParagraph text="The Terps Racing EV team builds, designs, and races an electric open-wheel vehicle built for Formula SAE competitions. Competitions comprise of static events (cost, design, and business presentations) and dynamic events (endurance, autocross, skidpad, and acceleration)." />
        </div>

        {/* Stat */}
        <div
          className="mb-6 md:mb-8"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(16px)",
            transition: "opacity 0.8s ease 0.3s, transform 0.8s ease 0.3s",
          }}
        >
          <p
            style={{
              color: "var(--tr-text)",
              fontFamily: "var(--font-body)",
              fontSize: "clamp(3rem, 8vw, 6rem)",
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: "-0.02em",
            }}
          >
            80+
          </p>
          <p
            style={{
              color: "var(--tr-text)",
              fontFamily: "var(--font-body)",
              fontSize: "clamp(1rem, 2vw, 1.5rem)",
              fontWeight: 700,
              letterSpacing: "0.02em",
            }}
          >
            members
          </p>
        </div>

        {/* Body */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(16px)",
            transition: "opacity 0.8s ease 0.4s, transform 0.8s ease 0.4s",
          }}
        >
          <EVParagraph text="Our team is made up of undergraduate students from a wide range of disciplines, including engineering and business. Our alumni have gone on to work at leading companies and startups around the world — including Tesla, SpaceX, Rivian, Honda, General Motors, and NVIDIA. If you're passionate about shaping the next generation of FSAE vehicles, join us. If you'd like to help develop the next generation of engineers and leaders, we'd love to hear from you!" />
        </div>

        {/* CTA buttons — wrap on mobile */}
        <div
          className="flex flex-wrap gap-3 md:gap-4 mt-2"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(16px)",
            transition: "opacity 0.8s ease 0.55s, transform 0.8s ease 0.55s",
          }}
        >
          {ctaLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={
                link.href.startsWith("http") ? "noopener noreferrer" : undefined
              }
              className="tr-btn tr-btn-ghost !px-5 !py-2 !text-[0.72rem] uppercase"
              style={{
                color: "var(--tr-gold-ink)",
                borderColor: "rgba(255,210,0,0.45)",
                letterSpacing: "0.12em",
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Sponsors ──────────────────────────────────────────────────────────────────
interface Sponsor {
  name: string;
  logo: string;
  href: string;
  logoSize?: string;
}

interface SponsorTierData {
  label: string;
  labelColor: string;
  amount: string;
  sponsors: Sponsor[];
  desktopCols: number;
}

const SPONSOR_TIERS: SponsorTierData[] = [
  {
    label: "Title",
    labelColor: "var(--tr-gold-ink)",
    amount: "$10,000+",
    desktopCols: 2,
    sponsors: [
      {
        name: "About:Energy",
        logo: SponsorAboutEnergy,
        href: "https://www.aboutenergy.io/",
      },
      { name: "Altium", logo: SponsorAltium, href: "https://www.altium.com/" },
      {
        name: "FJB Engineering",
        logo: SponsorFJB,
        href: "https://www.altium.com/",
      },
      {
        name: "UMD Dept. of Electrical & Computer Engineering",
        logo: SponsorUMDECE,
        href: "https://ece.umd.edu/",
      },
    ],
  },
  {
    label: "Platinum",
    labelColor: "var(--tr-metal-platinum)",
    amount: "$5,000 - $10,000",
    desktopCols: 3,
    sponsors: [
      {
        name: "Cardinal Scientific",
        logo: SponsorCardinal,
        href: "https://cardinalscientific.com/",
      },
      {
        name: "Herrmann Ultrasonics",
        logo: SponsorHerrmann,
        href: "https://www.herrmannultrasonics.com/en-us/products/ultrasonic-components",
      },
      { name: "Tesla", logo: SponsorTesla, href: "https://www.tesla.com/" },
    ],
  },
  {
    label: "Gold",
    labelColor: "var(--tr-gold-ink)",
    amount: "$2,500 - $5,000",
    desktopCols: 3,
    sponsors: [
      {
        name: "Gene Haas Foundation",
        logo: SponsorGeneHaas,
        href: "Unkown site",
      },
      {
        name: "go engineer",
        logo: SponsorGoEngineer,
        href: "https://www.goengineer.com/",
      },
      {
        name: "Precision Auto Research",
        logo: SponsorPreciscion,
        href: "https://precisionautoresearch.com/",
      },
      {
        name: "Protocase",
        logo: SponsorProtocase,
        href: "https://www.protocase.com/",
      },
      {
        name: "Terrapin Works",
        logo: SponsorTerrapinWorks,
        href: "https://terrapinworks.umd.edu/",
      },
      {
        name: "Texas Instruments",
        logo: SponsorTexasInst,
        href: "https://www.ti.com/",
      },
    ],
  },
  {
    label: "Silver",
    labelColor: "var(--tr-metal-silver)",
    amount: "$1,000 - $2,500",
    desktopCols: 3,
    sponsors: [
      {
        name: "Eastern Plating Company",
        logo: SponsorEastPlating,
        href: "https://easternplatingcompany.com/",
      },
      {
        name: "Izze Racing",
        logo: SponsorIzze,
        href: "https://www.famaengineering.com/it/brand-produttori/izze/",
      },
      {
        name: "Mohr Composites",
        logo: SponsorMohr,
        href: "https://www.mohrcomposites.com/",
      },
      {
        name: "Rapid Harness",
        logo: SponsorRapidHarness,
        href: "https://rapidharness.com/",
      },
      {
        name: "TTControl",
        logo: SponsorTTControl,
        href: "https://www.ttcontrol.com/",
      },
    ],
  },
  {
    label: "Bronze",
    labelColor: "var(--tr-metal-bronze)",
    amount: "$500 - $1,000",
    desktopCols: 2,
    sponsors: [
      {
        name: "Bender",
        logo: SponsorBender,
        href: "https://www.benderinc.com/",
      },
      {
        name: "Goodwinds Composites",
        logo: SponsorGoodwinds,
        href: "https://goodwinds.com/",
      },
      {
        name: "Prowireusa",
        logo: SponsorProwireUSA,
        href: "https://goodwinds.com/",
      },
      { name: "VR3", logo: SponsorVR3, href: "https://vr3.ca/" },
    ],
  },
];

// Top tiers get a wider minimum so their logos read larger — this preserves the
// hierarchy the fixed column counts used to encode, while still reflowing down
// to one column on a phone.
const tierMinCellWidth = (desktopCols: number) =>
  desktopCols <= 2 ? "300px" : "240px";

const CELL_IDLE = {
  background: "rgb(var(--tr-fg) / 0.9)",
  borderColor: "rgba(255,210,0,0.18)",
  boxShadow: "none",
  transform: "translateY(0) scale(1)",
};

const CELL_HOVER = {
  background: "#ffffff",
  borderColor: "var(--tr-gold)",
  // Hover only sharpens the edge: no lift or glow (12/2/26 box restyle).
  boxShadow: "none",
  transform: "translateY(0) scale(1)",
};

function SponsorLogoCell({ sponsor }: { sponsor: Sponsor }) {
  const applyState = (el: HTMLAnchorElement, state: typeof CELL_IDLE) => {
    el.style.background = state.background;
    el.style.borderColor = state.borderColor;
    el.style.boxShadow = state.boxShadow;
    el.style.transform = state.transform;
  };

  return (
    <a
      href={sponsor.href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center rounded-xl px-5 py-4 min-h-[92px] md:min-h-[112px]"
      style={{
        background: CELL_IDLE.background,
        border: `1px solid ${CELL_IDLE.borderColor}`,
        transition:
          "background 0.35s var(--tr-ease), border-color 0.35s var(--tr-ease), box-shadow 0.35s var(--tr-ease), transform 0.35s var(--tr-ease)",
      }}
      onMouseEnter={(e) => applyState(e.currentTarget, CELL_HOVER)}
      onMouseLeave={(e) => applyState(e.currentTarget, CELL_IDLE)}
    >
      <img
        src={sponsor.logo}
        alt={sponsor.name}
        className={`${sponsor.logoSize ?? "max-h-16"} w-full object-contain`}
        loading="lazy"
      />
    </a>
  );
}

function SponsorTierSection({
  tier,
  delay,
  visible,
}: {
  tier: SponsorTierData;
  delay: number;
  visible: boolean;
}) {
  return (
    <div
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s`,
      }}
    >
      {/* Tier header — label, hairline rule, amount */}
      <div className="flex items-center gap-4 mb-4">
        <span
          className="text-xs font-bold uppercase whitespace-nowrap"
          style={{
            color: tier.labelColor,
            fontFamily: "var(--font-mono)",
            letterSpacing: "0.22em",
          }}
        >
          {tier.label}
        </span>
        <div
          className="h-px flex-1"
          style={{
            background:
              "linear-gradient(90deg, rgba(255,210,0,0.45), transparent)",
          }}
        />
        <span
          className="text-xs whitespace-nowrap"
          style={{
            color: "rgb(var(--tr-fg) / 0.6)",
            fontFamily: "var(--font-mono)",
            letterSpacing: "0.1em",
          }}
        >
          {tier.amount}
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(auto-fit, minmax(${tierMinCellWidth(
            tier.desktopCols
          )}, 1fr))`,
          gap: "12px",
        }}
      >
        {tier.sponsors.map((sponsor) => (
          <SponsorLogoCell key={sponsor.name} sponsor={sponsor} />
        ))}
      </div>
    </div>
  );
}

function SponsorsSection() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-tr-ink overflow-hidden"
    >
      {/* Grid overlay — same motif as the hero */}
      <div
        className="absolute inset-0 z-0"
        style={{
          opacity: 0.12,
          backgroundImage:
            "linear-gradient(rgb(var(--tr-fg) / 0.15) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--tr-fg) / 0.15) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Blend down out of the section above */}
      <div
        className="absolute inset-x-0 top-0 h-48 z-0"
        style={{
          background:
            "linear-gradient(180deg, var(--tr-ink) 0%, transparent 100%)",
        }}
      />

      {/* Top-left label */}
      <div className="absolute top-8 left-6 sm:left-8 z-20">
        <span
          className="text-xs font-bold tracking-widest uppercase"
          style={{
            color: "var(--tr-gold-ink)",
            fontFamily: "var(--font-mono)",
            letterSpacing: "0.25em",
          }}
        >
          TREV Partners
        </span>
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 sm:px-10 md:px-16 pt-24 pb-20 md:pb-28">
        {/* Heading */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s",
          }}
        >
          <h2
            className="font-black leading-tight mb-6"
            style={{
              color: "var(--tr-gold-ink)",
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.6rem, 3.5vw, 2.5rem)",
              letterSpacing: "-0.01em",
            }}
          >
            Our Sponsors
          </h2>
        </div>

        {/* Divider */}
        <div
          className="mb-10 md:mb-14"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "scaleX(1)" : "scaleX(0)",
            transformOrigin: "left",
            transition: "opacity 0.8s ease 0.25s, transform 0.8s ease 0.25s",
          }}
        >
          <div
            className="h-px w-32"
            style={{
              background: "linear-gradient(90deg, var(--tr-gold), transparent)",
            }}
          />
        </div>

        <div className="flex flex-col gap-10 md:gap-14">
          {SPONSOR_TIERS.map((tier, i) => (
            <SponsorTierSection
              key={tier.label}
              tier={tier}
              delay={0.35 + i * 0.1}
              visible={visible}
            />
          ))}
        </div>
      </div>

      {/* Corner accents — bookends the hero's top-left marks */}
      <div className="absolute bottom-0 right-0 z-20 w-20 h-1 bg-red-600" />
      <div className="absolute bottom-0 right-0 z-20 w-1 h-20 bg-red-600" />
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function EV() {
  return (
    <div className="bg-tr-ink">
      <NavBar />
      <HeroSection />
      <AboutSection />
      <CompeteSection />
      <SponsorsSection />
      <SiteCredit />
    </div>
  );
}
