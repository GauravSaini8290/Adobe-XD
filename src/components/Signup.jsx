import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import PageWrapper from "./PageWrapper";
import { setUser } from "../userSlice";

const Signup = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(setUser({ name, email }));
    navigate("/account");
  };

  return (
    <PageWrapper>
      <div className="min-h-screen flex justify-center items-center">
        <div className="card bg-base-100 w-96 shadow-sm">
          <div className="card-body">
            <h2 className="card-title">Create your PopX account</h2>
            <p>
              A card component has a figure, a body part, and inside body there
            </p>

            <form onSubmit={handleSubmit} className="space-y-3">
              <label className="floating-label text-purple-700">
                <span>Full Name</span>
                <input
                  type="text"
                  required
                  placeholder="Enter name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input text-black input-md border-gray-400 
                           focus:outline-none focus:ring-0 focus:border-purple-700"
                />
              </label>

              <label className="floating-label text-purple-700">
                <span>Phone Number</span>
                <input
                  type="tel"
                  required
                  placeholder="Enter phone number"
                  className="input text-black input-md border-gray-400 
                           focus:outline-none focus:ring-0 focus:border-purple-700"
                />
              </label>

              <label className="floating-label text-purple-700">
                <span>Email Address</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  className="input text-black input-md border-gray-400 
                           focus:outline-none focus:ring-0 focus:border-purple-700"
                />
              </label>

              <label className="floating-label text-purple-700">
                <span>Password</span>
                <input
                  type="password"
                  required
                  placeholder="Enter password"
                  className="input text-black input-md border-gray-400 
                           focus:outline-none focus:ring-0 focus:border-purple-700"
                />
              </label>

              <label className="floating-label text-purple-700">
                <span>Company Name</span>
                <input
                  type="text"
                  required
                  placeholder="Enter company name"
                  className="input text-black input-md border-gray-400 
                           focus:outline-none focus:ring-0 focus:border-purple-700"
                />
              </label>
              <div>
            <p className="text-sm font-medium text-purple-700 mb-2">
              Are you an Agency?
            </p>

            <div className="flex gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="agency"
                  value="yes"
                  className="radio radio-purple"
                />
                <span className="text-black">Yes</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="agency"
                  value="no"
                  className="radio radio-purple"
                />
                <span className="text-black">No</span>
              </label>
            </div>
          </div>

              <button
                type="submit"
                className="btn text-white bg-purple-700 w-full mt-2"
              >
                Create Account
              </button>
              
            </form>
          </div>
          
        </div>
      </div>
    </PageWrapper>
  );
};

export default Signup;
