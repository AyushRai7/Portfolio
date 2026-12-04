import data from "@/data/data.json";
import SectionHeader from "./UI/SectionHeader";

const ExperienceSection = () => {
  const { experience } = data.data;

  return (
    <section className="bg-black text-white py-8">
      <div className="mx-auto px-6 md:px-8 lg:px-16">
        <SectionHeader
          title="experience"
          description="A few places where I have learned, built, and contributed."
          linkText=""
          link=""
        />

        <div className="mt-8 space-y-5 px-0 xl:px-10">
          {experience.map((role) => (
            <article
              key={`${role.company}-${role.position}`}
              className="rounded-lg border border-[var(--accent)]/20 bg-[var(--card-dark)] p-5 md:p-7"
            >
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="text-xl font-mono text-white md:text-2xl">
                    {role.position}
                  </h3>
                  <p className="mt-1 font-mono text-[var(--accent)]">
                    {role.company}
                    <span className="px-2 text-gray-500">|</span>
                    <span className="text-gray-400">{role.location}</span>
                  </p>
                </div>
                <p className="shrink-0 font-mono text-sm text-gray-400">
                  {role.duration}
                </p>
              </div>

              {/* <p className="mt-5 text-sm leading-6 text-gray-300 md:text-base">
                {role.description}
              </p> */}

              <ul className="mt-4 space-y-2">
                {role.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-2 font-mono text-sm leading-6 text-gray-300"
                  >
                    <span className="text-[var(--accent)]" aria-hidden="true">
                      ▸
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {role.techStack.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md bg-[var(--card-badge)] px-3 py-1 font-mono text-xs text-gray-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
