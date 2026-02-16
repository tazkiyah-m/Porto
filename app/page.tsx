"use client";
import { useEffect, useState } from "react";

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [menuOpen, setMenuOpen] = useState(false);

  // Navbar scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Cursor glow
  useEffect(() => {
    if (window.innerWidth < 768) return;

    const move = (e) => setMousePosition({ x: e.clientX, y: e.clientY });

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <main className="bg-slate-950 text-white relative overflow-hidden">
      {/* CURSOR GLOW */}
      <div
        className="hidden md:block fixed w-96 h-96 rounded-full pointer-events-none blur-3xl opacity-20 bg-gradient-to-r from-teal-400 to-blue-500 -translate-x-1/2 -translate-y-1/2 transition-transform duration-150 z-0"
        style={{ left: mousePosition.x, top: mousePosition.y }}
      />
      {/* ================= NAVBAR ================= */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-slate-900/70 backdrop-blur-xl border-b border-white/10"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-teal-400">King Adam</h1>

          {/* Desktop */}
          <div className="hidden md:flex gap-8 items-center font-medium">
            <a href="#home" className="hover:text-teal-400 transition">
              Home
            </a>
            <a href="#about" className="hover:text-teal-400 transition">
              About
            </a>
            <a href="#projects" className="hover:text-teal-400 transition">
              Projects
            </a>
            <a href="#contact" className="hover:text-teal-400 transition">
              Contact
            </a>

            <button className="bg-teal-500 px-4 py-2 rounded-lg hover:bg-teal-400 transition shadow-lg shadow-teal-500/20">
              Hire Me
            </button>
          </div>

          {/* Mobile */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-lg">
            <div className="flex flex-col items-center gap-6 py-6">
              <a href="#home" onClick={() => setMenuOpen(false)}>
                Home
              </a>
              <a href="#about" onClick={() => setMenuOpen(false)}>
                About
              </a>
              <a href="#projects" onClick={() => setMenuOpen(false)}>
                Projects
              </a>
              <a href="#contact" onClick={() => setMenuOpen(false)}>
                Contact
              </a>
            </div>
          </div>
        )}
      </nav>
      {/* ================= HERO ================= */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center px-6 relative"
      >
        {/* background glow */}
        <div className="absolute w-[500px] h-[500px] bg-teal-500/20 blur-[120px] rounded-full top-[-100px] left-[-100px]" />
        <div className="absolute w-[400px] h-[400px] bg-purple-500/20 blur-[120px] rounded-full bottom-[-120px] right-[-120px]" />

        <div className="max-w-5xl text-center relative z-10">
          <p className="text-teal-400 tracking-widest text-sm mb-4">
            AVAILABLE FOR INTERNSHIP
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            Building Modern <br />
            <span className="text-teal-400">Web Experiences</span>
          </h1>

          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10">
            Frontend-focused Informatics student passionate about crafting fast,
            interactive, and visually polished web applications.
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <button className="bg-teal-500 hover:bg-teal-400 px-8 py-3 rounded-xl font-semibold transition hover:scale-105 shadow-lg shadow-teal-500/20">
              View Projects
            </button>

            <button className="border border-white/20 hover:border-teal-400 px-8 py-3 rounded-xl transition">
              Download CV
            </button>
          </div>

          {/* stats */}
          <div className="flex justify-center gap-12 mt-16">
            <div>
              <h3 className="text-3xl font-bold text-teal-400">8+</h3>
              <p className="text-slate-400 text-sm">Projects</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-teal-400">1+</h3>
              <p className="text-slate-400 text-sm">Year Learning</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-teal-400">100%</h3>
              <p className="text-slate-400 text-sm">Dedication</p>
            </div>
          </div>
        </div>
      </section>
      {/* ================= ABOUT ================= */}
      <section
        id="about"
        className="py-20 md:py-24 px-4 md:px-6 max-w-7xl mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          About Me
        </h2>

        <p className="text-center text-slate-400 max-w-2xl mx-auto mb-12">
          Get to know more about my background, skills, and passion for building
          impactful digital products.
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* PHOTO WITH GLOW */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-teal-500 blur-2xl opacity-20 rounded-2xl"></div>

              <div className="relative w-52 h-52 md:w-72 md:h-72 bg-slate-700 rounded-2xl flex items-center justify-center text-slate-400">
                <img src="a1.jpg" alt="Profile Photo" className="w-full h-full object-cover rounded-2xl" />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl md:text-2xl font-bold mb-4">
              Future Frontend Engineer
            </h3>

            <p className="text-slate-300 mb-6 leading-relaxed">
              Hi! My name is King Adam, an Informatics student focused
              on becoming a professional front-end engineer. I enjoy
              transforming UI designs into responsive and interactive web
              experiences.
              <br />
              <br />
              Currently seeking internship opportunities where I can grow,
              contribute to real-world projects, and collaborate with
              experienced developers.
            </p>

            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              {[
                "JavaScript",
                "React",
                "Next.js",
                "Tailwind",
              ].map((skill) => (
                <span
                  key={skill}
                  className="bg-white/10 px-3 py-1 rounded-lg text-sm hover:bg-teal-500 transition"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* ================= PROJECTS ================= */}
      <section id="projects" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">
            Selected Projects
          </h2>

          <div className="space-y-10">
            {[
              {
                title: "Barbershop Booking Platform",
                desc: "Fullstack booking system with authentication and admin dashboard.",
              },
              {
                title: "Secure Chat Application",
                desc: "End-to-end encrypted messaging using RSA + AES.",
              },
              {
                title: "Farmer Assistant App",
                desc: "Mobile-first concept helping farmers track crops and weather.",
              },
            ].map((project, i) => (
              <div
                key={i}
                className="p-10 rounded-3xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-teal-400 transition"
              >
                <h3 className="text-2xl font-bold mb-4">{project.title}</h3>

                <p className="text-slate-400 mb-6 max-w-xl">{project.desc}</p>

                <div className="flex gap-4">
                  <button className="text-teal-400 hover:underline">
                    Live Demo →
                  </button>

                  <button className="text-teal-400 hover:underline">
                    Github →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* ================= CONTACT ================= */}{" "}
      <section
        id="contact"
        className="py-24 px-6 bg-gradient-to-br from-teal-900 via-slate-800 to-slate-900"
      >
        {" "}
        <div className="max-w-6xl mx-auto">
          {" "}
          {/* TITLE */}{" "}
          <div className="text-center mb-16">
            {" "}
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              {" "}
              Get In Touch{" "}
            </h2>{" "}
            <p className="text-slate-300">
              {" "}
              Have a project in mind? Let's work together to create something
              amazing.{" "}
            </p>{" "}
          </div>{" "}
          {/* GRID */}{" "}
          <div className="grid md:grid-cols-2 gap-10">
            {" "}
            {/* LEFT SIDE — CONTACT INFO */}{" "}
            <div className="space-y-6">
              {" "}
              <h3 className="text-2xl font-bold mb-4">
                Contact Information
              </h3>{" "}
              {/* CARD */}{" "}
              <div className=" bg-white/10 border border-white/20 p-6 rounded-2xl backdrop-blur-lg hover:scale-[1.02] transition ">
                {" "}
                <p className="font-semibold text-teal-300">Email</p>{" "}
                <p className="text-slate-200">King_Adam@email.com</p>{" "}
              </div>{" "}
              {/* CARD */}{" "}
              <div className=" bg-white/10 border border-white/20 p-6 rounded-2xl backdrop-blur-lg hover:scale-[1.02] transition ">
                {" "}
                <p className="font-semibold text-teal-300">Phone</p>{" "}
                <p className="text-slate-200">+62 812-xxxx-xxxx</p>{" "}
              </div>{" "}
              {/* CARD */}{" "}
              <div className=" bg-white/10 border border-white/20 p-6 rounded-2xl backdrop-blur-lg hover:scale-[1.02] transition ">
                {" "}
                <p className="font-semibold text-teal-300">Location</p>{" "}
                <p className="text-slate-200">Indonesia</p>{" "}
              </div>{" "}
            </div>{" "}
            {/* RIGHT SIDE — FORM */}{" "}
            <div className=" bg-white/10 border border-white/20 p-8 rounded-2xl backdrop-blur-lg ">
              {" "}
              <div className="space-y-4">
                {" "}
                <div>
                  {" "}
                  <label className="text-sm text-slate-300">Name</label>{" "}
                  <input
                    placeholder="Your name"
                    className=" w-full mt-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:border-teal-400 "
                  />{" "}
                </div>{" "}
                <div>
                  {" "}
                  <label className="text-sm text-slate-300">Email</label>{" "}
                  <input
                    placeholder="king_adam@gmail.com"
                    className=" w-full mt-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:border-teal-400 "
                  />{" "}
                </div>{" "}
                <div>
                  {" "}
                  <label className="text-sm text-slate-300">Subject</label>{" "}
                  <input
                    placeholder="What's this about?"
                    className=" w-full mt-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:border-teal-400 "
                  />{" "}
                </div>{" "}
                <div>
                  {" "}
                  <label className="text-sm text-slate-300">Message</label>{" "}
                  <textarea
                    rows={4}
                    placeholder="Tell me about your project..."
                    className=" w-full mt-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:border-teal-400 "
                  />{" "}
                </div>{" "}
                {/* BUTTON */}{" "}
                <button className=" w-full mt-4 bg-teal-500 hover:bg-teal-400 py-3 rounded-xl font-semibold transition hover:scale-105 ">
                  {" "}
                  Send Message{" "}
                </button>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>
      <footer className="bg-slate-950 text-slate-400 text-center p-6">
        © 2026 King Adam - All rights reserved.
      </footer>
    </main>
  );
}
