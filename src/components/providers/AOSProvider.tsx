"use client";

import { useEffect } from "react";
import AOS from "aos";

export default function AOSProvider() {
  useEffect(() => {
    const timer = setTimeout(() => {
      AOS.init({
        duration: 1000,
        once: true,
        offset: 80,
      });

      AOS.refresh();
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return null;
}