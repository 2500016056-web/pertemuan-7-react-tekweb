import { useEffect, useRef, useState } from "react";
import Header from "./components/Header";
import About from "./components/About";
import Projects from "./components/Projects";

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const shellRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll <= 0) {
        setScrollProgress(0);
        return;
      }
      const current = (window.scrollY / totalScroll) * 100;
      setScrollProgress(Math.min(100, Math.max(0, current)));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handlePointerMove = (e) => {
    if (!shellRef.current) return;
    const rect = shellRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    shellRef.current.style.setProperty("--cursor-x", `${x}px`);
    shellRef.current.style.setProperty("--cursor-y", `${y}px`);
  };

  return (
    <div
      ref={shellRef}
      onPointerMove={handlePointerMove}
      className="bg-blueprint relative min-h-screen bg-paper text-ink lg:grid lg:grid-cols-[400px_1fr]"
    >
      {/* Bar progres baca di tepi atas */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-1 bg-ink/5"
      >
        <div
          style={{ width: `${scrollProgress}%` }}
          className="h-full bg-gradient-to-r from-teal via-gold to-teal transition-[width] duration-150 ease-out"
        />
      </div>

      {/* Cahaya ambient yang mengikuti kursor */}
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(520px circle at var(--cursor-x, 50%) var(--cursor-y, 20%), rgba(232, 163, 61, 0.08), transparent 70%)",
        }}
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
      />

      <Header scrollProgress={Math.round(scrollProgress)} />

      <main className="relative z-10 mx-auto w-full max-w-4xl px-6 pb-20 md:px-12">
        <About />
        <Projects />
      </main>
    </div>
  );
}

export default App;