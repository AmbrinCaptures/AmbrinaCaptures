import type { Project } from "@/content/projects";

/** The facts line under every project: organization, discipline, role, year. */
export function ProjectMeta({ project, className = "" }: { project: Project; className?: string }) {
  const items = [
    { k: "Organization", v: project.organization },
    { k: "Discipline", v: project.disciplines.join(", ") },
    { k: "Role", v: project.role },
    { k: "Relationship", v: project.relationship },
    ...(project.year ? [{ k: "Year", v: project.year }] : []),
  ];
  return (
    <dl className={`grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-5 ${className}`}>
      {items.map((i) => (
        <div key={i.k}>
          <dt className="meta">{i.k}</dt>
          <dd className="mt-1 text-[0.9375rem] leading-snug">{i.v}</dd>
        </div>
      ))}
    </dl>
  );
}
