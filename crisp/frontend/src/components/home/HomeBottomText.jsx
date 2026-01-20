import React from "react";
import { useNavigate } from "react-router-dom";

const HomeBottomText = ({ user }) => {
  const navigate = useNavigate();

  return (
    <div className="relative z-10 flex justify-center mt-24 mb-24 px-6">
      <div className="flex flex-col lg:flex-row gap-6 px-12 py-8 rounded-2xl border border-white/10 glass-panel">

        {/* START FREE */}
        <button
          onClick={() => navigate(user ? "/dashboard" : "/login")}
          className="px-10 py-4 bg-[#D3FD50] text-black rounded-xl font-semibold text-lg hover:scale-105 transition"
        >
          Start Free
        </button>

        {/* GO PREMIUM */}
        <button
          onClick={() => navigate("/pricing")}
          className="px-10 py-4 border border-[#D3FD50] text-[#D3FD50] rounded-xl font-semibold text-lg hover:bg-[#D3FD50] hover:text-black transition"
        >
          Go Premium
        </button>

      </div>
    </div>
  );
};

export default HomeBottomText;
