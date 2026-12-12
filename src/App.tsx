import { Header } from "./components/layout/Header";
import { About } from "./components/sections/About";
import { Hero } from "./components/sections/Hero";
import { Skills } from "./components/sections/Skills";

export default function App() {
    return (
        <div>
            <Header />
            <main>
                <Hero />
                <About />
                <Skills />
            </main>
        </div>
    );
}
