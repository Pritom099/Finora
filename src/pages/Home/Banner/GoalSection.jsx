
import {
  Target,
  Rocket,
  ShieldCheck,
  Eye,
  Zap,
  HeartHandshake,
} from "lucide-react";

const items = [
  {
    icon: Target,
    title: "Our Goal",
    description:
      "Our goal is to create a smarter and more accessible banking environment where financial operations are simple, transparent and efficient.",
    color: "bg-blue-100 text-blue-700",
  },
  {
    icon: Rocket,
    title: "Our Aim",
    description:
      "Our aim is to streamline banking operations through modern technology, automation and user-friendly financial management tools.",
    color: "bg-purple-100 text-purple-700",
  },
  {
    icon: ShieldCheck,
    title: "Our Security",
    description:
      "Our security approach focuses on protected access, role-based permissions, transaction verification and detailed audit records.",
    color: "bg-green-100 text-green-700",
  },
];

const values = [
  {
    icon: Eye,
    title: "Transparency",
    description: "Clear financial records and transaction history.",
  },
  {
    icon: Zap,
    title: "Efficiency",
    description: "Simplified and organized banking operations.",
  },
  {
    icon: HeartHandshake,
    title: "Trust",
    description: "Reliable financial management for everyone.",
  },
];

const GoalSection = () => {
  return (
    <section id="about" className="bg-white px-5 py-24">
      <div className="mx-auto max-w-7xl">

        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="font-bold uppercase tracking-widest text-blue-600">
            Who We Are
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Building the Future of
            <span className="text-blue-600"> Banking</span>
          </h2>

          <p className="mt-5 leading-7 text-slate-500">
            Finora brings modern financial management and secure
            banking operations together in one powerful platform.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-8 transition duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-xl"
              >
                <div className={`mb-6 inline-flex rounded-2xl p-4 ${item.color}`}>
                  <Icon size={30} />
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-500">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Core Values */}
        <div className="mt-16 grid gap-8 border-t border-slate-100 pt-12 sm:grid-cols-3">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <div key={value.title} className="flex gap-4">
                <div className="h-fit rounded-xl bg-blue-50 p-3 text-blue-600">
                  <Icon size={25} />
                </div>

                <div>
                  <h4 className="font-bold text-slate-900">
                    {value.title}
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {value.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default GoalSection;
