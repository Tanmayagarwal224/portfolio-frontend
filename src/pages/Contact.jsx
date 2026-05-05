import "./Contact.css";

export const Contact = () => {
  return (
    <>
      <section id="contact">
        <div className="contact-container">

          <h1 className="contact-heading">Contact Me</h1>

          <div className="contact-card">

            <div className="contact-info">
              <h2>Tanmay Agarwal</h2>

              <p>
                B.Tech in Computer Science from Arya College of Engineering
              </p>

              <div className="info-box">
                <h1>📞 Phone</h1>
                <p>9468652223</p>
              </div>

              <div className="info-box">
                <h1>📧 Email</h1>
                <p>tanmayagarwal223@gmail.com</p>
              </div>

              <div className="info-box">
                <h1>💼 LinkedIn</h1>
                <a
                  href="https://linkedin.com/in/tanmay-agarwal-35605a239"
                  target="_blank"
                  rel="noreferrer"
                >
                  linkedin.com/in/tanmay-agarwal-35605a239
                </a>
              </div>

              <div className="info-box">
                <h1>💻 GitHub</h1>
                <a
                  href="https://github.com/Tanmayagarwal224"
                  target="_blank"
                  rel="noreferrer"
                >
                  github.com/Tanmayagarwal224
                </a>
              </div>
            </div>

            {/* Contact Form */}

            <div className="contact-form">
              <h2>Send Message</h2>

              <form>
                <input
                  type="text"
                  placeholder="Enter Your Name"
                />

                <input
                  type="email"
                  placeholder="Enter Your Email"
                />

                <textarea
                  rows="5"
                  placeholder="Enter Your Message"
                ></textarea>

                <button type="submit">
                  Send Message
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};