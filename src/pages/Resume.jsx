import React from "react";

const Resume = () => {

  return (
    <div style={styles.container}>

      <h1 style={styles.heading}>My Resume</h1>

      {/* PDF Resume */}
      <iframe
        src="/Tanmay_Agarwal_Resume_Final.pdf"
        title="Resume"
        width="100%"
        height="800px"
        style={styles.resumeFrame}
      ></iframe>

    </div>
  );
};

const styles = {

  container: {
    width: "95%",
    margin: "30px auto",
    textAlign: "center",
  },

  heading: {
    fontSize: "2.5rem",
    marginBottom: "20px",
    color: "#333",
  },

  resumeFrame: {
    border: "2px solid #ccc",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
  },
};

export default Resume;