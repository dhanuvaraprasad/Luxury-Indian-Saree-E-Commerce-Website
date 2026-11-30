import { IMG } from "@/data/catalog";

export function StoryPage() {
  return (
    <div className="bg-ivory pt-36 pb-24">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <p className="label text-gold">Our story</p>
        <h1 className="font-display mt-4 text-6xl md:text-7xl">Rooted in Heritage. Designed for Tomorrow.</h1>
        <p className="mt-8 text-lg leading-8 text-ink/70">
          VASARA began as a conversation between a Kanchipuram weaver and a Bangalore designer who refused to treat
          silk as costume. The house now works with family looms across the south and the north, keeping korvai,
          kadhua, and jamdani as living techniques — not museum labels.
        </p>
      </div>
      <div className="mx-auto mt-16 grid max-w-6xl gap-4 px-5 md:grid-cols-2 md:px-8">
        <img src={IMG.weave} alt="Weaving" className="h-[520px] w-full object-cover" />
        <img src={IMG.boutique} alt="Atelier" className="h-[520px] w-full object-cover" />
      </div>
    </div>
  );
}

export function StaticPage({ title, body }: { title: string; body: string }) {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-40 pb-24 md:px-8">
      <h1 className="font-display text-5xl">{title}</h1>
      <p className="mt-6 leading-7 text-ink/70">{body}</p>
    </div>
  );
}
