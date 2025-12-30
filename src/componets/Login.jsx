import React, { useRef, useState } from "react";
import Header from "./Header.jsx";
import { Valid } from "../utilits/Valid.js";

const Login = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [error, setError] = useState(null);
  const email = useRef(null);
  const password = useRef(null);
  const name = useRef(null);
  const handeldata = () => {
    // Valid(email,password)
    const errorMessage = Valid(email.current.value, password.current.value);
    if (errorMessage) {
      setError(errorMessage);

    }
    else {
      setError(null);

    }
  }

    const handleSignup = () => {
      setIsSignup(!isSignup);
    };


    return (
      <div>
        <Header />


        <div className="absolute">
          <img
            className="w-full"
            src="https://assets.nflxext.com/ffe/siteui/vlv3/f86b16bf-4c16-411c-8357-22d79beed09c/web/IN-en-20251222-TRIFECTA-perspective_d4acb127-f63f-4a98-ad0b-4317b0b3e500_medium.jpg"
            alt="login"
          />
        </div>


        <form className="absolute bg-black/70 w-3/12 p-12 my-24 mx-auto right-0 left-0 rounded-md text-white">
          <h1 className="font-bold text-2xl py-4">
            {isSignup ? "Sign Up" : "Login"}
          </h1>
          {isSignup && (
            <input
              type="text"
              placeholder="Full Name"
              ref={name}
              className="p-4 my-4 bg-gray-800 w-full rounded-sm"
            />
          )}

          <input
            type="text"
            placeholder="Email address"
            ref={email}
            className="p-4 my-4 bg-gray-800 w-full rounded-sm"
          />


          <input
            type="password"
            placeholder="Password"
            ref={password}
            className="p-4 my-4 bg-gray-800 w-full rounded-sm"
          />
          <p className="text-red-500 py-4" >{error}</p>

          <button
            type="button"
            className="w-full p-4 my-2 rounded-sm bg-red-700"
            onClick={handeldata}
          >
            {isSignup ? "Sign Up" : "Login"}
          </button>

          <p
            className="py-4 cursor-pointer text-sm"
            onClick={handleSignup}
          >
            {isSignup
              ? "Already have an account? Login"
              : "New to NetflixGPT? Sign up now"}
          </p>
        </form>
      </div>
    );
  };

  export default Login;
