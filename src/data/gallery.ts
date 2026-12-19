export interface GalleryVideo {
  id: number;
  title: string;
  thumbnail: string;
  youtubeId?: string;
  videoSrc?: string;
  instagramUrl?: string;
}

export const videos: GalleryVideo[] = [
  {
    id: 1,
    title: "Ayurvedic Head, Neck & Face Massage",
    thumbnail: "https://i.ytimg.com/vi/mikcHPJH7iI/hqdefault.jpg",
    youtubeId: "mikcHPJH7iI",
  },
  {
    id: 2,
    title: "The Panchakarma & Wellness Journey",
    thumbnail: "/images/about/facility1.webp",
    youtubeId: "0SJIp5LBuG0",
  },
  {
    id: 3,
    title: "Ayurvedic Cosmetology & Facial Care",
    thumbnail: "https://i.ytimg.com/vi/8RnETHAoLmk/hqdefault.jpg",
    youtubeId: "8RnETHAoLmk",
  },
];
