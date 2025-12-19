"use client";
import React from "react";
import HeroSection from "./components/HeroSection";
import About from "./components/About";
import Snippets from "./components/Snippets";
import ContactForm from "./components/ContactForm";
import Author from "./components/Author";
import SnippetCarousel from "./components/SnippetCarousel";
import LawPractice from "./components/LawPractice";
import NewsLetter from "./components/NewsLetter";
import ArrowAnimation from "./components/ArrowAnimation";
import Script from "next/script";

const Home: React.FC = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Sell Your Startup",
    url: "https://sellyourstartup.com",
    description:
      "startup, sell your startup, business, entrepreneurship, Sell-Side M&A, M&A, M&A strategy",
    publisher: {
      "@type": "Organization",
      name: "Sell Your Startup",
      url: "https://sellyourstartup.com",
      logo: {
        "@type": "ImageObject",
        url: "https://sellyourstartup.com/empower.png", // Adjust if the image URL differs
        width: 600,
        height: 60,
      },
    },
    potentialAction: {
      "@type": "SearchAction",
      target: "https://sellyourstartup.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <div className="relative overflow-hidden">
      <Script
        id="homepage-jsonld"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ArrowAnimation />
      <HeroSection />
      <About />
      <Snippets />
      <SnippetCarousel />
      <Author />
      <LawPractice />
      {/* <Reviews /> */}
      <ContactForm />
      <NewsLetter />
    </div>
  );
};

export default Home;
