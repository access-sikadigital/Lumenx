// Video content for the site. Files live in /public/videos, web-compressed
// (1080p H.264, faststart) from the 4K masters in the client Drive folder.
// uploadDate is when the masters were delivered; it feeds VideoObject schema.

export const VIDEOS = [
  {
    id: "tim-bishop",
    kind: "testimonial",
    title: "Tim Bishop on his Lumenx solar and battery install",
    label: "Customer story",
    caption: "Tim Bishop, Lumenx customer",
    description:
      "Lumenx customer Tim Bishop talks through his solar and battery installation, what the process was like, and whether he would recommend Lumenx.",
    src: "/videos/tim-bishop-testimonial.mp4",
    poster: "/videos/tim-bishop-testimonial.jpg",
    uploadDate: "2026-12-14",
  },
  {
    id: "what-lumenx-offers",
    kind: "brand",
    title: "What Lumenx offers",
    label: "About Lumenx",
    caption: "Solar, batteries and electrification, explained",
    description:
      "A short introduction to Lumenx: solar panels, batteries, EV chargers and heat pumps, installed by SAA-accredited crews across Victoria and New South Wales.",
    src: "/videos/what-lumenx-offers.mp4",
    poster: "/videos/what-lumenx-offers.jpg",
    uploadDate: "2026-12-14",
  },
];

// VideoObject nodes for JSON-LD. Pass the site domain so URLs are absolute.
export function videoSchema(domain) {
  return VIDEOS.map((v) => ({
    "@type": "VideoObject",
    "@id": `${domain}/#video-${v.id}`,
    name: v.title,
    description: v.description,
    thumbnailUrl: `${domain}${v.poster}`,
    contentUrl: `${domain}${v.src}`,
    uploadDate: v.uploadDate,
    publisher: { "@id": `${domain}/#organization` },
  }));
}
