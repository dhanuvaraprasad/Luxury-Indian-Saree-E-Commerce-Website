import { instagram } from "@/data/catalog";

export function InstagramGallery() {
  return (
    <section className="bg-beige py-20">
      <div className="mx-auto max-w-7xl px-5 text-center md:px-8">
        <p className="label text-gold">@vasara.atelier</p>
        <h2 className="font-display mt-3 text-4xl md:text-5xl">The salon, as seen</h2>
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-6">
          {instagram.map((src) => (
            <a
              key={src}
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square overflow-hidden"
            >
              <img src={src} alt="VASARA on Instagram" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
              <span className="absolute inset-0 grid place-items-center bg-burgundy/0 text-[0.65rem] tracking-[0.25em] text-ivory uppercase opacity-0 transition group-hover:bg-burgundy/40 group-hover:opacity-100">
                View
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
