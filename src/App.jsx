import Header from "./components/Header";
import About from "./components/About";
import Projects from "./components/Projects";

function App() {
  return (
    <div className="min-h-screen bg-paper text-ink lg:grid lg:grid-cols-[360px_1fr]">
      <Header />

      <main className="mx-auto w-full max-w-4xl px-6 pb-20 md:px-12">
        <About />
        <Projects />
      </main>
    </div>
  );
}

export default App;
