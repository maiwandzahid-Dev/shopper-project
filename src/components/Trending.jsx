import React from "react";
import {
  Product,
  Testimonials,
  Terding,
  Card,
  Blogtext,
  Templet,
  Serching,
} from "./TrendingData";

export default function Trending() {
  return (
    <div className="px-4 sm:px-8 md:px-10">
      {/* Header Section */}
      <div className="mt-20 text-center">
        {Terding.map((item, idx) => (
          <div key={idx}>
            <h1 className="text-[26px] sm:text-[32px] md:text-[40px] font-semibold">
              {item.h1}
            </h1>
            <p className="max-w-xl mx-auto text-gray-600 mt-2 text-sm md:text-base">
              {item.p}
            </p>
          </div>
        ))}
      </div>

      {/* Products Section */}
      <div className="flex flex-wrap justify-center gap-6 mb-10 mt-16">
        {Product.map((product, idx) => (
          <div
            key={idx}
            className="w-full sm:w-[300px] md:w-[330px] lg:w-[350px] border p-5 shadow-sm hover:shadow-lg transition bg-white rounded-md"
          >
            <img
              className="w-full rounded-md object-cover"
              src={product.image}
              alt=""
            />

            <h6 className="mt-4 font-semibold">{product.h6}</h6>
            <h1 className="font-semibold text-lg">{product.h1}</h1>

            <div className="flex gap-5 mt-3 items-start">
              <img className="w-16 sm:w-20" src={product.imag} alt="" />
              <p className="text-[13px] text-gray-700">{product.p}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Testimonials Section */}
      <div className="mt-20">
        {Testimonials.map((t, idx) => (
          <div key={idx} className="mb-10 text-center px-3">
            <p className="text-blue-800 font-semibold cursor-pointer hover:text-blue-900">
              {t.p1}
            </p>
            <h1 className="text-[26px] sm:text-[30px] font-bold mt-1">
              {t.h1}
            </h1>
            <p className="max-w-lg mx-auto text-gray-600 text-sm mt-2">{t.p}</p>
          </div>
        ))}
      </div>

      {/* Cards Section */}
      <div className="flex flex-wrap justify-center gap-6 md:gap-10 mb-20">
        {Card.map((i, idx) => (
          <div
            key={idx}
            className="w-full sm:w-[320px] md:w-[400px] lg:w-[430px] shadow rounded-md p-6 bg-white hover:shadow-lg transition"
          >
            <img className="w-20" src={i.Img} alt="" />

            <p className="mt-5 text-gray-700">{i.p}</p>

            <div className="flex gap-3 mt-4 items-center">
              <img className="w-12 h-12 rounded-full" src={i.Img1} alt="" />
              <div>
                <p className="font-semibold">{i.p1}</p>
                <p className="text-gray-500 text-sm">{i.p2}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Blog Parts */}
      <div>
        <div className="px-4 sm:px-0">
          {Blogtext.map((i, idx) => (
            <div
              key={idx}
              className="flex flex-col md:flex-row justify-between md:items-center gap-8 mb-10"
            >
              <div className="md:max-w-[480px]">
                <p className="text-blue-700 font-semibold text-[20px]">
                  {i.h}
                </p>
                <h1 className="text-[28px] sm:text-[30px] font-bold">{i.h1}</h1>
                <p className="text-gray-500 mt-2">{i.p}</p>
              </div>

              <div className="flex justify-center md:justify-end">
                <img className="w-56 sm:w-64" src={i.img} alt="" />
              </div>
            </div>
          ))}
        </div>

        {/* Templates + Newsletter */}
        <div className="mt-16 flex flex-col lg:flex-row justify-center lg:justify-between gap-10">
          {/* Template Cards */}
          <div className="flex flex-wrap justify-center gap-8">
            {Templet.map((temlate, idx) => (
              <div key={idx} className="w-[310px] sm:w-[350px]">
                <img
                  className="w-full rounded-md"
                  src={temlate.imag}
                  alt=""
                />
                <p className="mt-5 text-blue-700 mb-1 font-semibold">
                  {temlate.h}
                </p>
                <h1 className="text-[20px] font-bold">{temlate.h1}</h1>
              </div>
            ))}
          </div>

          {/* Newsletter Box */}
          <div className="flex justify-center">
            {Serching.map((i, idx) => (
              <div
                key={idx}
                className="w-full sm:w-[350px] bg-blue-700 mb-20 p-8 md:p-10 rounded-md text-white"
              >
                <h1 className="text-center text-[22px] font-bold">{i.h1}</h1>
                <p className="text-center mt-3 text-sm">{i.p}</p>

                <input
                  className="w-full px-4 py-2 rounded-sm bg-indigo-500 outline-none font-semibold mt-6"
                  type="text"
                  placeholder={i.input}
                />

                <button className="w-full mt-4 py-2 bg-green-400 hover:bg-green-600 rounded-md">
                  {i.button}
                </button>

                <p className="text-center mt-3 text-[14px] font-semibold">
                  {i.p2}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
