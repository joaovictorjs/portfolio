import { useTranslation } from "react-i18next";
import handsomeImg from "../../assets/handsome_0.webp";
import { EnvelopeFill } from "../icons/EnvelopeFill";
import { GitHub } from "../icons/GitHub";
import { Linkedin } from "../icons/Linkedin";

export function Hero() {
    const { t } = useTranslation();

    return (
        <section className="hero bg-base-200 px-4 py-16 sm:py-24">
            <div className="hero-content max-w-2xl flex-col gap-6 text-center">
                <img
                    src={handsomeImg}
                    alt="João Victor J. de Souza"
                    className="mask mask-squircle size-32 object-cover shadow-lg sm:size-40"
                />
                <div>
                    <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
                        João Victor J. de Souza
                    </h1>
                    <p className="text-primary mt-3 text-lg font-medium sm:text-xl">
                        {t("hero.role")}
                    </p>
                    <p className="text-base-content/80 mx-auto mt-4 max-w-xl text-base leading-relaxed">
                        {t("hero.bio")}
                    </p>
                    <div className="join mt-6">
                        <a
                            href="https://github.com/joaovictorjs"
                            target="_blank"
                            rel="noreferrer"
                            className="btn join-item"
                        >
                            <GitHub />
                            GitHub
                        </a>
                        <a
                            href="https://www.linkedin.com/in/joaovictorjs-dev"
                            target="_blank"
                            rel="noreferrer"
                            className="btn join-item"
                        >
                            <Linkedin />
                            LinkedIn
                        </a>
                        <a href="mailto:skai7ami@gmail.com" className="btn join-item">
                            <EnvelopeFill />
                            {t("contact.emailLabel")}
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
