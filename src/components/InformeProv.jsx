import React from "react";
import { Menu } from "./Menu";
import { useState } from "react";
import axios from "axios";

export function InformeProv({ flag, setFlag }) {
  const [razon_social_proveedor, setRazonsocial] = useState("");
  const [proveedores, setProveedores] = useState([]);

  const limpiarInputs = () => {
    setRazonsocial("");
  };

  const handleInforme = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.get(
        `http://localhost:3000/api/proveedor/${razon_social_proveedor}`
      );
      console.log(response.data);
      setProveedores(response.data);
    } catch (error) {
      e.preventDefault();
      console.error("Ocurrió un error:", error);
      alert("No se pudo realizar la busqueda");
    }
  };

  return (
    <div>
      <Menu flag={flag} setFlag={setFlag}></Menu>
      <form className="w-[30%] mx-auto mt-48 p-8 bg-white backdrop-brightness-75 rounded-lg shadow-lg">
        <h1 className="text-xl font-bold text-center mb-6">
         Informe de Proveedores
        </h1>
        <div className=" mb-4 flex items-baseline  space-x-4">
          <label
            className="block text-sm font-medium text-gray-700"
            htmlFor="buscarProv"
          >
            Proveedor
          </label>
          <input
            type="search"
            id="buscarProv"
            value={razon_social_proveedor}
            onChange={(e) => {
              setRazonsocial(e.target.value);
            }}
            placeholder="Ingrese un Proveedor"
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
          />
          <button
            className="mt-4 bg-lime-400 text-white px-4 py-2 rounded size-4/12 h-6 w-auto text-sm flex p-2 items-center justify-center border"
            onClick={handleInforme}
          >
            Buscar
          </button>
        </div>
    
        <div className="overflow-x-auto mt-4">
          <table className="min-w-full bg-white border border-gray-300">
            <thead>
              <tr className="bg-gray-200">
                <th className="py-2 px-4 border-b">Razón Social</th>
                <th className="py-2 px-4 border-b">Teléfono</th>
                <th className="py-2 px-4 border-b">Mail</th>
              </tr>
            </thead>
            <tbody>
              {proveedores.length > 0 ? (
                proveedores.map((proveedor, index) => (
                  <tr key={index}>
                    <td className="py-2 px-4 border-b">{proveedor.razon_social_proveedor}</td>
                    <td className="py-2 px-4 border-b">{proveedor.mail_proveedor}</td>
                    <td className="py-2 px-4 border-b">{proveedor.telefono_proveedor}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="py-2 px-4 border-b text-center" colSpan={3}>
                    No se encontraron proveedores
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

 {/*        <div className="mt-4 text-center">
          <button
            className="bg-sky-600 text-white px-4 py-2 rounded w-full"
            onClick={() => {
              setFlag(1);
            }}
          >
            Menu Principal
          </button>
        </div> */}
      </form>
    </div>
  );
}
 
