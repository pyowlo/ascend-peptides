
import Link from "next/link";
import { Facebook, Instagram } from "lucide-react";
import { TikTok, WhatsApp, AscendLogo } from "@/components/icons";

export function Footer() {
  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "#" },
    { name: "TikTok", icon: TikTok, href: "#" },
    { name: "Instagram", icon: Instagram, href: "#" },
    { name: "WhatsApp", icon: WhatsApp, href: "#" },
  ];

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 font-bold text-lg">
            <AscendLogo width={24} height={24} className="text-primary transition-transform duration-300 ease-in-out hover:scale-110" />
            <span className="font-headline">Ascend Peptides</span>
          </div>
          <div className="flex gap-4">
            {socialLinks.map((social) => (
              <Link key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                <social.icon className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors hover:scale-110 hover:-rotate-12 duration-300 ease-in-out" />
              </Link>
            ))}
          </div>
        </div>
        <div className="mt-8 text-center text-sm text-muted-foreground border-t border-border pt-8">
          &copy; {new Date().getFullYear()} Ascend Peptides. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
