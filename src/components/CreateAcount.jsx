import React from "react";
import { useNavigate, useNavigation } from "react-router-dom";

const CreateAcount = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="card bg-base-100 w-72 h-[500px] border border-gray-400 shadow-sm">
        <div className="card-body">
          <h2 className="card-title font-bold text-2xl mt-60">
            Welcome to PopX
          </h2>
          <p>
            A card component has a figure, a body part, and inside body there
          </p>
          <div className="card-actions ">
            <button className="btn bg-purple-700 text-white w-full"   onClick={() => navigate("/signup")} >
              Create Account
            </button>
          </div>

          <div className="card-actions ">
            <button
              className="btn bg-violet-300 font-semibold w-full"
              onClick={() => navigate("/login")}
            >
              Already Registered? Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateAcount;
