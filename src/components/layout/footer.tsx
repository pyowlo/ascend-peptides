
import Link from "next/link";
import { Facebook, Instagram } from "lucide-react";
import { TikTok, WhatsApp, AscendLogo } from "@/components/icons";

export function Footer() {
  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "https://www.facebook.com/people/AscendOfficial/61580270062079/" },
    { name: "TikTok", icon: TikTok, href: "https://www.tiktok.com/@ascendofficialph?_r=1&_t=ZS-91IBCDG5M81" },
    { name: "Instagram", icon: Instagram, href: "#" },
    { name: "WhatsApp", icon: WhatsApp, href: "#" },
  ];

  return (
    <footer className="bg-brand-dark text-white rounded-t-2xl">
      <div className="container py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 font-bold text-lg">
            <AscendLogo width={200} height={70} className="text-primary transition-transform duration-300 ease-in-out hover:scale-110" />
          </div>
          <div className="flex gap-4">
            {socialLinks.map((social) => (
              <Link key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                <social.icon className="h-6 w-6 text-gray-400 hover:text-white transition-colors hover:scale-110 hover:-rotate-12 duration-300 ease-in-out" />
              </Link>
            ))}
          </div>
        </div>
        <div className="mt-8 text-center text-sm text-gray-400 border-t border-gray-700 pt-8">
          &copy; {new Date().getFullYear()} Ascend Peptides. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
