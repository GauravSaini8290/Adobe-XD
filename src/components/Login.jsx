import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import PageWrapper from "./PageWrapper";
import { setUser } from "../userSlice";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(setUser({ name: "User", email }));
    navigate("/account");
  };

  return (
    <PageWrapper>
      <div className="min-h-screen flex justify-center items-center">
        <div className="card bg-base-100 w-96 shadow-sm">
          <div className="card-body">
            <h2 className="card-title">Signin to your PopX account</h2>
            <p>
              A card component has a figure, a body part, and inside body there
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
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

              <button
                type="submit"
                className="btn text-white bg-purple-700 w-full"
              >
                Login
              </button>
            </form>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Login;
