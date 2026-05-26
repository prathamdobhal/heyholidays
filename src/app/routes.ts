import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Destinations } from "./pages/Destinations";
import { Packages } from "./pages/Packages";
import { Honeymoon } from "./pages/Honeymoon";
import { VisaServices } from "./pages/VisaServices";
import { Contact } from "./pages/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "destinations", Component: Destinations },
      { path: "packages", Component: Packages },
      { path: "honeymoon", Component: Honeymoon },
      { path: "visa-services", Component: VisaServices },
      { path: "contact", Component: Contact },
    ],
  },
]);
