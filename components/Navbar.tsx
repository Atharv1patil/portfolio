"use client";
import { useState } from "react";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
  NavbarLogo,
} from "@/components/ui/resizable-navbar";
import { Button } from "./retroui/Button";

export default function PortfolioNavbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "About", link: "#about" },
    { name: "Projects", link: "#ProjectsExperience" },
    { name: "Skills", link: "#skills" },
    { name: "Contact", link: "#contact" },
  ];

  return (
    <>
      <Navbar>
        {/* Desktop Navbar */}
        <NavBody>
          <NavbarLogo />

          <NavItems items={navItems} />

          <div className="flex items-center gap-3">
            <Button size="md" variant="default" asChild>
              <a href="#contact">Hire Me →</a>
            </Button>
          </div>
        </NavBody>

        {/* Mobile Navbar */}
        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />
            <MobileNavToggle
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />
          </MobileNavHeader>

          <MobileNavMenu
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          >
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.link}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-4 text-md font-head hover:text-primary transition-colors border-b border-black/10 last:border-none"
              >
                {item.name}
              </a>
            ))}

            <div className="pt-8">
              <Button

                asChild
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <a href="#contact">Hire Me →</a>
              </Button>
            </div>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>

     
      
    </>
  );
}