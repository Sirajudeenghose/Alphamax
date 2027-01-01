export type ServiceSlug = "weddings" | "choreography" | "corporate";

export type ServiceIconKey =
  | "sparkles"
  | "music"
  | "camera"
  | "building"
  | "flame"
  | "heart"
  | "users"
  | "disc"
  | "calendar"
  | "wand"
  | "shield"
  | "award";

export interface ServiceDeliverable {
  title: string;
  description: string;
  icon: ServiceIconKey;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceDetail {
  slug: ServiceSlug;
  navLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  heroDescription: string;
  highlights: { label: string; value: string }[];
  deliverables: ServiceDeliverable[];
  processSteps: ServiceProcessStep[];
  faqs: ServiceFaq[];
  whatsappPrompt: string;
  seoTitle: string;
  seoDescription: string;
  relatedSlugs: ServiceSlug[];
}

export interface FeaturedProduction {
  id: string;
  category: string;
  title: string;
  location: string;
  description: string;
  serviceSlug: ServiceSlug;
}

export const BRAND_STATS = [
  { value: "3.3K+", label: "Instagram Followers" },
  { value: "98+", label: "Posts & Reels" },
  { value: "39K+", label: "Likes on Top Reel" },
  { value: "All TN", label: "Service Coverage" },
] as const;

export const LEADER_PROFILE = {
  name: "Abdul Subhan",
  role: "C.E.O & Lead Choreographer",
  handle: "@subhan_iam_",
  instagramUrl: "https://www.instagram.com/subhan_iam_/",
} as const;

export const FEATURED_PRODUCTIONS: readonly FeaturedProduction[] = [
  {
    id: "salcomp-pongal",
    category: "Corporate Festival",
    title: "Salcomp Pongal Festival",
    location: "Tamil Nadu",
    description:
      "Full-energy Pongal festival entertainment and stage production tailored for a large corporate gathering.",
    serviceSlug: "corporate",
  },
  {
    id: "babu-cinemas-flashmob",
    category: "Public Flashmob",
    title: "Babu Cinemas Flashmob",
    location: "Kanchipuram",
    description:
      "High-impact surprise choreography and live crowd-stopping stage execution designed for public spectacle.",
    serviceSlug: "choreography",
  },
  {
    id: "pondicherry-weddings",
    category: "Destination Wedding",
    title: "Pondicherry Weddings",
    location: "Pondicherry",
    description:
      "Coastal pre-wedding cinematography, grand entries, and curated wedding direction beyond Kanchipuram.",
    serviceSlug: "weddings",
  },
  {
    id: "sri-lankan-weddings",
    category: "Cultural Wedding",
    title: "Sri Lankan Weddings",
    location: "Cross-Border Events",
    description:
      "Respectful cultural wedding management pairing traditional rituals with contemporary stage and SFX flair.",
    serviceSlug: "weddings",
  },
];

export const TN_COVERAGE_CITIES = [
  { name: "Kanchipuram", note: "Home Base & Studio" },
  { name: "Chennai", note: "Weddings & Corporate" },
  { name: "Pondicherry", note: "Destination & Pre-Wedding" },
  { name: "Chengalpattu", note: "Full Production" },
  { name: "Tambaram", note: "Receptions & DJ" },
  { name: "Vellore", note: "Weddings & Stage Shows" },
  { name: "Tiruvallur", note: "Events & Choreography" },
  { name: "Across All TN", note: "On-Request Travel" },
] as const;

export const SERVICE_SLUGS: readonly ServiceSlug[] = [
  "weddings",
  "choreography",
  "corporate",
];

export const SERVICES_DATA: Record<ServiceSlug, ServiceDetail> = {
  weddings: {
    slug: "weddings",
    navLabel: "Weddings",
    eyebrow: "A-to-Z Wedding Management",
    title: "Weddings Crafted Like Cinema",
    subtitle:
      "From traditional Tamil rituals and destination shoots in Pondicherry to sparkler-lit reception entries — every cue directed under one roof.",
    heroDescription:
      "Alphamax brings planning, décor, bride and groom grand entries, SFX, DJ sound, and candid film teams together so families stay present in the celebration instead of chasing vendors.",
    highlights: [
      { label: "Coverage", value: "Kanchipuram & All TN" },
      { label: "Tier Featured", value: "50K Gold Package" },
      { label: "Destinations", value: "Pondicherry & Cultural" },
      { label: "Direction", value: "End-to-End Crew" },
    ],
    deliverables: [
      {
        title: "Full A-to-Z Wedding Planning",
        description:
          "Single-point coordination across schedules, stage cues, vendor flow, and reception run-of-show.",
        icon: "calendar",
      },
      {
        title: "Grand Bride & Groom Entries",
        description:
          "Choreographed aisle walks timed with lighting, live beats, and custom entrance concepts.",
        icon: "sparkles",
      },
      {
        title: "Special Effects (SFX)",
        description:
          "Cold sparklers, low-lying fog clouds, and snow effects synced to key ceremony and dance moments.",
        icon: "flame",
      },
      {
        title: "Stage Décor & Styling",
        description:
          "Floral arrangements and atmospheric lighting shaped to frame both live guests and cameras.",
        icon: "heart",
      },
      {
        title: "Candid Photo & Pre-Wedding Films",
        description:
          "Natural ceremony storytelling and outdoor coastal pre-wedding shoots directed by Abdul Subhan.",
        icon: "camera",
      },
      {
        title: "Reception DJ & Audio",
        description:
          "High-clarity sound systems and DJ curation built to transition smoothly from rituals to the dance floor.",
        icon: "disc",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Date & Vision Call",
        description:
          "Share your muhurtham or reception date, venue city, and the moments you want to highlight.",
      },
      {
        step: "02",
        title: "Package & Cue Sheet",
        description:
          "Pick from combo tiers including our 50K Gold Package or build a custom A-to-Z production scope.",
      },
      {
        step: "03",
        title: "Rehearsals & Prep",
        description:
          "Lock music edits, entry choreography, décor styling, and camera direction well before show day.",
      },
      {
        step: "04",
        title: "Seamless Show Day",
        description:
          "Our on-ground crew runs stage transitions, SFX triggers, audio, and photo coverage end to end.",
      },
    ],
    faqs: [
      {
        question: "Do you offer combo or budget-friendly wedding packages?",
        answer:
          "Yes. We run tailored combo tiers — including the 50K Gold Package featured on our Instagram reels — alongside full custom multi-day wedding productions. Message us on WhatsApp for current inclusions and pricing.",
      },
      {
        question: "Do you travel outside Kanchipuram for destination weddings?",
        answer:
          "Yes. We regularly travel across Tamil Nadu and handle destination and cultural celebrations, including Pondicherry weddings and Sri Lankan wedding events.",
      },
      {
        question: "Can we book only grand entries, SFX, or photography?",
        answer:
          "Yes. You can book Alphamax for complete A-to-Z management or select specific highlights such as grand entries with cold sparklers and fog, couple dance choreography, or pre-wedding shoots.",
      },
    ],
    whatsappPrompt:
      "Hi Alphamax! I'm enquiring about A-to-Z Wedding Management, packages, and date availability.",
    seoTitle: "A-to-Z Wedding Management in Kanchipuram & Tamil Nadu | Alphamax",
    seoDescription:
      "Complete wedding planning, grand entries, SFX, décor, DJ, and candid photography by Alphamax in Kanchipuram, Chennai, Pondicherry, and across Tamil Nadu.",
    relatedSlugs: ["choreography", "corporate"],
  },
  choreography: {
    slug: "choreography",
    navLabel: "Choreography",
    eyebrow: "Dance & Stage Direction",
    title: "Choreography Built to Stop the Room",
    subtitle:
      "Led by C.E.O and choreographer Abdul Subhan (@subhan_iam_) — custom welcome dances, couple routines, sangeet medleys, and public flashmobs.",
    heroDescription:
      "Whether you are stepping onto a stage for the first time or planning a surprise flashmob at a crowded venue, we design routines that look effortless, match your music taste, and photograph cleanly from every angle.",
    highlights: [
      { label: "Direction", value: "Abdul Subhan" },
      { label: "Signature Show", value: "Babu Cinemas Flashmob" },
      { label: "Formats", value: "Couple, Family & Stage" },
      { label: "Top Reel Reach", value: "39K+ Likes" },
    ],
    deliverables: [
      {
        title: "Couple Reception Choreography",
        description:
          "Romantic and high-energy first-dance sets tailored to your comfort level, outfits, and stage layout.",
        icon: "heart",
      },
      {
        title: "Welcome & Family Dances",
        description:
          "Coordinated group performances for bride/groom squads, siblings, and multi-generation family sets.",
        icon: "users",
      },
      {
        title: "Public Flashmobs",
        description:
          "Large-scale surprise choreography like our Babu Cinemas flashmob, rehearsed for tight public execution.",
        icon: "sparkles",
      },
      {
        title: "Music Editing & Mixes",
        description:
          "Clean mashups, beat drops, and cue transitions so every performance hits hard without awkward pauses.",
        icon: "music",
      },
      {
        title: "Stage & SFX Synchronization",
        description:
          "Routines blocked around fog clouds, cold sparklers, and spotlight shifts for dramatic visual payoffs.",
        icon: "wand",
      },
      {
        title: "Performance Film Direction",
        description:
          "Camera-aware spacing and staging so your live audience and post-event reels share the same energy.",
        icon: "camera",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Style & Song Discovery",
        description:
          "Tell us your event type, favourite tracks, dancer count, and comfort level — zero prior experience needed.",
      },
      {
        step: "02",
        title: "Concept & Audio Mix",
        description:
          "We craft the track edit, entrance blocking, and transition moments timed for maximum crowd reaction.",
      },
      {
        step: "03",
        title: "Guided Rehearsals",
        description:
          "Focused rehearsal sessions paced for couples, families, or large performer crews until steps feel natural.",
      },
      {
        step: "04",
        title: "Stage Call & Performance",
        description:
          "On-site sound check, lighting/SFX cues, and stage direction right through the final pose.",
      },
    ],
    faqs: [
      {
        question: "We have never danced before — can you still choreograph our set?",
        answer:
          "Absolutely. Every couple and family routine is built around your natural movement, outfit mobility, and stage confidence so you feel comfortable and look polished.",
      },
      {
        question: "Can we combine choreography with fog, sparklers, and DJ sound?",
        answer:
          "Yes. Because Alphamax handles SFX, audio, and stage direction in-house, we choreograph the routine directly around your sparkler, fog, and lighting cues.",
      },
      {
        question: "Do you take bookings for flashmobs and public stage shows?",
        answer:
          "Yes. We produce high-energy flashmobs and stage performances for cinemas, launches, cultural festivals, and corporate celebrations across Tamil Nadu.",
      },
    ],
    whatsappPrompt:
      "Hi Alphamax! I'd like to enquire about dance choreography / couple dance / flashmob slots.",
    seoTitle: "Wedding & Stage Choreography by Abdul Subhan | Alphamax",
    seoDescription:
      "Custom couple dance choreography, welcome dances, sangeet medleys, and flashmobs led by Abdul Subhan (@subhan_iam_) in Kanchipuram and across Tamil Nadu.",
    relatedSlugs: ["weddings", "corporate"],
  },
  corporate: {
    slug: "corporate",
    navLabel: "Corporate",
    eyebrow: "Corporate, Festival & DJ Production",
    title: "Live Energy for Brands & Festivals",
    subtitle:
      "Elite DJ systems, corporate Pongal festivals, cultural stage shows, and crowd-ready production executed reliably across Tamil Nadu.",
    heroDescription:
      "From high-attendance company festivals like the Salcomp Pongal Festival to public activations and college or cultural nights, Alphamax delivers tight scheduling, crisp sound, and performances that hold the room.",
    highlights: [
      { label: "Featured Event", value: "Salcomp Pongal Festival" },
      { label: "Activation", value: "Flashmobs & Stage" },
      { label: "Audio", value: "Elite DJ & Sound" },
      { label: "Coverage", value: "All Over Tamil Nadu" },
    ],
    deliverables: [
      {
        title: "Corporate Festival Management",
        description:
          "End-to-end entertainment curation and floor execution for Pongal celebrations, annual days, and employee meets.",
        icon: "building",
      },
      {
        title: "Elite DJ & Sound Systems",
        description:
          "Clear, punchy audio rigs and adaptable DJ programming matched to indoor halls or open-air grounds.",
        icon: "disc",
      },
      {
        title: "Live Dance & Cultural Shows",
        description:
          "Energizing stage acts, themed opening sequences, and flashmobs performed by our trained crew.",
        icon: "music",
      },
      {
        title: "Stage Special Effects",
        description:
          "Safe indoor and outdoor sparkler, fog, and lighting cues designed to elevate key announcements.",
        icon: "flame",
      },
      {
        title: "Event Flow & Cue Direction",
        description:
          "Tight run-of-show management keeping speeches, performances, and audience engagement on schedule.",
        icon: "shield",
      },
      {
        title: "Highlight Coverage",
        description:
          "Dynamic photo and reel-ready video capture so your team can share the atmosphere right after the event.",
        icon: "award",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Brief & Venue Scope",
        description:
          "Share your expected headcount, venue type, schedule window, and celebration theme.",
      },
      {
        step: "02",
        title: "Production Proposal",
        description:
          "We map DJ/sound requirements, performance slots, stage cues, and crew deployment.",
      },
      {
        step: "03",
        title: "Technical Alignment",
        description:
          "Coordinate audio checks, playlist curation, entry timing, and venue logistics with your organizers.",
      },
      {
        step: "04",
        title: "Live Execution",
        description:
          "Our production crew runs setup, sound, performances, and wrap-up cleanly on time.",
      },
    ],
    faqs: [
      {
        question: "What types of corporate and public events do you manage?",
        answer:
          "We handle corporate festival celebrations (such as the Salcomp Pongal Festival), annual days, brand activations, public flashmobs (such as Babu Cinemas), and cultural stage shows.",
      },
      {
        question: "Can Alphamax provide only the DJ system and live performers?",
        answer:
          "Yes. You can book a standalone elite DJ and sound setup, a live dance crew, or combine both into a full entertainment and stage-management package.",
      },
      {
        question: "How far in advance should we lock a corporate date?",
        answer:
          "Peak festival and wedding seasons fill quickly. Reach out via WhatsApp or call +91 90251 61757 with your tentative date so we can hold crew availability.",
      },
    ],
    whatsappPrompt:
      "Hi Alphamax! I'd like to enquire about corporate event management, festival entertainment, or DJ sound setup.",
    seoTitle: "Corporate Events, Festivals & Elite DJ in Tamil Nadu | Alphamax",
    seoDescription:
      "Corporate festival management, Pongal shows, flashmobs, and elite DJ systems across Kanchipuram, Chennai, and Tamil Nadu by Alphamax.",
    relatedSlugs: ["weddings", "choreography"],
  },
};

export function isServiceSlug(value: string): value is ServiceSlug {
  return (SERVICE_SLUGS as readonly string[]).includes(value);
}

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  if (!isServiceSlug(slug)) return undefined;
  return SERVICES_DATA[slug];
}
