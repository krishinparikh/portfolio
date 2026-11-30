"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/fade-in";
import { ProjectRow, splitTools } from "@/components/project-row";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const ALL_TOOLS = "all";

/** Same look as the project rows: white, rounded-xl, thin border, no shadow. */
const FIELD_STYLE =
  "h-11 rounded-xl border-border bg-white shadow-none transition-colors duration-200 hover:border-gray-400 focus-visible:border-gray-400 focus-visible:ring-0";

/** Projects without `content`, which can't be passed to a client component. */
type ListedProject = Omit<Project, "content">;

export function ProjectList({ projects }: { projects: ListedProject[] }) {
  const [query, setQuery] = useState("");
  const [tool, setTool] = useState(ALL_TOOLS);

  const tools = useMemo(
    () =>
      [...new Set(projects.flatMap((p) => splitTools(p.tools)))].sort((a, b) =>
        a.localeCompare(b),
      ),
    [projects],
  );

  const q = query.trim().toLowerCase();
  const filtered = projects.filter((p) => {
    const projectTools = splitTools(p.tools);
    if (tool !== ALL_TOOLS && !projectTools.includes(tool)) return false;
    if (!q) return true;
    return [p.title, p.description, ...projectTools].some((text) =>
      text.toLowerCase().includes(q),
    );
  });

  return (
    <div className="flex flex-col gap-4 max-w-[900px] mx-auto p-4 max-md:px-6">
      {/* Search and filter bar */}
      <div className="flex gap-3 max-md:flex-col">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-text-muted pointer-events-none" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects"
            aria-label="Search projects"
            className={cn(FIELD_STYLE, "pl-9")}
          />
        </div>
        <Select value={tool} onValueChange={setTool}>
          <SelectTrigger aria-label="Filter by tool" className={cn(FIELD_STYLE, "w-[200px] max-md:w-full data-[size=default]:h-11")}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent
            position="popper"
            sideOffset={6}
            className="max-h-96 rounded-xl border-border shadow-none"
          >
            <SelectItem value={ALL_TOOLS}>All tools</SelectItem>
            {tools.map((t) => (
              <SelectItem key={t} value={t}>
                {t}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {filtered.map((project, index) => (
        <FadeIn key={project.link + project.title} delay={index * 60}>
          <ProjectRow {...project} />
        </FadeIn>
      ))}

      {filtered.length === 0 && (
        <p className="text-center !text-text-muted py-12">No projects match your search.</p>
      )}
    </div>
  );
}
