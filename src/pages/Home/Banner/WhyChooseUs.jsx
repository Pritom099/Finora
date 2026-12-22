
import {
  ShieldCheck,
  LockKeyhole,
  Activity,
  FileCheck,
  Headset,
  Globe,
} from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Secure Access",
    description: "Role-based access and protected authentication.",
  },
  {
    icon: LockKeyhole,
    title: "Data Protection",
    description: "Designed to protect sensitive banking information.",
  },
  {
    icon: Activity,
    title: "Real-time Monitoring",
    description: "Monitor financial activities and account operations.",
  },
  {
    icon: FileCheck,
    title: "Audit & Transparency",
    description: "Maintain clear records of important system activities.",
  },
  {
    icon: Headset,
    title: "Easy Management",
    description: "A user-friendly experience for banking administrators.",
  },
  {
    icon: Globe,
    title: "Centralized Platform",
    description: "Manage multiple banking operations in one place.",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="security" className="bg-white px-5 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

        <div>
          <span className="font-bold uppercase tracking-widest text-blue-600">
            Security & Reliability
          </span>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
            Your Financial Operations,
            <span className="text-blue-600"> Our Priority.</span>
          </h2>

          <p className="mt-6 leading-8 text-slate-500">
            Finora is designed around secure access, transparent
            operations and reliable financial management. Its
            architecture supports controlled permissions, transaction
            verification and activity tracking.
          </p>

          <div className="mt-8 flex items-center gap-4 rounded-2xl bg-blue-50 p-5">
            <div className="rounded-xl bg-blue-700 p-3 text-white">
              <ShieldCheck size={30} />
            </div>

            <div>
              <h3 className="font-bold text-slate-900">
                Security-focused architecture
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Built with security and accountability in mind.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className="rounded-2xl border border-slate-100 p-6 transition hover:border-blue-200 hover:shadow-lg"
              >
                <Icon size={30} className="text-blue-600" />

                <h3 className="mt-4 font-bold text-slate-900">
                  {benefit.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
