import { Logo } from "./Logo";
import { NAV } from "./shared";

export function Footer() {
  return (
    <footer className="border-t border-border py-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-sm text-muted-foreground">Beyond Human Intelligence. A conceptual exploration of responsible human-machine collaboration.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {NAV.map((n) => <li key={n.href}><a href={n.href} className="inline-flex min-h-11 items-center text-muted-foreground transition-colors hover:text-cyan">{n.label}</a></li>)}
          </ul>
        </nav>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-2 border-t border-border px-5 pt-8 text-xs text-muted-foreground sm:px-8 md:flex-row md:justify-between">
        <p>Developed by <span className="text-foreground">Ayush Sinha</span> · Techfest Campus Ambassador Program — Web Development Task 1</p>
        <p>© 2026 CYBERNEX. All rights reserved.</p>
      </div>
    </footer>
  );
}
