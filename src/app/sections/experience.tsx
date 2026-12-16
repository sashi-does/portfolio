import { experience } from "../lib/data";
import Heading from "../ui/heading";

export default function Experience() {
  return (
    <section className="py-12">
      <Heading>Experience</Heading>
      <div className="space-y-10">
        {experience.map((job) => (
          <div key={job.company}>
            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <h3 className="font-medium text-white">
                {job.role}, <span className="text-amber-400">{job.company}</span>
              </h3>
              <p className="text-sm text-neutral-500">
                {job.date} · {job.location}
              </p>
            </div>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-neutral-400 marker:text-neutral-600">
              {job.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
