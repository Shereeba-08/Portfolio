
import React from "react";
import "./about.css";
import WaveBackground from "./wave.jsx";

export default function About({
  name = "Anslin Shereeba",
  onBack,
}) {
  return (
    <div className="about-page">

      <WaveBackground />

      <div className="about-content">

        <button className="about-back" onClick={onBack}>
          ← Back
        </button>

        <p className="about-small-title">
          GET TO KNOW ME
        </p>

        <h1 className="about-heading">
          About <span>Me.</span>
        </h1>

        <h2 className="about-name">
          {name}
        </h2>

        <div className="about-line"></div>

        <p className="about-description">
          Hello! I am {name}, a Computer Science and
          Engineering student who is passionate about
          technology, creativity and learning new things.
        </p>

        <p className="about-description">
          I enjoy exploring programming, developing
          creative projects and improving my technical
          skills. I love turning ideas into meaningful
          digital experiences.
        </p>

        <div className="about-details">

          
        </div>

      </div>
    </div>
  );
}
