"use client";

import React from "react";

const Banner: React.FC = () => {
  return (
    <div className="bg-[#de4fb2] text-black p-2 fixed z-50 w-full text-sm overflow-hidden">
      <p className="whitespace-nowrap">
        <span className="animate-marquee inline-block min-w-full">
          Not signed up for the newsletter on LinkedIn?{" "}
          <a
            href="https://www.linkedin.com/in/syeda-nazifa-nawroj/"
            target="_blank"
            className="underline"
          >
            Subscribe now
          </a>
        </span>
      </p>
    </div>
  );
};

export default Banner;
