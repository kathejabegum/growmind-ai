// components/Dashboard.js
// A visual mockup of the in-app dashboard. All charts here are built with
// plain CSS/SVG (heights, conic-gradient rings) - no charting library used.

import React from "react";
import Icon from "./Icon";

const e = React.createElement;

// Bar chart data describing weekly watering consistency (0-100)
const weeklyBars = [
  { day: "Mon", value: 60 },
  { day: "Tue", value: 75 },
  { day: "Wed", value: 45 },
  { day: "Thu", value: 90 },
  { day: "Fri", value: 65 },
  { day: "Sat", value: 80 },
  { day: "Sun", value: 95 },
];

const plantRows = [
  { id: 1, name: "Monstera Deliciosa", score: 96, status: "Thriving" },
  { id: 2, name: "Fiddle Leaf Fig", score: 78, status: "Needs water" },
  { id: 3, name: "Snake Plant", score: 88, status: "Healthy" },
];

function HealthRing() {
  // Uses a conic-gradient background, set inline because the
  // percentage is dynamic data rather than a fixed style.
  const percent = 92;
  const style = {
    background:
      "conic-gradient(var(--sprout) " + percent + "%, var(--mist) " + percent + "% 100%)",
  };
  return e(
    "div",
    { className: "health-ring", style: style },
    e("div", { className: "health-ring-inner" },
      e("span", { className: "health-ring-value" }, percent),
      e("span", { className: "health-ring-label" }, "avg score")
    )
  );
}

function WeeklyBars() {
  return e(
    "div",
    { className: "bar-chart" },
    weeklyBars.map(function (bar) {
      return e(
        "div",
        { key: bar.day, className: "bar-col" },
        e("div", {
          className: "bar-fill",
          style: { height: bar.value + "%" },
        }),
        e("span", { className: "bar-label" }, bar.day)
      );
    })
  );
}

function PlantTable() {
  return e(
    "table", { className: "plant-table" },
    e("thead", null,
      e("tr", null,
        e("th", null, "Plant"),
        e("th", null, "Health"),
        e("th", null, "Status")
      )
    ),
    e("tbody", null,
      plantRows.map(function (row) {
        return e("tr", { key: row.id },
          e("td", null, row.name),
          e("td", null, e("span", { className: "score-pill" }, row.score)),
          e("td", null, e("span", { className: "status-tag" }, row.status))
        );
      })
    )
  );
}

function Dashboard() {
  return e(
    "section",
    { className: "section dashboard-preview" },
    e(
      "div",
      { className: "container" },
      e(
        "div",
        { className: "section-heading" },
        e("span", { className: "section-eyebrow" }, "Dashboard preview"),
        e("h2", { className: "section-title" }, "Your whole garden, at a glance"),
        e(
          "p",
          { className: "section-subtitle" },
          "One dashboard for every plant, every scan, and every trend that matters."
        )
      ),
      e(
        "div",
        { className: "dashboard-frame" },
        e(
          "div",
          { className: "dashboard-topbar" },
          e("div", { className: "dashboard-dots" },
            e("span", null), e("span", null), e("span", null)
          ),
          e("span", { className: "dashboard-title" }, "GrowMind AI \u2014 Overview")
        ),
        e(
          "div",
          { className: "dashboard-body" },
          e(
            "div",
            { className: "dashboard-card dashboard-card-ring" },
            e("h4", null, "Garden health"),
            e(HealthRing, null)
          ),
          e(
            "div",
            { className: "dashboard-card dashboard-card-chart" },
            e("h4", null, "Watering consistency"),
            e(WeeklyBars, null)
          ),
          e(
            "div",
            { className: "dashboard-card dashboard-card-table" },
            e("h4", null, "Plants needing attention"),
            e(PlantTable, null)
          ),
          e(
            "div",
            { className: "dashboard-card dashboard-card-alert" },
            e(Icon, { name: "cloud", size: 20 }),
            e("div", null,
              e("strong", null, "Frost alert"),
              e("p", null, "Temperatures drop below 4\u00b0C Thursday night. Move sensitive plants indoors.")
            )
          )
        )
      )
    )
  );
}

export default Dashboard;
