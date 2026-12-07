import type { Showcase, ShowcaseItem } from "@/data/services";
import { LazyVideo } from "./LazyVideo";
import { Media } from "./Media";
import { canShow, isFilled, Ph, PhBox, SHOW_PLACEHOLDERS } from "@/lib/placeholder";

const isVideo = (src: string) => /\.(mp4|webm)\]?$/i.test(src);
const ready = (i: ShowcaseItem) => isFilled(i.src) && isFilled(i.alt) && (!isVideo(i.src) || (i.poster ? isFilled(i.poster) : false));

/** One tile: video, image, or a labelled box in preview. Returns null in production if unfilled. */
function Tile({ item, className, sizes }: { item: ShowcaseItem; className: string; sizes: string }) {
  if (!ready(item)) {
    if (!SHOW_PLACEHOLDERS) return null;
    return (
      <div className={`relative overflow-hidden rounded-2xl border border-line ${className}`}>
        <PhBox label={item.src} className="absolute inset-0" />
      </div>
    );
  }
  return (
    <div className={`relative overflow-hidden rounded-2xl border border-line bg-ink-3 ${className}`}>
      {isVideo(item.src) ? (
        <LazyVideo src={item.src} poster={item.poster!} label={item.alt} className="absolute inset-0" />
      ) : (
        <Media src={item.src} alt={item.alt} sizes={sizes} />
      )}
    </div>
  );
}

/** Right-hand column of a service hero. Renders nothing in production until real media is added. */
export function ServiceShowcase({ showcase }: { showcase?: Showcase }) {
  if (!showcase) return null;
  const all =
    showcase.kind === "reels-posts"
      ? [...showcase.reels, ...showcase.posts]
      : showcase.kind === "lead-collage"
        ? showcase.items
        : [showcase.video];
  const filled = all.filter(ready);
  if (!SHOW_PLACEHOLDERS && filled.length === 0) return null;

  if (showcase.kind === "reels-posts") {
    // 2 reels (9:16) on the left, 2 posts (4:5) stacked on the right.
    const reels = SHOW_PLACEHOLDERS ? showcase.reels : showcase.reels.filter(ready);
    const posts = SHOW_PLACEHOLDERS ? showcase.posts : showcase.posts.filter(ready);
    return (
      <figure aria-label="Content we've made">
        <div className="grid grid-cols-[1fr_1fr_0.9fr] gap-3">
          {reels.map((r, i) => (
            <Tile key={r.src} item={r} sizes="(min-width: 1024px) 15vw, 33vw" className={`aspect-[9/16] ${i === 1 ? "mt-8" : ""}`} />
          ))}
          <div className="flex flex-col justify-center gap-3">
            {posts.map((p) => (
              <Tile key={p.src} item={p} sizes="(min-width: 1024px) 14vw, 30vw" className="aspect-[4/5]" />
            ))}
          </div>
        </div>
        <figcaption className="mt-4 flex gap-4 text-xs text-mute-2">
          <span>Reels</span>
          <span aria-hidden="true">·</span>
          <span>Posts</span>
          <span className="ml-auto">All made in-house</span>
        </figcaption>
      </figure>
    );
  }

  if (showcase.kind === "lead-collage") {
    const items = SHOW_PLACEHOLDERS ? showcase.items : showcase.items.filter(ready);
    // Masonry-style collage of Meta lead screenshots.
    // Six tiles in three equal-height columns (each column sums to the same height).
    const shapes = ["aspect-[3/4]", "aspect-square", "aspect-square", "aspect-[3/4]", "aspect-[6/7]", "aspect-[6/7]"];
    return (
      <figure aria-label="Leads generated on Meta">
        <div className="columns-2 gap-3 [&>*]:mb-3 sm:columns-3">
          {items.map((it, i) => (
            <Tile key={it.src} item={it} sizes="(min-width: 1024px) 14vw, 45vw" className={`break-inside-avoid ${shapes[i % shapes.length]}`} />
          ))}
        </div>
        <figcaption className="mt-1 text-xs text-mute-2">{showcase.caption}</figcaption>
      </figure>
    );
  }

  // Screen recording inside a simple browser frame.
  return (
    <figure aria-label="A website we built">
      <div className="overflow-hidden rounded-2xl border border-line-strong bg-ink-2 shadow-2xl shadow-royal/10">
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-3" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        </div>
        <Tile item={showcase.video} sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[16/10] !rounded-none !border-0" />
      </div>
      {canShow(showcase.caption) && (
        <figcaption className="mt-3 text-xs text-mute-2">
          <Ph>{showcase.caption}</Ph>
        </figcaption>
      )}
    </figure>
  );
}
