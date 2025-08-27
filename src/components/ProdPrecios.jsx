import React, { act } from "react";
import { Menu } from "./Menu";

export function ProdPrecios({ flag, setFlag }) {
  return (
    <div>
      <Menu flag={flag} setFlag={setFlag}></Menu>
      <form className="max-w-lg mx-auto mt-20 p-8 bg-white backdrop-brightness-75 rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold text-center mb-6">
          Productos - Precios
        </h1>

        <div className="mb-4">
          <label
            className="block text-sm font-medium text-gray-700"
            htmlFor="id"
          >
            ID 
          </label>
          <input
            type="text"
            id="id"
            placeholder="Ingrese una ID de Producto"
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
          />
        </div>

        <div className="mb-4">
          <label
            className="block text-sm font-medium text-gray-700"
            htmlFor="talle"
          >
            Talle
          </label>
          <input
            type="text"
            id="talle"
            placeholder="Ingrese un Talle"
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
          />
        </div>

        <div className="mb-4">
          <label
            className="block text-sm font-medium text-gray-700"
            htmlFor="color"
          >
            Color
          </label>
          <input
            type="text"
            id="Color"
            placeholder="Ingrese un Color"
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
          />
        </div>
        <div className="mb-4">
          <label
            className="block text-sm font-medium text-gray-700"
            htmlFor="preciomin"
          >
            Precio Minorista
          </label>
          <input
            type="text"
            id="preciomin"
            placeholder="Ingrese un Precio"
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
          />
        </div>
        <div className="mb-4">
          <label
            className="block text-sm font-medium text-gray-700"
            htmlFor="preciomay"
          >
            Precio Mayorista
          </label>
          <input
            type="text"
            id="preciomay"
            placeholder="Ingrese un Precio"
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
          />
        </div>
        <div className="flex justify-center space-x-4">
          <button
            className="mt-4 bg-lime-400 text-white px-4 py-2 rounded "
            onClick={() => {
              alert("Proximamente...");
            }}
          >
            Generar Nuevo
          </button>
          <button
            className="mt-4 bg-lime-400 text-white px-10 py-2 rounded  "
            onClick={() => {
              alert("En proceso...");
            }}
          >
            Modificar
          </button>
         {/*  <button
            className="mt-4 bg-red-400 text-white px-10 py-2 rounded  "
            onClick={() => {
                setFlag(15);
              alert("En proceso...");
            }}
          >
            Eliminar
          </button> */}
        </div>
        <div className="mt-4 text-center">
          <button
            className="bg-sky-600 text-white px-4 py-2 rounded w-full"
            onClick={() => {
              setFlag(1);
            }}
          >
            Menu Principal
          </button>
        </div>
      </form>
    </div>
  );
}
