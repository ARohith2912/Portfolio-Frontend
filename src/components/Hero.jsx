import { useState, useEffect } from "react";
import "./Hero.css";

function Hero() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light") setDark(false);
  }, []);

  useEffect(() => {
    const theme = dark ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [dark]);

  return (
    <section className="hero d-flex align-items-center">
      <div className="container">

     

        <div className="row align-items-center">

          {/* LEFT */}
          <div className="col-md-5 text-center">
            <img
              src="/profile.jpg"
              alt="profile"
              className="profile-img"
            />
          </div>

          {/* RIGHT */}
          <div className="col-md-7 text-center text-md-start">
            <h1 className="hero-title">
              Hi, I'm <span className="highlight">Rohith</span>
            </h1>

            <h3 className="hero-role">
              Java Full Stack Developer
            </h3>

            <p className="hero-subtitle">
              Crafting scalable applications using Spring Boot & React.
            </p>

            <div className="mt-4">
              <a href="#projects" className="btn-glow me-3">
                View Projects
              </a>

              <a href="/resume.pdf" className="btn-gradient">
                Resume
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
export default Hero;