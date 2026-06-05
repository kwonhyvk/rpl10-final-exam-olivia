import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Dashboard() {
  const section = useRef();

  useEffect(() => {
    gsap.fromTo(
      ".card-item",
      {
        scale: 0.5,
        opacity: 0,
        y: 50
      },
      {
        scale: 1,
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 0.5,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: section.current,
          start: "top 70%"
        }
      }
    );
  }, []);

  return (
    <section className="dashboard" ref={section}>
      <div className="left">
        <h2>Chats for your distributed teams</h2>

        <p>
          Team combines the immediacy of real-time chat with an email
          threading model. With Team, you can catch up on important
          conversations while ignoring irrelevant ones.
        </p>

        <a href="#">Learn More →</a>
      </div>

      <div className="cards">

        {/* Task Today */}
        <div className="card-item task-today">
          <img src="/task-today.jpg" alt="Task Today" />
        </div>

        {/* Sidebar Team */}
        <div className="card-item sidebar-card">
          <img src="/sidebar.jpg" alt="Sidebar" />
        </div>

        {/* Dashboard Besar */}
        <div className="card-item dashboard-main">

          <div className="dashboard-header">
            <img src="/header-dashboard.jpg" alt="Header Dashboard" />
          </div>

          <div className="stats-row">

            <div className="card-item running-task">
              <img src="/running-task.jpg" alt="Running Task" />
            </div>

            <div className="card-item activity-card">
              <img src="/activity.jpg" alt="Activity" />
            </div>

          </div>

          <h3>Monthly Mentors</h3>

          <div className="mentor-row">

            <div className="card-item mentor-card">
              <img src="/mentor1.jpg" alt="Mentor 1" />
            </div>

            <div className="card-item mentor-card">
              <img src="/mentor2.jpg" alt="Mentor 2" />
            </div>

          </div>

          <h3>Upcoming Task</h3>

          <div className="task-row">

            <div className="card-item task-card">
              <img src="/task1.jpg" alt="Task 1" />
            </div>

            <div className="card-item task-card">
              <img src="/task2.jpg" alt="Task 2" />
            </div>

          </div>

        </div>

        {/* Julia Card */}
        <div className="card-item julia-card">
          <img src="/julia.jpg" alt="Julia Philips" />
        </div>

        
      </div>
    </section>
  );
}