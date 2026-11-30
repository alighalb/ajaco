import Image, { type ImageProps } from "next/image";

/** next/image bound to the pre-generated files in public/images (see lib/image-loader.ts). */
export function Picture({ name, alt, ...props }: Omit<ImageProps, "src" | "alt"> & { name: string; alt: string }) {
  return <Image src={name} alt={alt} {...props} />;
}
