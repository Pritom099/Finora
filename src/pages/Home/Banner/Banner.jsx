
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Target,
  Rocket,
  TrendingUp,
  Users,
  Wallet,
  CreditCard,
  ArrowLeftRight,
  Landmark,
  Bell,
  LockKeyhole,
} from "lucide-react";

const Banner = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-sky-100"
    >
      {/* Background Decorations */}
      <div className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />
      <div className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-sky-200/30 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-2 lg:px-8 lg:py-24">

        {/* Left Content */}
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
            <TrendingUp size={17} />
            Smart Banking Management Platform
          </div>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Smarter Banking
            <br />
            for a{" "}
            <span className="text-blue-600">
              Financially Secure Future
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Finora is a modern banking management platform designed
            to simplify financial operations, empower customers,
            and provide secure and transparent banking services.
          </p>

          {/* Goal Aim Security */}
          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-3">

            <div className="flex gap-3">
              <Target className="shrink-0 text-blue-600" size={27} />
              <div>
                <h3 className="font-bold text-slate-900">Our Goal</h3>
                <p className="mt-1 text-sm text-slate-500">
                  Build smarter and more accessible banking.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Rocket className="shrink-0 text-blue-600" size={27} />
              <div>
                <h3 className="font-bold text-slate-900">Our Aim</h3>
                <p className="mt-1 text-sm text-slate-500">
                  Deliver seamless financial management.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <ShieldCheck className="shrink-0 text-blue-600" size={27} />
              <div>
                <h3 className="font-bold text-slate-900">Our Security</h3>
                <p className="mt-1 text-sm text-slate-500">
                  Protect financial data and transactions.
                </p>
              </div>
            </div>

          </div>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="/register"
              className="btn h-14 rounded-full border-none bg-blue-700 px-8 text-base text-white shadow-lg shadow-blue-200 hover:bg-blue-800"
            >
              Get Started <ArrowRight size={19} />
            </a>

            <a
              href="#features"
              className="btn h-14 rounded-full border border-blue-200 bg-white px-8 text-base text-blue-800 hover:bg-blue-50"
            >
              Explore Features <ArrowUpRight size={19} />
            </a>
          </div>

          {/* Trust Message */}
          <div className="mt-7 flex items-center gap-2 text-sm font-medium text-slate-500">
            <ShieldCheck size={18} className="text-green-600" />
            Designed with security, transparency and reliability in mind.
          </div>
        </div>

        {/* Right Dashboard Preview */}
        <div className="relative">

          {/* Glow */}
          <div className="absolute inset-5 rounded-3xl bg-blue-400/20 blur-3xl" />

          <div className="relative rounded-3xl border border-blue-100 bg-white p-5 shadow-2xl shadow-blue-200/60 sm:p-7">

            {/* Dashboard Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-5">
              <div className="flex items-center gap-2">
                <div className="rounded-lg bg-blue-700 p-2 text-white">
                  <Landmark size={21} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Finora</h3>
                  <p className="text-xs text-slate-400">
                    Banking Dashboard
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Bell size={19} className="text-slate-500" />
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                  JD
                </div>
              </div>
            </div>

            {/* Balance */}
            <div className="mt-6 rounded-2xl bg-gradient-to-r from-blue-800 to-blue-600 p-6 text-white">
              <div className="flex items-center justify-between">
                <p className="text-sm text-blue-100">Total Bank Balance</p>
                <Wallet size={23} />
              </div>

              <h2 className="mt-3 text-3xl font-bold">
                $125,750.00
              </h2>

              <p className="mt-2 flex items-center gap-2 text-sm text-blue-100">
                <TrendingUp size={16} />
                +12.5% from last month
              </p>
            </div>

            {/* Statistics */}
            <div className="mt-5 grid grid-cols-2 gap-4">

              <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <Users className="mb-3 text-blue-600" size={23} />
                <p className="text-sm text-slate-500">Customers</p>
                <h3 className="mt-1 text-2xl font-bold text-slate-900">
                  24,780
                </h3>
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <Wallet className="mb-3 text-green-600" size={23} />
                <p className="text-sm text-slate-500">Total Accounts</p>
                <h3 className="mt-1 text-2xl font-bold text-slate-900">
                  32,420
                </h3>
              </div>

            </div>

            {/* Transactions */}
            <div className="mt-5">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-bold text-slate-900">
                  Recent Transactions
                </h3>
                <span className="text-sm font-semibold text-blue-600">
                  View All
                </span>
              </div>

              <div className="space-y-4">

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-green-100 p-2 text-green-600">
                      <ArrowLeftRight size={19} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        Fund Transfer
                      </p>
                      <p className="text-xs text-slate-400">
                        Today, 10:30 AM
                      </p>
                    </div>
                  </div>
                  <span className="font-bold text-green-600">
                    +$2,500
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-blue-100 p-2 text-blue-600">
                      <CreditCard size={19} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        Card Payment
                      </p>
                      <p className="text-xs text-slate-400">
                        Yesterday, 2:15 PM
                      </p>
                    </div>
                  </div>
                  <span className="font-bold text-red-500">
                    -$450
                  </span>
                </div>

              </div>
            </div>

            {/* Security Footer */}
            <div className="mt-6 flex items-center gap-3 rounded-xl bg-green-50 p-4">
              <LockKeyhole className="text-green-600" size={22} />
              <div>
                <p className="text-sm font-bold text-green-800">
                  Your Money, Our Priority
                </p>
                <p className="text-xs text-green-700">
                  Secure banking management experience
                </p>
              </div>
              <ShieldCheck className="ml-auto text-green-600" size={23} />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Banner;
