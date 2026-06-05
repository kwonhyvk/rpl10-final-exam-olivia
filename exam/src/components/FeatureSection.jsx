import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function FeatureSection() {
  const section = useRef();

  useEffect(() => {
  const rows = gsap.utils.toArray(".feature-row");

  rows.forEach((row) => {
    const isReverse = row.classList.contains("reverse");

    const images = row.querySelector(".feature-images");
    const text = row.querySelector(".feature-text");

    gsap.fromTo(
      images,
      {
        x: isReverse ? 100 : -100,
        opacity: 0
      },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: row,
          start: "top 75%"
        }
      }
    );

    gsap.fromTo(
  row.querySelectorAll(".feature-card"),
  {
    scale: 0.8,
    opacity: 0
  },
  {
    scale: 1,
    opacity: 1,
    duration: 0.5,
    stagger: 0.15,
    ease: "back.out(1.7)",
    scrollTrigger: {
      trigger: row,
      start: "top 75%"
    }
  }
);

    gsap.fromTo(
      text,
      {
        x: isReverse ? -100 : 100,
        opacity: 0
      },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: row,
          start: "top 75%"
        }
    
      }
    );
  });
}, []);



  return (
    <section className="features" ref={section}>

      

      <div className="feature-row">

        <div className="feature-images">

          <div className="feature-card big-card">
            <img src="/feature1.jpg" alt="" />
          </div>

          <div className="feature-card small-card card-date">
            <img src="/date-card.jpg" alt="" />
          </div>

        </div>

        <div className="feature-text">
          <h2>Chats for your distributed teams</h2>

          <p>
            Team combines the immediacy of real-time chat with an email
            threading model.
          </p>

          <a href="#">Learn More →</a>
        </div>

      </div>

      <div className="feature-row reverse">


  <div className="feature-images feature-images-right">

    <div className="feature-card big-card right-big">
      <img src="/feature2.jpg" alt="" />
    </div>

    <div className="feature-card small-card right-top">
      <img src="/mentor2.jpg" alt="" />
    </div>

    <div className="feature-card small-card right-bottom">
      <img src="/task2.jpg" alt="" />
    </div>

  </div>

  <div className="feature-text">
    <h2>Choose how you want to work</h2>
    <p>
      In Team, you've got all the flexibility to work when,
      where and how it's best for you.
    </p>
    <a href="#">Learn More →</a>
  </div>

</div>

      {/* SECTION 3 */}

      <div className="feature-row">

        <div className="feature-images">

          <div className="feature-card big-card">
            <img src="/feature3.jpg" alt="" />
          </div>

          <div className="feature-card small-card top-card">
            <img src="/task1.jpg" alt="" />
          </div>

          <div className="feature-card small-card bottom-card">
            <img src="/mentor1.jpg" alt="" />
          </div>

        </div>

        <div className="feature-text">
          <h2>Move faster with your Team tools</h2>

          <p>
            With your other work apps connected to Team,
            you can work faster by switching less.
          </p>

          <a href="#">Learn More →</a>
        </div>

      </div>

    </section>
  );
}