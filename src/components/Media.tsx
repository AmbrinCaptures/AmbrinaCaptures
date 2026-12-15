import Image from "next/image";
import { ratioLabel, type MediaAsset } from "@/content/media";
import { AmbientVideo } from "@/components/AmbientVideo";

type Props = {
  asset: MediaAsset;
  className?: string;
  /** Responsive sizes hint for next/image. */
  sizes?: string;
  priority?: boolean;
  /** Fill the parent box instead of keeping the asset's own ratio. */
  fill?: boolean;
  imgClassName?: string;
  /** Put the placeholder label at the top, clear of the header (full-screen heroes). */
  labelTop?: boolean;
};

/**
 * Renders an image or video from the media registry, or a clearly labeled
 * placeholder (with the recommended size) when no file has been supplied.
 */
export function Media({ asset, className = "", sizes = "100vw", priority, fill, imgClassName = "", labelTop }: Props) {
  const ratio = `${asset.width} / ${asset.height}`;
  const box = fill ? "absolute inset-0" : "relative w-full";
  const style = fill ? undefined : { aspectRatio: ratio };

  if (!asset.src) {
    return (
      <div
        className={`placeholder ${box} flex ${labelTop ? "items-start pt-16 sm:pt-20" : "items-end"} overflow-hidden ${className}`}
        style={style}
        role="img"
        aria-label={`Placeholder: ${asset.alt}`}
      >
        <div className="flex w-full flex-wrap items-end justify-between gap-x-6 gap-y-1 p-4 sm:p-5">
          <span className="meta rec">Placeholder · {asset.kind === "video" ? "video" : "image"}</span>
          <span className="meta">
            {asset.width}×{asset.height} · {ratioLabel(asset.width, asset.height)}
          </span>
          {asset.note ? <span className="meta block w-full max-w-md opacity-80">{asset.note}</span> : null}
        </div>
      </div>
    );
  }

  if (asset.kind === "video" && asset.loop) {
    return (
      <div className={`${box} overflow-hidden bg-surface ${className}`} style={style}>
        <AmbientVideo asset={asset} className={imgClassName} />
      </div>
    );
  }

  if (asset.kind === "video") {
    return (
      <div className={`${box} overflow-hidden bg-surface ${className}`} style={style}>
        <video
          className={`h-full w-full object-cover ${imgClassName}`}
          src={asset.src}
          poster={asset.poster}
          controls
          playsInline
          preload="none"
          aria-label={asset.alt}
        />
      </div>
    );
  }

  return (
    <div className={`${box} overflow-hidden bg-surface ${className}`} style={style}>
      <Image
        src={asset.src}
        alt={asset.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${imgClassName}`}
      />
    </div>
  );
}
