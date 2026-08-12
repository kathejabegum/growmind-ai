// components/FAQ.js
// Accordion-style FAQ list. Uses React.useState to track which single
// question is currently open, built from data/faq.js.

import React, { useState } from "react";
import faqData from "../data/faq";

const e = React.createElement;

function FAQItem(props) {
  const item = props.item;
  const isOpen = props.isOpen;
  const onToggle = props.onToggle;

  return e(
    "div",
    { className: isOpen ? "faq-item faq-item-open" : "faq-item" },
    e(
      "button",
      {
        className: "faq-question",
        onClick: onToggle,
        "aria-expanded": isOpen,
      },
      e("span", null, item.question),
      e("span", { className: "faq-icon" }, isOpen ? "\u2212" : "+")
    ),
    e(
      "div",
      { className: "faq-answer-wrapper" },
      e("p", { className: "faq-answer" }, item.answer)
    )
  );
}

function FAQ() {
  // Store the id of the currently open question (null = all closed)
  const [openId, setOpenId] = useState(faqData[0].id);

  function handleToggle(id) {
    setOpenId(openId === id ? null : id);
  }

  return e(
    "section",
    { className: "section faq", id: "faq" },
    e(
      "div",
      { className: "container faq-container" },
      e(
        "div",
        { className: "section-heading" },
        e("span", { className: "section-eyebrow" }, "FAQ"),
        e("h2", { className: "section-title" }, "Frequently asked questions"),
        e(
          "p",
          { className: "section-subtitle" },
          "Can't find your answer here? Reach out on the contact form below."
        )
      ),
      e(
        "div",
        { className: "faq-list" },
        faqData.map(function (item) {
          return e(FAQItem, {
            key: item.id,
            item: item,
            isOpen: openId === item.id,
            onToggle: function () {
              handleToggle(item.id);
            },
          });
        })
      )
    )
  );
}

export default FAQ;
