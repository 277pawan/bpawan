import Timeline from "../Timeline/Timeline";

function Experience() {
  const data = [
    {
      title: "2026",
      content: (
        <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-7">
          <p className="text-sm text-[#a78bfa] font-medium mb-2">
            Jan 2026 – Present · TechBridge
          </p>
          <h3 className="text-xl md:text-2xl text-white font-semibold mb-4">
            Senior Associate Software Engineer
          </h3>
          <ul className="space-y-3 text-gray-300 text-sm md:text-base leading-relaxed list-disc pl-5 marker:text-[#a78bfa]">
            <li>
              Build and maintain UI and backend modules for government projects
              TBPAM and TBSOAR.
            </li>
            <li>
              Delivered Pixel Manipulation and Pixel Maker features with
              real-time Firebase data sync.
            </li>
            <li>
              Improve component reusability and code quality through
              cross-functional code reviews.
            </li>
          </ul>
        </article>
      ),
    },
    {
      title: "2025",
      content: (
        <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-7">
          <p className="text-sm text-[#a78bfa] font-medium mb-2">
            Jul 2025 – Nov 2025 · Predigle
          </p>
          <h3 className="text-xl md:text-2xl text-white font-semibold mb-4">
            Software Engineer
          </h3>
          <ul className="space-y-3 text-gray-300 text-sm md:text-base leading-relaxed list-disc pl-5 marker:text-[#a78bfa]">
            <li>
              Built Angular micro-frontend components for the Pandora and
              Espershield projects.
            </li>
            <li>
              Integrated Python REST APIs with the Angular frontend, connecting
              UI and backend end to end.
            </li>
          </ul>
        </article>
      ),
    },
    {
      title: "2024",
      content: (
        <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-7">
          <p className="text-sm text-[#a78bfa] font-medium mb-2">
            Feb 2024 – Jun 2025 · Rubico IT Private Limited
          </p>
          <h3 className="text-xl md:text-2xl text-white font-semibold mb-4">
            Associate Software Engineer
          </h3>
          <ul className="space-y-3 text-gray-300 text-sm md:text-base leading-relaxed list-disc pl-5 marker:text-[#a78bfa]">
            <li>
              Built backend APIs using SQL transactions and locking to keep
              concurrent updates correct.
            </li>
            <li>
              Improved load times and responsiveness by profiling and building
              reusable Angular components.
            </li>
          </ul>
        </article>
      ),
    },
  ];

  return (
    <div className="w-full">
      <Timeline data={data} />
    </div>
  );
}

export default Experience;
