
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
        {/* Row 1: Brand Header */}
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center font-bold text-lg -ml-4">
            <AscendFooterLogo width={200} height={70} />
          </Link>
          <p className="hidden md:block text-lg font-light tracking-wide">
            Elevate Your Wellness.
          </p>
        </div>

        {/* Row 2: Main Information Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Column 1: Pages */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Pages</h3>
            <ul className="space-y-2">
              {pagesLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-300 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Learn */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Learn</h3>
            <ul className="space-y-2">
              {learnLinks.map((link) => (
                <li key={`${link.href}-${link.label}`}>
                  <Link href={link.href} className="text-gray-300 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Us */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-2">
              <li>
                <a href="mailto:peptides.ascend@gmail.com" className="text-gray-300 hover:text-white transition-colors break-all">
                  peptides.ascend@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+639562273044" className="text-gray-300 hover:text-white transition-colors">
                  +63 956 227 3044
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Follow Us */}
          <div className="flex flex-col items-center">
            <h3 className="font-semibold text-lg mb-4"> Follow Us</h3>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <Link key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                  <social.icon className="h-6 w-6 text-gray-400 hover:text-white transition-colors hover:scale-110 hover:-rotate-12 duration-300 ease-in-out" />
                </Link>
              ))}
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/20" />

        {/* Row 3: Copyright */}
        <div className="text-center text-sm text-gray-400">
          © {new Date().getFullYear()} Ascend Peptides. All Rights Reserved.
        </div>

        {/* Row 4: Final Disclaimer */}
        <div className="text-center text-xs text-gray-500 max-w-4xl mx-auto">
          <p className="font-semibold">A Note on Wellness:</p>
          <p>
            All products are for personal wellness use. As with any supplement, we recommend you consult with your healthcare professional to see if our products are a good fit for you.
          </p>
        </div>
      </div>
    </footer>
  );
}
