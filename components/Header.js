"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [["Home", "/"], ["About", "/about"], ["Services", "/services"], ["Contact", "/contact"]];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="absolute inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/25 backdrop-blur-md">
      <div className="shell flex h-[82px] items-center justify-between">
        <Link href="/" className="flex items-center gap-3" aria-label="Skylark home" onClick={() => setOpen(false)}>
          <span className="relative h-12 w-12 overflow-hidden rounded-full border border-gold/30 bg-ink">
            <Image src="/skylark-logo.png" alt="" fill priority className="scale-[1.55] object-cover object-top" />
          </span>
          <span className="leading-none"><strong className="block font-serif text-lg font-medium tracking-[.18em]">SKYLARK</strong><small className="mt-1.5 block text-[7px] tracking-[.32em] text-slate-300">GENERAL SOLUTIONS</small></span>
        </Link>
        <nav className="hidden items-center gap-9 md:flex" aria-label="Main navigation">
          {links.map(([label, href]) => <Link key={href} href={href} className={`text-sm transition hover:text-white ${pathname === href ? "text-gold" : "text-slate-300"}`}>{label}</Link>)}
        </nav>
        <Link href="/contact" className="button-primary hidden md:inline-flex">Contact Us <ArrowUpRight size={16} /></Link>
        <button className="rounded p-2 text-white md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && <nav className="glass mx-4 flex flex-col gap-2 rounded-lg p-4 md:hidden">{links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className={`rounded px-4 py-3 text-sm ${pathname === href ? "bg-gold/10 text-gold" : "text-slate-200"}`}>{label}</Link>)}</nav>}
    </header>
  );
}
