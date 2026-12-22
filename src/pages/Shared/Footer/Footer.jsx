import { Link } from "react-router";

import {
    Wallet,
    Mail,
    Phone,
    MapPin,
    ArrowRight
} from "lucide-react";

import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaTwitter
} from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-[#142D4E] text-white">

            <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

                    {/* Brand Section */}
                    <div>
                        <Link to="/" className="flex items-center gap-3">
                            <div className="bg-[#2997E8] p-2 rounded-xl">
                                <Wallet size={28} />
                            </div>

                            <h2 className="text-3xl font-bold">
                                Finora<span className="text-[#2997E8]">.</span>
                            </h2>
                        </Link>

                        <p className="text-gray-300 leading-7 mt-4 max-w-xs">
                            Smarter Banking. Better Financial Management.
                            Experience secure, simple, and modern banking
                            with Finora.
                        </p>

                        {/* Social Media */}
                        <div className="flex gap-4 mt-6">

                            <a
                                href="#"
                                aria-label="Facebook"
                                className="hover:text-[#2997E8] transition-colors"
                            >
                                <FaFacebookF size={20} />
                            </a>

                            <a
                                href="#"
                                aria-label="Twitter"
                                className="hover:text-[#2997E8] transition-colors"
                            >
                                <FaTwitter size={20} />
                            </a>

                            <a
                                href="#"
                                aria-label="Instagram"
                                className="hover:text-[#2997E8] transition-colors"
                            >
                                <FaInstagram size={20} />
                            </a>

                            <a
                                href="#"
                                aria-label="LinkedIn"
                                className="hover:text-[#2997E8] transition-colors"
                            >
                                <FaLinkedinIn size={20} />
                            </a>

                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h6 className="text-white font-bold text-lg mb-5">
                            Quick Links
                        </h6>

                        <ul className="space-y-3 text-gray-300">
                            <li>
                                <Link to="/" className="hover:text-[#2997E8] transition-colors">
                                    Home
                                </Link>
                            </li>

                            <li>
                                <Link to="/about" className="hover:text-[#2997E8] transition-colors">
                                    About Us
                                </Link>
                            </li>

                            <li>
                                <Link to="/services" className="hover:text-[#2997E8] transition-colors">
                                    Our Services
                                </Link>
                            </li>

                            <li>
                                <Link to="/contact" className="hover:text-[#2997E8] transition-colors">
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Banking Services */}
                    <div>
                        <h6 className="text-white font-bold text-lg mb-5">
                            Banking Services
                        </h6>

                        <ul className="space-y-3 text-gray-300">
                            <li>
                                <Link to="/accounts" className="hover:text-[#2997E8] transition-colors">
                                    Account Management
                                </Link>
                            </li>

                            <li>
                                <Link to="/transactions" className="hover:text-[#2997E8] transition-colors">
                                    Transactions
                                </Link>
                            </li>

                            <li>
                                <Link to="/loans" className="hover:text-[#2997E8] transition-colors">
                                    Loan Services
                                </Link>
                            </li>

                            <li>
                                <Link to="/cards" className="hover:text-[#2997E8] transition-colors">
                                    Card Management
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Information */}
                    <div>
                        <h6 className="text-white font-bold text-lg mb-5">
                            Get In Touch
                        </h6>

                        <ul className="space-y-4 text-gray-300">

                            <li className="flex items-center gap-3">
                                <Mail size={18} className="text-[#2997E8] shrink-0" />
                                <span>support@finora.com</span>
                            </li>

                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-[#2997E8] shrink-0" />
                                <span>+880 1234-567890</span>
                            </li>

                            <li className="flex items-center gap-3">
                                <MapPin size={18} className="text-[#2997E8] shrink-0" />
                                <span>Dhaka, Bangladesh</span>
                            </li>

                        </ul>

                        <Link
                            to="/contact"
                            className="btn bg-[#2997E8] hover:bg-[#187dc9] text-white border-none rounded-lg mt-6"
                        >
                            Contact Us
                            <ArrowRight size={17} />
                        </Link>
                    </div>

                </div>

                {/* Bottom Footer */}
                <div className="border-t border-gray-600 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

                    <p className="text-sm text-gray-300 text-center">
                        © {new Date().getFullYear()} Finora. All rights reserved.
                    </p>

                    <div className="flex gap-6 text-sm text-gray-300">

                        <Link
                            to="/privacy-policy"
                            className="hover:text-[#2997E8] transition-colors"
                        >
                            Privacy Policy
                        </Link>

                        <Link
                            to="/terms"
                            className="hover:text-[#2997E8] transition-colors"
                        >
                            Terms & Conditions
                        </Link>

                    </div>

                </div>

            </div>

        </footer>
    );
};

export default Footer;