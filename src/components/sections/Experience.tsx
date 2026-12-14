import { useTranslation } from "react-i18next";
import { Briefcase } from "../icons/Briefcase";

interface Activity {
    title: string;
    description: string;
}

export function Experience() {
    const { t } = useTranslation();
    const activities = t("experience.activities", {
        returnObjects: true,
    }) as Activity[];

    const techStack = [
        "C#",
        ".NET",
        "ASP.NET Core",
        t("skills.restApis"),
        "GraphQL",
        "React",
        "TypeScript",
        "dotMemory",
        "SQL",
    ];

    return (
        <section id="experience" className="bg-base-100 px-4 pt-16 sm:pt-24">
            <div className="border-base-content/10 mx-auto max-w-5xl border-b pb-16 sm:pb-24">
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    {t("experience.title")}
                </h2>

                <ul className="timeline timeline-snap-icon timeline-compact timeline-vertical mt-8">
                    <li>
                        <div className="timeline-middle">
                            <Briefcase className="text-primary size-5" />
                        </div>
                        <div className="timeline-end pb-4 pl-4">
                            <time className="text-primary font-mono text-sm italic">
                                {t("experience.period")}
                            </time>
                            <div className="mt-1 flex flex-wrap items-baseline gap-x-2">
                                <h3 className="text-lg font-bold">{t("experience.role")}</h3>
                                <span className="text-base-content/60">·</span>
                                <a
                                    href="https://zeusautomacao.com.br/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="link link-hover text-primary text-sm font-medium"
                                >
                                    {t("experience.company")}
                                </a>
                            </div>

                            <div className="mt-3 flex flex-wrap gap-2">
                                {techStack.map((tech) => (
                                    <span key={tech} className="badge badge-ghost">
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <ul className="mt-4 space-y-3">
                                {activities.map((activity) => (
                                    <li key={activity.title} className="flex gap-3">
                                        <span
                                            className="bg-primary mt-2 size-1.5 shrink-0 rounded-full"
                                            aria-hidden="true"
                                        />
                                        <p className="text-base-content/80 text-sm leading-relaxed sm:text-base">
                                            <span className="text-base-content font-semibold">
                                                {activity.title}:
                                            </span>{" "}
                                            {activity.description}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <hr className="bg-base-content/15" />
                    </li>
                </ul>
            </div>
        </section>
    );
}
