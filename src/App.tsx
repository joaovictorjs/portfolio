import { useTranslation } from "react-i18next";

export default function App() {
    const {t} = useTranslation()
    return (
        <div>
            <h1>{t("greetings")}</h1>
        </div>
    );
}
