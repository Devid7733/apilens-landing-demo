import Image from "next/image";
import Linestep from "./Linestep";
import { TextAnimate } from "../ui/text-animate";

export default function FeatureCard() {
  return (
    <>
      <div className="relative mt-20 px-4 sm:px-6 lg:px-8 ">
        <div className="mx-auto flex max-w-7xl flex-col items-center ">
          <div suppressHydrationWarning
            data-aos="fade-down-right"
            className="mb-6 inline-flex items-center w-21 gap-2 rounded-full border border-emerald-700/60 bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700"
          >
            Feature
          </div>
          <div className="mb-10 flex flex-col items-center text-center">
            <div className="flex flex-wrap items-center justify-center gap-2 text-center font-bold
  text-3xl
  sm:text-4xl
  md:text-5xl
  lg:text-head">
              {" "}
              <TextAnimate className="text-text-color">Everything you need for</TextAnimate>{" "}
              <span className="text-primary-color italic">
                {" "}
                <TextAnimate>API governance</TextAnimate>{" "}
              </span>
            </div>
            <p className="mt-3 max-w-2xl text-base text-description-color sm:text-lg">
              Powerful feature to streamline your API review and approval
              process
            </p>
          </div>
          {/* first */}

          <div className=" flex flex-col items-center gap-8 sm:gap-10 md:flex-row md:gap-16 lg:gap-70">
            <Image
            suppressHydrationWarning
              src="/images/Activity.png"
              alt="pic"
              width={380}
              height={380}
              priority
              data-aos="zoom-out-right"
              data-aos-duration="800"
              className="w-50 h-50 sm:w-64 sm:h-64 lg:w-95 lg:h-95"
            />

            <div className="flex w-full max-w-md flex-col gap-4 text-center md:w-100 md:text-left lg:w-120">
              <div className="text-[30px]  sm:text-[28px] font-bold text-text-color lg:text-head">
                {" "}
                <TextAnimate animation="blurInUp" by="word" duration={0.5}>
                  System Activity
                </TextAnimate>{" "}
              </div>
              <div className="w-full md:w-75">
                <div className="lg:text-[18px] sm:text-[14px] text-[15px] text-sub-text-color">
                  {" "}
                  <TextAnimate duration={1}>
                    Track every change, decision, and activity with a complete
                    audit history.
                  </TextAnimate>{" "}
                </div>
              </div>
            </div>
          </div>

          {/* second */}
          <div className="flex flex-col-reverse items-center gap-8  sm:gap-10 md:flex-row md:gap-16 lg:gap-50">
            <div className="flex w-full max-w-sm flex-col gap-4 text-center md:w-100 md:text-left lg:w-120">
              <div className="text-[30px] sm:text-[28px] font-bold text-text-color lg:text-head">
                {" "}
                <TextAnimate animation="blurInUp" by="word" duration={0.5}>
                  Collaborative
                </TextAnimate>{" "}
              </div>
              <div className="w-full md:w-75">
                <TextAnimate
                  className="lg:text-[18px] sm:text-[14px] text-[15px] text-sub-text-color"
                  duration={1}
                >
                  Comment and discuss changes with your team in context.
                </TextAnimate>
              </div>
            </div>

            <Image
            suppressHydrationWarning
              src="/images/Collaborative.png"
              alt="pic"
              width={380}
              height={380}
              className="w-50 h-50 sm:w-64 sm:h-64 lg:w-95 lg:h-95"
              data-aos="zoom-out-left"
              data-aos-duration="800"
            />
          </div>

          {/* third */}
          <div className="flex flex-col items-center gap-8  sm:gap-10 md:flex-row md:gap-16 lg:gap-80">
            <Image
            suppressHydrationWarning
              src="/images/ChangeDetection.png"
              alt="pic"
              width={380}
              height={380}
              loading="eager"
              data-aos="zoom-out-right"
              data-aos-duration="800"
              className="w-50 h-50 sm:w-64 sm:h-64 lg:w-95 lg:h-95"
            />

            <div className="flex w-full max-w-sm flex-col gap-4 text-center md:w-100 md:text-left lg:w-130">
              <TextAnimate
                className="text-[30px] sm:text-[24px] font-bold text-text-color lg:text-head whitespace-nowrap"
                animation="blurInUp"
                by="word"
                duration={0.5}
              >
                Change Detection
              </TextAnimate>

              <div className="w-full md:w-75">
                <TextAnimate
                  className="lg:text-[18px] sm:text-[14px] text-[15px] text-sub-text-color"
                  duration={1}
                >
                  Automatically detect breaking changes and get risk levels
                  instantly.
                </TextAnimate>
              </div>
            </div>
          </div>

          {/* fouth */}
          <div className="flex flex-col-reverse items-center gap-8  sm:gap-10 md:flex-row md:gap-16 lg:gap-55">
            <div className="flex w-full max-w-md flex-col gap-4 text-center md:w-100 md:text-left lg:w-120 ">
              <TextAnimate
                animation="blurInUp"
                by="word"
                duration={0.5}
                className="text-[30px] sm:text-[28px] font-bold text-text-color lg:text-head"
              >
                API Comparison
              </TextAnimate>
              <div className="w-full md:w-75">
                <TextAnimate
                  className="lg:text-[18px] sm:text-[14px] text-[15px] text-sub-text-color"
                  duration={1}
                >
                  Side-by-side diff for endpoints, schemas, and docs. Spot
                  changes in seconds.
                </TextAnimate>
              </div>
            </div>

            <Image
            suppressHydrationWarning
              src="/images/Comparision.png"
              alt="pic"
              width={380}
              height={380}
              className="w-50 h-50 sm:w-64 sm:h-64 lg:w-95 lg:h-95"
              data-aos="zoom-out-left"
              data-aos-duration="800"
            />
          </div>

          {/* fith */}
          <div className="flex flex-col items-center gap-8  sm:gap-10 md:flex-row md:gap-16 lg:gap-80">
            <Image
            suppressHydrationWarning
              src="/images/AISummary.png"
              alt="pic"
              width={380}
              height={380}
              data-aos="zoom-out-right"
              data-aos-duration="800"
              className="w-50 h-50 sm:w-64 sm:h-64 lg:w-95 lg:h-95"
            />
            <div className="flex w-full max-w-sm flex-col gap-4 text-center md:w-100 md:text-left lg:w-120">
              <div className="text-[30px] sm:text-[28px] font-bold text-text-color lg:text-head">
                {" "}
                <TextAnimate animation="blurInUp" by="word" duration={0.5}>
                  AI Summarize
                </TextAnimate>{" "}
              </div>
              <div className="w-full md:w-75">
                <div className="lg:text-[18px] sm:text-[14px] text-[15px] text-sub-text-color">
                  {" "}
                  <TextAnimate duration={1}>
                    Get AI-powered summaries of changes, impacts, and
                    recommendations.
                  </TextAnimate>{" "}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="pointer-events-none hidden absolute top-55  md:block md:left-[47%] lg:left-1/2 -translate-x-1/2">
          <Linestep />
        </div>
      </div>
    </>
  );
}
