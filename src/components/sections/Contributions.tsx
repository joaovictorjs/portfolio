import { useTranslation } from "react-i18next";
import type { Contribution } from "../../types/contribution";
import { BoxArrowUpRight } from "../icons/BoxArrowUpRight";
import { GitHub } from "../icons/GitHub";

const CONTRIBUTIONS: Contribution[] = [
    {
        id: "dfe-net",
        title: "DFe.NET",
        descriptionKey: "contributions.items.dfe-net.description",
        contributionKey: "contributions.items.dfe-net.contribution",
        stack: ["C#", "WinForms"],
        repoUrl: "https://github.com/ZeusAutomacao/DFe.NET",
    },
    {
        id: "wildest-card",
        title: "wildest-card",
        descriptionKey: "contributions.items.wildest-card.description",
        contributionKey: "contributions.items.wildest-card.contribution",
        stack: ["C"],
        repoUrl: "https://github.com/QtRoS/wildest-card",
    },
    {
        id: "skola",
        title: "skola",
        descriptionKey: "contributions.items.skola.description",
        contributionKey: "contributions.items.skola.contribution",
        stack: ["TypeScript", "HTML", "CSS", "React"],
        repoUrl: "https://github.com/h16nning/skola",
    },
];

export function Contributions() {
    const { t } = useTranslation();

    return (
        <section id="contributions" className="bg-base-100 px-4 pt-16 sm:pt-24">
            <div className="border-base-content/10 mx-auto max-w-5xl border-b pb-16 sm:pb-24">
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    {t("contributions.title")}
                </h2>

                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    {CONTRIBUTIONS.map((item) => (
                        <article key={item.id} className="card bg-base-100 card-border shadow-sm">
                            <div className="card-body">
                                <h3 className="card-title text-lg">{item.title}</h3>
                                <p className="text-base-content/80 text-sm leading-relaxed">
                                    {t(item.descriptionKey)}
                                </p>

                                <div className="bg-base-200/50 rounded-box mt-2 p-3 text-sm">
                                    <span className="text-base-content/60 block text-xs font-medium tracking-wider uppercase">
                                        {t("contributions.contributionLabel")}
                                    </span>
                                    <p className="text-base-content mt-1 leading-relaxed">
                                        {t(item.contributionKey)}
                                    </p>
                                </div>

                                <div className="mt-2 flex flex-wrap gap-2">
                                    {item.stack.map((tech) => (
                                        <span key={tech} className="badge badge-ghost">
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="card-actions mt-auto pt-4">
                                    <a
                                        href={item.repoUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn btn-outline btn-sm"
                                    >
                                        <GitHub />
                                        {t("contributions.viewRepo")}
                                    </a>
                                    <a
                                        href={`${item.repoUrl}/pulls?q=is%3Apr+state%3Aclosed+author%3Ajoaovictorjs`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn btn-primary btn-sm"
                                    >
                                        <BoxArrowUpRight />
                                        {t("contributions.viewPrs")}
                                    </a>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
