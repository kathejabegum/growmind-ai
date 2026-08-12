// App.js
// Root component. Renders every section, top to bottom, through
// React.createElement() - no JSX anywhere in the project.

import React from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustedCompanies from "./components/TrustedCompanies";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Dashboard from "./components/Dashboard";
import Statistics from "./components/Statistics";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const e = React.createElement;

function App() {
  return e(
    "div",
    { className: "app" },
    e(Navbar, null),
    e(Hero, null),
    e(TrustedCompanies, null),
    e(Features, null),
    e(HowItWorks, null),
    e(Dashboard, null),
    e(Statistics, null),
    e(Pricing, null),
    e(Testimonials, null),
    e(FAQ, null),
    e(CTA, null),
    e(Contact, null),
    e(Footer, null)
  );
}

export default App;
