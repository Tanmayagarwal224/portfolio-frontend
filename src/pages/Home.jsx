import { Link } from "react-router-dom";
import "./Home.css";

export const Home = () => {
  return (
    <section className="section-hero">
      <div className="container grid grid-two-cols">

        <div className="hero-content">
          <p>Hello</p>

          <h1>I'm Tanmay Agarwal</h1>

          <p>Full Stack Web Developer</p>

          <h1>Welcome to my portfolio website</h1>

          <div className="btn btn-group">
            <Link to="/contact" className="btn">
              Connect Now
            </Link>

            <Link to="/skills" className="btn">
              Learn More
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="/images/home.png"
            alt="coding with me"
            width="400"
            height="500"
          />
        </div>

      </div>
    </section>
  );
};