import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full bg-primary text-primary-foreground py-4 shadow">
      <nav className="max-w-4xl mx-auto flex items-center justify-between px-4">
        <Link href="/" className="text-xl font-bold tracking-tight">
          Media Converter
        </Link>
        <div className="flex gap-4">
          <Link href="/audio" className="hover:underline">
            Audio
          </Link>
          <Link href="/video" className="hover:underline">
            Video
          </Link>
        </div>
      </nav>
    </header>
  );
}
