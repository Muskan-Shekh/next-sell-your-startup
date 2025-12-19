"use client";

import React from "react";
import SnippetCards from "./SnippetCards";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";

const SnippetCarousel: React.FC = () => {
  const snippets = [
    {
      title:
        "Your existing and future business network is an invaluable tool in helping you find the right M&A partner for your start-up.",
      description: "— Chapter 5: Finding the Right Buyer, Networking",
    },
    {
      title: `"…selling one’s company is as personal as any corporate transaction can get."`,
      description:
        "— Chapter 2: Know Your Author, an M&A Lawyer, My Welcome to M&A",
    },
    {
      title: `"One of the biggest traps a founder can set for themselves in an M&A is not determining what success could look like."`,
      description:
        "— Chapter 13: Achieving Your Dreams with M&A, Set Ambitious but Achievable Goals",
    },
    {
      title: `"An indemnification provision, also known as a “hold harmless” provision, is used to shift potential liability resulting from deal risk from party to the other."`,
      description: "— Chapter 8: Risk-Shifting Between the Parties",
    },
    {
      title: `"Negotiating the LOI is the first major milestone of an M&A transaction."`,
      description: "— Chapter 6: Negotiating the Letter of Intent",
    },
    {
      title: `“I present examples of commonly applied adjustments to the top line purchase price and how they result in a different take home purchase price at the closing of the transaction.”`,
      description: "– Chapter 7: Breaking Down the Purchase Price",
    },
    {
      title: `“Often, a strategic buyer will therefore make its offer to purchase a target company contingent upon the continued employment of one or more key executive employees post-closing.”`,
      description: "– Chapter 10: Exploring Post-Closing Employment",
    },
  ];
  return (
    <section className="container mx-auto h-auto">
      <h1 className="self-stretch text-black text-2xl sm:text-4xl sm:text-[32px] font-bold tracking-[0] leading-[normal] mt-32 text-center sm:text-left">
        Snippets from the Book
      </h1>

      <div className="flex flex-row items-center py-10 space-x-8">
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={10}
          slidesPerView={3}
          navigation
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          loop
          breakpoints={{
            // When the screen width is >= 0px (mobile), show 1 slide
            0: {
              slidesPerView: 1,
              spaceBetween: 20,
            },
            // When the screen width is >= 640px (tablet and larger), show 2 slides
            640: {
              slidesPerView: 2,
              spaceBetween: 10,
            },
            // When the screen width is >= 1024px (desktop), show 3 slides
            1024: {
              slidesPerView: 3,
              spaceBetween: 10,
            },
          }}
        >
          {snippets.map((snippet, index) => (
            <SwiperSlide key={index}>
              <SnippetCards
                title={snippet.title}
                description={snippet.description}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default SnippetCarousel;
