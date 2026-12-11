import { useTranslation } from "react-i18next";
import { ChevronDown } from "../icons/ChevronDown";
import { Menu } from "../icons/Menu";

const NAV_LINKS = [
    { href: "#about", key: "nav.about" },
    { href: "#skills", key: "nav.skills" },
    { href: "#experience", key: "nav.experience" },
    { href: "#projects", key: "nav.projects" },
    { href: "#contributions", key: "nav.contributions" },
] as const;

const LANGUAGES = [
    {
        code: "pt",
        label: "PT",
        name: "Português",
        flag: "https://hatscripts.github.io/circle-flags/flags/br.svg",
    },
    {
        code: "en",
        label: "EN",
        name: "English",
        flag: "https://hatscripts.github.io/circle-flags/flags/us.svg",
    },
] as const;

export function Header() {
    const { t, i18n } = useTranslation();
    const isPortuguese = (i18n.resolvedLanguage ?? i18n.language)?.startsWith("pt");
    const currentLanguage = isPortuguese ? LANGUAGES[0] : LANGUAGES[1];

    return (
        <header className="navbar bg-base-100 sticky top-0 z-50 px-4 border-b border-b-base-200">
            <div className="navbar-start">
                <div className="dropdown lg:hidden">
                    <button
                        type="button"
                        tabIndex={0}
                        aria-label="Open navigation menu"
                        className="btn btn-ghost btn-square"
                    >
                        <Menu />
                    </button>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow"
                    >
                        {NAV_LINKS.map((link) => (
                            <li key={link.href}>
                                <a href={link.href}>{t(link.key)}</a>
                            </li>
                        ))}
                    </ul>
                </div>
                <a href="#" className="btn btn-ghost text-base font-semibold sm:text-lg">
                    João Victor{" "}
                    <span className="text-sm font-normal opacity-60">(joaovictorjs)</span>
                </a>
            </div>

            <nav className="navbar-center hidden lg:flex" aria-label="Main navigation">
                <ul className="menu menu-horizontal gap-1 px-1">
                    {NAV_LINKS.map((link) => (
                        <li key={link.href}>
                            <a href={link.href}>{t(link.key)}</a>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className="navbar-end">
                <div className="dropdown dropdown-end">
                    <button
                        type="button"
                        tabIndex={0}
                        aria-label="Change language"
                        className="btn btn-ghost gap-2"
                    >
                        <img
                            src={currentLanguage.flag}
                            alt={currentLanguage.name}
                            className="size-5 rounded-full"
                        />
                        <span>{currentLanguage.label}</span>
                        <ChevronDown className="size-4" />
                    </button>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-40 p-2 shadow"
                    >
                        {LANGUAGES.map((lang) => (
                            <li key={lang.code}>
                                <button
                                    type="button"
                                    onClick={() => i18n.changeLanguage(lang.code)}
                                    className={currentLanguage.code === lang.code ? "active" : ""}
                                >
                                    <img
                                        src={lang.flag}
                                        alt={lang.name}
                                        className="size-4 rounded-full"
                                    />
                                    <span>{lang.name}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </header>
    );
}
