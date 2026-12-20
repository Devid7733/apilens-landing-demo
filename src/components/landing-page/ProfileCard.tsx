import Image from "next/image";
import Contact, { contacts } from "./Contact";
import { TextAnimate } from "../ui/text-animate";

type memberType = {
  name: string;
  role: string;
  image: string;
  color: string;
};

const ProfileCard = () => {
  const members: memberType[] = [
    {
      name: "Mon Sreynet",
      role: "Frontend",
      image: "/images/Sreynet.png",
      color: "bg-[#FFD9CC]",
    },
    {
      name: "Tip Dalin",
      role: "Frontend",
      image: "/images/Tip_Dalin.png",
      color: "bg-[#DDEEDB]",
    },
    {
      name: "Hor Vanlida",
      role: "Frontend",
      image: "/images/Hor_Vanlida.png",
      color: "bg-[#D9E8FF]",
    },
    {
      name: "Dong Siengly",
      role: "Backend",
      image: "/images/PP_Dong_Siengly.png",
      color: "bg-[#9FF5F3]",
    },
    {
      name: "Nam Vanna",
      role: "Frontend",
      image: "/images/PP_Nam_Vanna.png",
      color: "bg-[#E7DBFF]",
    },
    {
      name: "Heav Seima",
      role: "Frontend",
      image: "/images/SR_Heav_Seima.png",
      color: "bg-[#FFE0E6]",
    },
    {
      name: "Chheav Sarin",
      role: "Frontend",
      image: "/images/Sarin.png",
      color: "bg-[#D6F5EA]",
    },
    {
      name: "Loem Devid",
      role: "Frontend",
      image: "/images/Loem_Devid.png",
      color: "bg-[#FFE8C7]",
    },
    {
      name: "Morm Puthik",
      role: "Frontend",
      image: "/images/PP_Morm_Puthtik.png",
      color: "bg-[#DCEBFF]",
    },
  ];
  return (
    <>
      <section
        id="about-us"
        className="relative overflow-hidden px-6 py-10 mt-15"
      >
        <div className="absolute -bottom-10 -left-20 h-72 w-72 rounded-full" />
        <div className="absolute right-10 top-28 h-40 w-40 rounded-full" />

        <div className="relative mx-auto justify-center items-center max-w-7xl flex flex-col">
          <div className="space-y-8">
            <div className="flex flex-col items-center">
              <div
                suppressHydrationWarning
                data-aos="fade-down-right"
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-700/60 bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700"
              >
                About us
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
                    Meet the team behind
                  </TextAnimate>{" "}
                  <span className="text-primary-color italic">
                    {" "}
                    <TextAnimate>APILens</TextAnimate>{" "}
                  </span>
                </div>
                <p className="mt-3 max-w-2xl text-base text-description-color sm:text-lg">
                  Driven by innovation, we build intelligent solutions for API
                  evolution and collaboration.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-x-15 gap-y-8 mt-8 sm:grid-cols-2 xl:grid-cols-3">
            {members.map((member, index) => (
              <div
                data-aos="fade-up"
                data-aos-duration="700"
                suppressHydrationWarning
                key={member.name}
                className="relative flex h-72 justify-center"
              >
                <div
                  className={`relative h-56 w-52 overflow-hidden ${member.color}
       rounded-[42%_58%_70%_30%/45%_45%_55%_55%]`}
                >
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={200}
                    height={200}
                    className="absolute bottom-0 left-1/2 h-50 w-50 -translate-x-1/2 object-cover object-top"
                  />
                </div>
                <Contact contact={contacts[index]} />
                <div className="absolute bottom-6 z-20 w-44 rounded-[22px] bg-white px-4 py-3 text-center shadow-lg">
                  <h3 className="text-base font-bold text-text-color">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-primary-color">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ProfileCard;
