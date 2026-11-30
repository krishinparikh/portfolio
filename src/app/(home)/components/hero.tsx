import Image from "next/image";
import { PhraseCarousel } from "@/components/phrase-carousel";
import { SocialLinks } from "@/components/social-links";

export function Hero() {
  return (
    <div className="flex items-center gap-8 max-w-[900px] mt-4 max-md:flex-col max-md:gap-6">
      <div className="text-right flex flex-col items-end max-w-[500px] max-md:items-center max-md:text-center max-md:max-w-full">
        <h1 className="!text-right max-md:!text-center max-md:!text-[3rem]">Krishin Parikh</h1>
        <PhraseCarousel />
        <div className="flex gap-4 justify-end">
          <SocialLinks />
        </div>
      </div>
      <Image
        src="/images/profile/headshot.jpg"
        alt="Krishin Parikh"
        width={250}
        height={250}
        className="w-[250px] h-auto rounded-[4%] shadow-[0_0_10px_rgba(0,0,0,0.07)]"
      />
    </div>
  );
}
