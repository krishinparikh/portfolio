import Link from "next/link";
import { CONTACT } from "@/data/constants";
import { SocialLinks } from "@/components/social-links";

export function Footer() {
  return (
    <footer className="w-full bg-white border-t border-border mt-12 py-8 px-4 max-md:px-6">
      <div className="flex items-center justify-between gap-4 max-w-[900px] mx-auto w-full max-md:flex-col max-md:items-start max-md:gap-6">
        <h1 className="!text-left !text-[1.75rem] m-0">
          <Link href="/" className="text-black no-underline opacity-20 hover:opacity-50 transition-opacity duration-200">
            Krishin Parikh
          </Link>
        </h1>
        <div className="flex items-center gap-5 max-md:gap-4">
          <a
            href={`mailto:${CONTACT.email}`}
            className="text-black no-underline opacity-20 hover:opacity-50 transition-opacity duration-200"
          >
            {CONTACT.email}
          </a>
          <SocialLinks />
        </div>
      </div>
    </footer>
  );
}
