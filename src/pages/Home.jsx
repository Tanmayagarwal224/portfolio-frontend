import './Home.css'

export const Home = () => {
  return (
    <>
      <section className="section-hero">
        <div className="container grid grid-two-cols">
          <div className="hero-content">
            <p>Hello</p>
            <h1>I'm Tanmay Agarwal</h1>
            <p> Full Stack Web Developer</p>
            <h1>Welcome to my portfolio website</h1>
            
            <div className="btn btn-group">
              <a href="/contact"><button className="btn">Connect Now</button></a>
              <a href="/skills"><button className="btn">Learn More</button></a>
            </div>
          </div>
          {/* Hero Image with Border Radius */}
          <div className="hero-image">
            <img src="images/home.png" alt="coding with me" width="400" height="500" />
          </div>
        </div>
      </section>
    </>
  );
}
