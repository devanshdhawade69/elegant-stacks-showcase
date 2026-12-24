import { ExternalLink, Github } from "lucide-react";

import omnichannelImg from "@/assets/projects/omnichannel-retail.webp";
import packsmartImg from "@/assets/projects/packsmart-ai.webp";
import vcoinImg from "@/assets/projects/vcoin-wallet.webp";
import foodDelImg from "@/assets/projects/food-del.webp";
import dsaImg from "@/assets/projects/dsa-visualizer.webp";
import neuralSyncImg from "@/assets/projects/neural-sync.webp";
import spotifyEnergyImg from "@/assets/projects/spotify-energy.webp";
import flightDeckImg from "@/assets/projects/flight-deck.webp";
import AnimatedText from "../animatedText";

import {
  OrganicCard,
  OrganicCardBand,
  OrganicCardBody,
  OrganicCardDescription,
  OrganicCardEyebrow,
  OrganicCardFooter,
  OrganicCardFooterIcon,
  OrganicCardImage,
  OrganicCardTitle,
} from "@/components/ui/organic-card";

type Project = {
  name: string;
  category: string;
  image: string;
  intro: string;
  highlights: string;
  stack: string[];
  liveUrl: string;
  githubUrl: string;
  color: string;
};

const projects: Project[] = [
  {
    name: "FlipStore — Retail Intelligence",
    category: "E-Commerce & ML Intelligence",
    image: omnichannelImg,
    intro:
      "Omnichannel e-commerce storefront paired with an end-to-end OLAP & ML executive intelligence hub backed by a MySQL Star Schema ETL pipeline.",
    highlights:
      "Linear regression forecasting (R² = 0.894 across 12,480 records), Decision Tree retention prediction (94.6% accuracy), and 36 Apriori cross-sell rules (4.82× peak lift).",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Flask", "MySQL", "scikit-learn"],
    liveUrl: "https://omnichannel-retail-customer-intelli.vercel.app/",
    githubUrl: "https://github.com/devanshdhawade69/Omnichannel-Retail-Customer-Intelligence-Hub",
    color: "#f2efe8",
  },
  {
    name: "PackSmart AI",
    category: "AI & Packaging Engineering",
    image: packsmartImg,
    intro:
      "Client-side food packaging optimization engine matching commodities to barrier materials from physico-chemical, storage, and transit parameters with zero backend.",
    highlights:
      "Covers 110 food commodities across 12 categories and 24 packaging materials using a deterministic 9-factor weighted scoring engine and 11-parameter comparison table.",
    stack: ["React", "Vite", "Tailwind CSS", "Base UI", "ReUI", "Oxlint"],
    liveUrl: "https://pack-smart-ai-rho.vercel.app/",
    githubUrl: "https://github.com/devanshdhawade69/PackSmart-AI",
    color: "#f2efe8",
  },
  {
    name: "V-Pay (V-Coin Wallet)",
    category: "Campus FinTech",
    image: vcoinImg,
    intro:
      "Role-based digital campus wallet and cashless payment dashboard unifying login, PIN setup, student wallets, vendor menus, and admin controls.",
    highlights:
      "Multi-role workflows (Student, Vendor, Admin) pre-seeded with 80 student accounts, vendor menu ordering data, and Vercel Analytics & Speed Insights.",
    stack: ["React", "TypeScript", "Tailwind CSS", "React Query", "Recharts", "Zod"],
    liveUrl: "https://vcoin-campus-dash-latest.vercel.app/",
    githubUrl: "https://github.com/devanshdhawade69/vcoin-campus-dash-latest",
    color: "#f2efe8",
  },
  {
    name: "Tomato — Food Delivery",
    category: "Full-Stack MERN",
    image: foodDelImg,
    intro:
      "Three-part MERN food ordering platform featuring a customer menu storefront, admin portal, and REST API backend for end-to-end delivery workflows.",
    highlights:
      "Category-filtered menu discovery, cart and order tracking, JWT + bcrypt authentication, Multer media uploads, MongoDB persistence, and Stripe checkout.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Stripe", "JWT"],
    liveUrl: "https://food-del-seven-jet.vercel.app/",
    githubUrl: "https://github.com/devanshdhawade69/food-del",
    color: "#f2efe8",
  },
  {
    name: "DSA Visualizer",
    category: "Interactive EdTech",
    image: dsaImg,
    intro:
      "Interactive Data Structures & Algorithms learning platform pairing real-time step animations with complete C implementations and complexity analysis.",
    highlights:
      "Six interactive modules covering Stack, Queue, Linked List, Doubly Linked List, Sorting (Bubble to Merge/Quick), and Searching (Linear & Binary).",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "Recharts"],
    liveUrl: "https://c-dsa-playground-new.vercel.app/",
    githubUrl: "https://github.com/devanshdhawade69/c-dsa-playground-new",
    color: "#f2efe8",
  },
  {
    name: "NEURAL_SYNC 2026",
    category: "Next.js 15 Showcase",
    image: neuralSyncImg,
    intro:
      "Animated 48-hour decentralized hackathon and builder showcase built on Next.js App Router with Neural AI, Web3 Cyber-Sec, and DeFi tracks.",
    highlights:
      "Combines scroll-driven Framer Motion choreography, Lottie runtime animations, custom CSS design tokens, and dedicated bounty and tutorial sections.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Lottie"],
    liveUrl: "https://bew-app.vercel.app/",
    githubUrl: "https://github.com/devanshdhawade69/bewApp",
    color: "#f2efe8",
  },
  {
    name: "Spotify Energy — Fuel The Beat",
    category: "Brand Product Concept",
    image: spotifyEnergyImg,
    intro:
      "Figma-to-React concept beverage landing page pairing interactive product flavor cards and nutritional facts with a bold sound-inspired visual identity.",
    highlights:
      "Interactive multi-flavor product showcase (Lime, Blueberry Bass, Raspberry Rhythm, Pineapple Pop, Orange Overture) with Motion transitions and confetti feedback.",
    stack: ["React", "Vite", "Tailwind CSS", "MUI", "Motion", "Vercel Analytics"],
    liveUrl: "https://energy-drink-landing-page-lpg2.vercel.app/",
    githubUrl: "https://github.com/devanshdhawade69/energy-drink-landing-page-lpg2",
    color: "#f2efe8",
  },
  {
    name: "Flight Deck Navigator",
    category: "3D WebGL Portfolio",
    image: flightDeckImg,
    intro:
      "Multi-page commercial airline pilot portfolio (Level 2 in a 3-tier aviation series) showcasing credentials, flight logbooks, and global route coverage.",
    highlights:
      "Interactive rotatable 3D WebGL flight-routes globe built with Three.js & React Three Fiber across 5 dedicated routes and 5,000+ logged flight hours.",
    stack: ["React", "TypeScript", "Three.js", "React Three Fiber", "Framer Motion"],
    liveUrl: "https://flight-deck-navigator-level-2.vercel.app/",
    githubUrl: "https://github.com/devanshdhawade69/flight-deck-navigator-level-2",
    color: "#f2efe8",
  },
];

