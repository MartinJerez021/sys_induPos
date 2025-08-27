import React from "react";
import { Menu } from "./Menu";
import { useState } from "react";
import axios from "axios";
export function NuevoModifCli({ flag, setFlag }) {
  const [razon_social_cliente, setRazonsocial] = useState("");
  const [dni_cliente, setDni] = useState("");
  const [telefono_cliente, setTelefono] = useState("");

  const limpiarInputs = () => {
    setRazonsocial('');
    setDni('');
    setTelefono('')
  };

  const validarCampos = (e)=>{
    if (razon_social_cliente != "" && dni_cliente  != "" && telefono_cliente != "") {
      e.preventDefault();
      handleGenerarNuevo();
    }
    else {
      e.preventDefault();
      alert("Complete todos los campos para ingresar el cliente")
    }
  }

  
  const handleGenerarNuevo = async (e) => {
    const cliente = {
      razon_social_cliente,
      dni_cliente,
      telefono_cliente,
    };

    try {
      const response = await axios.post(
        "http://localhost:3000/api/clientes",
        cliente
      );
      console.log(response.data);
      alert("Cliente creado");
      limpiarInputs();
    } catch (error) {
      console.error("Ocurrió un error:", error);
      alert("No se pudo crear el cliente");
    }
  };
  return (
    <div>
      <Menu flag={flag} setFlag={setFlag}></Menu>
      <form className="max-w-lg mx-auto mt-20 p-8 bg-white backdrop-brightness-75 rounded-lg shadow-lg">
        <h1 className="text-xl font-bold text-center mb-6">Nuevo Cliente</h1>

        <div className="mb-4">
          <label
            className="block text-sm font-medium text-gray-700"
            htmlFor="razonsocial"
          >
            Razón Social
          </label>
          <input
            type="text"
            id="razonsocial"
            value={razon_social_cliente}
            onChange={(e) => {
              setRazonsocial(e.target.value);
            }}
            placeholder="Ingrese una Razón Social"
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
            value={dni_cliente}
            onChange={(e) => {
              setDni(e.target.value);
            }}
            placeholder="Ingrese un DNI"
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
            value={telefono_cliente}
            onChange={(e) => {
              setTelefono(e.target.value);
            }}
            placeholder="Ingrese un Teléfono"
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
          />
        </div>

        <div className="flex justify-center space-x-4">
          <button
            className="mt-4 bg-lime-400 text-white px-4 py-2 rounded "
            onClick={validarCampos}
          >
            Generar Nuevo
          </button>
        </div>
      </form>
    </div>
  );
}
