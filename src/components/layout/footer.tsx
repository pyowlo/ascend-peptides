
import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { AscendLogo, TikTok, WhatsApp } from "@/components/icons";

export function Footer() {
  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "https://www.facebook.com/people/AscendOfficial/61580270062079/" },
    { name: "TikTok", icon: TikTok, href: "https://www.tiktok.com/@ascendofficialph?_r=1&_t=ZS-91IBCDG5M81" },
    { name: "Instagram", icon: Instagram, href: "#" },
    { name: "WhatsApp", icon: WhatsApp, href: "#" },
  ];

  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/products", label: "Products" },
  ];

  const resourceLinks = [
    { href: "/blog", label: "Blog" },
    { href: "/faq", label: "FAQs" },
    { href: "/contact", label: "Contact Us" },
  ];

  return (
    <footer className="bg-brand-dark text-white">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Column 1: Logo and About */}
          <div className="md:col-span-1 space-y-4">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg">
              <AscendLogo width={200} height={70} />
            </Link>
            <p className="text-sm text-gray-300">
              Unlock your potential with premium, science-backed peptides for health and wellness.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-300 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Resources</h3>
            <ul className="space-y-2">
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-300 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Social Media */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Follow Us</h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <Link key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                  <social.icon className="h-6 w-6 text-gray-400 hover:text-white transition-colors hover:scale-110 hover:-rotate-12 duration-300 ease-in-out" />
                </Link>
              ))}
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="mt-12 text-center text-sm text-gray-400 border-t border-gray-700 pt-8">
          &copy; {new Date().getFullYear()} Ascend Peptides. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
