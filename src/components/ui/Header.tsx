"use client"; // This component uses hooks (useEffect) and browser-only code (AOS)

import React, { useEffect } from "react";
import Link from "next/link";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Header() {
  // Initialize AOS on the client
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <header>
      <h3 data-aos="fade-down" data-aos-duration="1500" className="logo">
        PLACEMENT-GPT
      </h3>

      <nav className="nav-links" aria-label="Main navigation">
        {/* Kept your original class names and AOS attributes */}
        <Link data-aos="fade-down" data-aos-duration="2000" href="/">
          Home
        </Link>

        <Link data-aos="fade-down" data-aos-duration="2000" href="/ai-career-tools">
          AI Career Tools
        </Link>

        <Link data-aos="fade-down" data-aos-duration="2000" href="/career-hub">
          Career Hub
        </Link>

        <Link data-aos="fade-down" data-aos-duration="2000" href="/about">
          About US
        </Link>
      </nav>

      <Link
        href="/auth"
        data-aos="fade-down"
        data-aos-duration="2500"
        className="btn-signing"
        aria-label="Get Started"
      >
        Get Started
      </Link>
      <Link
        href="/auth"
        data-aos="fade-down"
        data-aos-duration="2500"
        className="btn-logging"
        aria-label="Sign-In"
      >
        Sign In
      </Link>

    </header>
  );
}
