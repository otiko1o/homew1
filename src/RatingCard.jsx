import React, { useState } from "react";

export default function RatingCard() {
  const [selected, setSelected] = useState(null); 
  const [submitted, setSubmitted] = useState(false);

  const ratings = [1, 2, 3, 4, 5];

  function handleSelect(value) {
    setSelected(value);
  }

  function handleSubmit() {
    if (selected === null) return; 
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 flex items-center justify-center p-6">
      <div className="w-full max-w-sm">
        {!submitted ? (
          <div className="bg-[#1f2630] rounded-2xl p-6 text-gray-200 drop-shadow-lg">
            <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center mb-6">
              <svg width="17" height="16" xmlns="http://www.w3.org/2000/svg" fill="none">
                <path d="M9.067.5H7.933V6.5h1.134V.5zM8 9c-.552 0-1 .448-1 1v.5c0 .828.672 1.5 1.5 1.5h.5c.552 0 1-.448 1-1v-.5C10 9.448 9.552 9 9 9H8z" fill="#fc8181"/>
              </svg>
            </div>

            <h2 className="text-white text-2xl font-semibold mb-2">Give us your feedback</h2>
            <p className="text-gray-400 text-sm mb-6">Please let us know how we did with your support request. All feedback is appreciated to help us improve our offering!</p>

            <div className="flex items-center justify-between mb-6">
              {ratings.map((r) => (
                <button
                  key={r}
                  onClick={() => handleSelect(r)}
                  aria-pressed={selected === r}
                  className={
                    `w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium focus:outline-none transition-colors ` +
                    (selected === r
                      ? "bg-gray-300 text-gray-800"
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600")
                  }
                >
                  {r}
                </button>
              ))}
            </div>

            <button
              onClick={handleSubmit}
              disabled={selected === null}
              className={`w-full py-2 rounded-xl text-sm font-semibold transition-opacity ${
                selected === null ? "bg-gray-600 text-gray-400 cursor-not-allowed opacity-60" : "bg-gradient-to-r from-[#fc5185] to-[#ff7a59] text-white shadow-md"
              }`}
            >
              Submit
            </button>
          </div>
        ) : (
          <div className="bg-[#1f2630] rounded-2xl p-8 text-gray-200 drop-shadow-lg text-center">
            <div className="mb-6">
              <svg width="120" height="120" viewBox="0 0 24 24" fill="none" className="mx-auto">
                <circle cx="12" cy="12" r="11" stroke="#334155" strokeWidth="2" />
                <path d="M8 12l2.5 2L16 9" stroke="#22c55e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            <div className="inline-block bg-gray-700 text-gray-300 px-4 py-1 rounded-full text-sm mb-4">
              You selected {selected} out of 5
            </div>

            <h3 className="text-white text-xl font-semibold mb-2">Thank you!</h3>
            <p className="text-gray-400 text-sm">We appreciate you taking the time to give a rating. If you need more support, don’t hesitate to get in touch!</p>

            <button
              onClick={() => {
               
                setSubmitted(false);
                setSelected(null);
              }}
              className="mt-6 text-sm font-medium underline text-gray-300"
            >
              Rate again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

