import { Twitter, Linkedin, Facebook, Instagram, Youtube } from "lucide-react";
import { nav, profile } from "@/lib/data";

const socials = [
  { icon: Twitter, href: profile.social.twitter, label: "Twitter / X" },
  { icon: Linkedin, href: profile.social.linkedin, label: "LinkedIn" },
  { icon: Facebook, href: profile.social.facebook, label: "Facebook" },
  { icon: Instagram, href: profile.social.instagram, label: "Instagram" },
  { icon: Youtube, href: profile.social.youtube, label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-ink-500/70 bg-ink-950">
      <div className="container-press py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 font-display text-lg text-paper">
              <span className="h-2 w-2 rounded-full bg-wire" />
              {profile.name}
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-steel-light">
              {profile.role} at {profile.organization}. Reporting with
              accuracy, accountability, and integrity.
            </p>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest2 text-steel">
              Quick Links
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="link-underline text-sm text-steel-light hover:text-paper transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest2 text-steel">
              Connect
            </div>
            <div className="mt-4 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center border border-ink-500 text-steel-light transition-colors hover:border-wire hover:text-wire"
                >
                  <s.icon size={15} strokeWidth={1.75} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-ink-500/60 pt-6 font-mono text-[11px] text-steel md:flex-row md:items-center">
          <span>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </span>
          <span>{profile.organization} — Bureau Office</span>
        </div>
      </div>
    </footer>
  );
}
