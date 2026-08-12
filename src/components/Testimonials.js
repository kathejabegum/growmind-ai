// components/Testimonials.js
// Renders customer quotes using data/testimonials.js and Array.map().

import React from "react";
import testimonials from "../data/testimonials";

const e = React.createElement;

function TestimonialCard(props) {
  const t = props.testimonial;
  return e(
    "div",
    { className: "testimonial-card" },
    e("p", { className: "testimonial-quote" }, '\u201C' + t.quote + '\u201D'),
    e(
      "div",
      { className: "testimonial-author" },
      e("span", { className: "testimonial-avatar" }, t.initials),
      e(
        "div",
        null,
        e("strong", null, t.name),
        e("span", { className: "testimonial-role" }, t.role)
      )
    )
  );
}

function Testimonials() {
  return e(
    "section",
    { className: "section testimonials", id: "testimonials" },
    e(
      "div",
      { className: "container" },
      e(
        "div",
        { className: "section-heading" },
        e("span", { className: "section-eyebrow" }, "Testimonials"),
        e("h2", { className: "section-title" }, "Loved by growers of every kind"),
        e(
          "p",
          { className: "section-subtitle" },
          "From single balcony plants to multi-acre farms."
        )
      ),
      e(
        "div",
        { className: "testimonials-grid" },
        testimonials.map(function (t) {
          return e(TestimonialCard, { key: t.id, testimonial: t });
        })
      )
    )
  );
}

export default Testimonials;
