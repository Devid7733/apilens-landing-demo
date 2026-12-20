"use client"

import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"
import {
  CircleCheckIcon,
  CircleXIcon,
  TriangleAlertIcon,
  InfoIcon,
  Loader2Icon,
} from "lucide-react"

/*
 * Sonner v2: [data-icon] is hardcoded 16×16px with justify-content:flex-start.
 * classNames.icon overrides the wrapper so our icons render correctly.
 * Content animations (icon scale-in, text slide-in) use CSS keyframes defined
 * in globals.css — separate from Sonner's own toast entrance animation.
 */

const iconAnim = "[animation:toast-icon-in_0.4s_ease-out_0.12s_both]"
const textAnim = "[animation:toast-text-in_0.4s_ease-out_0.16s_both]"
const descAnim = "[animation:toast-text-in_0.4s_ease-out_0.22s_both]"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      position="top-right"
      gap={10}
      icons={{
        success: (
          <CircleCheckIcon
            className={`size-5 text-primary-color ${iconAnim}`}
            strokeWidth={1.75}
          />
        ),
        info: (
          <InfoIcon
            className={`size-5 text-[#61affe] ${iconAnim}`}
            strokeWidth={1.75}
          />
        ),
        warning: (
          <TriangleAlertIcon
            className={`size-5 text-put-color ${iconAnim}`}
            strokeWidth={1.75}
          />
        ),
        error: (
          <CircleXIcon
            className={`size-5 text-delete-color ${iconAnim}`}
            strokeWidth={1.75}
          />
        ),
        loading: (
          <Loader2Icon
            className="size-5 animate-spin text-description-color"
            strokeWidth={1.75}
          />
        ),
      }}

      toastOptions={{
        duration: 4000,
        classNames: {
          toast: [
            "group/toast !font-poppins",
            "!bg-white/78 !backdrop-blur-sm",
            "!border",
            "!shadow-[0_0_0_1px_rgba(22,49,79,0.08),inset_0_0_0_1px_rgba(255,255,255,0.65),0_8px_32px_rgba(22,49,79,0.10),0_2px_8px_rgba(22,49,79,0.06)]",
            "hover:!shadow-[0_0_0_1px_rgba(22,49,79,0.10),inset_0_0_0_1px_rgba(255,255,255,0.65),0_14px_40px_rgba(22,49,79,0.14),0_4px_12px_rgba(22,49,79,0.08)]",
            "!rounded-xl",
            "!px-[clamp(14px,1.5vw,20px)] !py-[clamp(11px,1.2vw,16px)]",
            "!gap-[clamp(10px,1vw,14px)]",
            "!items-center !w-[clamp(300px,28vw,420px)]",
          ].join(" "),
          icon: "!size-5 !justify-center !ml-0 !mr-0",
          success: "!border-l-[6px] !border-primary-color",
          error: "!border-l-[6px] !border-delete-color",
          warning: "!border-l-[6px] !border-put-color",
          info: "!border-l-[6px] !border-[#61affe]",
          title: `!text-text-color !font-semibold !text-[length:var(--text)] ${textAnim}`,
          description: `!text-sub-text-color !text-[length:var(--description)] !leading-relaxed !mt-0.5 ${descAnim}`,
          closeButton: [
            "!bg-white/60 !backdrop-blur-sm !border !border-white/70 !text-description-color !rounded-xl",
            "!transition-all !duration-150",
            "hover:!bg-secondary-color/80 hover:!text-primary-color hover:!border-primary-color/20",
          ].join(" "),
          actionButton: [
            "!bg-primary-color !text-white !rounded-xl !font-semibold",
            "!text-[length:var(--description)] hover:!bg-[#0e9f73]",
          ].join(" "),
          cancelButton: [
            "!bg-white/60 !text-sub-text-color !rounded-xl !font-medium",
            "!text-[length:var(--description)] hover:!bg-secondary-color/80 hover:!text-primary-color",
          ].join(" "),
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
