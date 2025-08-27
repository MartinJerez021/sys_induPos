import React from "react";
import { useState, useEffect } from "react";
import { Menu } from "./Menu";
import axios from "axios";

export function NuevoModificarProducto({ flag, setFlag }) {
  const [id_producto, setId] = useState("");
  const [detalle_producto, setDetalle] = useState("");
  const [talle_producto, setTalle] = useState("");
  const [color_producto, setColor] = useState("");
  const [cantidad_producto, setCantidad] = useState(0);
  const [id_proveedor, setProveedor] = useState("");
  const [precio_minorista, setPreciominorista] = useState(0);
  const [precio_mayorista, setPreciomayorista] = useState(0);

  const limpiarInputs = () => {
    setId("");
    setDetalle("");
    setCantidad(0);
    setColor("");
    setTalle("");
    setPreciomayorista(0);
    setPreciominorista(0);
    setProveedor("");
  };

  const validarCampos = (e)=>{
    if (id_producto != "" && detalle_producto  != "" && talle_producto != "" && color_producto != "" && cantidad_producto != 0 && id_proveedor != "" && precio_minorista != "" && precio_mayorista != "" ) {
         e.preventDefault();
              handleGenerarNuevo();
              handleGenerarPrecio();
              handleGenerarProdProvee();
    }
    else {
      e.preventDefault();
      alert("Complete todos los campos para ingresar el producto")
    }
  }

  const handleGenerarProdProvee = async (e) => {
    const producto_proveedor = {
      id_producto,
      talle_producto,
      color_producto,
      id_proveedor,
    };

    try {
      const response = await axios.post(
        "http://localhost:3000/api/productosProveedores",
        producto_proveedor
      );
    } catch (error) {
      console.error("Ocurrió un error:", error);
      alert(error);
    }
  };

  const handleGenerarPrecio = async (e) => {
    const producto_precio = {
      id_producto,
      talle_producto,
      color_producto,
      precio_minorista,
      precio_mayorista
    };

    try {
      const response = await axios.post(
        "http://localhost:3000/api/productosPrecios",
        producto_precio
      );
    } catch (error) {
      console.error("Ocurrió un error:", error);
      alert(error);
    }
  };


  const handleGenerarNuevo = async (e) => {
    const producto = {
      id_producto,
      detalle_producto,
      talle_producto,
      color_producto,
      cantidad_producto,
    };

    try {
      const response = await axios.post(
        "http://localhost:3000/api/productos",
        producto
      );
      console.log(response.data);
      alert("Producto creado");
      limpiarInputs();
    } catch (error) {
      console.error("Ocurrió un error:", error);
      alert("No se pudo crear el producto");
    }
  };

  return (
    <div>
      <Menu flag={flag} setFlag={setFlag}></Menu>
      <form className="max-w-lg mx-auto mt-20 p-8 bg-white backdrop-brightness-75 rounded-lg shadow-lg">
        <h1 className="text-xl font-bold text-center mb-6">Nuevo Producto</h1>

        <div className="mb-4">
          <label
            className="block text-sm font-medium text-gray-700"
            htmlFor="id"
          >
            Id del Producto
          </label>
          <input
            type="text"
            id="id"
            value={id_producto}
            onChange={(e) => {
              setId(e.target.value);
            }}
            placeholder="Ingrese un Id"
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
          />
        </div>

        <div className="mb-4">
          <label
            className="block text-sm font-medium text-gray-700"
            htmlFor="detalle"
          >
            Detalle
          </label>
          <input
            type="text"
            id="detalle"
            value={detalle_producto}
            onChange={(e) => {
              setDetalle(e.target.value);
            }}
            placeholder="Ingrese un Detalle"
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
            value={talle_producto}
            onChange={(e) => {
              setTalle(e.target.value);
            }}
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
            id="color"
            value={color_producto}
            onChange={(e) => {
              setColor(e.target.value);
            }}
            placeholder="Ingrese un Color"
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
          />
        </div>

        <div className="mb-4">
          <label
            className="block text-sm font-medium text-gray-700"
            htmlFor="cantidad"
          >
            Cantidad
          </label>
          <input
            type="number"
            id="cantidad"
            value={cantidad_producto}
            onChange={(e) => {
              setCantidad(e.target.value);
            }}
            placeholder="Ingrese una Cantidad"
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
          />
        </div>

        <div className="mb-4">
          <label
            className="block text-sm font-medium text-gray-700"
            htmlFor="proveedor"
          >
            Proveedor
          </label>
          <input
            type="text"
            id="proveedor"
            value={id_proveedor}
            onChange={(e)=>{
              setProveedor(e.target.value)
            }}
            placeholder="Ingrese un proveedor"
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
          />
        </div>
        <div className="mb-4">
          <label
            className="block text-sm font-medium text-gray-700"
            htmlFor="pminorista"
          >
            Precio Minorista
          </label>
          <input
            type="text"
            id="pminorista"
            value={precio_minorista}
            onChange={(e)=>{
              setPreciominorista(e.target.value)
            }}
            placeholder="Ingrese un Precio"
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
          />
        </div>
        <div className="mb-4">
          <label
            className="block text-sm font-medium text-gray-700"
            htmlFor="pmayorista"
          >
            Precio Mayorista
          </label>
          <input
            type="text"
            id="pmayorista"
            onChange={(e)=>{
              setPreciomayorista(e.target.value)
            }}
            value={precio_mayorista}
            placeholder="Ingrese un Precio"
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
