import React from "react";
import {
  Card,
  Data,
  HeroData,
  Home,
  Imgs,
  Products,
  Watch1,
  Wathc,
} from "./HeroData";

export default function Hero() {
  return (
    <div className="bg-gray-200">
      {/* TOP HERO SECTION */}
      <div className="flex flex-col-reverse lg:flex-row justify-between items-center bg-gray-100 py-12 px-6 lg:px-20 gap-10">
        {HeroData.map((data, idx) => (
          <div key={idx} className="w-full lg:w-1/1 mt-5 lg:mt-0">
            <p className="text-blue-600 text-lg mb-4 font-bold">{data.p1}</p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5">
              {data.h1}
            </h1>
            <p className="text-gray-600 mb-8">{data.p}</p>

            <button className="bg-blue-700 py-2 px-7 text-white rounded-full hover:bg-blue-950 transition-all">
              {data.button}
            </button>
          </div>
        ))}

        {Imgs.map((i, idx) => (
          <div key={idx} className="w-full lg:w-1/2 flex justify-center">
            <img
              src={i.imagg}
              alt=""
              className="w-full max-w-md lg:max-w-full h-[30rem] object-contain"
            />
          </div>
        ))}
      </div>

      {/* CATEGORY SECTION */}
      <div className="w-full px-4 md:px-10 lg:px-20 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT BIG CARD */}
          <div className="  lg:col-span-2  rounded-xl overflow-hidden shadow-md">
            <div className="p-8 absolute md:p-10 md:w-[45rem]">
              <p className="text-gray-600 font-semibold mb-2">{Data[0].p1}</p>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                {Data[0].p2}
              </h1>
            </div>
            {Home.map((i, idx) => (
              <img
                key={idx}
                src={i.image}
                alt="Main category"
                className="w-full md:h-40 lg:h-[67vh] object-cover"
              />
            ))}
          </div>

          {/* RIGHT TOP SMALL CARD */}
          <div>
            <div className="bg-blue-100 md:w-[25rem] h-[30vh]  rounded-xl overflow-hidden shadow-md mb-10 flex justify-between">
              <div className="p-10 md:p-8">
                <p className="text-gray-600 md:w-[13rem] font-semibold mb-2">
                  {Wathc[0].p1}
                </p>
                <h1 className="text-lg md:text-xl font-bold leading-snug">
                  {Wathc[0].p2}
                </h1>
              </div>
              <img
                src={Wathc[0].image}
                alt="Accessories"
                className="w-full h-40 md:h-32 mt-5  object-contain px-5"
              />
            </div>

            {/* RIGHT BOTTOM SMALL CARD */}
            <div className="bg-gray-200  rounded-xl md:w-[25rem]  overflow-hidden shadow-md flex flex-col justify-between">
              <div className="p-6 md:p-8 absolute">
                <p className="text-gray-600 font-semibold mb-2">
                  {Watch1[0].p1}
                </p>
                <h1 className="text-lg md:text-xl font-bold leading-snug">
                  {Watch1[0].p2}
                </h1>
              </div>
              <img
                src={Watch1[0].imagee}
                alt="Office"
                className="w-full h-44 md:h-48 object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* PRODUCTS TITLE */}
      <div className="flex flex-col items-center text-center px-4 md:px-0">
        {Products.map((i, idx) => (
          <div key={idx} className="mb-6">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold">
              {i.h1}
            </h1>
            <p className="text-gray-500 text-base sm:text-lg md:text-xl max-w-xl">
              {i.p}
            </p>
          </div>
        ))}
      </div>

      {/* PRODUCT CARDS */}
      <div className="flex flex-wrap justify-center gap-6 px-4 md:px-10 lg:px-20 py-10">
        {Card.map((i, idx) => (
          <div
            key={idx}
            className="w-full sm:w-[300px] md:w-[320px] lg:w-[350px] bg-white shadow-lg rounded-xl overflow-hidden"
          >
            <img
              className="w-full h-48 md:h-60 lg:h-64 object-cover"
              src={i.image}
              alt=""
            />
            <div className="p-4 md:p-5">
              <h1 className="text-lg md:text-xl font-semibold mb-1">{i.h1}</h1>
              <p className="text-gray-600 mb-3">{i.p}</p>

              <div className="flex justify-between items-center mt-4">
                <div className="flex items-center gap-2">
                  <img src={i.img} alt="" className="w-12 h-6" />
                  <p className="text-sm md:text-base">{i.p2}</p>
                </div>
                <p className="font-bold">{i.p3}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
