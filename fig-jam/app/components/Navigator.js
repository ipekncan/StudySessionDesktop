import Link from "next/link";

const links = [
  { href: "/calendar", label: "Calendar" },
  { href: "/sessions", label: "Sessions" },
  { href: "/friends", label: "Friends" },
  { href: "/profile", label: "Profile" },
  { href: "/settings", label: "Settings" },
];

export default function Navigator() {
  return (
    <div className="w-full max-w-5xl px-6">
      <nav
        aria-label="Main navigation"
        className="flex flex-wrap items-center justify-between gap-6"
      >
        <ul className="flex flex-wrap items-center justify-end gap-x-6 gap-y-2 text-sm font-medium ">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link className="Ref-Nav-Button"
                href={href}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
