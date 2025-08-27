import React from "react";
import { Menu } from "./Menu";
import { useState } from "react";
import axios from "axios";
export function EliminarProv({ flag, setFlag }) {
  const [razonSocial, setRazonSocial] = useState("");
  const [id, setId] = useState(0);
  const [proveedores, setProveedores] = useState([]);
  const [confirmar, setConfirmar] = useState(0);
  const [abrirModificacion, setAbrirModificacion] = useState(0);
  const [razon_social_proveedorM, setRazonSocialM] = useState("");
  const [telefono_proveedorM, setTelefonoM] = useState("");
  const [mail_proveedorM, setMailM] = useState("");

  const proveedorM = {
    razon_social_proveedor: razon_social_proveedorM,
    telefono_proveedor: telefono_proveedorM,
    mail_proveedor: mail_proveedorM,
  };
  const limpiarInputs = () => {
    setRazonSocial("");
  };

  const handleInforme = async (e) => {
    try {
      const response = await axios.get(
        `http://localhost:3000/api/proveedor/${razonSocial}`
      );
      console.log(response.data);
      setProveedores(response.data);
    } catch (error) {
      console.error("Ocurrió un error:", error);
      alert("No se pudo realizar la busqueda");
      limpiarInputs();
    }
  };

  const handleEliminar = async (e) => {
    try {
      const response = await axios.delete(
        `http://localhost:3000/api/proveedores/${id}`
      );
      console.log(response.data);
      alert("Proveedor eliminado de forma correcta");
      setConfirmar(0);
    } catch (error) {
      console.error("Ocurrió un error:", error);
      alert("No se pudo eliminar el proveedor");
      limpiarInputs();
    }
  };

  const handleModificar = async (e) => {
    try {
      const response = await axios.patch(
        `http://localhost:3000/api/proveedor/${id}`,
        proveedorM
      );
      console.log(response.data);
      alert("Proveedor modificado de forma correcta");
    } catch (error) {
      console.error("Ocurrió un error:", error);
      alert("No se pudo modificar el proveedor");
      limpiarInputs();
    }
  };

  return (
    <div>
      <Menu flag={flag} setFlag={setFlag}></Menu>
      <form className="w-[40%] mx-auto mt-48 p-8 bg-white backdrop-brightness-75 rounded-lg shadow-lg">
        <h1 className="text-xl font-bold text-center mb-6">
          Eliminar/Modificar Proveedores
        </h1>
        <div className="mb-4 flex items-baseline  space-x-4">
          <label
            className="block text-sm font-medium text-gray-700"
            htmlFor="buscarProv"
          >
            Proveedor
          </label>
          <input
            type="search"
            id="buscarProv"
            value={razonSocial}
            onChange={(e) => {
              setRazonSocial(e.target.value);
            }}
            placeholder="Ingrese un Proveedor"
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
          />
          <button
            className="mt-4 bg-lime-400 text-white px-4 py-2 rounded size-4/12 h-6 w-auto text-sm flex p-2 items-center justify-center border"
            onClick={(e) => {
              e.preventDefault();
              handleInforme();
              setAbrirModificacion(0)
            }}
          >
            Buscar
          </button>
        </div>
        <div className="max-h-44 max-w-full overflow-y-auto overflow-x-auto mt-4">
          <table className="min-w-full  bg-white border border-gray-300">
            <thead>
              <tr className="bg-amber-50">
                <th className="py-2 px-4 border-b">Razón Social</th>
                <th className="py-2 px-4 border-b">Teléfono</th>
                <th className="py-2 px-4 border-b">Mail</th>
              </tr>
            </thead>
            <tbody>
              {proveedores.length > 0 ? (
                proveedores.map((proveedor, index) => (
                  <tr key={index}>
                    <td className="text-center py-2 px-4 border-b">
                      {proveedor.razon_social_proveedor}
                    </td>
                    <td className="text-center py-2 px-4 border-b">
                      {proveedor.telefono_proveedor}
                    </td>
                    <td className="text-center py-2 px-4 border-b">
                      {proveedor.mail_proveedor}
                    </td>
                    <td className="py-2 w-0 border-b">
                      <button
                        className="mt-4 bg-red-600 text-white px-4 py-2 rounded size-4/12 h-6 w-[100%] text-sm flex p-2 items-center justify-center border"
                        onClick={(e) => {
                          e.preventDefault();
                          setId(proveedor.id_proveedor);
                          setConfirmar(1);
                        }}
                      >
                        Eliminar
                      </button>
                      <button
                        className="mt-4 bg-cyan-500 text-white px-4 py-2 rounded size-4/12 h-6 w-[100%] text-sm flex p-2 items-center justify-center border"
                        onClick={(e) => {
                          e.preventDefault();
                          setRazonSocialM(proveedor.razon_social_proveedor);
                          setTelefonoM(proveedor.telefono_proveedor);
                          setMailM(proveedor.mail_proveedor);
                          setId(proveedor.id_proveedor);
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
                    No se encontraron proveedores
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* <div className="mt-4 text-center">
          <button
            className="bg-sky-600 text-white px-4 py-2 rounded w-full"
            onClick={() => {
              setFlag(1);
            }}
          >
            Menu Principal
          </button>
        </div> */}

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
                value={razon_social_proveedorM}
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
                htmlFor="telefono"
              >
                Telefono
              </label>
              <input
                type="text"
                id="telefono"
                value={telefono_proveedorM}
                onChange={(e) => {
                  e.preventDefault();
                  setTelefonoM(e.target.value);
                }}
                placeholder="Ingrese un Telefono"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
              />
            </div>

            <div className="mb-4">
              <label
                className="block text-sm font-medium text-gray-700"
                htmlFor="mail"
              >
                Mail
              </label>
              <input
                type="text"
                id="mail"
                value={mail_proveedorM}
                onChange={(e) => {
                  e.preventDefault();
                  setMailM(e.target.value);
                }}
                placeholder="Ingrese un Mail"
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
