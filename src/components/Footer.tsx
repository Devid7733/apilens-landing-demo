import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";
import CardContact from "./landing-page/CardContact";

export default function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden border border-b-green-300 bg-[linear-gradient(180deg,#ffffff_0%,#ecfdf5_20%,#bbf7d0_45%,#34d399_75%,#059669_100%)] px-5 py-14 text-emerald-950 sm:px-8 sm:py-16 md:px-10 md:py-20 lg:h-90 lg:px-16 lg:pt-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.9),transparent_35%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(16,185,129,0.28),transparent_55%)]" />
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col  lg:flex-row lg:items-start lg:justify-between">
        <div className="flex max-w-sm flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <div className="flex gap-4 items-center">
            <Image alt="Logo" src="/images/Logo.png" width={60} height={60} />
            <p className="font-bold text-[30px] text-text-color">API<span className="text-primary-color">Lens</span></p>
          </div>

          <div className="space-y-3 text-base leading-relaxed text-emerald-900/80 sm:text-lg">
            <p>Understand API changes with clarity</p>
            <p>Ship updates with confidence</p>
          </div>

          <CardContact />
        </div>

        <div className="grid grid-cols-1 gap-10 text-center sm:grid-cols-2 md:grid-cols-3 md:text-left lg:gap-16">
          <div>
            <h3 className="text-xl font-bold text-text-color sm:text-2xl">Features</h3>

            <div className="mt-5 flex flex-col gap-3 text-base text-emerald-900/70 sm:text-lg">
              <Link href="#howitwork">How it works</Link>
              <Link href="#feature">Features</Link>
            </div>
          </div>

          <div>
            <h3 className="text-xl text-text-color font-bold sm:text-2xl">Docs</h3>

            <div className="mt-5 flex flex-col gap-3 text-base text-emerald-900/70 sm:text-lg">
              <Link target="_blank" href="https://swagger.io/docs/">
                Documentation
              </Link>
              <Link
                target="_blank"
                href="https://www.postman.com/api-platform/api-documentation/"
              >
                API Guide
              </Link>
              <Link
                target="_blank"
                href="https://nextjs.org/docs/app/building-your-application"
              >
                Integration Guide
              </Link>
            </div>
          </div>

          <div className="sm:col-span-2 md:col-span-1">
            <h3 className="text-xl font-bold text-text-color sm:text-2xl">Contact us</h3>

            <div className="mt-5 flex flex-col items-center gap-3 text-base text-emerald-900/70 sm:text-lg md:items-start">
              <Link
                href="mailto:apilen10@gmail.com"
                className="flex items-center gap-3"
              >
                <Mail className="size-5 shrink-0" />
                <span className="break-all">apilen10@gmail.com</span>
              </Link>

              <Link
                href="tel:+855977999999"
                className="flex items-center gap-3"
              >
                <Phone className="size-5 shrink-0" />
                <span>+855 977 799 9999</span>
              </Link>

              <Link
                href="https://www.google.com/maps/place/Korean+HRD+Center/@11.5758517,104.883693,1070m/data=!3m1!1e3!4m14!1m7!3m6!1s0x3109519cfe734349:0x5174d2178ff95112!2sKorean+HRD+Center!8m2!3d11.5757662!4d104.8893098!16s%2Fg%2F12hn57jv7!3m5!1s0x3109519cfe734349:0x5174d2178ff95112!8m2!3d11.5757662!4d104.8893098!16s%2Fg%2F12hn57jv7?entry=ttu&g_ep=EgoyMDI2MDUyNS4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                className="flex items-center gap-3"
              >
                <MapPin className="size-5 shrink-0" />
                <span>Phnom Penh, Cambodia</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
