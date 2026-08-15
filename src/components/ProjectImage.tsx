"use client";

import Image from "next/image";
import { CldImage } from "next-cloudinary";

type ProjectImageProps = {
  src: string;
  alt: string;
  fill?: boolean;
  sizes?: string;
  className?: string;
  priority?: boolean;
};

/**
 * Renders a project image from either Cloudinary or the local /public folder,
 * picking the right underlying component automatically.
 *
 * - Cloudinary public IDs (e.g. "portfolio/projects/mw-sports/m1") are
 *   rendered with `CldImage`, with automatic format/quality optimization.
 * - Local paths (anything starting with "/", e.g. "/images/projects/x.png")
 *   are rendered with the standard `next/image` `Image` component.
 */
export function ProjectImage({ src, alt, fill = true, sizes, className, priority }: ProjectImageProps) {
  const isLocal = src.startsWith("/");

  if (isLocal) {
    return (
      <Image src={src} alt={alt} fill={fill} sizes={sizes} className={className} priority={priority} />
    );
  }

  return (
    <CldImage
      src={src}
      alt={alt}
      fill={fill}
      sizes={sizes}
      className={className}
      priority={priority}
      format="auto"
      quality="auto"
    />
  );
}
