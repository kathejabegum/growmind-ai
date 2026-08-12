// components/Contact.js
// A frontend-only contact form. There is no backend, so submitting simply
// shows a confirmation message using local component state.

import React, { useState } from "react";
import Icon from "./Icon";

const e = React.createElement;

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(field) {
    return function (event) {
      setFormData(Object.assign({}, formData, { [field]: event.target.value }));
    };
  }

  function handleSubmit(event) {
    event.preventDefault();
    // No backend/database - we just acknowledge the submission locally.
    setSubmitted(true);
  }

  return e(
    "section",
    { className: "section contact", id: "contact" },
    e(
      "div",
      { className: "container contact-inner" },

      // Left: contact info
      e(
        "div",
        { className: "contact-info" },
        e("span", { className: "section-eyebrow" }, "Contact"),
        e("h2", { className: "section-title" }, "Let's talk about your garden"),
        e(
          "p",
          { className: "section-subtitle" },
          "Questions about plans, bulk scanning, or partnerships? We'd love to hear from you."
        ),
        e(
          "ul",
          { className: "contact-details" },
          e("li", null,
            e(Icon, { name: "mail", size: 18 }),
            e("span", null, "hello@growmind.ai")
          ),
          e("li", null,
            e(Icon, { name: "phone", size: 18 }),
            e("span", null, "+1 (555) 019-2024")
          ),
          e("li", null,
            e(Icon, { name: "map-pin", size: 18 }),
            e("span", null, "221 Greenhouse Ave, Portland, OR")
          )
        )
      ),

      // Right: form or success message
      e(
        "div",
        { className: "contact-form-card" },
        submitted
          ? e(
              "div",
              { className: "contact-success" },
              e(Icon, { name: "check", size: 28 }),
              e("h3", null, "Message sent"),
              e(
                "p",
                null,
                "Thanks for reaching out. Our team will get back to you within one business day."
              )
            )
          : e(
              "form",
              { className: "contact-form", onSubmit: handleSubmit },
              e(
                "label",
                { className: "form-field" },
                e("span", null, "Full name"),
                e("input", {
                  type: "text",
                  required: true,
                  value: formData.name,
                  onChange: handleChange("name"),
                  placeholder: "Jane Grower",
                })
              ),
              e(
                "label",
                { className: "form-field" },
                e("span", null, "Email address"),
                e("input", {
                  type: "email",
                  required: true,
                  value: formData.email,
                  onChange: handleChange("email"),
                  placeholder: "jane@email.com",
                })
              ),
              e(
                "label",
                { className: "form-field" },
                e("span", null, "Message"),
                e("textarea", {
                  required: true,
                  rows: 4,
                  value: formData.message,
                  onChange: handleChange("message"),
                  placeholder: "Tell us what you're growing...",
                })
              ),
              e(
                "button",
                { type: "submit", className: "btn btn-primary btn-block" },
                "Send message"
              )
            )
      )
    )
  );
}

export default Contact;
