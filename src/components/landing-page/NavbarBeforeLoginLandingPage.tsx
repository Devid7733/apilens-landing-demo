"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { DemoTrigger } from "./DemoDialog";

export default function NavbarBeforeLoginLandingPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  useEffect(() => {
    let rafId: number | null = null;

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        const sectionIds = ["feature", "dashboard", "howitwork", "about-us"];
        let currentSection = "";

        for (const id of sectionIds) {
          const section = document.getElementById(id);
          if (section) {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 120 && rect.bottom >= 120) {
              currentSection = id;
              break;
            }
          }
        }

        setActiveSection(currentSection);
        rafId = null;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);
  return (
    <nav className="sticky top-0 z-50 w-full shadow-sm border-b border-white/40 bg-emerald-50/70 px-4 py-4 backdrop-blur-sm sm:px-6 lg:px-15">
      <div className="flex items-center justify-between">
        <Link href="#hero" className="flex items-center gap-2">
          <Image src="/images/Logo.png" width={40} height={40} alt="Logo" />
          <p className="font-bold text-[19px] text-text-color">
            API<span className="text-primary-color">Lens</span>
          </p>
        </Link>
        <div className="hidden items-center gap-15 lg:flex">
          <Link
            href="#howitwork"
            onClick={() => setActiveSection("howitwork")}
            className={`duration-300 ease-in-out hover:text-primary-color transition-all ${
              activeSection === "howitwork"
                ? "text-primary-color text-base  font-bold"
                : "text-sm lg:text-base font-medium"
            }`}
          >
            How it work
          </Link>
          <Link
            onClick={() => setActiveSection("feature")}
            href="#feature"
            className={`duration-300 ease-in-out hover:text-primary-color transition-all ${
              activeSection === "feature"
                ? "text-primary-color text-base  font-bold"
                : "text-sm lg:text-base font-medium"
            }`}
          >
            Feature
          </Link>
          <Link
            href="#dashboard"
            onClick={() => setActiveSection("dashboard")}
            className={`duration-300 ease-in-out hover:text-primary-color transition-all ${
              activeSection === "dashboard"
                ? "text-primary-color text-base  font-bold"
                : "text-sm lg:text-base font-medium"
            }`}
          >
            Dashboard
          </Link>

          <Link
            href="#about-us"
            onClick={() => setActiveSection("about-us")}
            className={`duration-300 ease-in-out hover:text-primary-color transition-all ${
              activeSection === "about-us"
                ? "text-primary-color text-base font-bold"
                : "text-sm lg:text-base font-medium"
            }`}
          >
            About us
          </Link>
        </div>

        <div className="hidden items-center gap-5 lg:flex">
          <DemoTrigger
            demo="sign-in"
            className="text-sm font-medium transition hover:text-primary-color sm:text-base"
          >
            Sign in
          </DemoTrigger>

          <DemoTrigger
            demo="get-started"
            className="rounded-[10px] bg-primary-color px-4 py-2 text-sm font-medium text-white transition hover:opacity-90 sm:px-5 sm:text-base"
          >
            Get Started
          </DemoTrigger>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex rounded-lg border border-emerald-200 p-2 lg:hidden"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div
        className={`absolute left-4 right-4 top-full mt-3 flex flex-col gap-4 overflow-hidden rounded-2xl border border-emerald-100 bg-white p-4 shadow-lg transition-all duration-300 ease-in-out lg:hidden ${
          isOpen
            ? "max-h-125 translate-y-0 opacity-100"
            : "pointer-events-none max-h-0 -translate-y-3 opacity-0"
        }`}
      >
        <Link
          href="#feature"
          onClick={() => setIsOpen(false)}
          className="font-medium"
        >
          Feature
        </Link>

        <Link
          href="#dashboard"
          onClick={() => setIsOpen(false)}
          className="font-medium"
        >
          Dashboard
        </Link>

        <Link
          href="#howitwork"
          onClick={() => setIsOpen(false)}
          className="font-medium"
        >
          How it work
        </Link>

        <Link
          href="#about-us"
          onClick={() => setIsOpen(false)}
          className="font-medium"
        >
          About us
        </Link>

        <div className="h-px bg-emerald-100" />

        <DemoTrigger
          demo="sign-in"
          onClick={() => setIsOpen(false)}
          className="text-left font-medium"
        >
          Sign in
        </DemoTrigger>

        <DemoTrigger
          demo="get-started"
          onClick={() => setIsOpen(false)}
          className="rounded-[10px] bg-primary-color px-4 py-2 text-center font-medium text-white"
        >
          Get Started
        </DemoTrigger>
      </div>
    </nav>
  );
}
