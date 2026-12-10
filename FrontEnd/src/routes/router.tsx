import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import { Home } from "../Pages/Auth/Home";
import { JobBoard } from "../Pages/Auth/JobBoard";
import { Blogs } from "../Pages/Auth/Blog";
import { SignIn } from "../Pages/Auth/Auth/SignIn";
import { SignUp } from "../Pages/Auth/Auth/SignUp";
import { Dashboard } from "../Pages/Auth/Dashboard";



export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "jobs", element: <JobBoard /> },
      { path: "blog", element: <Blogs /> },
      { path: "signin", element: <SignIn /> },
      { path: "signup", element: <SignUp /> },
      { path: "dashboard", element: <Dashboard /> },
    ],
  },
]);