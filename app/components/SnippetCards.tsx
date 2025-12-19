import React from "react";
import { SnippetProps } from "../types";

const SnippetCards: React.FC<SnippetProps> = ({ title, description }) => {
  return (
    <div className="w-full max-w-[450px] sm:max-w-[400px] md:max-w-[350px] lg:max-w-[450px] lg:h-[250px] h-[250px] bg-white shadow-md px-6 sm:px-8 py-8 sm:py-10 rounded-xl border border-[2px] border-[#324a8d] overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col justify-center items-center gap-2.5">
      <div className="text-justify"></div>
      <div className="text-justify">
        <h3 className="text-black text-base sm:text-sm font-light mb-2">
          {title}
        </h3>
        <p className="text-black text-sm">{description}</p>
      </div>
    </div>
  );
};

export default SnippetCards;
