// components/CTA.js
// A focused, full-width Call To Action band between FAQ and Contact.

import React from "react";
import Icon from "./Icon";

const e = React.createElement;

function CTA() {
  return e(
    "section",
    { className: "cta" },
    e(
      "div",
      { className: "container cta-inner" },
      e(
        "div",
        { className: "cta-text" },
        e("h2", { className: "cta-title" }, "Your plants are ready for an upgrade."),
        e(
          "p",
          { className: "cta-subtitle" },
          "Join thousands of growers using AI to catch problems early and grow with confidence."
        )
      ),
      e(
        "a",
        { href: "#pricing", className: "btn btn-lime btn-lg" },
        "Get started free",
        e(Icon, { name: "arrow-right", size: 18 })
      )
    )
  );
}

export default CTA;
