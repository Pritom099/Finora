
import {
  LayoutDashboard,
  Users,
  Wallet,
  ArrowLeftRight,
  History,
  HandCoins,
  CreditCard,
  ChartNoAxesCombined,
  Building2,
  UserCog,
  FileText,
  ClipboardList,
} from "lucide-react";

const features = [
  {
    icon: LayoutDashboard,
    title: "Smart Dashboard",
    description: "Monitor banking activities, financial statistics and performance.",
    color: "bg-blue-100 text-blue-700",
  },
  {
    icon: Users,
    title: "Customer Management",
    description: "Manage customer profiles, information and KYC verification.",
    color: "bg-purple-100 text-purple-700",
  },
  {
    icon: Wallet,
    title: "Account Management",
    description: "Create, manage, freeze and monitor different bank accounts.",
    color: "bg-green-100 text-green-700",
  },
  {
    icon: ArrowLeftRight,
    title: "Fund Transfer",
    description: "Manage secure transfers between eligible bank accounts.",
    color: "bg-orange-100 text-orange-700",
  },
  {
    icon: History,
    title: "Transaction History",
    description: "Track deposits, withdrawals and transfers with detailed records.",
    color: "bg-cyan-100 text-cyan-700",
  },
  {
    icon: HandCoins,
    title: "Loan Management",
    description: "Manage applications, approvals, repayments and installments.",
    color: "bg-pink-100 text-pink-700",
  },
  {
    icon: CreditCard,
    title: "Card Management",
    description: "Manage debit cards, credit cards, limits and card status.",
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Financial Reports",
    description: "Analyze financial performance through detailed reports and charts.",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    icon: Building2,
    title: "Branch Management",
    description: "Organize branches and monitor branch-wise operations.",
    color: "bg-amber-100 text-amber-700",
  },
  {
    icon: UserCog,
    title: "Employee Management",
    description: "Manage employees, responsibilities and access permissions.",
    color: "bg-violet-100 text-violet-700",
  },
  {
    icon: FileText,
    title: "Bank Statements",
    description: "Generate and review detailed account statements.",
    color: "bg-teal-100 text-teal-700",
  },
  {
    icon: ClipboardList,
    title: "Audit Logs",
    description: "Maintain records of important system activities and changes.",
    color: "bg-rose-100 text-rose-700",
  },
];

const Features = () => {
  return (
    <section id="features" className="bg-slate-50 px-5 py-24">
      <div className="mx-auto max-w-7xl">

        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-bold uppercase tracking-widest text-blue-600">
            Powerful Features
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Everything You Need for
            <span className="text-blue-600"> Modern Banking</span>
          </h2>

          <p className="mt-5 leading-7 text-slate-500">
            From customer accounts to financial reports, manage
            essential banking operations in one centralized platform.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-slate-100 bg-white p-6 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
              >
                <div
                  className={`mb-5 inline-flex rounded-xl p-3 ${feature.color} transition group-hover:scale-110`}
                >
                  <Icon size={27} />
                </div>

                <h3 className="text-lg font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Features;
