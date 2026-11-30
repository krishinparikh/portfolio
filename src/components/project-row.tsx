import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/types";

export function splitTools(tools?: string): string[] {
  return (tools ?? "")
    .split("•")
    .map((t) => t.trim())
    .filter(Boolean);
}

export function ProjectRow({
  title,
  description,
  image,
  link,
  tools,
}: Omit<Project, "content">) {
  const toolList = splitTools(tools);

  return (
    <Link href={link} className="group block no-underline text-inherit">
      <div className="flex items-stretch gap-6 pr-4 border border-border rounded-xl bg-white overflow-hidden transition-all duration-200 hover:scale-[1.015] hover:border-gray-400 max-md:flex-col max-md:gap-0 max-md:pr-0">
        {/* Logo: fills the row's full height, no frame */}
        <div className="relative w-[220px] min-h-[130px] shrink-0 max-md:w-full max-md:h-[140px]">
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 220px"
            className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Text */}
        <div className="flex-1 min-w-0 self-center py-4 max-md:px-4">
          <h3 className="!m-0">{title}</h3>
          <p className="!text-base !mt-1 !mb-3 line-clamp-2">{description}</p>
          {toolList.length > 0 && (
            <ul
              aria-label="Tools"
              className="flex flex-wrap gap-1.5 !m-0 !p-0 list-none"
            >
              {toolList.map((tool) => (
                <li
                  key={tool}
                  className="!m-0 px-2 py-0.5 rounded-full border border-gray-300 text-xs text-gray-600"
                >
                  {tool}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Hover arrow: slides in from the left and fades in */}
        <div
          aria-hidden
          className="flex items-center justify-center size-10 shrink-0 self-center mr-2 overflow-hidden max-md:hidden"
        >
          <ArrowRight className="size-5 text-text-muted -translate-x-6 opacity-0 transition-all duration-150 ease-out group-hover:translate-x-0 group-hover:opacity-100 motion-reduce:transition-none" />
        </div>
      </div>
    </Link>
  );
}
