import React, { useState } from "react";

export default function AuthForm() {
  const [isSignUp, setIsSignUp] = useState(true);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">
          {isSignUp ? "Create an account" : "Sign in to your account"}
        </h2>

        {/* Phone number field */}
        <div className="flex border rounded-lg overflow-hidden mb-4">
          <select className="bg-gray-100 px-2 outline-none">
            <option value="+91">+91</option>
            <option value="+1">+1</option>
          </select>
          <input
            type="tel"
            placeholder="Phone number"
            className="flex-1 px-4 py-2 outline-none"
          />
        </div>

        {/* Terms & Conditions for SignUp */}
        {isSignUp && (
          <div className="flex items-center mb-4 text-sm">
            <input type="checkbox" className="mr-2" />
            <span>
              By creating an account you agree with our{" "}
              <a href="#" className="text-blue-600">
                Terms & Conditions
              </a>
            </span>
          </div>
        )}

        <button className="w-full bg-blue-400 text-white py-2 rounded-lg hover:bg-blue-500">
          {isSignUp ? "Sign up" : "Sign in"}
        </button>

        <p className="mt-4 text-center text-sm">
          {isSignUp ? (
            <>
              Already have an account?{" "}
              <button
                onClick={() => setIsSignUp(false)}
                className="text-blue-600 underline"
              >
                Sign in
              </button>
            </>
          ) : (
            <>
              Don’t have an account?{" "}
              <button
                onClick={() => setIsSignUp(true)}
                className="text-blue-600 underline"
              >
                Sign up
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
