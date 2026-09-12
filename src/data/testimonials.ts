import type { Testimonial } from "@/types";

/**
 * Testimonials — edit only this file.
 *
 * Leave `image` / `videoUrl` empty to show the branded placeholder tile.
 * When you have the files, paste their web addresses:
 *   image: "https://yourdomain.org/images/priya.jpg",
 *   videoUrl: "https://yourdomain.org/videos/priya.mp4",
 */
export const testimonials: Testimonial[] = [
  {
    id: "testimonial-1",
    name: "Participant name",
    role: "Finalist · WitchHunt 1.0",
    quote:
      "Add the participant's words here. Their photo or a short video clip can be attached later — the space is already reserved.",
    // image: "",
    // videoUrl: "",
  },
  {
    id: "testimonial-2",
    name: "Participant name",
    role: "Mentor · WitchHunt 1.0",
    quote:
      "Add a mentor's words here. Attach a photo or a video clip whenever it's ready.",
  },
  {
    id: "testimonial-3",
    name: "Participant name",
    role: "Winner · Smart Cities track",
    quote:
      "Add a winning team member's words here. Attach a photo or a video clip whenever it's ready.",
  },
];
