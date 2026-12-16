import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";
import { projects } from "../lib/data";
import Heading from "../ui/heading";

export default function Projects() {
  return (
    <section className="py-12">
      <Heading>Projects</Heading>
      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((project) => (
          <div key={project.title} className="flex flex-col rounded-lg border border-neutral-800 bg-neutral-950 p-4">
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
              <Image
                src={project.image}
                alt={project.title}
                width={640}
                height={360}
                className="h-40 w-full rounded-md object-cover object-top"
              />
            </a>
            <div className="mt-4 flex items-center justify-between">
              <h3 className="font-medium text-white">{project.title}</h3>
              <div className="flex gap-3 text-neutral-500">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} on GitHub`}
                    className="hover:text-amber-400"
                  >
                    <Github size={16} />
                  </a>
                )}
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title}`}
                  className="hover:text-amber-400"
                >
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
            <p className="text-xs text-neutral-500">{project.tagline}</p>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-400">{project.description}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span key={t} className="rounded bg-neutral-900 px-2 py-0.5 text-xs text-neutral-400">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
