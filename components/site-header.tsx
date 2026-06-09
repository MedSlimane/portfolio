import { GithubLogo, LinkedinLogo } from "@phosphor-icons/react/dist/ssr";

import { NavLink } from "@/components/nav-link";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

const navItems = [
  { label: "Work", hash: "#work" },
  { label: "Skills", hash: "#skills" },
  { label: "GitHub", hash: "#github" },
  { label: "Contact", hash: "#contact" },
];

const socialLinks = [
  { label: "GitHub", href: siteConfig.github, icon: GithubLogo },
  { label: "LinkedIn", href: siteConfig.linkedin, icon: LinkedinLogo },
];

export function SiteHeader() {
  return (
    <header
      className="flex flex-col gap-6 border-b py-6 sm:flex-row sm:items-center sm:justify-between"
      style={{ viewTransitionName: "site-header" }}
    >
      <NavLink
        hash="#top"
        className="text-sm font-medium"
        aria-label="Mohamed Slimane home"
      >
        Mohamed Slimane
      </NavLink>
      <div className="flex flex-wrap items-center gap-3">
        <nav className="flex flex-wrap gap-1 text-xs text-muted-foreground">
          {navItems.map(({ label, hash }) => (
            <NavLink
              key={label}
              hash={hash}
              className="px-2 py-1 transition-colors hover:text-foreground"
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="flex gap-1">
          {socialLinks.map(({ href, icon: Icon, label }) => (
            <Button asChild key={label} size="icon-xs" variant="ghost">
              <a href={href} aria-label={label} target="_blank" rel="noreferrer">
                <Icon aria-hidden="true" />
              </a>
            </Button>
          ))}
        </div>
      </div>
    </header>
  );
}
