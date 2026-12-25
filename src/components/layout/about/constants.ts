import { CardData, CardKey } from "./types";

export const CARDS: Record<CardKey, CardData> = {
  Kushal: {
    key: "Kushal",
    imgSrc: "/kushal.JPG",
    rotate: -1,
  },
  TypeScript: {
    key: "TypeScript",
    imgSrc: "/typescript.svg",
    rotate: 2,
  },
  Go: {
    key: "Go",
    imgSrc: "/go.svg",
    rotate: -2,
  },
  "spirit-healer": {
    key: "spirit-healer",
    imgSrc: "/spirit-healer.png",
    rotate: -2,
  },
  resume: {
    key: "resume",
    imgSrc: "/meta/resume.webp",
    rotate: 0,
  },
};

export const CARD_W = 168;
export const CARD_H = 136;
