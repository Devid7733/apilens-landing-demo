import Image from "next/image";
import ButtonCreateProject from "./ButtonCreateProject";

export default function CreateProjectCard() {
  return (
    <>
      <div className="mt-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-6 rounded-[27px] bg-primary-color px-6 py-10 text-center sm:px-8 lg:h-60 lg:flex-row lg:gap-16 lg:text-left">
          <Image
          suppressHydrationWarning
            className="h-auto w-45 sm:w-55 lg:relative lg:right-15.5 lg:w-70"
            alt="Image"
            width={280}
            height={280}
            loading="eager"
            src="/images/Apollo.png"
            data-aos="fade-up-right"
          />
          <div suppressHydrationWarning data-aos="fade-down-right" className="flex w-full max-w-xl flex-col gap-4">
            <p className="text-2xl text-text-color  font-extrabold  sm:text-3xl lg:text-[35px]">
              Ready to use our{" "}
              <span className="text-secondary-color ">
                APILens 
              </span>
               {" "}?
            </p>
            <p className="text-white">
              Join teams who trust APILens to keep their API health and their
              integration safe
            </p>
          </div>
          <ButtonCreateProject />
        </div>
      </div>
    </>
  );
}
