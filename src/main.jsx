// src/main.jsx
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Sobre from "./pages/Sobre.jsx";
import Contato from "./pages/Contato.jsx";
import DiscosIndex from "./pages/discos/DiscosIndex.jsx";
import Registrar from "./pages/Registrar.jsx";
import Login from "./pages/Login.jsx";

import DiscosCreate from "./pages/discos/DiscosCreate.jsx";
import DiscosEdit from "./pages/discos/DiscosEdit.jsx";
import DiscosShow from "./pages/discos/DiscosShow.jsx";
import DashboardAdmin from "./pages/dashboard/DashboardAdmin.jsx";
import DashboardUser from "./pages/dashboard/DashboardUser.jsx";
import Profile from "./pages/Profile.jsx";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";

const router = createBrowserRouter([
  { path: "/sobre", element: <Sobre /> },
  { path: "/contato", element: <Contato /> },
  { path: "/discos", element: <DiscosIndex /> },
  { path: "/discos/create", element: <DiscosCreate /> },
  { path: "/discos/show/:id", element: <DiscosShow /> },
  { path: "/discos/edit/:id", element: <DiscosEdit /> },
  { path: "/registrar", element: <Registrar /> },
  { path: "/login", element: <Login /> },
  { path: "/dashboard/admin", element: <DashboardAdmin/> },
  { path: "/dashboard/user", element: <DashboardUser/> },
  { path: "/profile", element: <Profile/>},
]);

createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);
