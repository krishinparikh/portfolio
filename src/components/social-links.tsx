"use client";

// Client component on purpose: Radix's asChild can't wrap a server-rendered
// element (it arrives lazily), so the trigger would render nothing.
import Image from "next/image";
import { SOCIALS } from "@/data/constants";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export function SocialLinks() {
  return (
    <TooltipProvider>
      {SOCIALS.map(({ href, icon, name, handle }) => (
        <Tooltip key={name}>
          <TooltipTrigger asChild>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name}: ${handle}`}
              className="opacity-20 hover:opacity-50 transition-all duration-200"
            >
              <Image
                src={icon}
                alt=""
                width={30}
                height={30}
                className="hover:scale-110 transition-transform duration-200"
              />
            </a>
          </TooltipTrigger>
          <TooltipContent side="bottom" sideOffset={12}>
            {handle}
          </TooltipContent>
        </Tooltip>
      ))}
    </TooltipProvider>
  );
}
