"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { logCustomEvent } from "../utils/firebase";

const Header: React.FC = () => {
  const router = useRouter();
  const handleNavigateAmazon = () => {
    window.open(
      "https://www.amazon.com/Sell-Your-Start-Up-Founders-Navigate-ebook/dp/B0D42HRP81/ref=sr_1_1?crid=39NX7QJYTXK4X&dib=eyJ2IjoiMSJ9.ELYXaUxyBzZ85DZSpnzi_A._1HQ6huNcAPNX5zttlFvuq4DotUh50Yyl1PjcZmvByI&dib_tag=se&keywords=sell+your+start-up+syeda+nawroj&qid=1727299851&sprefix=%2Caps%2C132&sr=8-1"
    );
    logCustomEvent("redirected to amazon");
  };
  const handleNavigateHome = () => {
    router.push("/");
  };
  return (
    <header
      className="bg-[#324a8d] text-white flex justify-between items-center p-4 md:p-5 fixed w-full z-40 md:px-[79px]"
      style={{ top: "36px" }}
    >
      <h1
        className="text-base sm:text-lg cursor-pointer"
        onClick={handleNavigateHome}
      >
        Sell Your Start-Up
      </h1>
      <button
        className="border border-white bg-white text-black px-3 py-1.5 sm:px-4 sm:py-2 rounded-3xl hover:bg-white hover:opacity-95 transition"
        onClick={handleNavigateAmazon}
      >
        Get Your Copy Now
      </button>
    </header>
  );
};

export default Header;
