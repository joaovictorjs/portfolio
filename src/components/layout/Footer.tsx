import { useTranslation } from "react-i18next";
import { ArrowUp } from "../icons/ArrowUp";
import { EnvelopeFill } from "../icons/EnvelopeFill";
import { GitHub } from "../icons/GitHub";
import { Linkedin } from "../icons/Linkedin";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
    const { t } = useTranslation();

    return (
        <footer className="footer bg-base-200 text-base-content border-base-300 border-t px-4 py-8">
            <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
                <p className="text-base-content/80 text-center text-sm sm:text-left">
                    © {CURRENT_YEAR} João Victor J. de Souza
                </p>

                <div className="flex flex-wrap items-center justify-center gap-2">
                    <a
                        href="https://github.com/joaovictorjs"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub"
                        className="btn btn-ghost btn-sm btn-square"
                    >
                        <GitHub />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/joaovictorjs-dev"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="LinkedIn"
                        className="btn btn-ghost btn-sm btn-square"
                    >
                        <Linkedin />
                    </a>
                    <a
                        href="mailto:skai7ami@gmail.com"
                        aria-label="Email"
                        className="btn btn-ghost btn-sm btn-square"
                    >
                        <EnvelopeFill />
                    </a>
                    <span className="bg-base-content/15 mx-1 h-4 w-px" aria-hidden="true" />
                    <a href="#" className="btn btn-ghost btn-sm gap-1.5">
                        <ArrowUp />
                        {t("footer.backToTop")}
                    </a>
                </div>
            </div>
        </footer>
    );
}
