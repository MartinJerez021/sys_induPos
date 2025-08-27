import React from "react";
import { Menu } from "./Menu";
import { useState } from "react";
import axios from "axios";
export function NuevoModifProvee({ flag, setFlag }) {

  const [razon_social_proveedor, setRazonsocial] = useState("");
  const [mail_proveedor, setMail] = useState("");
  const [telefono_proveedor, setTelefono] = useState("");

  const limpiarInputs = () => {
    setRazonsocial('');
    setMail('');
    setTelefono('')
  };

  const validarCampos = (e)=>{
    if (razon_social_proveedor != "" && mail_proveedor  != "" && telefono_proveedor != "") {
      e.preventDefault();
      handleGenerarNuevo();
    }
    else {
      e.preventDefault();
      alert("Complete todos los campos para ingresar el proveedor")
    }
  }

  const handleGenerarNuevo = async (e) => {
    const proveedor = {
      razon_social_proveedor,
      telefono_proveedor,
      mail_proveedor,
    };

    try {
      const response = await axios.post(
        "http://localhost:3000/api/proveedores",
        proveedor
      );
      console.log(response.data);
      alert("Proveedor creado");
      limpiarInputs();
    } catch (error) {
      console.error("Ocurrió un error:", error);
      alert("No se pudo crear el proveedor");
    }
  };

  return (
    <div>
      <Menu flag={flag} setFlag={setFlag}></Menu>
      <form className="max-w-lg mx-auto mt-20 p-8 bg-white backdrop-brightness-75 rounded-lg shadow-lg">
        <h1 className="text-xl font-bold text-center mb-6">Nuevo Proveedor</h1>

        <div className="mb-4">
          <label
            className="block text-sm font-medium text-gray-700"
            htmlFor="razonsocial"
          >
            Razon Social
          </label>
          <input
            type="text"
            id="razonsocial"
            value={razon_social_proveedor}
            onChange={(e)=>{
              setRazonsocial(e.target.value)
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
            value={telefono_proveedor}
            onChange={(e)=>{
              setTelefono(e.target.value)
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
            value={mail_proveedor}
            onChange={(e)=>{
              setMail(e.target.value)
            }}
            placeholder="Ingrese un Mail"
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