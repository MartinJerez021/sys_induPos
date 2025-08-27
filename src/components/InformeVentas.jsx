import React, { useState } from "react";
import { Menu } from "./Menu";
import axios from "axios";
export function InformeVentas({ flag, setFlag }) {

  const [ventas, setVentas]= useState([]);
  const [fecha1, setFecha1]= useState("");
  const [fecha2, setFecha2]= useState("");


  const handleInforme = async (e) => {
    e.preventDefault();

    const fechas ={
      fecha1,
      fecha2
    }
    try {
      const response = await axios.post(
        `http://localhost:3000/api/obtenerventas`, fechas
      );
      console.log(response.data);
      setVentas(response.data);
    } catch (error) {
      e.preventDefault();
      console.error("Ocurrió un error:", error);
      alert("No se pudo realizar la busqueda");
    }
  };

  return (
    <div>
      <Menu flag={flag} setFlag={setFlag}></Menu>
      <form className="w-[45%] mx-auto mt-40 p-8 bg-white backdrop-brightness-75 rounded-lg shadow-lg place-items-center">
        <h1 className="text-xl font-bold text-center mb-6">Informe de Ventas</h1>
        <div className="mb-4 flex items-center  space-x-4 px-0">
          <label
            className="block text-sm font-medium text-gray-700"
            htmlFor="buscarVenta1"
          >
            Fecha Desde
          </label>
          <input
            type="date"
            id="buscarVenta1"
            value={fecha1}
            onChange={(e) =>{
              setFecha1(e.target.value)
            }}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
          />
          <label
            className="block text-sm font-medium text-gray-700"
            htmlFor="buscarVenta2"
          >
            Fecha hasta
          </label>
          <input
            type="date"
            id="buscarVenta2"
            value={fecha2}
            onChange={(e) =>{
              setFecha2(e.target.value)
            }}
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
                <th className="py-2 px-4 border-b">ID</th>
                <th className="py-2 px-4 border-b">Fecha</th>
                <th className="py-2 px-4 border-b">Importe</th>
                <th className="py-2 px-4 border-b">Cliente</th>
                <th className="py-2 px-4 border-b">Medio de Págo</th>
              </tr>
            </thead>
            <tbody>
              {Array.isArray(ventas) && ventas.length > 0 ? (
                ventas.map((venta, index) => (
                  <tr key={index}>
                    <td className="py-2 px-4 border-b">
                      {venta.id_venta}
                    </td>
                    <td className="py-2 px-4 border-b">
                      {venta.fecha_venta}
                    </td>
                    <td className="py-2 px-4 border-b">
                      {`$${venta.precio_total}`}
                    </td>
                    <td className="py-2 px-4 border-b">
                      {venta.razon_social_cliente}
                    </td>
                    <td className="py-2 px-4 border-b">
                      {venta.detalle_medio_pago}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="py-2 px-4 border-b text-center" colSpan={5}>
                    No se encontraron ventas
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
  
      </form>
    </div>
  )
}
