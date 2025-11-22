
import Link from "next/link";
import { Facebook, Instagram } from "lucide-react";
import { AscendFooterLogo, TikTok } from "@/components/icons";

export function Footer() {
  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "https://www.facebook.com/people/AscendOfficial/61580270062079/" },
    { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/_ascendofficial/" },
    { name: "TikTok", icon: TikTok, href: "https://www.tiktok.com/@ascendofficialph?_r=1&_t=ZS-91IBCDG5M81" },
  ];

  const pagesLinks = [
    { href: "/about", label: "About Us" },
    { href: "/products", label: "Products" },
    { href: "/blog", label: "Blogs" },
    { href: "/faq", label: "FAQs" },
  ];

  const learnLinks = [
    { href: "/about", label: "Our Quality Promise" },
    { href: "/faq", label: "How to Store Peptides" },
    { href: "/faq", label: "Reseller Program" },
  ];

  return (
    <footer className="bg-brand-dark text-white rounded-t-4xl">
      <div className="container py-12 md:py-16 space-y-10 ">
        
        {/* Top Row: Brand Header and Tagline */}
        <div className="flex justify-between items-center pb-8">
          <Link href="/" className="flex items-center font-bold text-lg -ml-4">
            <AscendFooterLogo width={200} height={70} />
          </Link>
          <p className="hidden md:block text-lg font-light tracking-wide">
            Elevate Your Wellness.
          </p>
        </div>

        <div className="border-t border-white/20" />
        
        {/* Middle Section: Links */}
        <div className="flex flex-col md:flex-row md:justify-between items-start py-8 gap-10">
            {/* Wrapper for Pages & Learn Links */}
            <div className="grid grid-cols-2 gap-8 md:flex md:gap-16">
                <div>
                    <h3 className="font-semibold text-sm text-gray-400 mb-4">Pages</h3>
                    <ul className="space-y-3">
                    {pagesLinks.map((link) => (
                        <li key={link.href}>
                        <Link href={link.href} className="text-gray-200 hover:text-white transition-colors">
                            {link.label}
                        </Link>
                        </li>
                    ))}
                    </ul>
                </div>
                <div>
                    <h3 className="font-semibold text-sm text-gray-400 mb-4">Learn</h3>
                    <ul className="space-y-3">
                    {learnLinks.map((link) => (
                        <li key={`${link.href}-${link.label}`}>
                        <Link href={link.href} className="text-gray-200 hover:text-white transition-colors">
                            {link.label}
                        </Link>
                        </li>
                    ))}
                    </ul>
                </div>
            </div>

            {/* Contact Info */}
            <div className="w-full md:w-auto">
                <h3 className="font-semibold text-sm text-gray-400 mb-4">Contact Us</h3>
                <ul className="space-y-3">
                    <li>
                        <a href="mailto:peptides.ascend@gmail.com" className="text-gray-200 hover:text-white transition-colors break-all">
                        peptides.ascend@gmail.com
                        </a>
                    </li>
                    <li>
                        <a href="tel:+639562273044" className="text-gray-200 hover:text-white transition-colors">
                        +63 956 227 3044
                        </a>
                    </li>
                </ul>
            </div>
        </div>

        <div className="border-t border-white/20" />

        {/* Bottom Row: Socials & Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 gap-6">
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <Link key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.name} className="p-2 rounded-full border border-gray-600 hover:border-white hover:bg-white/10 transition-all">
                  <social.icon className="h-5 w-5 text-gray-300" />
                </Link>
              ))}
            </div>
            <div className="text-center md:text-right text-sm text-gray-400">
                © {new Date().getFullYear()} Ascend Peptides. All Rights Reserved.
            </div>
        </div>
        
        {/* Final Disclaimer */}
        <div className="text-center text-xs text-gray-500 max-w-4xl mx-auto pt-8">
          <p className="font-semibold">A Note on Wellness:</p>
          <p className="text-justify">
            All products are for personal wellness use. As with any supplement, we recommend you consult with your healthcare professional to see if our products are a good fit for you.
          </p>
        </div>
      </div>
    </footer>
  );
}
