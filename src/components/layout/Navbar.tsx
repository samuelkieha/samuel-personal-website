import Link from "next/link";

const navigationLinks = [
  { name: "About", href: "#about" },
  { name: "Work", href: "#work" },
  { name: "Journey", href: "#journey" },
  { name: "Insights", href: "#insights" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full  bg-[#F5F1E8]/95 backdrop-blur-md">
      <nav className="container flex min-h-20 items-center justify-between">
        <Link href="/" className="flex flex-col leading-tight">
          <span className="text-lg font-bold tracking-tight text-[#183D32]">
            Samuel Makau Kieha
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#666B65]">
            Technology | Enterprise | Community
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navigationLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#252725] transition-colors hover:text-[#C87543]"
            >
              {link.name}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="rounded-full bg-[#183D32] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#C87543]"
        >
          Let's Connect
        </a>
      </nav>
    </header>
  );
}

