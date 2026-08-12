// components/Hero.js
// The hero/banner section. Its signature visual is a hand-built SVG
// "growth vine" - a single organic line that draws itself in on load,
// connecting small data-node readouts. It's meant to read as the
// meeting point of this product's two worlds: plant growth + AI data.

import React from "react";
import Icon from "./Icon";

const e = React.createElement;

function GrowthVine() {
  return e(
    "svg",
    {
      className: "hero-vine",
      viewBox: "0 0 520 620",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
    },
    // The main vine path - a winding organic curve from bottom to top
    e("path", {
      className: "vine-path",
      d: "M120 600 C 40 520, 90 460, 160 420 C 260 365, 60 330, 110 250 C 150 185, 300 210, 300 130 C 300 80, 250 55, 230 20",
      stroke: "var(--leaf)",
      strokeWidth: "3",
      strokeLinecap: "round",
    }),
    // small leaf ticks along the vine
    e("path", {
      className: "vine-leaf",
      d: "M110 250 C 70 240, 55 210, 70 190 C 95 205, 105 225, 110 250 Z",
      fill: "var(--leaf)",
    }),
    e("path", {
      className: "vine-leaf vine-leaf-2",
      d: "M230 20 C 260 5, 285 15, 285 35 C 260 35, 240 30, 230 20 Z",
      fill: "var(--sprout)",
    }),
    // Data nodes sitting on the vine, like sensor readouts
    e("g", { className: "vine-node", transform: "translate(160 420)" },
      e("circle", { r: "22", className: "node-ring" }),
      e("circle", { r: "6", fill: "var(--sprout)" })
    ),
    e("g", { className: "vine-node node-delay-1", transform: "translate(300 130)" },
      e("circle", { r: "22", className: "node-ring" }),
      e("circle", { r: "6", fill: "var(--amber)" })
    ),
    e("g", { className: "vine-node node-delay-2", transform: "translate(120 600)" },
      e("circle", { r: "18", className: "node-ring" }),
      e("circle", { r: "5", fill: "var(--leaf)" })
    )
  );
}

function Hero() {
  return e(
    "section",
    { className: "hero", id: "top" },
    e(
      "div",
      { className: "hero-inner container" },

      // Left column: copy + CTAs
      e(
        "div",
        { className: "hero-copy" },
        e(
          "div",
          { className: "eyebrow" },
          e("span", { className: "eyebrow-dot" }),
          "AI plant care, in your pocket"
        ),
        e(
          "h1",
          { className: "hero-title" },
          "Grow smarter with an AI that reads your plants."
        ),
        e(
          "p",
          { className: "hero-subtitle" },
          "GrowMind AI turns a quick phone photo into a full diagnosis: watering plans, disease alerts, and a health score that improves with every scan."
        ),
        e(
          "div",
          { className: "hero-ctas" },
          e(
            "a",
            { href: "#pricing", className: "btn btn-primary btn-lg" },
            "Start growing free",
            e(Icon, { name: "arrow-right", size: 18 })
          ),
          e(
            "a",
            { href: "#how-it-works", className: "btn btn-outline btn-lg" },
            "See how it works"
          )
        ),
        e(
          "div",
          { className: "hero-trustline" },
          e("strong", null, "50,000+"),
          " plants are already growing happier with GrowMind AI"
        )
      ),

      // Right column: signature vine visual + floating readout card
      e(
        "div",
        { className: "hero-visual" },
        e(GrowthVine, null),
        e(
          "div",
          { className: "hero-readout" },
          e("span", { className: "readout-label" }, "LIVE HEALTH SCORE"),
          e("span", { className: "readout-value" }, "96"),
          e("span", { className: "readout-trend" }, "\u2191 4 pts this week")
        )
      )
    )
  );
}

export default Hero;
