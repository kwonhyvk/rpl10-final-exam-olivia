import { useEffect, useRef } from "react";
import gsap from "gsap";


export default function Hero() {
  const section = useRef();

  useEffect(() => {
    gsap.fromTo(
      section.current.querySelectorAll(".animate"),
      {
        y: 80,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.3
      }
    );
  }, []);

  return (
  <section className="hero" ref={section}>

  <header className="header">
    <div className="logo">
      team<span>.</span>
    </div>

    <nav>
      <a href="#">Product</a>
      <a href="#">Blog</a>
      <a href="#">Support</a>
      <a href="#">Log In</a>

      <button className="header-btn">
        Get Access
      </button>
    </nav>
  </header>

  <div className="hero-content">
    <div className="overlay">
      <h1 className="animate">
        Instant collaboration for remote teams
      </h1>

      <p className="animate">
        All-in-one place for your remote team to chat, collaborate and track project progress.
      </p>

      <div className="hero-form animate">
        <input placeholder="Email" />
        <button>Get Early Access</button>
      </div>
    </div>
  </div>

</section>
  );
}