import { ViewTransition } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  EnvelopeSimple,
} from "@phosphor-icons/react/dist/ssr";

import { PageEffects } from "@/components/page-effects";
import { PageTransition } from "@/components/page-transition";
import { Button } from "@/components/ui/button";
import { getAdjacentProjects, getProject, projects } from "@/lib/projects";
import { siteConfig } from "@/lib/site";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.name,
    description: project.summary,
    alternates: {
      canonical: `/work/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} | ${siteConfig.name}`,
      description: project.summary,
      url: `/work/${project.slug}`,
      siteName: siteConfig.name,
      locale: "en_US",
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { previous, next } = getAdjacentProjects(slug);

  return (
    <PageTransition>
      <main className="flex flex-1 flex-col">
        <PageEffects />

        <section className="py-14 sm:py-20">
          <div data-animate>
            <Link
              href="/#work"
              transitionTypes={["nav-back"]}
              className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft aria-hidden="true" className="size-3.5" />
              All work
            </Link>
          </div>

          <p className="mt-10 text-sm text-muted-foreground" data-animate>
            {project.year} — {project.role}
          </p>
          <ViewTransition name={`project-title-${project.slug}`} share="morph">
            <h1 className="mt-4 w-fit text-4xl font-semibold leading-tight sm:text-6xl">
              {project.name}
            </h1>
          </ViewTransition>
          <p
            className="mt-8 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg"
            data-animate
          >
            {project.summary}
          </p>
          {project.href ? (
            <div className="mt-10" data-animate>
              <Button asChild>
                <a href={project.href} target="_blank" rel="noreferrer">
                  Visit project
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </div>
          ) : null}
        </section>

        <section className="grid gap-12 border-t py-14 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="max-w-3xl" data-animate>
            <h2 className="text-xl font-semibold">Overview</h2>
            <p className="mt-6 text-sm leading-7 text-muted-foreground">
              {project.overview}
            </p>
            <ul className="mt-8 divide-y border-t">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="py-4 text-sm leading-7 text-muted-foreground"
                >
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <aside
            className="grid content-start gap-5 border-t pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
            data-animate
          >
            <div>
              <p className="text-xs uppercase text-muted-foreground">Stack</p>
              <p className="mt-2 text-sm leading-7">
                {project.stack.join(", ")}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase text-muted-foreground">Role</p>
              <p className="mt-2 text-sm leading-6">{project.role}</p>
            </div>
            <div>
              <p className="text-xs uppercase text-muted-foreground">Year</p>
              <p className="mt-2 text-sm leading-6">{project.year}</p>
            </div>
          </aside>
        </section>

        <nav
          aria-label="Project navigation"
          className="grid border-t sm:grid-cols-2"
          data-reveal
        >
          {previous ? (
            <Link
              href={`/work/${previous.slug}`}
              transitionTypes={["nav-back"]}
              className="group flex flex-col gap-2 py-6 pr-6 transition-colors hover:bg-muted/40 sm:pl-2"
            >
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <ArrowLeft
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
                />
                Previous
              </span>
              <span className="text-sm font-medium">{previous.name}</span>
            </Link>
          ) : (
            <div aria-hidden="true" />
          )}
          {next ? (
            <Link
              href={`/work/${next.slug}`}
              transitionTypes={["nav-forward"]}
              className="group flex flex-col items-end gap-2 border-t py-6 pl-6 text-right transition-colors hover:bg-muted/40 sm:border-l sm:border-t-0 sm:pr-2"
            >
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                Next
                <ArrowRight
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </span>
              <span className="text-sm font-medium">{next.name}</span>
            </Link>
          ) : (
            <div aria-hidden="true" />
          )}
        </nav>

        <footer className="mt-auto flex flex-col gap-6 border-t py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-sm leading-6 text-muted-foreground">
            Want the full story behind {project.name}? I am happy to walk
            through the architecture and decisions.
          </p>
          <Button asChild variant="outline">
            <a href={`mailto:${siteConfig.email}`}>
              Get in touch
              <EnvelopeSimple aria-hidden="true" />
            </a>
          </Button>
        </footer>
      </main>
    </PageTransition>
  );
}
