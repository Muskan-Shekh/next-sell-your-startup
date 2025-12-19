"use client";

import React from "react";
import { authorImage, LinkedinIcon, vectorImage } from "../assets";
import { logCustomEvent } from "../utils/firebase";
import Image from "next/image";

const Author: React.FC = () => {
  const handleNavigateLinkedIn = () => {
    window.open("https://www.linkedin.com/in/syeda-nazifa-nawroj/");
    logCustomEvent("visited_linkedin");
  };

  return (
    <div className="flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-[102px] relative container mx-auto h-auto mt-8 lg:mt-12 px-4">
      <div className="relative w-full lg:w-2/4 h-auto lg:h-[358.08px] flex justify-center lg:justify-start">
        <div className="relative w-[220px] lg:w-[341px] h-[250px] lg:h-[359px]">
          <Image
            className="absolute w-[220px] lg:w-[341px] h-[230px] lg:h-[342px] top-4 left-0"
            alt="Vector"
            src={vectorImage}
          />
          <Image
            className="absolute w-[180px] lg:w-[266px] h-[230px] lg:h-[340px] top-0 left-[20px] lg:left-[52px]"
            alt="Intersect"
            src={authorImage}
          />
        </div>
      </div>
      <div className="flex flex-col w-full lg:w-auto items-start gap-6 lg:gap-9 relative mt-8 lg:mt-0">
        <h2 className="text-2xl lg:text-4xl font-bold text-black">
          About the Author
        </h2>
        <div className="flex flex-col items-start gap-3 w-full">
          <p className="font-semibold lg:font-bold text-base lg:text-2xl text-black">
            Silicon Valley M&amp;A Expert
          </p>
          <div className="flex flex-col items-start gap-2">
            <p className="font-normal text-base lg:text-xl text-justify text-black leading-[26px] lg:leading-[30px]">
              Syeda is a corporate lawyer specializing in Mergers and
              Acquisitions (M&A). Syeda earned her Juris Doctor law degree from
              New York University School of Law, where she was privileged to
              serve as the Executive Editor of the NYU Law Review. After law
              school, Syeda honed her law practice in sunny California at
              prestigious law firms like DLA Piper and Fenwick & West, where she
              received the best-in-class training in corporate law and M&A. By
              the time Syeda launched her own practice, she had successfully
              closed over 35 M&A deals nearing a total of $3 billion.
            </p>
            <p className="font-normal text-base lg:text-xl text-justify text-black leading-[26px] lg:leading-[30px]">
              By the time Syeda launched her own practice, she had successfully
              closed over 35 M&amp;A deals nearing a total of $3 billion.
            </p>
          </div>
        </div>
        <button
          className="inline-flex mx-auto lg:ml-0 items-center gap-4 lg:gap-[19px] px-4 lg:px-6 py-2 lg:py-3 rounded-full border border-solid border-black w-fit text-sm lg:text-base text-black"
          onClick={handleNavigateLinkedIn}
        >
          Connect on LinkedIn
          <LinkedinIcon />
        </button>
      </div>
    </div>
  );
};

export default Author;
