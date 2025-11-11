import React from "react";

const Login = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    if (email && password) {
      // Save fake auth token
      localStorage.setItem("token", "abc123");
      window.location.href = "/dashboard";
    } else {
      alert("Please fill in both fields");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f1f3f6] p-4">
      <div className="flex bg-white rounded-md shadow-lg w-full max-w-4xl overflow-hidden">
        {/* Left Section */}
        <div className="hidden md:flex flex-col justify-center items-start bg-[#2874f0] text-white w-1/2 p-10">
          <h1 className="text-3xl font-bold mb-4">Login</h1>
          <p className="text-sm leading-relaxed">
            Get access to your Orders, Wishlist and Recommendations
          </p>
          <img
            src="https://t4.ftcdn.net/jpg/00/90/67/29/360_F_90672947_9o36fMzvYpFoS2cvgxACFUR0wleV5Yq5.jpg"
            alt="Flipkart promo"
            className="mt-8 w-92 rounded-3xl"
          />
        </div>

        {/* Right Section */}
        <div className="flex flex-col font-semibold justify-center w-full md:w-1/2 p-8">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <input
                name="email"
                type="text"
                placeholder="Enter Email / Mobile number"
                className="w-full border-b-2 border-gray-400 focus:border-[#2874f0] outline-none py-2"
              />
            </div>

            <div>
              <input
                name="password"
                type="password"
                placeholder="Enter Password"
                className="w-full border-b-2 border-gray-400 focus:border-[#2874f0] outline-none py-2"
              />
              <p className="text-xs text-gray-500 mt-1">
                By continuing, you agree to Flipkart's{" "}
                <a href="#" className="text-[#2874f0] hover:underline">
                  Terms of Use
                </a>{" "}
                and{" "}
                <a href="#" className="text-[#2874f0] hover:underline">
                  Privacy Policy
                </a>
                .
              </p>
            </div>

            <button
              type="submit"
              className="w-full bg-[#fb641b] hover:bg-[#e85b14] text-white font-semibold py-2 rounded-sm transition-all duration-200"
            >
              Login
            </button>

            <div className="text-center text-sm text-gray-500">OR</div>

            <button
              type="button"
              className="w-full bg-white border border-gray-300 text-[#2874f0] font-semibold py-2 rounded-sm hover:bg-gray-100 transition-all duration-200"
            >
              Request OTP
            </button>

            <div className="text-center mt-4 text-sm">
              <span className="text-gray-600">New to Flipkart? </span>
              <a href="#" className="text-[#2874f0] font-medium hover:underline">
                Create an account
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
