"use client";

import { BiGitCompare } from "react-icons/bi";
import { CgFileDocument } from "react-icons/cg";

import { HiOutlineChip, HiOutlineDownload } from "react-icons/hi";

import { TextAnimate } from "../ui/text-animate";

import { MagicCard } from "../ui/magic-card";

export default function StepCard() {
  return (
    <>
      <div className="flex flex-col px-4 sm:px-6 lg:px-8 items-center mt-20">
        <div className="mb-6  w-30 gap-2 rounded-full border border-emerald-700/60 bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
          <p>How it work</p>
        </div>

        <div
          className="flex flex-wrap items-center justify-center gap-2 text-center font-bold
  text-3xl
  sm:text-4xl
  md:text-5xl
  lg:text-head"
        >
          <TextAnimate className="text-text-color">Simple step to smarter</TextAnimate>
          <div className="text-primary-color italic">
            <TextAnimate>APILens</TextAnimate>
          </div>
        </div>

        <div className="mt-10 grid w-full max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* first card */}
          <MagicCard className="rounded-lg shadow-sm">
            <div
              suppressHydrationWarning
              data-aos="fade-up"
              data-aos-delay="0"
              className="relative flex h-70 w-full flex-col items-center justify-center gap-4 rounded-lg border border-y-0 border-r-0 border-l-[5px] border-l-primary-color bg-white px-4 shadow-auth sm:h-72.5"
            >
              <div className="px-2 shadow-sm shadow-green-500/30 absolute top-3 left-3 py-1.5 text-[12px] rounded-full border border-primary">
                01
              </div>
              <HiOutlineDownload className="size-15" />
              <div className="flex flex-col items-center gap-3">
                <p className="text-[24px] font-bold text-text-color">Upload API</p>
                <p className="font-light text-text text-center text-description-color">
                  Import your API specification by uploading a YAML or JSON
                  file, and URL
                </p>
              </div>
            </div>
          </MagicCard>
          {/* second card */}
          <MagicCard className="rounded-lg shadow-sm">
            <div
              suppressHydrationWarning
              data-aos="fade-up"
              className="relative flex h-70 w-full flex-col items-center justify-center gap-4 rounded-lg border border-y-0 border-r-0 border-l-[5px] border-l-primary-color bg-white px-4 shadow-auth sm:h-72.5"
            >
              <div className="px-2 shadow-sm shadow-green-500/30 absolute top-3 left-3 py-1.5 text-[12px] rounded-full border border-primary">
                02
              </div>

              <BiGitCompare className="size-15" />
              <div className="flex flex-col items-center gap-3">
                <p className="text-[24px] font-bold text-text-color">Compare Versions</p>
                <p className="font-light text-text text-center text-description-color">
                  Select two versions and compare between two APIs. Our engine
                  run structure diff
                </p>
              </div>
            </div>
          </MagicCard>

          {/* third card */}
          <MagicCard className="rounded-lg shadow-sm">
            <div
              suppressHydrationWarning
              data-aos="fade-up"
              className="relative flex h-70 w-full flex-col items-center justify-center gap-4 rounded-lg border border-y-0 border-r-0 border-l-[5px] border-l-primary-color bg-white px-4 shadow-auth sm:h-72.5"
            >
              <div className="px-2 shadow-sm shadow-green-500/30 absolute top-3 left-3 py-1.5 text-[12px] rounded-full border border-primary">
                03
              </div>

              <CgFileDocument className="size-15" />
              <div className="flex flex-col items-center gap-3">
                <p className="text-[24px] font-bold text-text-color">Review Changes</p>
                <p className="font-light text-text text-center text-description-color">
                  Approve/Reject detected API changes in a structured view
                  before deployment
                </p>
              </div>
            </div>
          </MagicCard>
          {/* fouth card */}
          <MagicCard className="rounded-lg shadow-sm">
            <div
              suppressHydrationWarning
              data-aos="fade-up"
              className="relative flex h-70 w-full flex-col items-center justify-center gap-4 rounded-lg border border-y-0 border-r-0 border-l-[5px] border-l-primary-color bg-white px-4 shadow-auth sm:h-72.5"
            >
              <div className="px-2 shadow-sm shadow-green-500/30 absolute top-3 left-3 py-1.5 text-[12px] rounded-full border border-primary">
                04
              </div>

              <HiOutlineChip className="size-15" />
              <div className="flex flex-col items-center gap-3">
                <p className="text-[24px] font-bold text-text-color">AI Summary</p>
                <p className="font-light text-text text-center text-description-color">
                  Generate clear AI summaries to help teams and other users
                  understand API changes faster
                </p>
              </div>
            </div>
          </MagicCard>
        </div>
      </div>
    </>
  );
}
