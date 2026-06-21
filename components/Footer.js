import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#010816]">
      <div className="shell grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr]">
        <div><div className="flex items-center gap-3"><span className="relative h-12 w-12 overflow-hidden rounded-full border border-gold/30"><Image src="/skylark-logo.png" alt="Skylark General Solutions" fill className="scale-[1.55] object-cover object-top" /></span><strong className="font-serif tracking-[.15em]">SKYLARK</strong></div><p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">Innovative, dependable solutions across the industries that move people and businesses forward.</p></div>
        <div><h3 className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-white">Explore</h3><div className="grid gap-3 text-sm text-slate-400"><Link href="/about">About Us</Link><Link href="/services">Services</Link><Link href="/contact">Contact</Link></div></div>
        <div><h3 className="mb-4 text-xs font-bold uppercase tracking-[.2em] text-white">Connect</h3><div className="flex gap-3">{[[Facebook,"Facebook"],[Instagram,"Instagram"],[Twitter,"X"],[Linkedin,"LinkedIn"]].map(([Icon,label]) => <a key={label} href="#" aria-label={label} className="glass grid h-10 w-10 place-items-center rounded-full text-slate-300 transition hover:border-gold/50 hover:text-gold"><Icon size={16}/></a>)}</div></div>
      </div>
      <div className="shell border-t border-white/10 py-6 text-center text-xs text-slate-500">© 2026 Skylark General Solutions. Excellence Without Limit.</div>
    </footer>
  );
}
