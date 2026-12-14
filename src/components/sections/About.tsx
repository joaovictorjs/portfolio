import { useTranslation } from "react-i18next";
import { Briefcase } from "../icons/Briefcase";
import { GeoAlt } from "../icons/GeoAlt";
import { Mortarboard } from "../icons/Mortarboard";

export function About() {
    const { t } = useTranslation();

    const summaryItems = [
        {
            icon: <GeoAlt className="text-primary size-5 shrink-0" />,
            label: t("about.location.label"),
            value: t("about.location.value"),
        },
        {
            icon: <Mortarboard className="text-primary size-5 shrink-0" />,
            label: t("about.education.label"),
            value: t("about.education.value"),
        },
        {
            icon: <Briefcase className="text-primary size-5 shrink-0" />,
            label: t("about.work.label"),
            value: (
                <>
                    {t("about.work.role")}{" "}
                    <a
                        href="https://zeusautomacao.com.br/"
                        target="_blank"
                        rel="noreferrer"
                        className="link link-hover text-primary font-medium"
                    >
                        Zeus Automação
                    </a>
                </>
            ),
        },
    ];

    return (
        <section id="about" className="bg-base-100 px-4 pt-16 sm:pt-24">
            <div className="border-base-content/10 mx-auto grid max-w-5xl gap-8 border-b pb-16 sm:pb-24 lg:grid-cols-2 lg:items-center lg:gap-12">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                        {t("about.title")}
                    </h2>
                    <p className="text-base-content/80 mt-4 text-base leading-relaxed">
                        {t("about.description")}
                    </p>
                </div>

                <div className="card bg-base-100 card-border shadow-sm">
                    <div className="card-body gap-5">
                        {summaryItems.map((item) => (
                            <div key={item.label} className="flex items-start gap-4">
                                <div className="bg-primary/10 rounded-lg p-2.5">{item.icon}</div>
                                <div>
                                    <p className="text-base-content/60 text-xs font-medium tracking-wider uppercase">
                                        {item.label}
                                    </p>
                                    <p className="mt-0.5 text-sm font-medium sm:text-base">
                                        {item.value}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
