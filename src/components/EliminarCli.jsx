import React from "react";
import { Menu } from "./Menu";
import { useState } from "react";
import axios from "axios";

export function EliminarCli({ flag, setFlag }) {
  const [razonSocial, setRazonSocial] = useState("");
  const [id, setId] = useState(0);
  const [clientes, setClientes] = useState([]);
  const [confirmar, setConfirmar] = useState(0);
  const [abrirModificacion, setAbrirModificacion] = useState(0);
  const [razonSocialM, setRazonSocialM] = useState("");
  const [dniM, setDniM] = useState("");
  const [telefonoM, setTelefonoM] = useState("");

const clienteM ={
  razon_social_cliente: razonSocialM,
  dni_cliente: dniM,
  telefono_cliente: telefonoM
}

  const limpiarInputs = () => {
    setRazonSocial("");
  };

  const handleInforme = async (e) => {
    try {
      const response = await axios.get(
        `http://localhost:3000/api/clientes/${razonSocial}`
      );
      console.log(response.data);
      setClientes(response.data);
    } catch (error) {
      console.error("Ocurrió un error:", error);
      alert("No se pudo realizar la busqueda");
      limpiarInputs();
    }
  };

  const handleEliminar = async (e) => {
    try {
      const response = await axios.delete(
        `http://localhost:3000/api/clientes/${id}`
      );
      console.log(response.data);
      alert("Cliente eliminado de forma correcta");
      setConfirmar(0);
    } catch (error) {
      console.error("Ocurrió un error:", error);
      alert("No se pudo eliminar el cliente");
      limpiarInputs();
    }
  };

  const handleModificar = async (e) => {
    try {
      const response = await axios.patch(
        `http://localhost:3000/api/cliente/${id}`, clienteM
      );
      console.log(response.data);
      alert("Cliente modificado de forma correcta");
      setAbrirModificacion(0);
    } catch (error) {
      console.error("Ocurrió un error:", error);
      alert("No se pudo modificar el cliente");
      limpiarInputs();
    }
  };

  return (
    <div>
      <Menu flag={flag} setFlag={setFlag}></Menu>
      <form className="w-[45%] mx-auto mt-48 p-8 bg-white backdrop-brightness-75 rounded-lg shadow-lg">
        <h1 className="text-xl  font-bold text-center mb-6">
          Eliminar/Modificar Clientes
        </h1>
        <div className="mb-4 flex items-baseline  space-x-4">
          <label
            className="block text-sm font-medium text-gray-700"
            htmlFor="buscarCliente"
          >
            Cliente
          </label>
          <input
            type="search"
            id="buscarCliente"
            value={razonSocial}
            onChange={(e) => {
              setRazonSocial(e.target.value);
            }}
            placeholder="Ingrese un Cliente"
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
          />
          <button
            className="mt-4 bg-lime-400 text-white px-4 py-2 rounded size-4/12 h-6 w-auto text-sm flex p-2 items-center justify-center border"
            onClick={(e) => {
              e.preventDefault();
              handleInforme();
            }}
          >
            Buscar
          </button>
        </div>
        <div className="overflow-x-auto mt-4">
          <table className="min-w-full bg-white border border-gray-300">
            <thead>
              <tr className="bg-amber-50">
                <th className="py-2 px-4 border-b">Razón Social</th>
                <th className="py-2 px-4 border-b">DNI</th>
                <th className="py-2 px-4 border-b">Teléfono</th>
              </tr>
            </thead>
            <tbody>
              {clientes.length > 0 ? (
                clientes.map((cliente, index) => (
                  <tr key={index}>
                    <td className="text-center py-2 px-4 border-b">
                      {cliente.razon_social_cliente}
                    </td>
                    <td className="text-center py-2 px-4 border-b">
                      {cliente.dni_cliente}
                    </td>
                    <td className="text-center py-2 px-4 border-b">
                      {cliente.telefono_cliente}
                    </td>
                    <td className="py-2 w-0 border-b">
                      <button
                        className="mt-4 bg-red-600 text-white px-4 py-2 rounded size-4/12 h-6 w-[100%] text-sm flex p-2 items-center justify-center border"
                        onClick={(e) => {
                          e.preventDefault();
                          setId(cliente.id_cliente);
                          setConfirmar(1);
                        }}
                      >
                        Eliminar
                      </button>

                      <button
                        className="mt-4 bg-cyan-500 text-white px-4 py-2 rounded size-4/12 h-6 w-[100%] text-sm flex p-2 items-center justify-center border"
                        onClick={(e) => {
                          e.preventDefault();
                          setRazonSocialM(cliente.razon_social_cliente);
                          setDniM(cliente.dni_cliente);
                          setTelefonoM(cliente.telefono_cliente);
                          setId(cliente.id_cliente);
                          setAbrirModificacion(1);
                        }}
                      >
                        Modificar
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="py-2 px-4 border-b text-center" colSpan={4}>
                    No se encontraron clientes
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {confirmar === 1 ? (
          <div className="flex items-center space-x-4">
            <p>¿Está seguro que desea eliminar?</p>
            <button
              className="mt-1 bg-lime-400 text-white px-4 py-2 rounded size-4/12 h-6 w-auto text-sm flex p-2 items-center justify-center border"
              onClick={(e) => {
                e.preventDefault();
                handleEliminar();
              }}
            >
              Si
            </button>
            <button
              className="mt-1 bg-lime-400 text-white px-4 py-2 rounded size-4/12 h-6 w-auto text-sm flex p-2 items-center justify-center border"
              onClick={(e) => {
                e.preventDefault();
                setConfirmar(0);
              }}
            >
              No
            </button>
          </div>
        ) : (
          <div></div>
        )}

        {abrirModificacion === 1 ? (
          <div>
            <div className="mb-4 mt-6">
              <label
                className="block text-sm font-medium text-gray-700"
                htmlFor="razonsocial"
              >
                Razon Social
              </label>
              <input
                type="text"
                id="razonsocial"
                value={razonSocialM}
                onChange={(e) => {
                  e.preventDefault();
                  setRazonSocialM(e.target.value);
                }}
                placeholder="Ingrese una Razon Social"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
              />
            </div>

            <div className="mb-4">
              <label
                className="block text-sm font-medium text-gray-700"
                htmlFor="dni"
              >
                DNI
              </label>
              <input
                type="text"
                id="dni"
                value={dniM}
                onChange={(e) => {
                  e.preventDefault();
                  setDniM(e.target.value);
                }}
                placeholder="Ingrese un Telefono"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
              />
            </div>

            <div className="mb-4">
              <label
                className="block text-sm font-medium text-gray-700"
                htmlFor="telefono"
              >
                Telefono
              </label>
              <input
                type="text"
                id="telefono"
                value={telefonoM}
                onChange={(e) => {
                  e.preventDefault();
                  setTelefonoM(e.target.value);
                }}
                placeholder="Ingrese un Telefono"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
              />
            </div>

            <div className="flex items-center space-x-4 ">
              <p>¿Desea realizar la modificación?</p>
              <button
                className="mt-1 bg-lime-400 text-white px-4 py-2 rounded size-4/12 h-6 w-auto text-sm flex p-2 items-center justify-center border"
                onClick={(e) => {
                  e.preventDefault();
                  handleModificar();
                  setAbrirModificacion(0);
                }}
              >
                Si
              </button>
              <button
                className="mt-1 bg-lime-400 text-white px-4 py-2 rounded size-4/12 h-6 w-auto text-sm flex p-2 items-center justify-center border"
                onClick={(e) => {
                  e.preventDefault();
                  setAbrirModificacion(0);
                }}
              >
                No
              </button>
            </div>
          </div>
        ) : (
          <div></div>
        )}
      </form>
    </div>
  );
}
