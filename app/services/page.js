import Link from "next/link";
import { ArrowRight, BadgeCheck, Headphones, Layers3 } from "lucide-react";
import PageHero from "@/components/PageHero";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/lib/data";

export const metadata = { title: "Services", description: "Explore Skylark services across phones importation, internet reselling, agriculture, travel, trucks, and digital assets." };

export default function ServicesPage() {
  return <><PageHero eyebrow="Our capabilities" title="Connected services for a world in" accent="motion." description="Six focused service areas, one professional partner, and a commitment to making every experience straightforward and dependable."/>
    <section className="section-pad bg-[#041126]"><div className="shell"><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{services.map((service,index)=><ServiceCard key={service.title} {...service} number={String(index+1).padStart(2,"0")}/>)}</div></div></section>
    <section className="section-pad page-bg"><div className="shell"><div className="grid gap-6 md:grid-cols-3">{[[BadgeCheck,"Quality first","Carefully selected products and professionally managed services."],[Layers3,"Integrated thinking","Cross-industry experience that creates more complete solutions."],[Headphones,"Responsive support","Accessible communication before, during, and after delivery."]].map(([Icon,title,text])=><div key={title} className="flex gap-5 border-t border-white/10 pt-7"><Icon className="shrink-0 text-gold"/><div><h3 className="font-display font-bold">{title}</h3><p className="mt-2 text-sm leading-7 text-slate-400">{text}</p></div></div>)}</div><div className="glass mt-16 flex flex-col items-start justify-between gap-8 rounded-xl p-8 md:flex-row md:items-center md:p-11"><div><h2 className="font-display text-3xl font-bold">Not sure which service fits?</h2><p className="mt-3 text-sm text-slate-400">Tell us what you need—we’ll point you in the right direction.</p></div><Link href="/contact" className="button-primary shrink-0">Talk to our team <ArrowRight size={16}/></Link></div></div></section>
  </>;
}
