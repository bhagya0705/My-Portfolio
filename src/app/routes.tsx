import { createBrowserRouter } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Hero },
      { path: "projects", Component: Projects },
      { path: "about", lazy: async () => ({ Component: (await import("./components/About")).About }) },
      { path: "contact", lazy: async () => ({ Component: (await import("./components/Contact")).Contact }) },
      {
        path: "terminal",
        lazy: async () => ({ Component: (await import("./terminal/TerminalView")).TerminalView }),
      },
    ],
  },
]);
