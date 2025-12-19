"use client";

import React from "react";
import { useRouter } from "next/navigation";

const Footer: React.FC = () => {
  const router = useRouter();
  const handleNavigateTOS = () => {
    router.push("/terms-and-conditions");
  };
  const handleNavigatePrivacyPolicy = () => {
    router.push("/privacy-policy");
  };
  return (
    <div className="w-full h-auto py-3.5 bg-[#1f1f1f] flex flex-col md:flex-row justify-center items-center gap-6 md:gap-[45px] cursor-pointer">
      <div
        className="text-white text-xs font-normal"
        onClick={handleNavigatePrivacyPolicy}
      >
        Privacy Policy
      </div>
      <div
        className="text-white text-xs font-normal"
        onClick={handleNavigateTOS}
      >
        Terms & Conditions
      </div>
      <div className="text-white text-xs font-normal text-center md:text-left">
        Copyright © 2024 Syeda Nazifa Nawroj. All Rights Reserved.
      </div>
      <a
        className="text-white text-xs font-normal"
        href="https://empowering.legal/"
        target="_blank"
      >
        Empowering.legal
      </a>
    </div>
  );
};

export default Footer;