function Card({ project }: { project: Project }) {
  return (
    <OrganicCard backgroundColor={project.color}>
      <OrganicCardBody>
        <div>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
            aria-label={`Open ${project.name} live site`}
          >
            <OrganicCardImage
              alt={`${project.name} preview`}
              className="mb-5 h-[240px] animate-none object-top opacity-100 sm:h-[300px]"
              src={project.image}
            />
          </a>
          <OrganicCardEyebrow className="animate-none text-neutral-600 opacity-100">
            {project.category}
          </OrganicCardEyebrow>
          <OrganicCardTitle className="animate-none text-black opacity-100">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              {project.name}
            </a>
          </OrganicCardTitle>
          <OrganicCardDescription className="w-11/12 animate-none text-neutral-700 opacity-100">
            <div className="space-y-4 mt-2">
              <div>
                <span className="font-semibold text-black block mb-1">Overview: </span>
                {project.intro}
              </div>
              <div>
                <span className="font-semibold text-black block mb-1">Highlights: </span>
                {project.highlights}
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {project.stack.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2.5 py-1 rounded-full bg-black/10 text-black font-medium tracking-wide"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </OrganicCardDescription>
        </div>
      </OrganicCardBody>

      <OrganicCardBand />

      <OrganicCardFooter>
        <div className="flex items-center gap-4">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-sm sm:text-base text-black hover:underline"
          >
            Visit Live Site
            <ExternalLink className="size-3.5" />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-sm sm:text-base text-black/70 hover:text-black hover:underline"
          >
            <Github className="size-3.5" />
            GitHub
          </a>
        </div>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.name} live site`}
        >
          <OrganicCardFooterIcon className="animate-none opacity-100" />
        </a>
      </OrganicCardFooter>
    </OrganicCard>
  );
}

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-7xl px-4 sm:px-6 py-20 md:py-32 2xl:py-48">
      <div className="flex items-end justify-between flex-wrap gap-6 mb-10 md:mb-12 2xl:mb-20">
        <div className="min-w-0">
          
          <AnimatedText text="Projects shipped end-to-end." className="font-display text-3xl sm:text-4xl md:text-5xl 2xl:text-7xl font-semibold max-w-3xl 2xl:max-w-5xl" animationType="letters" staggerDelay={0.08} duration={0.6}/>
        </div>
        
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {projects.map((p) => (
          <Card key={p.name} project={p} />
        ))}
      </div>
    </section>
  );
}
