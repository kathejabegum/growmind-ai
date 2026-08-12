// components/HowItWorks.js
// A numbered, sequential list of steps - order matters here, so
// numbering is meaningful rather than decorative.

import React from "react";
import steps from "../data/steps";

const e = React.createElement;

function StepItem(props) {
  const step = props.step;
  const isLast = props.isLast;
  return e(
    "div",
    { className: "step-item" },
    e(
      "div",
      { className: "step-marker-col" },
      e("span", { className: "step-number" }, step.number),
      !isLast && e("span", { className: "step-connector" })
    ),
    e(
      "div",
      { className: "step-content" },
      e("h3", { className: "step-title" }, step.title),
      e("p", { className: "step-description" }, step.description)
    )
  );
}

function HowItWorks() {
  return e(
    "section",
    { className: "section how-it-works", id: "how-it-works" },
    e(
      "div",
      { className: "container" },
      e(
        "div",
        { className: "section-heading" },
        e("span", { className: "section-eyebrow" }, "How it works"),
        e("h2", { className: "section-title" }, "From photo to full care plan in four steps"),
        e(
          "p",
          { className: "section-subtitle" },
          "No sensors to install and nothing to configure. Just your phone and a plant."
        )
      ),
      e(
        "div",
        { className: "steps-list" },
        steps.map(function (step, index) {
          return e(StepItem, {
            key: step.id,
            step: step,
            isLast: index === steps.length - 1,
          });
        })
      )
    )
  );
}

export default HowItWorks;
