import { useTranslation } from "react-i18next";
import type { Project } from "../../types/project";
import { BoxArrowUpRight } from "../icons/BoxArrowUpRight";
import { GitHub } from "../icons/GitHub";

const PROJECTS: Project[] = [
    {
        id: "gerador-chave-dfe",
        titleKey: "projects.items.gerador-chave-dfe.title",
        descriptionKey: "projects.items.gerador-chave-dfe.description",
        stack: ["TypeScript", "HTML", "CSS", "React"],
        homepage: "https://apps.joaovictorjs.dev/gerador-chave-dfe/",
        repoUrl: "https://github.com/joaovictorjs/gerador-chave-dfe",
    },
    {
        id: "formix",
        titleKey: "projects.items.formix.title",
        descriptionKey: "projects.items.formix.description",
        stack: ["C#", "Avalonia"],
        homepage: null,
        repoUrl: "https://github.com/joaovictorjs/Formix",
    },
];

export function Projects() {
    const { t } = useTranslation();

    return (
        <section id="projects" className="bg-base-100 px-4 pt-16 sm:pt-24">
            <div className="border-base-content/10 mx-auto max-w-5xl border-b pb-16 sm:pb-24">
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    {t("projects.title")}
                </h2>

                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    {PROJECTS.map((project) => {
                        const homepageUrl = project.homepage?.trim();

                        return (
                            <article
                                key={project.id}
                                className="card bg-base-100 card-border shadow-sm"
                            >
                                <div className="card-body">
                                    <h3 className="card-title text-lg">{t(project.titleKey)}</h3>
                                    <p className="text-base-content/80 text-sm leading-relaxed">
                                        {t(project.descriptionKey)}
                                    </p>

                                    <div className="mt-2 flex flex-wrap gap-2">
                                        {project.stack.map((tech) => (
                                            <span key={tech} className="badge badge-ghost">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="card-actions mt-auto pt-4">
                                        <a
                                            href={project.repoUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="btn btn-outline btn-sm"
                                        >
                                            <GitHub />
                                            {t("projects.viewRepo")}
                                        </a>
                                        {homepageUrl && (
                                            <a
                                                href={homepageUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="btn btn-primary btn-sm"
                                            >
                                                <BoxArrowUpRight />
                                                {t("projects.visitSite")}
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
