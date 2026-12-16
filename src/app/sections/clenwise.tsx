import { ArrowRight } from "lucide-react";
import Image from "next/image";

/** Slim sticky bar at the top of the page that links to the Clenwise waitlist. */
export default function Clenwise() {
  return (
    <a
      href="https://clenwise.com"
      target="_blank"
      rel="noopener noreferrer"
      className="group sticky top-0 z-50 flex h-10 items-center justify-center gap-2.5 border-b border-neutral-200 bg-white px-4 text-[13px]"
    >
      <Image src="/clenwise-icon.svg" alt="" width={18} height={18} unoptimized className="rounded-[5px]" />
      <span className="font-semibold text-neutral-900">Clenwise</span>
      <span className="hidden text-neutral-500 sm:inline">Client work, signed off in one link.</span>
      <span className="hidden rounded-full border border-sky-200 bg-sky-50 px-2 py-px text-[11px] font-medium text-sky-700 sm:inline">
        Early access
      </span>
      <span className="ml-1 inline-flex items-center gap-1 font-medium text-neutral-900 transition group-hover:text-sky-600">
        Join the waitlist
        <ArrowRight size={13} className="transition group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}
