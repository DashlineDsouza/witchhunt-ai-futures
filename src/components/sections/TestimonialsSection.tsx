import { ImagePlus, Quote, Video } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Testimonial } from "@/types";

/** Media tile: video → image → branded placeholder with an icon. */
function Media({ item }: { item: Testimonial }) {
  if (item.videoUrl) {
    return (
      <video
        className="aspect-video w-full rounded-2xl object-cover"
        src={item.videoUrl}
        poster={item.image}
        controls
        playsInline
        preload="metadata"
      />
    );
  }

  if (item.image) {
    return (
      <img
        src={item.image}
        alt={item.name}
        loading="lazy"
        className="aspect-video w-full rounded-2xl object-cover"
      />
    );
  }

  return (
    <div
      className="grid aspect-video w-full place-items-center rounded-2xl border border-dashed border-border bg-secondary"
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-2 text-primary">
        <div className="flex items-center gap-2">
          <Video className="size-6" />
          <ImagePlus className="size-6" />
        </div>
        <span className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted-foreground">
          Photo or video coming soon
        </span>
      </div>
    </div>
  );
}

export function TestimonialsSection({
  testimonials = [],
}: {
  testimonials?: Testimonial[] | undefined;
}) {
  if (!testimonials || testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="section-pad bg-secondary/40">
      <div className="shell">
        <SectionHeading
          eyebrow="Voices"
          title="What Our Builders Say"
          subtitle="Stories from participants, winners and mentors of the WitchHunt community."
        />

        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <li key={item.id} className="card-base card-hover flex flex-col gap-4 p-5">
              <Media item={item} />
              <Quote
                className="size-6 text-brand-pink"
                style={{ transform: "rotate(180deg)" }}
                aria-hidden="true"
              />
              <blockquote className="text-sm leading-relaxed text-muted-foreground">
                {item.quote}
              </blockquote>
              <div className="mt-auto border-t border-border pt-4">
                <p className="text-sm font-extrabold text-card-foreground">{item.name}</p>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                  {item.role}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
