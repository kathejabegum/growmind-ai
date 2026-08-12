// components/Footer.js
// Site footer with grouped link columns and social row.

import React from "react";

const e = React.createElement;

const footerColumns = [
  {
    id: 1,
    title: "Product",
    links: ["Features", "Pricing", "Dashboard", "Integrations"],
  },
  {
    id: 2,
    title: "Company",
    links: ["About us", "Careers", "Press", "Blog"],
  },
  {
    id: 3,
    title: "Resources",
    links: ["Help center", "Community", "Plant guide", "API docs"],
  },
  {
    id: 4,
    title: "Legal",
    links: ["Privacy policy", "Terms of service", "Cookie policy"],
  },
];

const socialLinks = ["Instagram", "Twitter", "YouTube", "LinkedIn"];

function FooterColumn(props) {
  const column = props.column;
  return e(
    "div",
    { className: "footer-column" },
    e("h4", null, column.title),
    e(
      "ul",
      null,
      column.links.map(function (link, index) {
        return e("li", { key: index }, e("a", { href: "#top" }, link));
      })
    )
  );
}

function Footer() {
  return e(
    "footer",
    { className: "footer" },
    e(
      "div",
      { className: "container footer-top" },
      e(
        "div",
        { className: "footer-brand" },
        e(
          "a",
          { href: "#top", className: "navbar-logo footer-logo" },
          e("span", { className: "logo-mark" }, "GM"),
          e("span", { className: "logo-text" }, "GrowMind ", e("i", null, "AI"))
        ),
        e(
          "p",
          { className: "footer-tagline" },
          "AI-powered plant care for gardeners, growers, and everyone in between."
        ),
        e(
          "div",
          { className: "footer-social" },
          socialLinks.map(function (name, index) {
            return e(
              "a",
              { key: index, href: "#top", className: "footer-social-link" },
              name
            );
          })
        )
      ),
      e(
        "div",
        { className: "footer-columns" },
        footerColumns.map(function (column) {
          return e(FooterColumn, { key: column.id, column: column });
        })
      )
    ),
    e(
      "div",
      { className: "container footer-bottom" },
      e("p", null, "\u00A9 " + new Date().getFullYear() + " GrowMind AI. All rights reserved."),
      e("p", null, "Made for people who love their plants.")
    )
  );
}

export default Footer;
