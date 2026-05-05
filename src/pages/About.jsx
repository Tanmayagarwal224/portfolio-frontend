import "./About.css";
import { NavLink } from "react-router-dom";
import { useAuth } from "../store/auth";

export const About = () => {

  const { user } = useAuth();

  return (
    <>
      <section id="about">
        <div className="container">
          <h1 className="main-heading">About Me</h1>

          <div className="about-content">
            <p>
              Hello! I am a passionate{" "}
              <strong>Full-Stack Developer</strong> with expertise in
              <strong>
                {" "}
                C, C++, Python, HTML, CSS, JavaScript, Bootstrap,
                Express.js, Node.js, and MongoDB.
              </strong>
              I specialize in building dynamic and responsive web
              applications, creating efficient and scalable solutions
              with modern web technologies.
            </p>

            <p>
              My strong <strong>problem-solving skills</strong> help me
              tackle complex challenges and build optimized solutions.
              I am always eager to learn new technologies and improve my
              development skills.
            </p>

            <p>
              I completed a{" "}
              <strong>
                3-Month (90 Days) Full-Stack Developer Internship at
                GRRAS Solutions
              </strong>
              , where I worked on frontend and backend development using
              the MERN stack. During this internship, I built an{" "}
              <strong>Online Doctor Appointment Website</strong> with
              features like appointment booking, authentication, and
              database integration, which enhanced my practical
              development experience.
            </p>

            <p>
              I also completed a{" "}
              <strong>
                45-Day Full-Stack Developer Internship at Upflairs Pvt.
                Ltd.
              </strong>
              , where I developed an{" "}
              <strong>E-Commerce Website</strong> and gained hands-on
              experience in creating responsive user interfaces,
              backend APIs, and database management.
            </p>

            <p>
              My goal is to create seamless, high-performance
              applications that deliver an excellent user experience.
              Whether it's frontend design or backend development, I
              enjoy building projects that make a real impact.
            </p>
          </div>
        </div>

        <div className="btn btn-group">
          <NavLink to="/contact">
            <button>Connect Now</button>
          </NavLink>

          <NavLink to="/">
            <button>Learn More</button>
          </NavLink>
        </div>
      </section>
    </>
  );
};