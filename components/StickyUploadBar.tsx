"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function StickyUploadBar() {
  const pathname = usePathname();
  if (pathname === "/contact" || pathname === "/card" || pathname === "/residential") return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-slate-950/95 px-4 pb-[max(env(safe-area-inset-bottom),0.75rem)] pt-3 backdrop-blur md:hidden">
      <div className="flex items-center gap-3">
        <p className="min-w-0 flex-1 text-[13px] font-medium leading-snug text-white">
          Bill too high?
          <span className="block text-slate-300">Get yours read — free.</span>
        </p>
        <Link href="/contact" className="btn btn-primary flex-none">
          Upload My Bill
        </Link>
      </div>
    </div>
  );
}
