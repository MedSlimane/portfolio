"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { useLenis } from "@/components/providers/smooth-scroll";

type NavLinkProps = {
  hash: string;
  className?: string;
  children: React.ReactNode;
  "aria-label"?: string;
};

/**
 * Header link that smooth-scrolls to an in-page section when already on the
 * home page, and performs a `nav-back` view transition to `/#section` from
 * any other route.
 */
export function NavLink({ hash, className, children, ...rest }: NavLinkProps) {
  const pathname = usePathname();
  const lenisRef = useLenis();

  if (pathname !== "/") {
    return (
      <Link
        href={hash === "#top" ? "/" : `/${hash}`}
        className={className}
        transitionTypes={["nav-back"]}
        {...rest}
      >
        {children}
      </Link>
    );
  }

  return (
    <a
      href={hash}
      className={className}
      onClick={(event) => {
        const lenis = lenisRef?.current;
        if (!lenis) return;
        event.preventDefault();
        lenis.scrollTo(hash === "#top" ? 0 : hash);
        window.history.replaceState(null, "", hash);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
