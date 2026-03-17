import { createBrowserRouter } from "react-router-dom";
import { lazy, Suspense } from "react";

// Layouts
import MainLayout from "../components/layout/MainLayout";

// Components
import ProtectedRoute from "../components/ProtectedRoute";
import PublicRoute from "../components/PublicRoute";
import PageLoading from "../components/PageLoading";
import ErrorBoundary from "../components/ErrorBoundary";

// Lazy Pages
const Login = lazy(() => import("../pages/Login"));
const Register = lazy(() => import("../pages/Register"));
const Dashboard = lazy(() => import("../pages/Dashboard"));
const AddVault = lazy(() => import("../pages/AddVault")); // ✅ added
const NotFound = lazy(() => import("../pages/NotFound"));

const withSuspense = (Component) => (
  <Suspense fallback={<PageLoading />}>
    <Component />
  </Suspense>
);

const Router = createBrowserRouter([
  {
    element: <PublicRoute />,
    children: [
      {
        path: "/login",
        element: withSuspense(Login),
        errorElement: <ErrorBoundary />,
      },
      {
        path: "/register",
        element: withSuspense(Register),
        errorElement: <ErrorBoundary />,
      },
    ],
  },

  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <MainLayout />,
        children: [
          {
            index: true,
            element: withSuspense(Dashboard),
            errorElement: <ErrorBoundary />,
          },
          {
            path: "add", 
            element: withSuspense(AddVault),
            errorElement: <ErrorBoundary />,
          },
        ],
      },
    ],
  },

  {
    path: "*",
    element: withSuspense(NotFound),
  },
]);

export default Router;