// components/Statistics.js
// Renders key stats using data/stats.js on a dark forest-green band.

import React from "react";
import stats from "../data/stats";

const e = React.createElement;

function Statistics() {
  return e(
    "section",
    { className: "statistics" },
    e(
      "div",
      { className: "container statistics-inner" },
      stats.map(function (stat) {
        return e(
          "div",
          { key: stat.id, className: "stat-item" },
          e("span", { className: "stat-value" }, stat.value),
          e("span", { className: "stat-label" }, stat.label)
        );
      })
    )
  );
}

export default Statistics;
