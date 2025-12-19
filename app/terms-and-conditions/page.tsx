import React from "react";
import TOS from "../components/Terms&Conditions";
import { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Terms and conditions| Sell your startup",
  description:
    "The Website and its contents are provided for general informational purposes only and do not constitute legal or professional advice. Use of this Website does not create an attorney-client relationship between you and Empowering Legal Solutions PC or any of its stockholders, directors, officers, employees, agents, or representatives.You agree to use the Website only for lawful purposes and in a manner consistent with these Terms.",
  openGraph: {
    title: "Terms and conditions | Sell your startup",
    description:
      "The Website and its contents are provided for general informational purposes only and do not constitute legal or professional advice. Use of this Website does not create an attorney-client relationship between you and Empowering Legal Solutions PC or any of its stockholders, directors, officers, employees, agents, or representatives.You agree to use the Website only for lawful purposes and in a manner consistent with these Terms.",
    url: "https://sellyourstartup.com/terms-and-conditions",
    images: [
      {
        url: "/empower.png",
        width: 1200,
        height: 630,
        alt: "Empower Graphic",
      },
    ],
  },
  alternates: {
    canonical: "https://sellyourstartup.com/terms-and-conditions",
  },
};

const TermsAndConditions: React.FC = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Terms and Conditions | Sell Your Startup",
    url: "https://sellyourstartup.com/terms-and-conditions",
    description:
      "Terms and conditions outlining your agreement when using the Sell Your Startup website. Not legal advice. No attorney-client relationship is formed.",
    mainEntity: {
      "@type": "CreativeWork",
      name: "Terms and Conditions",
      url: "https://sellyourstartup.com/terms-and-conditions",
      creator: {
        "@type": "Organization",
        name: "Sell Your Startup",
        url: "https://sellyourstartup.com",
      },
      inLanguage: "en",
      license: "https://sellyourstartup.com/terms-and-conditions",
      datePublished: "2024-01-01", // Update this if applicable
      description:
        "The Website and its contents are provided for general informational purposes only and do not constitute legal or professional advice. Use of this Website does not create an attorney-client relationship. You agree to use the Website only for lawful purposes and in a manner consistent with these Terms.",
    },
  };
  
  return (
    <>
      <Script
        id="terms-jsonld"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <TOS />
    </>
  );
};

export default TermsAndConditions;
