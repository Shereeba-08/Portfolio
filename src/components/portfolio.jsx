
import React from "react";
import "./portfolio.css";
import WaveBackground from "./wave.jsx";

// Sparkle positions
const SPARKLES = [
  [100, 100, 0.7],
  [180, 160, 0.4],
  [1100, 550, 0.8],
  [1160, 590, 0.5],
  [1040, 620, 0.3],
  [300, 100, 0.25],
  [950, 120, 0.35],
  [700, 600, 0.3],
];

export default function Portfolio({
  name = "Anslin Shereeba",
  date = "9 December, 2026",
  email = "anslinshereeb@gmail.com",
  phone = "+91 85644618",
  linkedin = "Shereeba",
  onNext,
}) {
  return (
    <div className="portfolio">

      <WaveBackground />

      <svg
        className="portfolio-art"
        viewBox="0 0 1307 708"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={`Portfolio cover for ${name}`}
      >

        <defs>
          <symbol id="spark" viewBox="-50 -50 100 100">
            <path
              d="M0,-50 C4,-18 18,-4 50,0
              C18,4 4,18 0,50
              C-4,18 -18,4 -50,0
              C-18,-4 -4,-18 0,-50 Z"
              fill="#fff0d6"
            />
          </symbol>
        </defs>

        {/* Top labels */}
        <g className="portfolio-labels">

          <text x="87" y="74">
            Student
          </text>

          <g
            className="portfolio-arrow"
            onClick={onNext}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                onNext?.();
              }
            }}
          >
            <rect
              x="1060"
              y="40"
              width="190"
              height="45"
              fill="transparent"
            />

            <text x="1090" y="68" className="portfolio-date">
              {date}
            </text>

            <path
              d="M1208 63 H1228 M1221 57 L1229 63 L1221 69"
              className="arrow-line"
            />
          </g>

        </g>

        {/* Main title */}
        <text
          className="big-word"
          x="90"
          y="480"
          fontSize="300"
          fontWeight="600"
          textLength="1135"
          lengthAdjust="spacing"
        >
          portfolio
        </text>

        {/* Signature */}
        <text
          className="portfolio-signature"
          x="620"
          y="385"
          fontSize="110"
          textAnchor="middle"
          transform="rotate(-10 620 350)"
        >
          {name}
        </text>

        {/* Decorative sparkles */}
        {SPARKLES.map(([x, y, s], i) => (
          <use
            key={i}
            href="#spark"
            x={x - 40}
            y={y - 40}
            width="8000"
            height="80"
            transform={`translate(${x} ${y}) scale(${s})`}
            className="sparkle"
          />
        ))}

        {/* Contact details */}
        <g className="portfolio-contact">

          {/* Phone */}
          <circle cx="242" cy="616" r="24" className="contact-circle" />
          <svg
  x="230"
  y="604"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="#fff1eb"
  strokeWidth="1.8"
  strokeLinecap="round"
  strokeLinejoin="round"
>
  <path d="M22 16.92v3a2 2 0 0 1-2.18 2
  19.79 19.79 0 0 1-8.63-3.07
  19.5 19.5 0 0 1-6-6
  19.79 19.79 0 0 1-3.07-8.67
  A2 2 0 0 1 4.11 2h3
  a2 2 0 0 1 2 1.72"/>
</svg>

<text x="280" y="623">
  {phone}
</text>
          <text x="280" y="623">
            {phone}
          </text>

          {/* LinkedIn */}
          <circle cx="542" cy="616" r="24" className="contact-circle" />

          <text
            x="542"
            y="625"
            textAnchor="middle"
            className="linkedin-icon"
          >
            in
          </text>

          <text x="580" y="623">
            {linkedin}
          </text>

          {/* Gmail */}
          <circle cx="798" cy="616" r="24" className="contact-circle" />

          <text
            x="798"
            y="623"
            textAnchor="middle"
            className="gmail-icon"
          >
            @
          </text>

          <text x="836" y="622">
            {email}
          </text>

        </g>

      </svg>
    </div>
  );
}
