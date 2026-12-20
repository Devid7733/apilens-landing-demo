import { TextAnimate } from "../ui/text-animate";
import Image from "next/image";

export default function Dashboard() {
  return (
    <>
      <div className="flex flex-col pt-2 px-4 sm:px-6 lg:px-11 items-center mt-20">
        <div className="flex flex-col items-center">
          <div
            suppressHydrationWarning
            data-aos="fade-down-right"
            className="mb-6 inline-flex items-center  gap-2 rounded-full border border-emerald-700/60 bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700"
          >
            Dashboard
          </div>
          <div className="mb-10 flex flex-col items-center text-center">
            <div
              className="flex flex-wrap items-center justify-center gap-2 text-center font-bold
  text-3xl
  sm:text-4xl
  md:text-5xl
  lg:text-head"
            >
              {" "}
              <TextAnimate className="text-text-color">
                See your
              </TextAnimate>{" "}
              <span className="text-primary-color italic">
                {" "}
                <TextAnimate duration={1}>Questions</TextAnimate>{" "}
              </span>
              <div className="italic text-primary-color">
                <TextAnimate>API Changes</TextAnimate>
              </div>
              <TextAnimate className="text-text-color">
                in One Place
              </TextAnimate>
            </div>
            <div>
              <TextAnimate
                className="mt-3 max-w-2xl text-base text-description-color sm:text-lg"
                animation="blurIn"
                as="h1"
              >
                View API changes, versions, and team activity in one place.
              </TextAnimate>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center px-4">
        <Image
          suppressHydrationWarning
          src="/images/Dashboard.png"
          alt="Dashboard"
          width={5364}
          height={3160}
          sizes="(max-width: 1100px) 100vw, 1100px"
          className="mt-5 h-auto w-full max-w-275"
          data-aos="fade-right"
          data-aos-offset="300"
          data-aos-easing="ease-in-sine"
        />
      </div>
    </>
  );
}
