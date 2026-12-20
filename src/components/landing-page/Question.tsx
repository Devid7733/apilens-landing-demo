"use client";

import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Image from "next/image";
import { TextAnimate } from "../ui/text-animate";

export function Questions() {
  return (
    <div className="relative  px-15 pb-20 pt-5 sm:px-6 lg:px-8">
      <Image
        suppressHydrationWarning
        data-aos="fade-left"
        data-aos-anchor="#example-anchor"
        data-aos-offset="500"
        data-aos-duration="500"
        className="z-10 pointer-events-none absolute right-4  hidden   sm:block md:w-30 lg:-right-4 top-30 lg:w-45"
        src="/images/QuestionMark.png"
        alt="Question"
        width={150}
        height={150}
      />
      <Image
        suppressHydrationWarning
        data-aos="fade-right"
        data-aos-offset="300"
        data-aos-easing="ease-in-sine"
        src="/images/Message.png"
        alt="Message"
        className="z-10 pointer-events-none absolute -left-4 top-[70%] hidden h-auto w-22.5 md:block lg:top-180 lg:w-45"
        width={180}
        height={180}
      />
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-6 ">
        <div className="flex flex-col items-center">
          <div
            suppressHydrationWarning
            data-aos="fade-down-right"
            className="mb-6 inline-flex items-center w-23 gap-2 rounded-full border border-emerald-700/60 bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700"
          >
            Support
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
              <TextAnimate className="text-text-color">Most ask frequently</TextAnimate>{" "}
              <span className="text-primary-color italic">
                {" "}
                <TextAnimate duration={1}>Questions</TextAnimate>{" "}
              </span>
            </div>
            <TextAnimate
              className="mt-3 max-w-2xl text-base text-description-color sm:text-lg"
              animation="blurIn"
              as="h1"
            >
              Powerful feature to streamline your API review and approval
              process
            </TextAnimate>
          </div>
        </div>

        <div className="flex w-full flex-col gap-3 rounded-xl bg-secondary-color p-4 sm:p-6 lg:p-8">
          <Accordion
            sx={{
              width: "100%",
              borderRadius: "14px !important",
              border: "1px solid #E9E9E9",
              backgroundColor: "white",
              boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
              overflow: "hidden",
            }}
          >
            <AccordionSummary
              sx={{
                fontWeight: 500,
                transition: "all 0.3s ease",

                "&.Mui-expanded": {
                  color: "#10B981",
                },
              }}
              expandIcon={<ExpandMoreIcon />}
            >
              What is APILens?
            </AccordionSummary>

            <AccordionDetails>
              APILens is a platform that helps teams track and compare API
              changes. It improves collaboration and makes API updates easier to
              understand.
            </AccordionDetails>
          </Accordion>

          <Accordion
            sx={{
              width: "100%",
              borderRadius: "16px !important",
              border: "1px solid #E9E9E9",
              backgroundColor: "white",
              boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
              overflow: "hidden",
            }}
          >
            <AccordionSummary
              sx={{
                fontWeight: 500,
                transition: "all 0.3s ease",

                "&.Mui-expanded": {
                  color: "#10B981",
                },
              }}
              expandIcon={<ExpandMoreIcon />}
            >
              How does APILens detect changes?
            </AccordionSummary>

            <AccordionDetails>
              APILens automatically compares different API versions. It
              identifies breaking and non-breaking changes in a structured way.
            </AccordionDetails>
          </Accordion>

          <Accordion
            sx={{
              width: "100%",
              borderRadius: "16px !important",
              border: "1px solid #E9E9E9",
              backgroundColor: "white",
              boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
              overflow: "hidden",
            }}
          >
            <AccordionSummary
              sx={{
                fontWeight: 500,
                transition: "all 0.3s ease",

                "&.Mui-expanded": {
                  color: "#10B981",
                },
              }}
              expandIcon={<ExpandMoreIcon />}
            >
              Does APILens support AI summaries?
            </AccordionSummary>
            <AccordionDetails>
              Yes, APILens generates AI-powered summaries for API updates. This
              helps developers understand changes more quickly.
            </AccordionDetails>
          </Accordion>

          <Accordion
            sx={{
              width: "100%",
              borderRadius: "16px !important",
              border: "1px solid #E9E9E9",
              backgroundColor: "white",
              boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
              overflow: "hidden",
            }}
          >
            <AccordionSummary
              sx={{
                fontWeight: 500,
                transition: "all 0.3s ease",

                "&.Mui-expanded": {
                  color: "#10B981",
                },
              }}
              expandIcon={<ExpandMoreIcon />}
            >
              Who can use APILens?
            </AccordionSummary>
            <AccordionDetails>
              APILens is designed for developers, QA teams, and reviewers. It
              supports collaboration across the entire development workflow.
            </AccordionDetails>
          </Accordion>
          <Accordion
            sx={{
              width: "100%",
              borderRadius: "16px !important",
              border: "1px solid #E9E9E9",
              backgroundColor: "white",
              boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
              overflow: "hidden",
            }}
          >
            <AccordionSummary
              sx={{
                fontWeight: 500,
                transition: "all 0.3s ease",

                "&.Mui-expanded": {
                  color: "#10B981",
                },
              }}
              expandIcon={<ExpandMoreIcon />}
            >
              Why is API comparison important?
            </AccordionSummary>
            <AccordionDetails>
              API comparison helps teams detect issues before deployment. It
              reduces integration problems and improves system reliability.
            </AccordionDetails>
          </Accordion>

          <Accordion
            sx={{
              width: "100%",
              borderRadius: "16px !important",
              border: "1px solid #E9E9E9",
              backgroundColor: "white",
              boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
              overflow: "hidden",
            }}
          >
            <AccordionSummary
              sx={{
                fontWeight: 500,
                transition: "all 0.3s ease",

                "&.Mui-expanded": {
                  color: "#10B981",
                },
              }}
              expandIcon={<ExpandMoreIcon />}
            >
              How does APILens improve collaboration?
            </AccordionSummary>
            <AccordionDetails>
              APILens centralizes API reviews and version tracking in one
              platform. This makes communication and change management more
              organized.
            </AccordionDetails>
          </Accordion>

          <Accordion
            sx={{
              width: "100%",
              borderRadius: "16px !important",
              border: "1px solid #E9E9E9",
              backgroundColor: "white",
              boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
              overflow: "hidden",
            }}
          >
            <AccordionSummary
              sx={{
                fontWeight: 500,
                transition: "all 0.3s ease",

                "&.Mui-expanded": {
                  color: "#10B981",
                },
              }}
              expandIcon={<ExpandMoreIcon />}
            >
              Does APILens maintain API history?
            </AccordionSummary>
            <AccordionDetails>
              Yes, APILens stores API version history and change records. Teams
              can review previous updates and track API evolution over time.
            </AccordionDetails>
          </Accordion>

          <Accordion
            sx={{
              width: "100%",
              borderRadius: "16px !important",
              border: "1px solid #E9E9E9",
              backgroundColor: "white",
              boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
              overflow: "hidden",
            }}
          >
            <AccordionSummary
              sx={{
                fontWeight: 500,
                transition: "all 0.3s ease",

                "&.Mui-expanded": {
                  color: "#10B981",
                },
              }}
              expandIcon={<ExpandMoreIcon />}
            >
              Is APILens beginner friendly?
            </AccordionSummary>
            <AccordionDetails>
              Yes, APILens is designed with a clean and simple interface for
              both beginners and experienced developers.
            </AccordionDetails>
          </Accordion>
        </div>
      </div>
    </div>
  );
}
