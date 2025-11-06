import React from "react";

const CustomerReviews = () => {
  return (
    <section className="py-10  px-6 py-16 bg-gray-800 mx-auto max-w-8xl text-white sm:py-16 lg:py-24">
      <div className="max-w-6xl px-4 mx-auto sm:px-6 lg:px-8">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Customer Reviews
          </h2>
          <p className="mt-4 text-white">
            Here’s what our customers are saying about our products.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-16 sm:grid-cols-3">
          {/* Left Side — Average Rating */}
          <div className="flex flex-col items-center justify-center sm:border-r sm:border-gray-200">
            <p className="text-5xl font-extrabold text-yellow-400">4.2</p>
            <div className="flex items-center mt-2 space-x-1">
              {[...Array(4)].map((_, i) => (
                <svg
                  key={i}
                  className="w-5 h-5 text-yellow-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.974a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.386 2.46a1 1 0 00-.364 1.118l1.287 3.973c.3.921-.755 1.688-1.54 1.118l-3.386-2.46a1 1 0 00-1.176 0l-3.386 2.46c-.784.57-1.84-.197-1.54-1.118l1.287-3.973a1 1 0 00-.364-1.118L2.045 9.4c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69l1.286-3.974z" />
                </svg>
              ))}
              <svg
                className="w-5 h-5 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.974a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.386 2.46a1 1 0 00-.364 1.118l1.287 3.973c.3.921-.755 1.688-1.54 1.118l-3.386-2.46a1 1 0 00-1.176 0l-3.386 2.46c-.784.57-1.84-.197-1.54-1.118l1.287-3.973a1 1 0 00-.364-1.118L2.045 9.4c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69l1.286-3.974z" />
              </svg>
            </div>
            <p className="mt-2 text-sm text-white">Based on 2,480 reviews</p>
          </div>

          {/* Right Side — Rating Bars */}
          <div className="sm:col-span-2 text-white">
            {[
              { stars: 5, percent: 63 },
              { stars: 4, percent: 18 },
              { stars: 3, percent: 9 },
              { stars: 2, percent: 6 },
              { stars: 1, percent: 4 },
            ].map((item) => (
              <div key={item.stars} className="flex items-center mb-3">
                <p className="w-10 text-sm font-medium text-white">
                  {item.stars}★
                </p>
                <div className="flex-1 h-3 bg-gray-200 rounded-full mx-3">
                  <div
                    className="h-3 bg-yellow-400 rounded-full text-white"
                    style={{ width: `${item.percent}%` }}
                  ></div>
                </div>
                <p className="w-8 text-sm text-white">{item.percent}%</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;
