
"use client";

import { ArrowRight } from "@gravity-ui/icons";
import { WarningIcon } from "@heroui/react";
import { ArrowRightCircle, Code2, CloudUpload, Sparkles } from "lucide-react";
import Link from "next/link";
import { HiOutlinePlay, HiSparkles } from "react-icons/hi";
import { AnimatedShinyText } from "../ui/animated-shiny-text";
import Text3DFlip from "../ui/text-3d-flip";
import { TextAnimate } from "../ui/text-animate";
import { BorderBeam } from "../ui/border-beam";
import { motion } from "framer-motion";
import { DashboardStats } from "./DashboardStatsCard";
import { DemoTrigger } from "./DemoDialog";
import { MetricCardProps } from "@/types/dashboard-ui-type";

 const smallStats: MetricCardProps[] = [
  {
    title: "API Versions",
    value: "12",
    icon: (
      <svg
        width="38"
        height="38"
        viewBox="0 0 38 38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M20.3984 27.6737C21.5937 26.4784 23.5322 26.4784 24.7275 27.6737L25.083 28.0302C26.4751 29.4222 26.4751 31.6791 25.083 33.0712L23.0957 35.0585C20.606 37.5479 16.5697 37.5479 14.0801 35.0585L12.0928 33.0712C10.7007 31.6791 10.7007 29.4222 12.0928 28.0302L12.4482 27.6737C13.6435 26.4784 15.582 26.4784 16.7773 27.6737C17.7773 28.6735 19.3985 28.6735 20.3984 27.6737ZM4.10449 12.0927C5.49654 10.7006 7.75346 10.7006 9.14551 12.0927L9.50195 12.4481C10.6973 13.6434 10.6973 15.5819 9.50195 16.7772C8.50218 17.7772 8.50218 19.3983 9.50195 20.3983C10.6973 21.5936 10.6973 23.5321 9.50195 24.7274L9.14551 25.0829C7.75346 26.4749 5.49654 26.4749 4.10449 25.0829L2.11719 23.0956C-0.372267 20.6059 -0.372264 16.5696 2.11719 14.08L4.10449 12.0927ZM28.0303 12.0927C29.4223 10.7006 31.6792 10.7006 33.0713 12.0927L35.0586 14.08C37.548 16.5696 37.548 20.6059 35.0586 23.0956L33.0713 25.0829C31.6792 26.4749 29.4223 26.4749 28.0303 25.0829L27.6738 24.7274C26.4785 23.5321 26.4785 21.5936 27.6738 20.3983C28.6736 19.3983 28.6736 17.7772 27.6738 16.7772C26.4785 15.5819 26.4785 13.6434 27.6738 12.4481L28.0303 12.0927ZM16.5361 16.536C17.6693 15.4028 19.5065 15.4028 20.6396 16.536C21.7728 17.6692 21.7728 19.5064 20.6396 20.6395C19.5065 21.7727 17.6693 21.7727 16.5361 20.6395C15.403 19.5064 15.403 17.6692 16.5361 16.536ZM14.0801 2.11707C16.5697 -0.372392 20.606 -0.372393 23.0957 2.11707L25.083 4.10437C26.4751 5.49642 26.4751 7.75334 25.083 9.14539L24.7275 9.50183C23.5322 10.6971 21.5937 10.6971 20.3984 9.50183C19.3985 8.50206 17.7773 8.50206 16.7773 9.50183C15.582 10.6971 13.6435 10.6971 12.4482 9.50183L12.0928 9.14539C10.7007 7.75334 10.7007 5.49642 12.0928 4.10437L14.0801 2.11707Z"
          fill="#10B981"
          stroke="#10B981"
          strokeWidth="0.5"
        />
      </svg>
    ),
    trend: "5",
    periodLabel: "this month",
    color: `var(--primary-color)`,
    size: "sm",

  },
  {
    title: "Total Changes",
    value: "30",
    icon: (
      <svg
        width="38"
        height="35"
        viewBox="0 0 38 35"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M31.3551 33.1407C30.1945 33.1407 29.1529 32.8062 28.2303 32.1372C27.3077 31.467 26.6679 30.6111 26.3108 29.5695H17.0703C15.1062 29.5695 13.4248 28.8701 12.026 27.4714C10.6273 26.0727 9.92797 24.3913 9.92797 22.4271C9.92797 20.463 10.6273 18.7815 12.026 17.3828C13.4248 15.9841 15.1062 15.2847 17.0703 15.2847H20.6415C21.6236 15.2847 22.4646 14.9348 23.1646 14.2348C23.8633 13.5361 24.2127 12.6956 24.2127 11.7136C24.2127 10.7315 23.8633 9.89047 23.1646 9.19052C22.4646 8.49175 21.6236 8.14237 20.6415 8.14237H11.4011C11.0142 9.18397 10.3672 10.0399 9.46014 10.7101C8.55187 11.3791 7.51742 11.7136 6.35678 11.7136C4.86879 11.7136 3.60399 11.1928 2.56239 10.1512C1.5208 9.10957 1 7.84477 1 6.35678C1 4.86879 1.5208 3.60399 2.56239 2.56239C3.60399 1.5208 4.86879 1 6.35678 1C7.51742 1 8.55187 1.3345 9.46014 2.0035C10.3672 2.6737 11.0142 3.52959 11.4011 4.57119H20.6415C22.6057 4.57119 24.2871 5.27054 25.6858 6.66926C27.0845 8.06797 27.7839 9.74941 27.7839 11.7136C27.7839 13.6777 27.0845 15.3591 25.6858 16.7579C24.2871 18.1566 22.6057 18.8559 20.6415 18.8559H17.0703C16.0883 18.8559 15.2478 19.2053 14.5491 19.9041C13.8491 20.604 13.4992 21.445 13.4992 22.4271C13.4992 23.4092 13.8491 24.2502 14.5491 24.9502C15.2478 25.6489 16.0883 25.9983 17.0703 25.9983H26.3108C26.6977 24.9567 27.3452 24.1008 28.2535 23.4306C29.1606 22.7616 30.1945 22.4271 31.3551 22.4271C32.8431 22.4271 34.1079 22.9479 35.1495 23.9895C36.1911 25.0311 36.7119 26.2959 36.7119 27.7839C36.7119 29.2719 36.1911 30.5367 35.1495 31.5783C34.1079 32.6199 32.8431 33.1407 31.3551 33.1407ZM6.35678 8.14237C6.8627 8.14237 7.28707 7.97155 7.62991 7.62991C7.97155 7.28707 8.14237 6.8627 8.14237 6.35678C8.14237 5.85086 7.97155 5.42649 7.62991 5.08365C7.28707 4.74201 6.8627 4.57119 6.35678 4.57119C5.85086 4.57119 5.42649 4.74201 5.08365 5.08365C4.74201 5.42649 4.57119 5.85086 4.57119 6.35678C4.57119 6.8627 4.74201 7.28707 5.08365 7.62991C5.42649 7.97155 5.85086 8.14237 6.35678 8.14237Z"
          fill="#61AFFE"
          fillOpacity="0.9"
        />
        <path
          d="M6.35645 0.5C7.54159 0.5 8.61718 0.822387 9.56836 1.46777L9.75684 1.60059V1.60156C10.6448 2.25763 11.3069 3.08303 11.7373 4.07129H20.6416C22.7392 4.07131 24.5474 4.82391 26.0391 6.31543C27.5308 7.80716 28.2842 9.61605 28.2842 11.7139C28.2841 13.8116 27.5307 15.6197 26.0391 17.1113C24.5474 18.603 22.7393 19.3555 20.6416 19.3555H17.0703C16.2218 19.3555 15.508 19.6522 14.9023 20.2578C14.2956 20.8647 13.9991 21.5787 13.999 22.4268C13.999 23.275 14.2954 23.9897 14.9023 24.5967C15.508 25.2023 16.2218 25.498 17.0703 25.498H25.9746C26.4052 24.5098 27.068 23.6843 27.957 23.0283C28.9527 22.294 30.0915 21.9268 31.3555 21.9268C32.9743 21.9268 34.3666 22.4995 35.5029 23.6357C36.6394 24.7722 37.2119 26.1651 37.2119 27.7842C37.2118 29.4031 36.6393 30.7953 35.5029 31.9316C34.3666 33.068 32.9744 33.6405 31.3555 33.6406C30.1705 33.6406 29.0902 33.3183 28.1279 32.6748L27.9365 32.542C27.0346 31.8868 26.3745 31.0604 25.9658 30.0693H17.0703C14.9726 30.0693 13.1645 29.3167 11.6729 27.8252C10.1811 26.3335 9.42773 24.5246 9.42773 22.4268C9.42782 20.3291 10.1812 18.5209 11.6729 17.0293C13.1645 15.5377 14.9726 14.7852 17.0703 14.7852H20.6416C21.4898 14.7851 22.2035 14.4878 22.8105 13.8809C23.4161 13.2753 23.7128 12.5623 23.7129 11.7139C23.7129 10.8653 23.4165 10.1509 22.8105 9.54395V9.54297C22.2038 8.93779 21.4896 8.6426 20.6416 8.64258H11.7373C11.3367 9.56232 10.7358 10.3413 9.93848 10.9736L9.75684 11.1123C8.76003 11.8465 7.62048 12.2139 6.35645 12.2139C4.73757 12.2138 3.34531 11.6411 2.20898 10.5049C1.07256 9.36845 0.5 7.97553 0.5 6.35645C0.500079 4.7375 1.07263 3.34533 2.20898 2.20898C3.34534 1.07263 4.7375 0.500079 6.35645 0.5ZM6.35645 5.07129C5.97639 5.07136 5.68092 5.19401 5.43652 5.4375C5.19368 5.68171 5.07136 5.9769 5.07129 6.35645C5.07129 6.73573 5.19318 7.03127 5.43555 7.27539H5.43652C5.68095 7.51896 5.97632 7.64251 6.35645 7.64258C6.73673 7.64258 7.03285 7.51904 7.27734 7.27539C7.51994 7.03121 7.64258 6.7359 7.64258 6.35645C7.64251 5.97632 7.51896 5.68095 7.27539 5.43652V5.43555C7.03127 5.19318 6.73573 5.07129 6.35645 5.07129Z"
          stroke="#61AFFE"
          strokeOpacity="0.9"
        />
      </svg>
    ),
    color: `var(--get-color)`,
     size: "sm",
  },
  {
    title: "Breaking Changes",
    value: "8",
    icon: (
      <svg
        width="37"
        height="36"
        viewBox="0 0 37 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M19.4269 11.662C19.4269 11.4132 19.3259 11.1746 19.1462 10.9987C18.9664 10.8228 18.7226 10.724 18.4683 10.724C18.2141 10.724 17.9703 10.8228 17.7905 10.9987C17.6108 11.1746 17.5098 11.4132 17.5098 11.662V22.9178C17.5098 23.1665 17.6108 23.4051 17.7905 23.581C17.9703 23.7569 18.2141 23.8557 18.4683 23.8557C18.7226 23.8557 18.9664 23.7569 19.1462 23.581C19.3259 23.4051 19.4269 23.1665 19.4269 22.9178V11.662Z"
          fill="#F93E3E"
          fillOpacity="0.9"
          stroke="#F93E3E"
        />
        <path
          d="M18.4683 27.5758C18.9978 27.5758 19.4269 27.1558 19.4269 26.6378C19.4269 26.1198 18.9978 25.6998 18.4683 25.6998C17.9389 25.6998 17.5098 26.1198 17.5098 26.6378C17.5098 27.1558 17.9389 27.5758 18.4683 27.5758Z"
          fill="#F93E3E"
          fillOpacity="0.9"
          stroke="#F93E3E"
          strokeWidth="2"
        />
        <path
          d="M31.2069 34.5183H5.79117C4.96961 34.518 4.16192 34.3111 3.44562 33.9174C2.72933 33.5237 2.12848 32.9564 1.70076 32.2701C1.27305 31.5837 1.03281 30.8013 1.00313 29.9979C0.973446 29.1945 1.15531 28.3971 1.53125 27.6823L14.2401 3.54055C14.6434 2.77523 15.2542 2.13332 16.0056 1.68519C16.757 1.23706 17.62 1 18.5 1C19.38 1 20.243 1.23706 20.9944 1.68519C21.7458 2.13332 22.3566 2.77523 22.7599 3.54055L35.4687 27.6823C35.8448 28.3973 36.0266 29.1948 35.9969 29.9983C35.9671 30.8019 35.7267 31.5844 35.2987 32.2709C34.8708 32.9573 34.2697 33.5245 33.5531 33.9181C32.8366 34.3117 32.0286 34.5184 31.2069 34.5183ZM18.5 2.8727C17.9705 2.86796 17.4502 3.00852 16.9981 3.27842C16.5461 3.54833 16.1804 3.93679 15.9425 4.39974L3.2356 28.5415C3.01023 28.9703 2.90126 29.4486 2.91914 29.9305C2.93702 30.4124 3.08116 30.8817 3.33773 31.2934C3.59429 31.7051 3.95467 32.0454 4.3843 32.2816C4.81392 32.5178 5.29838 32.6421 5.79117 32.6424H31.2069C31.6999 32.6424 32.1846 32.5184 32.6144 32.2823C33.0443 32.0462 33.405 31.706 33.6618 31.2942C33.9186 30.8825 34.0629 30.4131 34.0808 29.931C34.0988 29.449 33.9898 28.9705 33.7644 28.5415L21.0575 4.39974C20.8196 3.93679 20.4539 3.54833 20.0019 3.27842C19.5498 3.00852 19.0295 2.86796 18.5 2.8727Z"
          fill="#F93E3E"
          fillOpacity="0.9"
          stroke="#F93E3E"
          strokeWidth="2"
        />
      </svg>
    ),
    color: `var(--delete-color)`,
     size: "sm",
  },
  {
    title: "Total Members",
    value: "7",
    icon: (
      <svg
        width="44"
        height="35"
        viewBox="0 0 44 35"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M37 20.75C39.6403 22.7227 42 27.6895 42 30.7499C42 31.7033 41.3044 32.4762 40.4463 32.4762H39.5M29.5 12.6641C31.208 11.6761 32.3571 9.82938 32.3571 7.71429C32.3571 5.59919 31.208 3.7525 29.5 2.76447M3.55369 32.4762H30.9225C31.7806 32.4762 32.4762 31.7033 32.4762 30.7499C32.4762 24.7569 27.4694 19.8987 17.2381 19.8987C7.0068 19.8987 2 24.7569 2 30.7499C2 31.7033 2.69561 32.4762 3.55369 32.4762ZM22.9524 7.71429C22.9524 10.8702 20.394 13.4286 17.2381 13.4286C14.0822 13.4286 11.5238 10.8702 11.5238 7.71429C11.5238 4.55837 14.0822 2 17.2381 2C20.394 2 22.9524 4.55837 22.9524 7.71429Z"
          stroke="#FCA130"
          strokeOpacity="0.9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    ),
    trend: "3",
    periodLabel: "this month",
    color: `var(--put-color)`,
     size: "sm",
  },
];

export default function HeroSection() {

  return (
    <section className="relative overflow-hidden bg-[#F8FFFC] px-4 sm:px-6 lg:px-15 ">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(16,185,129,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,185,129,0.08)_1px,transparent_1px)] bg-size-[48px_48px]" />

      <div className="absolute left-1/2 top-1/2 h-100 w-100 -translate-x-1/2 -translate-y-1/2 rounded-full bg-linear-to-r from-emerald-200/40 to-teal-100/20 blur-3xl will-change-transform sm:h-125 sm:w-125 lg:h-187.5 lg:w-187.5" />
      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-73px)] w-full max-w-375 grid-cols-1 items-center gap-10 py-14 sm:gap-14 sm:py-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:py-18 xl:gap-24">
        <div  className="mx-auto w-full max-w-2xl lg:mx-0">
          <div
          suppressHydrationWarning
            data-aos="fade-down"
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-700/60 bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700"
          >
            <HiSparkles className="size-4" />
            <AnimatedShinyText>API Version Tracking</AnimatedShinyText>
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-4xl font-black leading-tight text-text-color sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl"
          >
            Track Compare Understand API{" "}
            <span className="text-primary-color italic">with AI</span>
          </motion.h2>



          <TextAnimate className="mt-5 max-w-2xl text-base leading-relaxed text-text-color sm:text-lg md:text-[18px]">
            APILens helps you detect changes, compare versions and understand
            impact instantly with simple AI generated summaries.
          </TextAnimate>

          <div className="mt-6 font-bold text-text-color ">
            <TextAnimate  animation="blurInUp" by="character" once>
              Stay ahead. Ship with confidence.
            </TextAnimate>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap lg:items-center">
            <DemoTrigger data-aos="zoom-out-right" suppressHydrationWarning
              demo="get-started"
              className="flex items-center justify-center gap-4 rounded-2xl bg-primary-color px-6 py-3 text-base font-bold text-white shadow-lg shadow-emerald-500/25 sm:text-lg"
            >
              <Text3DFlip>Get Started</Text3DFlip>
              <ArrowRightCircle className="size-6" />
            </DemoTrigger>

            <Link data-aos="zoom-out-left" suppressHydrationWarning
              href="#dashboard"
              className="flex items-center justify-center gap-4 rounded-2xl border-2 border-primary-color px-6 py-3 text-base font-bold text-text-color sm:text-lg"
            >
              <Text3DFlip>View Demo</Text3DFlip>

              <HiOutlinePlay className="size-6" />
            </Link>
          </div>
        </div>

        <div data-aos="zoom-in-left" suppressHydrationWarning  className="relative mx-auto w-full max-w-95 overflow-visible sm:max-w-130 md:max-w-162.5 lg:max-w-180 xl:max-w-200 animate-float-dashboard">
          <FloatingIcon className="hidden lg:flex -left-10 top-24 rotate-[-15deg] border border-primary-color">
            <Sparkles />
          </FloatingIcon>

          <FloatingIcon className="hidden lg:flex -bottom-6 left-0 rotate-12 border border-primary-color">
            <CloudUpload />
          </FloatingIcon>

          <FloatingIcon className="hidden lg:flex -right-10 -bottom-6 rotate-12 border border-primary-color">
            <Code2 />
          </FloatingIcon>

          <div className="mx-auto  lg:flex z-10 -bottom-6 mt-6 flex w-fit items-center gap-3 rounded-lg border border-red-300 bg-red-50 px-4 py-2 text-xs text-red-500 sm:text-sm lg:absolute lg:-bottom-5 lg:left-1/2 lg:-translate-x-1/2">
            <WarningIcon /> <p>2 breaking change</p>
          </div>

          <DashboardMockup />
        </div>
      </div>
    </section>
  );
}

