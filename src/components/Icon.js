// components/Icon.js
// A small reusable icon component. Instead of pulling in an icon library
// (not allowed by project rules), we draw a handful of simple line icons
// ourselves with SVG, built through React.createElement().
//
// Usage: e(Icon, { name: "leaf-scan" })

import React from "react";

const e = React.createElement;

// Each icon is defined as an array of SVG child elements.
function getPaths(name) {
  switch (name) {
    case "leaf-scan":
      return [
        e("path", {
          key: "1",
          d: "M12 3C7 3 4 7 4 12c0 3 2 6 5 7 1-4 3-7 7-9-3 3-4 6-4 9 3-1 5-4 5-7 0-5-3-9-5-9z",
        }),
        e("path", { key: "2", d: "M4 4l16 16", opacity: "0" }),
      ];
    case "droplet":
      return [
        e("path", {
          key: "1",
          d: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",
        }),
      ];
    case "chart":
      return [
        e("path", { key: "1", d: "M4 20V10" }),
        e("path", { key: "2", d: "M10 20V4" }),
        e("path", { key: "3", d: "M16 20v-7" }),
        e("path", { key: "4", d: "M22 20V12" }),
      ];
    case "cloud":
      return [
        e("path", {
          key: "1",
          d: "M7 18a4 4 0 1 1 .6-7.96A5 5 0 0 1 17 12a3.5 3.5 0 0 1-.5 6.9H7z",
        }),
      ];
    case "pulse":
      return [
        e("path", { key: "1", d: "M3 12h4l2-6 4 12 2-6h6" }),
      ];
    case "people":
      return [
        e("circle", { key: "1", cx: "8", cy: "8", r: "3" }),
        e("circle", { key: "2", cx: "16", cy: "8", r: "3" }),
        e("path", { key: "3", d: "M2 20c0-3.3 2.7-6 6-6s6 2.7 6 6" }),
        e("path", { key: "4", d: "M10 20c0-3.3 2.7-6 6-6s6 2.7 6 6" }),
      ];
    case "check":
      return [e("path", { key: "1", d: "M4 12l5 5L20 6" })];
    case "arrow-right":
      return [
        e("path", { key: "1", d: "M4 12h16" }),
        e("path", { key: "2", d: "M13 5l7 7-7 7" }),
      ];
    case "mail":
      return [
        e("rect", { key: "1", x: "3", y: "5", width: "18", height: "14", rx: "2" }),
        e("path", { key: "2", d: "M3 7l9 6 9-6" }),
      ];
    case "map-pin":
      return [
        e("path", {
          key: "1",
          d: "M12 21s7-6.6 7-11.5A7 7 0 0 0 5 9.5C5 14.4 12 21 12 21z",
        }),
        e("circle", { key: "2", cx: "12", cy: "9.5", r: "2.3" }),
      ];
    case "phone":
      return [
        e("path", {
          key: "1",
          d: "M5 4h3l2 5-2 1a11 11 0 0 0 6 6l1-2 5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
        }),
      ];
    default:
      return [e("circle", { key: "1", cx: "12", cy: "12", r: "9" })];
  }
}

function Icon(props) {
  const size = props.size || 24;
  return e(
    "svg",
    {
      className: "icon icon-" + props.name,
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: props.strokeWidth || 1.8,
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    getPaths(props.name)
  );
}

export default Icon;
