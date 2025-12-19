"use client";
import React from "react";

const About: React.FC = () => {
  return (
    <section className="container mx-auto h-auto px-4 sm:px-0 mt-[26px]">
      <h2 className="text-2xl sm:text-4xl font-bold mb-4 sm:mb-6 tracking-[0] leading-normal">
        About The Book
      </h2>
      <p className="text-base sm:text-2xl font-semibold sm:font-bold text-black-700 mb-6 sm:mb-8">
        The Essential Guide to Private Company, Sell-Side M&A
      </p>
      <p className="text-base sm:text-xl text-black-600 mb-4 text-justify leading-relaxed sm:leading-[30px]">
        Step into the high-stakes world of Mergers and Acquisitions (M&A) with
        this indispensable guide tailored for first-time founders ready to
        navigate the complex yet rewarding journey of selling their company.
        &quot;Sell Your Start-Up&quot; provides practical insights on crafting an M&A
        strategy, preparing your start-up for sale, and maximizing value in your
        deal. If you&apos;re considering selling your company, this playbook will
        help you master your M&A journey with confidence.
      </p>
    </section>
  );
};

export default About;
