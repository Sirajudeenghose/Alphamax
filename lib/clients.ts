export interface ClientStory {
  id: string;
  name: string;
  detail: string;
  summary: string;
  poster: string;
  /** Faststart MP4s with short GOP (or keyint=1) for smooth scrubbing. */
  video: string;
  videoMobile: string;
}

const a = { video: "/videos/VIDEO 2 - scrub.mp4", videoMobile: "/videos/VIDEO 2 MOBILE - scrub.mp4" };
const b = { video: "/videos/VIDEO 3 - scrub.mp4", videoMobile: "/videos/VIDEO 3 MOBILE - scrub.mp4" };
const poster = (n: number) => `/images/clients/client-${n}.jpg`;

export const FEATURED_CLIENTS: ClientStory[] = [
  {
    id: "iyyanar-kamali",
    name: "Iyyanar & Kamali",
    detail: "Pondicherry · Pre-wedding",
    summary: "Candid moments and a beach pre-wedding shoot.",
    poster: "/images/clients/client-1.png",
    video: "/videos/client-1-scrub.mp4",
    videoMobile: "/videos/client-1-mobile-scrub.mp4",
  },
  {
    id: "couple-dance",
    name: "Couple Dance",
    detail: "Kanchipuram · Reception Choreography",
    summary: "Stage choreography with floral décor and fog effects.",
    poster: "/images/clients/client-2.png",
    video: "/videos/client-2-scrub.mp4",
    videoMobile: "/videos/client-2-mobile-scrub.mp4",
  },
  {
    id: "revathi-manoj",
    name: "Revathi & Manoj",
    detail: "Tamil Nadu · Wedding",
    summary: "Traditional Tamil wedding ceremony and candid coverage.",
    poster: "/images/clients/client-3.png",
    video: "/videos/client-3-scrub.mp4",
    videoMobile: "/videos/client-3-mobile-scrub.mp4",
  },
];

export const MORE_CLIENTS: ClientStory[] = [
  { id: "client-4", name: "Client name", detail: "Place · Event", summary: "One line about this event.", poster: poster(4), ...b },
  { id: "client-5", name: "Client name", detail: "Place · Event", summary: "One line about this event.", poster: poster(5), ...a },
  { id: "client-6", name: "Client name", detail: "Place · Event", summary: "One line about this event.", poster: poster(6), ...b },
];
