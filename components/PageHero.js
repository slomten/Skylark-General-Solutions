export default function PageHero({ eyebrow, title, accent, description }) {
  return (
    <section className="page-bg relative overflow-hidden pb-20 pt-40 md:pb-28 md:pt-48">
      <div className="grid-fade absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="absolute right-[8%] top-28 h-64 w-64 rounded-full border border-gold/10" />
      <div className="shell relative reveal"><div className="eyebrow">{eyebrow}</div><h1 className="display max-w-4xl">{title} <span className="text-gold">{accent}</span></h1><p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">{description}</p></div>
    </section>
  );
}
