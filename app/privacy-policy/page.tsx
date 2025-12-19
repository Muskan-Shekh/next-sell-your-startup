import React from "react";
import PrivacyPolicyComponent from "../components/PrivacyPolicyComponent";
import { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Privay policy | Sell your startup",
  description:
    "startup, sell your startup, business, entrepreneurship, Sell-Side M&A, M&A, M&A strategyThis Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website sellyourstartup.com (“Website”). By using this Website in any way, or by accepting the Terms and Conditions, you agree to comply with this Privacy Policy. If you do not agree with the terms of this policy, please do not access the Website.",
  openGraph: {
    title: "Privay policy | Sell your startup",
    description:
      "This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website sellyourstartup.com (“Website”). By using this Website in any way, or by accepting the Terms and Conditions, you agree to comply with this Privacy Policy. If you do not agree with the terms of this policy, please do not access the Website.",
    url: "https://sellyourstartup.com/privacy-policy",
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
    canonical: "https://sellyourstartup.com/privacy-policy",
  },
};

const PrivacyPolicy: React.FC = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Privacy Policy | Sell Your Startup",
    url: "https://sellyourstartup.com/privacy-policy",
    description:
      "This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website sellyourstartup.com.",
    mainEntity: {
      "@type": "CreativeWork",
      name: "Privacy Policy",
      url: "https://sellyourstartup.com/privacy-policy",
      creator: {
        "@type": "Organization",
        name: "Sell Your Startup",
        url: "https://sellyourstartup.com",
      },
      inLanguage: "en",
      license: "https://sellyourstartup.com/privacy-policy",
      datePublished: "2024-01-01", // Adjust if you know the date
      description:
        "By using this Website in any way, or by accepting the Terms and Conditions, you agree to comply with this Privacy Policy. If you do not agree with the terms of this policy, please do not access the Website.",
    },
  };
  return (
    <>
      <Script
        id="privacy-policy-jsonld"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PrivacyPolicyComponent />
    </>
  );
};

export default PrivacyPolicy;
