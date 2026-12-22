import { Wallet, ShieldCheck, Target, Eye, ArrowRight } from "lucide-react";
import { Link } from "react-router";

const About = () => {
    return (
        <div className="bg-base-100">

            {/* Hero Section */}
            <section className="bg-[#142D4E] text-white py-16 px-6">
                <div className="max-w-5xl mx-auto text-center">
                    <div className="bg-[#2997E8]/20 text-[#65B9FF] badge border-none mb-5 p-3">
                        About Finora
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                        Smarter Banking.
                        <span className="text-[#2997E8]"> Better Finance.</span>
                    </h1>

                    <p className="text-gray-300 max-w-2xl mx-auto mt-5 leading-7">
                        Finora is a modern banking and financial management
                        platform designed to make banking operations simpler,
                        smarter, and more organized.
                    </p>
                </div>
            </section>

            {/* About Section */}
            <section className="max-w-6xl mx-auto px-6 py-16">
                <div className="grid md:grid-cols-2 gap-10 items-center">

                    <div>
                        <p className="text-[#2997E8] font-semibold mb-3">
                            WHO WE ARE
                        </p>

                        <h2 className="text-3xl font-bold text-[#142D4E]">
                            Managing Finance Made Simple
                        </h2>

                        <p className="text-base-content/70 leading-7 mt-5">
                            Finora brings essential banking operations
                            together in one platform. From customer and
                            account management to deposits, withdrawals,
                            transfers, and financial reports, everything
                            is designed to be accessible and easy to manage.
                        </p>

                        <p className="text-base-content/70 leading-7 mt-3">
                            Our goal is to simplify financial management
                            through modern technology and an intuitive
                            user experience.
                        </p>
                    </div>

                    <div className="bg-[#F5F7FA] rounded-2xl p-8">
                        <div className="bg-white rounded-xl p-6 shadow-sm">
                            <div className="bg-blue-50 text-[#2997E8] w-14 h-14 rounded-xl flex items-center justify-center">
                                <Wallet size={30} />
                            </div>

                            <h3 className="text-xl font-bold text-[#142D4E] mt-5">
                                Everything in One Place
                            </h3>

                            <p className="text-gray-500 mt-3 leading-7">
                                Accounts, transactions, loans, cards,
                                and financial reports in one organized
                                management system.
                            </p>

                            <div className="flex items-center gap-2 mt-5 text-[#2997E8]">
                                <ShieldCheck size={20} />
                                <span className="font-medium text-sm">
                                    Designed with security in mind
                                </span>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* Mission & Vision */}
            <section className="bg-[#F5F7FA] py-14 px-6">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">

                    <div className="bg-white p-8 rounded-2xl shadow-sm">
                        <div className="bg-blue-50 text-[#2997E8] w-12 h-12 rounded-xl flex items-center justify-center">
                            <Target size={25} />
                        </div>

                        <h3 className="text-2xl font-bold text-[#142D4E] mt-5">
                            Our Mission
                        </h3>

                        <p className="text-base-content/70 leading-7 mt-3">
                            To simplify banking operations and provide
                            an organized, accessible, and user-friendly
                            financial management experience.
                        </p>
                    </div>

                    <div className="bg-[#142D4E] text-white p-8 rounded-2xl shadow-sm">
                        <div className="bg-[#2997E8] w-12 h-12 rounded-xl flex items-center justify-center">
                            <Eye size={25} />
                        </div>

                        <h3 className="text-2xl font-bold mt-5">
                            Our Vision
                        </h3>

                        <p className="text-gray-300 leading-7 mt-3">
                            To build a smarter financial management
                            experience where banking becomes more
                            efficient, transparent, and convenient.
                        </p>
                    </div>

                </div>
            </section>

            {/* CTA Section */}
            <section className="max-w-6xl mx-auto px-6 py-16">
                <div className="bg-[#142D4E] text-white rounded-2xl p-8 md:p-12 text-center">

                    <h2 className="text-3xl font-bold">
                        Ready to Experience Finora?
                    </h2>

                    <p className="text-gray-300 mt-4 max-w-xl mx-auto">
                        Discover a simpler way to manage banking
                        activities and financial information.
                    </p>

                    <Link
                        to="/register"
                        className="btn bg-[#2997E8] hover:bg-[#187dc9] text-white border-none mt-7"
                    >
                        Get Started
                        <ArrowRight size={18} />
                    </Link>

                </div>
            </section>

        </div>
    );
};

export default About;