import { FaArrowRight } from "react-icons/fa6";
import Text3DFlip from "../ui/text-3d-flip";
import { DemoTrigger } from "./DemoDialog";

export default function ButtonCreateProject() {
  return (
    <DemoTrigger
      demo="create-project"
      suppressHydrationWarning
      data-aos="zoom-in-left"
      className="flex h-10 items-center gap-3 rounded-lg bg-white p-2 px-3"
    >
      <span className="text-[14px] text-primary-color">
        <Text3DFlip>Create your first project</Text3DFlip>
      </span>
      <FaArrowRight className="text-primary-color" size={15} />
    </DemoTrigger>
  );
}
