"use client";

import React from "react";
import { EarthIcon, ELS, VectorELS } from "../assets";
import { logCustomEvent } from "../utils/firebase";
import Image from "next/image";

const LawPractice: React.FC = () => {
  const handleNavigateWebsite = () => {
    window.open("https://www.empowering.legal/");
    logCustomEvent("visited_ELS_website");
  };
  
  return (
    <div className="flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-14 container mx-auto h-auto mt-8 lg:mt-16 mb-8 lg:mb-12 px-4">
      <div className="w-full lg:w-[70%] flex flex-col gap-6 lg:gap-9">
        <div className="flex flex-col gap-2 lg:gap-3">
          <h2 className="text-black text-2xl lg:text-2xl font-bold font-roboto">
            About the Law Practice
          </h2>
          <p className="text-justify text-base lg:text-xl font-open-sans leading-relaxed text-black">
            Syeda&apos;s practice at Empowering Legal Solutions (ELS) is a boutique
            built to cater to buyers and sellers in small M&A deals (&lt;$100
            million). The practice stands out for its smart use of technology,
            bespoke staffing, and flexible pricing—key elements that reflect her
            deep understanding of her clients&apos; needs and her commitment to
            making high-quality and high-impact M&A more accessible.
          </p>
        </div>
        <button
          className="inline-flex items-center mx-auto lg:ml-0 gap-4 lg:gap-[19px] px-4 lg:px-6 py-2 lg:py-3 rounded-full border border-solid border-black w-fit font-normal text-black text-sm lg:text-base"
          onClick={handleNavigateWebsite}
        >
          Visit Our Website
          <EarthIcon />
        </button>
      </div>
      <div className="w-full lg:w-auto flex flex-col gap-5">
        <Image
          className="w-full max-w-[280px] mx-auto lg:ml-0 lg:max-w-none"
          src={ELS}
          alt="Empowering Legal Solutions"
        />
        <Image
          className="w-full max-w-[280px] mx-auto lg:ml-0 lg:max-w-none"
          src={VectorELS}
          alt="Empowering Legal Solutions"
        />
      </div>
    </div>
  );
};

export default LawPractice;
