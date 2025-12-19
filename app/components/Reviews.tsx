"use client";

import React from "react";
import Stars from "./Stars";

const Reviews: React.FC = () => {
  return (
    <div className="container mx-auto py-10 h-auto mb-10">
      <h2 className="self-stretch text-center text-black text-4xl font-bold mb-8">
        Reader&apos;s Reviews
      </h2>

      {/* Reviews Grid */}
      <div className="flex justify-center space-x-8">
        {/* Review Card 1 */}
        <div className="bg-[#324a8d] flex flex-col justify-center items-center text-white rounded-xl w-1/3 shadow-lg h-[280px]">
          <p className="w-[70%] mx-auto text-center text-xl font-normal mb-4">
            &quot;A gripping legal thriller that keeps you guessing until the very
            end.&quot;
          </p>
          <p className="font-normal mb-4">- The New York Times</p>
          <div className="flex flex-row justify-center">
            <Stars rating={5} />
          </div>
        </div>

        {/* Review Card 2 */}
        <div className="bg-[#324a8d] flex flex-col justify-center items-center text-white rounded-xl w-1/3 shadow-lg h-[280px]">
          <p className="w-[80%] mx-auto text-center text-xl font-normal mb-4">
            &quot;Thornton&apos;s insider knowledge of the legal system shines through in
            this pulse-pounding debut.&quot;
          </p>
          <p className="font-normal mb-4">- Legal Affairs Magazine</p>
          <div className="flex flex-row justify-center">
            <Stars rating={5} />
          </div>
        </div>

        {/* Review Card 3 */}
        <div className="bg-[#324a8d] flex flex-col justify-center items-center text-white rounded-xl w-1/3 shadow-lg h-[280px]">
          <p className="w-[60%] mx-auto text-xl text-center font-normal mb-4">
            &quot;A must-read for any fan of courtroom dramas.&quot;
          </p>
          <p className="font-normal mb-4">- John Grisham</p>
          <div className="flex flex-row justify-center">
            <Stars rating={5} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
