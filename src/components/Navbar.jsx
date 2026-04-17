import { useEffect, useState } from "react";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar navbar-expand-lg fixed-top ${scrolled ? "nav-scrolled" : "nav-dark"}`}>
      <div className="container-fluid px-4 d-flex justify-content-between align-items-center">

  {/* LEFT LOGO */}
  <a className="navbar-brand fw-bold text-white" href="#">
    portfolio
  </a>
</div>
    </nav>
  );
}

export default Navbar;
