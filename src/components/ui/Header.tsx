import Link from "next/link";
import { cn } from "@/lib/utils";

interface HeaderProps {
  functionName?: string;
}

export default function Header({ functionName }: HeaderProps) {
  return (
    <header className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 shadow-md">
      <nav className="max-w-4xl mx-auto flex items-center justify-between px-4">
        <Link
          href="/"
          className="text-lg md:text-xl font-extrabold tracking-tight flex items-center gap-2"
        >
          <span className="inline-block bg-white/10 px-2 py-0.5 rounded text-base md:text-lg font-bold">
            lx-toolkit
          </span>
        </Link>
        {functionName && (
          <span className="hidden sm:inline-block text-sm md:text-base font-semibold bg-white/10 px-3 py-1 rounded ml-2">
            {functionName}
          </span>
        )}
        <div className="flex gap-2 md:gap-4 ml-auto">
          <Link
            href="/convert"
            className={cn(
              "px-3 py-1 rounded hover:bg-white/10",
              functionName === "Media Converter" && "bg-white/10 font-bold"
            )}
          >
            Convert
          </Link>
          {/* Add more tools here as you expand lx-toolkit */}
        </div>
      </nav>
    </header>
  );
}
