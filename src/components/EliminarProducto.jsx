import React from "react";
import { Menu } from "./Menu";
import { useState } from "react";
import axios from "axios";
export function EliminarProducto({ flag, setFlag }) {
  const [detalle, setDetalle] = useState("");
  const [productos, setProductos] = useState([]);
  const [keyId, setKeyId] = useState(0);
  const [keyTalle, setKeyTalle] = useState("");
  const [keyColor, setKeyColor] = useState("");
  const [confirmar, setConfirmar] = useState(0);
  const [abrirModificacion, setAbrirModificacion] = useState(0);
  const [detalleM, setDetalleM] = useState("");
  const [talleM, setTalleM] = useState("");
  const [colorM, setColorM] = useState("");
  const [cantidadM, setCantidadM] = useState(0);

  const keyProducto = {
    keyId,
    keyTalle,
    keyColor,
  };

  const productoM = {
    detalle_producto: detalleM,
    talle_producto: talleM,
    color_producto: colorM,
    cantidad_producto: cantidadM,
    keyColor: keyColor,
    keyTalle: keyTalle
  };
  const limpiarInputs = () => {
    setDetalle("");
  };

  const handleInforme = async (e) => {
    try {
      const response = await axios.get(
        `http://localhost:3000/api/productos/${detalle}`
      );
      console.log(response.data);
      setProductos(response.data);
    } catch (error) {
      console.error("Ocurrió un error:", error);
      alert("No se pudo realizar la busqueda");
      limpiarInputs();
    }
  };

  const handleEliminar = async (e) => {
    try {
      const response = await axios.post(
        `http://localhost:3000/api/producto`,
        keyProducto
      );
      console.log(response.data);
      alert("Producto eliminado de forma correcta");
      setConfirmar(0);
    } catch (error) {
      console.error("Ocurrió un error:", error);
      alert("No se pudo eliminar el producto");
      limpiarInputs();
    }
  };

  const handleModificar = async (e) => {
    try {
      const response = await axios.patch(
        `http://localhost:3000/api/producto/${keyId}`,
        productoM
      );
      console.log(response.data);
      alert("Producto modificado de forma correcta");
      setAbrirModificacion(0);
    } catch (error) {
      console.error("Ocurrió un error:", error);
      alert("No se pudo modificar el producto");
      limpiarInputs();
    }
  };

  return (
    <div>
      <Menu flag={flag} setFlag={setFlag}></Menu>
      <form className="w-[45%] mx-auto mt-48 p-8 bg-white backdrop-brightness-75 rounded-lg shadow-lg">
        <h1 className="text-xl font-bold text-center mb-6">
          Eliminar/Modificar Productos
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
                <th className="py-2 px-4 border-b">Producto</th>
                <th className="py-2 px-4 border-b">Talle</th>
                <th className="py-2 px-4 border-b">Color</th>
                <th className="py-2 px-4 border-b">Cantidad</th>
              </tr>
            </thead>
            <tbody>
              {productos.length > 0 ? (
                productos.map((producto, index) => (
                  <tr key={index}>
                    <td className="text-center py-2 px-4 border-b">
                      {producto.detalle_producto}
                    </td>
                    <td className="text-center py-2 px-4 border-b">
                      {producto.talle_producto}
                    </td>
                    <td className="text-center py-2 px-4 border-b">
                      {producto.color_producto}
                    </td>
                    <td className="text-center py-2 px-4 border-b">
                      {producto.cantidad_producto}
                    </td>
                    <td className="py-2 w-0 border-b">
                      <button
                        className="mt-4 bg-red-600 text-white px-4 py-2 rounded size-4/12 h-6 w-[100%] text-sm flex p-2 items-center justify-center border"
                        onClick={(e) => {
                          e.preventDefault();
                          setKeyId(producto.id_producto);
                          setKeyTalle(producto.talle_producto);
                          setKeyColor(producto.color_producto);
                          setConfirmar(1);
                          console.log(confirmar);
                        }}
                      >
                        Eliminar
                      </button>
                      <button
                        className="mt-4 bg-cyan-500 text-white px-4 py-2 rounded size-4/12 h-6 w-[100%] text-sm flex p-2 items-center justify-center border"
                        onClick={(e) => {
                          e.preventDefault();
                          setKeyId(producto.id_producto);
                          setKeyTalle(producto.talle_producto);
                          setKeyColor(producto.color_producto);
                          setDetalleM(producto.detalle_producto);
                          setTalleM(producto.talle_producto);
                          setColorM(producto.color_producto);
                          setCantidadM(producto.cantidad_producto);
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
                    No se encontraron productos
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
                htmlFor="detalle"
              >
                Detalle{" "}
              </label>
              <input
                type="text"
                id="detalle"
                value={detalleM}
                onChange={(e) => {
                  e.preventDefault();
                  setDetalleM(e.target.value);
                }}
                placeholder="Ingrese una Razon Social"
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
                value={talleM}
                onChange={(e) => {
                  e.preventDefault();
                  setTalleM(e.target.value);
                }}
                placeholder="Ingrese un Telefono"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
              />
            </div>

            <div className="mb-4">
              <label
                className="block text-sm font-medium text-gray-700"
                htmlFor="color"
              >
                color
              </label>
              <input
                type="text"
                id="color"
                value={colorM}
                onChange={(e) => {
                  e.preventDefault();
                  setColorM(e.target.value);
                }}
                placeholder="Ingrese un Telefono"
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
                value={cantidadM}
                onChange={(e) => {
                  e.preventDefault();
                  setCantidadM(e.target.value);
                }}
                placeholder="Ingrese una cantidad"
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
