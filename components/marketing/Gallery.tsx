import Image from "next/image";

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const images = [
  { src: u("1518709268805-4e9042af9f23", 1600), alt: "Traveller silhouette at sunrise" },
  { src: u("1483347756197-71ef80e95f73"), alt: "Snowy mountain road" },
  { src: u("1601581875309-fafbf2d3ed3a"), alt: "Cliffside village at golden hour" },
  { src: u("1539020140153-e479b8c5e91d"), alt: "Dunes meeting the sea" },
  { src: u("1545569341-9eb8b30979d9"), alt: "Old town lantern street" },
];

export function Gallery() {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:auto-rows-[220px] md:gap-4 lg:auto-rows-[260px]">
      {images.map((img, i) => (
        <figure
          key={img.src}
          className={`group relative aspect-[4/3] overflow-hidden rounded-card md:aspect-auto ${
            i === 0 ? "md:col-span-2 md:row-span-2" : ""
          }`}
        >
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes={i === 0 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </figure>
      ))}
    </div>
  );
}
