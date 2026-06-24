import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ServiceCard({ icon: Icon, title, description, features = [], number }) {
  return (
    <article className="service-card glass group relative flex min-h-72 flex-col overflow-hidden rounded-xl p-7 transition duration-300 hover:-translate-y-2 hover:border-gold/30 hover:bg-white/[.085]">
      <div className="flex items-start justify-between"><span className="grid h-12 w-12 place-items-center rounded-lg bg-gradient-to-br from-blue-500/20 to-gold/10 text-gold"><Icon size={24} strokeWidth={1.7}/></span><span className="text-[10px] font-bold tracking-[.2em] text-slate-600">{number}</span></div>
      <h3 className="mt-8 font-display text-xl font-bold tracking-tight">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-400">{description}</p>
      {features.length > 0 && <ul className="mt-5 space-y-2 border-t border-white/10 pt-5">{features.map(feature => <li key={feature} className="flex items-center gap-2 text-xs text-slate-300"><span className="h-1.5 w-1.5 rounded-full bg-gold" />{feature}</li>)}</ul>}
      <Link href="/contact" className="mt-auto flex items-center gap-2 pt-6 text-xs font-bold text-gold">Enquire now <ArrowUpRight size={14}/></Link>
    </article>
  );
}
