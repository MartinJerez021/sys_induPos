import React from "react";
import { Menu } from "./Menu";
import { useState } from "react";
import axios from "axios";

export function InformeProd({ flag, setFlag }) {
  const [detalle, setDetalle] = useState("");
  const [productos, setProductos] = useState([]);

  const limpiarInputs = () => {
    setDetalle("");
  };

  const handleInforme = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.get(
        `http://localhost:3000/api/productos/${detalle}`
      );
      console.log(response.data);
      limpiarInputs();
      setProductos(response.data);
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
          Informe de Productos
        </h1>
        <div className="mb-4 flex items-baseline  space-x-4">
          <label
            className="block text-sm font-medium text-gray-700"
            htmlFor="buscarProd"
          >
            Producto
          </label>
          <input
            type="search"
            id="buscarProd"
            value={detalle}
            onChange={(e) => {
              setDetalle(e.target.value);
            }}
            placeholder="Ingrese un Producto"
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
                <th className="py-2 px-4 border-b">Detalle</th>
                <th className="py-2 px-4 border-b">Talle</th>
                <th className="py-2 px-4 border-b">Color</th>
                <th className="py-2 px-4 border-b">Cantidad</th>
              </tr>
            </thead>
            <tbody>
              {productos.length > 0 ? (
                productos.map((producto, index) => (
                  <tr key={index}>
                    <td className="py-2 px-4 border-b">
                      {producto.detalle_producto}
                    </td>
                    <td className="py-2 px-4 border-b">
                      {producto.talle_producto}
                    </td>
                    <td className="py-2 px-4 border-b">
                      {producto.color_producto}
                    </td>
                    <td className="py-2 px-4 border-b">
                      {producto.cantidad_producto}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="py-2 px-4 border-b text-center" colSpan={4}>
                    No se encontraron productos
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </form>
    </div>
  );
}
