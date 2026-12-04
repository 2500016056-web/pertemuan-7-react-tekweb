import "./App.css";
import Header from "./Header";
import About from "./About";
import Projects from "./Projects";

export default function App() {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[22rem_1fr]">
      <Header />
      <main className="mx-auto w-full max-w-3xl px-6 py-4 md:px-12">
        <About />
        <Projects />
      </main>
    </div>
  );
}