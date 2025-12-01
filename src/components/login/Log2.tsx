import React, { useState } from 'react'

import facebook from "../../assets/icons/Facebook.svg"
import Google from "../../assets/icons/google.png"
import Apple from "../../assets/icons/apple.png"
import Email from "../../assets/icons/mails.png"
// import cancel from "../../assets/icons/Vector.png"

function Log2() {
  const [country, setCountry] = useState("Nigeria");

  return (
    <div className=" h-[600px] w-[500px] mx-auto mb-32 bg-white rounded-2xl p-5">
      {/* Header */}
      <div className="flex border-b border-gray-300 my-3 justify-between items-center font-bold">
        <p>❌</p>
        <p>Log in or sign up</p>
      </div>

      {/* Welcome */}
      <div className="text-xl font-bold border-b border-gray-100 my-3">
        <p>Welcome to Airbnb</p>
      </div>

      {/* Form */}
      <div>
        <label>Country/Region</label>
        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className="w-full h-12 rounded-xl border-2 border-gray-300 mb-5"
        >
          <option value="Ng">Nigeria (+234)</option>
          <option value="UK">United Kingdom (+44)</option>
          <option value="US">United States (+1)</option>
          <option value="CA">Canada (+1)</option>
          <option value="DE">Germany (+49)</option>
          <option value="IN">India (+91)</option>
          <option value="JP">Japan (+81)</option>
          <option value="ZA">South Africa (+27)</option>
          <option value="AU">Australia (+61)</option>
        </select>

        <input
          type="text"
          placeholder="Phone Number/Email"
          className="w-full h-12 rounded-xl border-2 border-gray-300 mb-5"
        />

        <button className="w-full h-12 rounded-xl border-2 border-gray-300 mb-5 bg-red-600 text-white font-bold text-center">
          Continue
        </button>
      </div>

      {/* Social logins */}
      <a
        href="https://www.facebook.com/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <button className="w-full h-12 rounded-xl border-2 border-gray-300 mb-5 flex items-center gap-4 bg-white text-black font-bold">
          <img src={facebook} alt="Facebook" className="h-7 ml-2" />
          <p>Continue with Facebook</p>
        </button>
      </a>

      <a
        href="https://accounts.google.com/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <button className="w-full h-12 rounded-xl border-2 border-gray-300 mb-5 flex items-center gap-4 bg-white text-black font-bold">
          <img src={Google} alt="Google" className="h-7 ml-2" />
          <p>Continue with Google</p>
        </button>
      </a>

      <a
        href="https://appleid.apple.com/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <button className="w-full h-12 rounded-xl border-2 border-gray-300 mb-5 flex items-center gap-4 bg-white text-black font-bold">
          <img src={Apple} alt="Apple" className="h-7 ml-2" />
          <p>Continue with Apple</p>
        </button>
      </a>

      <a href="mailto:example@email.com">
        <button className="w-full h-12 rounded-xl border-2 border-gray-300 mb-5 flex items-center gap-4 bg-white text-black font-bold">
          <img src={Email} alt="Email" className="h-7 ml-2" />
          <p>Continue with Email</p>
        </button>
      </a>
    </div>
  );
}

export default Log2;