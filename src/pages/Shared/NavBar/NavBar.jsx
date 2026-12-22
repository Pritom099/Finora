import { Link, NavLink } from "react-router";
import { Menu, Wallet,UserRound } from "lucide-react";

const NavBar = () => {
    const navLinks = (
        <>
            <li>
                <NavLink to="/" className="font-medium">
                    Home
                </NavLink>
            </li>
            <li>
                <NavLink to="/dashboard" className="font-medium">
                    DashBoard
                </NavLink>
            </li>

            <li>
                <NavLink to="/services" className="font-medium">
                    Services
                </NavLink>
            </li>
            <li>
                <NavLink to="/contact" className="font-medium">
                    Contact
                </NavLink>
            </li>
            <li>
                <NavLink to="/about" className="font-medium">
                    About Us
                </NavLink>
            </li>
        </>
    );

    return (
        <div className="navbar bg-base-100 shadow-sm px-4 lg:px-10 sticky top-0 z-50">

            {/* Navbar Start */}
            <div className="navbar-start">
                <div className="dropdown">
                    <button
                        tabIndex={0}
                        className="btn btn-ghost lg:hidden"
                        aria-label="Open navigation menu"
                    >
                        <Menu size={24} />
                    </button>

                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-3 shadow-lg"
                    >
                        {navLinks}
                    </ul>
                </div>

                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <div className="bg-[#142D4E] text-white p-2 rounded-xl">
                        <Wallet size={25} />
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold text-[#142D4E]">
                            Finora<span className="text-[#2997E8]">.</span>
                        </h1>
                        <p className="text-[10px] tracking-widest text-gray-500 -mt-1">
                            SMART BANKING
                        </p>
                    </div>
                </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal gap-2 px-1 text-gray-600">
                    {navLinks}
                </ul>
            </div>

            {/* Navbar End */}
            <div className="navbar-end gap-2">
                <Link
                    to="/login"
                    className="btn bg-[#142D4E] hover:bg-[#1d426c] text-white border-none rounded-lg px-5"
                >
                    <UserRound size={18} />
                    Login
                </Link>

                <Link
                    to="/register"
                    className="hidden sm:flex btn bg-[#2997E8] hover:bg-[#187dc9] text-white border-none rounded-lg px-5"
                >
                    Get Started
                </Link>

            </div>
        </div>
    );
};

export default NavBar;