import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { ChevronDown } from "../icons/ChevronDown";
import { Menu } from "../icons/Menu";

const NAV_LINKS = [
    { href: "#about", key: "nav.about" },
    { href: "#skills", key: "nav.skills" },
    { href: "#experience", key: "nav.experience" },
    { href: "#projects", key: "nav.projects" },
    { href: "#contributions", key: "nav.contributions" },
    { href: "#contact", key: "nav.contact" },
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
    const langDetailsRef = useRef<HTMLDetailsElement>(null);

    const isPortuguese = (i18n.resolvedLanguage ?? i18n.language)?.startsWith("pt");
    const currentLanguage = isPortuguese ? LANGUAGES[0] : LANGUAGES[1];

    useEffect(() => {
        const handlePointerDown = (event: PointerEvent) => {
            const details = langDetailsRef.current;
            if (details?.open && !details.contains(event.target as Node)) {
                details.open = false;
            }
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            const details = langDetailsRef.current;
            if (event.key === "Escape" && details?.open) {
                details.open = false;
            }
        };

        document.addEventListener("pointerdown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    const handleLanguageSelect = (code: string) => {
        void i18n.changeLanguage(code);
        if (langDetailsRef.current) {
            langDetailsRef.current.open = false;
        }
    };

    return (
        <header className="navbar bg-base-100 border-b-base-300 sticky top-0 z-50 border-b px-2 sm:px-4">
            <div className="navbar-start min-w-0">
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
                <a
                    href="#"
                    className="btn btn-ghost truncate px-2 text-base font-semibold sm:px-4 sm:text-lg"
                >
                    João Victor{" "}
                    <span className="hidden text-sm font-normal opacity-60 sm:inline">
                        (joaovictorjs)
                    </span>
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
                <details ref={langDetailsRef} className="dropdown dropdown-end group">
                    <summary
                        aria-label="Change language"
                        className="btn btn-ghost list-none gap-2 px-2 sm:px-4 [&::-webkit-details-marker]:hidden"
                    >
                        <img
                            src={currentLanguage.flag}
                            alt={currentLanguage.name}
                            className="size-5 rounded-full"
                        />
                        <span>{currentLanguage.label}</span>
                        <ChevronDown className="size-4 transition-transform duration-200 group-open:rotate-180" />
                    </summary>
                    <ul className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-40 p-2 shadow">
                        {LANGUAGES.map((lang) => (
                            <li key={lang.code}>
                                <button
                                    type="button"
                                    onClick={() => handleLanguageSelect(lang.code)}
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
                </details>
            </div>
        </header>
    );
}
