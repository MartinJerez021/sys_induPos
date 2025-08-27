import React from "react";
import { Menu } from "./Menu";
import { useState } from "react";
import axios from "axios";

export function InformeCli({ flag, setFlag }) {
  const [nombre, setNombre] = useState("");
  const [clientes, setClientes] = useState([]);

  const limpiarInputs = () => {
    setNombre("");
  };

  const handleInforme = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.get(
        `http://localhost:3000/api/clientes/${nombre}`
      );
      console.log(response.data);
      limpiarInputs();
      setClientes(response.data)
    } catch (error) {
      e.preventDefault();
      console.error("Ocurrió un error:", error);
      alert("No se pudo realizar la busqueda");
      limpiarInputs();
    }
  };

  return (
    <div>
      <Menu flag={flag} setFlag={setFlag}></Menu>
      <form className="w-[30%] mx-auto mt-48 p-8 bg-white backdrop-brightness-75 rounded-lg shadow-lg">
        <h1 className="text-xl font-bold text-center mb-6">
          Informe de Clientes
        </h1>
        <div className="mb-4 flex items-baseline  space-x-4">
          <label
            className="block text-sm font-medium text-gray-700"
            htmlFor="buscarCli"
          >
            Cliente
          </label>
          <input
            type="search"
            id="buscarCli"
            value={nombre}
            onChange={(e) => {
              setNombre(e.target.value);
            }}
            placeholder="Ingrese un Cliente"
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
                <th className="py-2 px-4 border-b">DNI</th>
                <th className="py-2 px-4 border-b">Teléfono</th>
              </tr>
            </thead>
            <tbody>
              {clientes.length > 0 ? (
                clientes.map((cliente, index) => (
                  <tr key={index}>
                    <td className="py-2 px-4 border-b">
                      {cliente.razon_social_cliente}
                    </td>
                    <td className="py-2 px-4 border-b">
                      {cliente.dni_cliente}
                    </td>
                    <td className="py-2 px-4 border-b">
                      {cliente.telefono_cliente}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="py-2 px-4 border-b text-center" colSpan={3}>
                    No se encontraron clientes
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

    {/*     <div className="mt-4 text-center">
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
