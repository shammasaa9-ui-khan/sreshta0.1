"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { NavLogo } from "./NavLogo";
import { DesktopNav } from "./DesktopNav";
import { NavActions } from "./NavActions";
import { MobileNav } from "./MobileNav";
import { Container } from "../../common/Container"; // Adjust path if needed

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isTransparent = isHome && !scrolled;

  return (
    <header
      className={`${
        isHome ? "fixed" : "sticky"
      } top-0 left-0 right-0 z-[110] py-4 md:py-4 transition-all duration-300 ${
        isTransparent
          ? "bg-transparent border-b border-transparent"
          : "bg-white border-b border-gray-100 shadow-sm"
      }`}
    >
      <Container>
        <div className="flex items-center justify-between w-full">
          <NavLogo />
          <DesktopNav />

          <div className="flex items-center gap-4 lg:gap-6 relative z-[120]">
            <NavActions />
            <MobileNav />
          </div>
        </div>
      </Container>
    </header>
  );
};
