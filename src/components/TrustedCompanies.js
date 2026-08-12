// components/TrustedCompanies.js
// A strip of partner/customer names, rendered from data/companies.js

import React from "react";
import companies from "../data/companies";

const e = React.createElement;

function TrustedCompanies() {
  return e(
    "section",
    { className: "trusted" },
    e(
      "div",
      { className: "container trusted-inner" },
      e(
        "p",
        { className: "trusted-label" },
        "Trusted by gardeners and growers at"
      ),
      e(
        "div",
        { className: "trusted-logos" },
        companies.map(function (company) {
          return e(
            "span",
            { key: company.id, className: "trusted-logo" },
            company.name
          );
        })
      )
    )
  );
}

export default TrustedCompanies;
