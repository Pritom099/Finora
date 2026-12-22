import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home/Home";
import AboutUs from "../pages/About/AboutUs";
import Dashboard from "../pages/Dashboard/Dashboard";
import Services from "../pages/Services/Services";
import Contact from "../pages/Contact/Contact";
import Signup from "../pages/Auth/Signup/Signup";
import Signin from "../pages/Auth/Signin/Signin";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: "about",
                element: <AboutUs />,
            },
            {
                path: "dashboard",
                element: <Dashboard></Dashboard>,
            },
            {
                path: "services",
                element: <Services></Services>,
            },
            {
                path: "contact",
                element: <Contact></Contact>,
            },
            {
                path: "login",
                element: <Signin></Signin>,
            },
            {
                path: "register",
                element: <Signup></Signup>,
            },
        ],
    },
]);