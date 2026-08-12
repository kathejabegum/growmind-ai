// components/Features.js
// Renders the feature grid using data/features.js and Array.map().

import React from "react";
import Icon from "./Icon";
import features from "../data/features";

const e = React.createElement;

// Small reusable card sub-component, receives a single feature via props
function FeatureCard(props) {
  const feature = props.feature;
  return e(
    "div",
    { className: "feature-card" },
    e(
      "div",
      { className: "feature-icon" },
      e(Icon, { name: feature.icon, size: 22 })
    ),
    e("h3", { className: "feature-title" }, feature.title),
    e("p", { className: "feature-description" }, feature.description)
  );
}

function Features() {
  return e(
    "section",
    { className: "section features", id: "features" },
    e(
      "div",
      { className: "container" },
      e(
        "div",
        { className: "section-heading" },
        e("span", { className: "section-eyebrow" }, "Features"),
        e(
          "h2",
          { className: "section-title" },
          "Everything your plants wish they could tell you"
        ),
        e(
          "p",
          { className: "section-subtitle" },
          "GrowMind AI keeps watch so small problems never become big ones."
        )
      ),
      e(
        "div",
        { className: "features-grid" },
        features.map(function (feature) {
          return e(FeatureCard, { key: feature.id, feature: feature });
        })
      )
    )
  );
}

export default Features;
