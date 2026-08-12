// components/Pricing.js
// Renders pricing plan cards using data/pricing.js and Array.map().

import React from "react";
import Icon from "./Icon";
import pricingPlans from "../data/pricing";

const e = React.createElement;

function PricingCard(props) {
  const plan = props.plan;
  const cardClass = plan.highlighted
    ? "pricing-card pricing-card-highlighted"
    : "pricing-card";

  return e(
    "div",
    { className: cardClass },
    plan.highlighted &&
      e("span", { className: "pricing-badge" }, "Most popular"),
    e("h3", { className: "pricing-name" }, plan.name),
    e(
      "div",
      { className: "pricing-price" },
      e("span", { className: "pricing-currency" }, "$"),
      e("span", { className: "pricing-amount" }, plan.price),
      e("span", { className: "pricing-period" }, "/ " + plan.period)
    ),
    e("p", { className: "pricing-description" }, plan.description),
    e(
      "ul",
      { className: "pricing-features" },
      plan.features.map(function (feature, index) {
        return e(
          "li",
          { key: index },
          e(Icon, { name: "check", size: 16 }),
          e("span", null, feature)
        );
      })
    ),
    e(
      "a",
      {
        href: "#contact",
        className: plan.highlighted
          ? "btn btn-primary btn-block"
          : "btn btn-outline btn-block",
      },
      plan.buttonLabel
    )
  );
}

function Pricing() {
  return e(
    "section",
    { className: "section pricing", id: "pricing" },
    e(
      "div",
      { className: "container" },
      e(
        "div",
        { className: "section-heading" },
        e("span", { className: "section-eyebrow" }, "Pricing"),
        e("h2", { className: "section-title" }, "Simple plans for every size of garden"),
        e(
          "p",
          { className: "section-subtitle" },
          "Start free. Upgrade only when your garden grows."
        )
      ),
      e(
        "div",
        { className: "pricing-grid" },
        pricingPlans.map(function (plan) {
          return e(PricingCard, { key: plan.id, plan: plan });
        })
      )
    )
  );
}

export default Pricing;
