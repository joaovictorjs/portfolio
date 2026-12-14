import { useTranslation } from "react-i18next";

export function Skills() {
    const { t } = useTranslation();

    const skillGroups = [
        {
            title: t("skills.areas.backend"),
            items: ["C#", "ASP.NET Core", t("skills.restApis"), "GraphQL", "EF Core"],
        },
        {
            title: t("skills.areas.database"),
            items: ["SQL", "PostgreSQL", "MySQL / MariaDB", "SQLite"],
        },
        {
            title: t("skills.areas.desktop"),
            items: ["WPF", "WinUI", "Avalonia", "WinForms"],
        },
        {
            title: t("skills.areas.devops"),
            items: ["Docker", "Git", "GitHub", "Azure", "Oracle Cloud", "dotMemory"],
        },
        {
            title: t("skills.areas.frontend"),
            items: ["HTML", "CSS", "JavaScript", "TypeScript", "React"],
        },
    ];

    return (
        <section id="skills" className="bg-base-100 px-4 pt-16 sm:pt-24">
            <div className="border-base-content/10 mx-auto max-w-5xl border-b pb-16 sm:pb-24">
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    {t("skills.title")}
                </h2>

                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    {skillGroups.map((group) => (
                        <div key={group.title} className="card bg-base-100 card-border shadow-sm">
                            <div className="card-body">
                                <h3 className="card-title text-lg">{group.title}</h3>
                                <div className="mt-2 flex flex-wrap gap-2">
                                    {group.items.map((item) => (
                                        <span key={item} className="badge badge-ghost">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
