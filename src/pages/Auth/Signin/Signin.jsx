
import { useState } from "react";
import {
  Landmark,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-6xl grid lg:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-xl">

        {/* Left Side */}
        <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-blue-950 via-blue-800 to-blue-600 p-12 text-white">

          <a href="/" className="flex items-center gap-3">
            <div className="bg-white/15 p-3 rounded-xl">
              <Landmark size={30} />
            </div>
            <span className="text-3xl font-extrabold">
              Finora<span className="text-sky-300">.</span>
            </span>
          </a>

          <div>
            <span className="bg-white/10 px-4 py-2 rounded-full text-sm">
              Smart Banking. Better Financial Management.
            </span>

            <h1 className="mt-8 text-5xl font-extrabold leading-tight">
              Welcome Back to
              <span className="text-sky-300"> Smarter Banking.</span>
            </h1>

            <p className="mt-6 text-blue-100 leading-8">
              Manage your accounts, track transactions and
              experience a smarter way to manage your finances
              with Finora.
            </p>

            <div className="mt-10 space-y-5">
              {[
                "Manage your bank accounts easily",
                "Track your financial activities",
                "Experience secure banking management",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <ShieldCheck size={21} className="text-sky-300" />
                  <span className="text-sm text-blue-50">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-sm text-blue-200">
            © 2026 Finora. All rights reserved.
          </p>
        </div>

        {/* Right Side - Form */}
        <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-14">

          <a
            href="/"
            className="mb-10 flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-700"
          >
            <ArrowLeft size={17} />
            Back to Home
          </a>

          <div className="mb-8">
            <div className="mb-5 inline-flex rounded-xl bg-blue-100 p-3 text-blue-700 lg:hidden">
              <Landmark size={28} />
            </div>

            <p className="font-semibold text-blue-600">
              Welcome Back!
            </p>

            <h2 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Sign In to Finora
            </h2>

            <p className="mt-3 text-slate-500">
              Enter your details to access your account.
            </p>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-5">

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="email"
                  placeholder="example@email.com"
                  className="input input-bordered w-full h-13 pl-12 rounded-xl focus:border-blue-600"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="mb-2 flex justify-between">
                <label className="text-sm font-semibold text-slate-700">
                  Password
                </label>

                <a href="/forgot-password" className="text-sm font-semibold text-blue-600 hover:underline">
                  Forgot Password?
                </a>
              </div>

              <div className="relative">
                <LockKeyhole
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="input input-bordered w-full h-13 pl-12 pr-12 rounded-xl focus:border-blue-600"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                className="checkbox checkbox-primary checkbox-sm"
              />
              <span className="text-sm text-slate-600">
                Remember me
              </span>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="btn w-full h-13 rounded-xl border-none bg-blue-700 text-white text-base hover:bg-blue-800"
            >
              Sign In <ArrowRight size={19} />
            </button>

          </form>

          <div className="divider my-7 text-slate-400 text-sm">
            OR
          </div>

          <p className="text-center text-sm text-slate-600">
            Don't have an account?{" "}
            <a
              href="/register"
              className="font-bold text-blue-600 hover:underline"
            >
              Create Account
            </a>
          </p>

          <div className="mt-8 flex justify-center items-center gap-2 text-xs text-slate-400">
            <ShieldCheck size={16} />
            Secure Banking Management Experience
          </div>

        </div>
      </div>
    </div>
  );
};

export default SignIn;
