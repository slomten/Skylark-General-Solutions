import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

function TikTokIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.6 5.82a4.85 4.85 0 0 0 2.84 1.02v3.02a7.8 7.8 0 0 1-2.84-.55v5.82a6.13 6.13 0 1 1-5.28-6.08v3.1a3.1 3.1 0 1 0 2.25 2.98V2h3.03v3.82Z" />
    </svg>
  );
}

function WhatsAppIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.84 9.84 0 0 0-8.53 14.73L2 22l5.4-1.42A9.98 9.98 0 1 0 12.04 2Zm0 17.83a7.84 7.84 0 0 1-4-1.1l-.28-.17-3.2.84.86-3.12-.18-.3a7.82 7.82 0 1 1 6.8 3.85Zm4.3-5.87c-.23-.12-1.39-.69-1.61-.77-.21-.08-.37-.12-.53.12-.15.23-.6.76-.74.92-.13.16-.27.18-.5.06-.24-.12-1-.37-1.9-1.17a7.1 7.1 0 0 1-1.31-1.63c-.14-.24-.01-.36.1-.48.11-.1.24-.27.35-.41.12-.14.16-.24.24-.4.08-.15.04-.29-.02-.4-.06-.12-.53-1.28-.73-1.75-.19-.46-.39-.4-.53-.41h-.45c-.16 0-.41.06-.63.3-.21.23-.82.8-.82 1.96s.84 2.28.96 2.44c.12.16 1.66 2.54 4.02 3.56.56.24 1 .39 1.34.5.56.18 1.08.15 1.48.09.46-.07 1.4-.58 1.6-1.13.2-.55.2-1.03.14-1.13-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  );
}

export const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/skylarkgeneralsolutions", icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/", icon: Facebook },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: Linkedin },
  { label: "X / Twitter", href: "https://x.com/skylarkgsl", icon: Twitter },
  { label: "TikTok", href: "https://www.tiktok.com/", icon: TikTokIcon },
  { label: "WhatsApp", href: "https://wa.me/2348125318323", icon: WhatsAppIcon },
];

export default function SocialLinks({ size = "md", className = "", showLabels = false }) {
  const dimensions = size === "sm" ? "h-8 w-8" : "h-11 w-11";
  const iconSize = size === "sm" ? 14 : 18;

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`} aria-label="Social media links">
      {socialLinks.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit Skylark on ${label}`}
          title={label}
          className={`glass group inline-flex ${dimensions} items-center justify-center gap-2 rounded-full text-slate-300 transition duration-300 hover:-translate-y-0.5 hover:border-gold/60 hover:bg-gold/10 hover:text-gold ${showLabels ? "w-auto px-4" : ""}`}
        >
          <Icon size={iconSize} strokeWidth={1.8} />
          {showLabels && <span className="text-xs font-semibold">{label}</span>}
        </a>
      ))}
    </div>
  );
}
