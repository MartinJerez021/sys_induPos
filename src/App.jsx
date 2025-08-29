import { Login } from "./components/login";
import { useState } from "react";
import { Menu } from "./components/Menu";
import { PuntoVenta } from "./components/PuntoVenta";
import { NuevoModificarProducto } from "./components/NuevoModificarProducto";
import { NuevoModifProvee } from "./components/NuevoModifProvee";
import { NuevoModifCli } from "./components/NuevoModifCli";
import { EliminarProducto } from "./components/EliminarProducto";
import { EliminarProv } from "./components/EliminarProv.jsx";
import { EliminarCli } from "./components/EliminarCli.jsx";
import { InformeProd } from "./components/InformeProd.jsx";
import { InformeProv } from "./components/InformeProv.jsx";
import { InformeCli } from "./components/InformeCli.jsx";
import { InformeVentas } from "./components/InformeVentas.jsx";
import { SiGooglehome } from "react-icons/si";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
function App() {
  const [flag, setFlag] = useState(0);

/*   const renderizado = () => {
    if (flag === 0) {
      return (
        <div>
          <Menu setFlag={setFlag} flag={flag} />{" "}
        </div>
      );
    } else if (flag === 1) {
      return (
        <div>
          <Menu setFlag={setFlag} flag={flag} />
          <div className="flex items-baseline justify-center p-80 h-24">
            <SiGooglehome className="text-8xl " />
          </div>
        </div>
      );
    } else if (flag === 2) {
      return (
        <div>
          <PuntoVenta setFlag={setFlag} flag={flag} />
        </div>
      );
    } else if (flag === 3) {
      return (
        <div>
          <NuevoModificarProducto flag={flag} setFlag={setFlag} />
        </div>
      );
    } else if (flag === 4) {
      return (
        <div>
          <NuevoModifProvee flag={flag} setFlag={setFlag} />
        </div>
      );
    } else if (flag === 5) {
      return (
        <div>
          <NuevoModifCli flag={flag} setFlag={setFlag} />
        </div>
      );
    } else if (flag === 6) {
      return (
        <div>
          <EliminarProducto flag={flag} setFlag={setFlag} />
        </div>
      );
    } else if (flag === 7) {
      return (
        <div>
          <EliminarProv flag={flag} setFlag={setFlag} />
        </div>
      );
    } else if (flag === 8) {
      return (
        <div>
          <EliminarCli flag={flag} setFlag={setFlag} />
        </div>
      );
    } else if (flag === 9) {
      return (
        <div>
          <InformeProd flag={flag} setFlag={setFlag} />
        </div>
      );
    } else if (flag === 10) {
      return (
        <div>
          <InformeProv flag={flag} setFlag={setFlag} />
        </div>
      );
    } else if (flag === 11) {
      return (
        <div>
          <InformeCli flag={flag} setFlag={setFlag} />
        </div>
      );
    } else if (flag === 12) {
      return (
        <div>
          <InformeVentas flag={flag} setFlag={setFlag} />
        </div>
      );
    }
  }; */
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <div>
          <Menu setFlag={setFlag} flag={flag} />
          <div className="flex items-baseline justify-center p-80 h-24">
            <SiGooglehome className="text-8xl " />
          </div>
        </div>
      ),
    },
    { path: "/pVenta", element: <PuntoVenta /> },
    { path: "/iVenta", element: <InformeVentas /> },
  { path: "/nProducto", element: <NuevoModificarProducto /> },
  { path: "/e-mProducto", element: <EliminarProducto /> },
  { path: "/iProducto", element: <InformeProd /> },
  { path: "/nProveedor", element: <NuevoModifProvee /> },
  { path: "/e-mProveedor", element: <EliminarProv /> },
  { path: "/iProveedor", element: <InformeProv />} ,
  { path: "/nCliente", element: <NuevoModifCli /> },
  { path: "/iCliente", element: <InformeCli /> },
  { path: "/e-mCliente", element: <EliminarCli /> },
  { path: "/login", element: <Login /> },
  ]);

  return <RouterProvider router={router} />;
}
export default App;
