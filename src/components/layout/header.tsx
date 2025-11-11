"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose
} from "@/components/ui/sheet";
import { useState, useEffect } from "react";
import { useUserIsAdmin } from "@/hooks/use-user-is-admin";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { AscendLogo } from "../icons";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const isAdmin = useUserIsAdmin();
  const pathname = usePathname();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const getLinkClass = (href: string) => {
    const baseClass = "transition-colors hover:text-primary text-muted-foreground";
    // Only apply active styles on the client-side after mount
    if (!isClient) {
      return baseClass;
    }
    const isActive = (href === "/" && pathname === "/") || (href !== "/" && pathname.startsWith(href));
    return cn(baseClass, isActive && "text-primary font-semibold");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background shadow-sm">
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <AscendLogo width={200} height={70} className="text-primary transition-transform duration-300 ease-in-out hover:scale-110 hover:rotate-12" />
        </Link>
        
        {isClient && (
          <>
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={getLinkClass(link.href)}
                >
                  {link.label}
                </Link>
              ))}
              {isAdmin && (
                <Link href="/admin" className={getLinkClass("/admin")}>
                  Admin
                </Link>
              )}
            </nav>

            <div className="md:hidden">
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="text-foreground hover:bg-muted">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Toggle navigation menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="bg-background text-foreground border-l">
                  <nav className="flex flex-col gap-6 pt-12">
                    <Link href="/" className="flex items-center gap-2 font-bold text-lg mb-4" onClick={() => setIsOpen(false)}>
                      <AscendLogo width={200} height={70} className="text-primary" />
                    </Link>
                    {navLinks.map((link) => (
                      <SheetClose asChild key={link.href}>
                        <Link
                          href={link.href}
                          className={cn(getLinkClass(link.href), "text-lg")}
                        >
                          {link.label}
                        </Link>
                      </SheetClose>
                    ))}
                    {isAdmin && (
                      <SheetClose asChild>
                        <Link href="/admin" className={cn(getLinkClass("/admin"), "text-lg")}>
                          Admin
                        </Link>
                      </SheetClose>
                    )}
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
