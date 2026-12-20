"use client";

import { ArrowLeft, House } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as motion from "motion/react-client";

const NotFoundPage = () => {
  const router = useRouter();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex w-full max-w-4xl flex-col items-center justify-center text-center"
      >
        {/* Image Section */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
          className="relative mb-8 w-full max-w-96.25"
          style={{ aspectRatio: "385/285" }}
        >
          <Image
            src="/images/NotFound.png"
            alt="Not Found"
            fill
            sizes="(max-width: 385px) 100vw, 385px"
            style={{ objectFit: "contain" }}
            priority
          />
        </motion.div>

        {/* Text Section */}
        <div className="flex w-full flex-col items-center">
          <h1 className="mb-4 font-bold text-text-color text-3xl sm:text-head">
            This endpoint does not exist.
          </h1>

          <p className="mb-10 max-w-2xl leading-7 text-description-color text-text">
            The route you requested could not be found. Check the URL or return
            to your dashboard to continue.
          </p>

          {/* Buttons Section */}
          <div className="flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
            <Link
              href="/"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary-color px-6 py-3 font-semibold text-white text-text shadow-card transition-all hover:bg-[#0e9f73] hover:shadow-card-hover active:scale-95 sm:w-auto"
            >
              <House size={18} />
              Go to home
            </Link>
            <button
              onClick={() => {router.back()}}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-stroke-card bg-white px-6 py-3 font-medium text-sub-text-color text-text transition-all hover:border-primary-color hover:text-primary-color active:scale-95 sm:w-auto"
            >
              <ArrowLeft size={18} />
              Go back
            </button>
          </div>
        </div>
      </motion.div>
    </main>
  );
};

export default NotFoundPage;
