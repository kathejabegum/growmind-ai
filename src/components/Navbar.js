// components/Navbar.js
// Top navigation bar. Includes a responsive hamburger toggle for mobile,
// built with React.useState (no external libraries).

import React, { useState } from "react";

const e = React.createElement;

const navLinks = [
  { id: 1, label: "Features", href: "#features" },
  { id: 2, label: "How It Works", href: "#how-it-works" },
  { id: 3, label: "Pricing", href: "#pricing" },
  { id: 4, label: "Testimonials", href: "#testimonials" },
  { id: 5, label: "FAQ", href: "#faq" },
  { id: 6, label: "Contact", href: "#contact" },
];

function Navbar() {
  // Tracks whether the mobile menu is open
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return e(
    "header",
    { className: "navbar" },
    e(
      "div",
      { className: "navbar-inner container" },

      // Logo / brand
      e(
        "a",
        { href: "#top", className: "navbar-logo", onClick: closeMenu },
        e("span", { className: "logo-mark" }, "GM"),
        e("span", { className: "logo-text" }, "GrowMind ", e("i", null, "AI"))
      ),

      // Desktop nav links
      e(
        "nav",
        { className: "navbar-links" },
        navLinks.map(function (link) {
          return e(
            "a",
            { key: link.id, href: link.href, className: "navbar-link" },
            link.label
          );
        })
      ),

      // Right side actions (desktop)
      e(
        "div",
        { className: "navbar-actions" },
        e("a", { href: "#contact", className: "btn btn-ghost" }, "Log in"),
        e("a", { href: "#pricing", className: "btn btn-primary" }, "Get started")
      ),

      // Hamburger button (mobile only)
      e(
        "button",
        {
          className: "navbar-toggle",
          "aria-label": "Toggle menu",
          "aria-expanded": isOpen,
          onClick: function () {
            setIsOpen(!isOpen);
          },
        },
        e("span", { className: isOpen ? "bar bar-1 open" : "bar bar-1" }),
        e("span", { className: isOpen ? "bar bar-2 open" : "bar bar-2" }),
        e("span", { className: isOpen ? "bar bar-3 open" : "bar bar-3" })
      )
    ),

    // Mobile menu panel
    e(
      "div",
      { className: isOpen ? "navbar-mobile open" : "navbar-mobile" },
      navLinks.map(function (link) {
        return e(
          "a",
          {
            key: link.id,
            href: link.href,
            className: "navbar-mobile-link",
            onClick: closeMenu,
          },
          link.label
        );
      }),
      e(
        "div",
        { className: "navbar-mobile-actions" },
        e(
          "a",
          { href: "#contact", className: "btn btn-ghost", onClick: closeMenu },
          "Log in"
        ),
        e(
          "a",
          { href: "#pricing", className: "btn btn-primary", onClick: closeMenu },
          "Get started"
        )
      )
    )
  );
}

export default Navbar;
