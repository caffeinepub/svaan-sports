import {
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { lazy } from "react";
import RootLayout from "./pages/RootLayout";

const LandingPage = lazy(() => import("./pages/LandingPage"));
const AdminPage = lazy(() => import("./pages/AdminPage"));

const rootRoute = createRootRoute({
  component: RootLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: LandingPage,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: AdminPage,
});

export const routeTree = rootRoute.addChildren([indexRoute, adminRoute]);

// We also export the router type
export const router = createRouter({ routeTree });