function FloatingIcon({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`absolute z-20 hidden size-12 items-center justify-center rounded-xl bg-white shadow-xl md:size-14 lg:flex lg:size-16 ${className}`}
    >
      {children}
    </div>
  );
}

function DashboardMockup() {
  return (
    <div className="relative mx-auto w-full rounded-2xl border border-slate-200 bg-white p-4 pb-8 shadow-2xl sm:p-5 sm:pb-9 lg:p-6 xl:p-7">
      <div className="mb-5 flex flex-col gap-4 border-b pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2">
          <span className="size-4 sm:size-5 rounded-full bg-red-400" />
          <span className="size-4 sm:size-5 rounded-full bg-yellow-400" />
          <span className="size-4 sm:size-5 rounded-full bg-primary-color" />
        </div>

        <p className="font-semibold text-sm sm:text-base">payments-api</p>

        <div className="flex items-center gap-2 text-sm">
          <span className="rounded-lg border px-3 py-2">v2</span>

          <ArrowRight />

          <span className="rounded-lg border px-3 py-2">v3</span>
        </div>
      </div>

          <DashboardStats   stats={smallStats}/>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
        <CodeBox title="V2" type="old" />
        <CodeBox title="V3" type="new" />
      </div>

      <BorderBeam
        duration={6}
        size={400}
        className="from-transparent  via-lime-500 to-transparent"
      />
      <BorderBeam
        duration={6}
        delay={3}
        size={400}
        borderWidth={2}
        className="from-transparent  via-lime-500 to-transparent"
      />
    </div>
  );
}

function CodeBox({ title, type }: { title: string; type: "old" | "new" }) {
  const isOld = type === "old";

  return (
    <div
      className={`overflow-hidden rounded-2xl border ${
        isOld ? "border-red-400" : "border-emerald-400"
      }`}
    >
      <div
        className={`px-5 py-4 font-bold ${
          isOld ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-700"
        }`}
      >
        {title}
      </div>

      <pre className="p-5 text-sm leading-7">
        {`{
  "id": "pay_123",
  "amount": 199.00,
  "currency": "USD",
  ${isOld ? `"-user_id": "usr_001",` : `"+user_name": "John Dev",`}
  "status": "succeeded"
}`}
      </pre>
    </div>
  );
}
