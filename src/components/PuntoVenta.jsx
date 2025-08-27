import React, { useState } from "react";
import { Menu } from "./Menu";
import axios from "axios";
export function PuntoVenta({ flag, setFlag }) {
  const [precio_total, setPtotal] = useState(0);
  const [cantidad_producto, setCantidad] = useState(0);
  const [id_producto, setIdP] = useState("");
  const [talle_producto, setTalleP] = useState("");
  const [color_producto, setColorP] = useState("");
  const [id_medio_pago, setIdMP] = useState("");
  const [id_cliente, setIdC] = useState("");
  const [detalle, setDetalle] = useState("");
  const [productos, setProductos] = useState("");
  const [productos_venta, setPVenta] = useState("");
  const [precio_producto, setPProducto] = useState(0);
  const [subtotal_producto, setSubtotalProducto] = useState(0);
  const [id_venta, setIdVenta] = useState("");

const validarCampos = (e)=>{
  if (id_venta != "" && id_cliente  != "" && id_medio_pago != "" && precio_total != 0) {
    e.preventDefault();
    handleGenerarNuevaVenta();
  }
  else {
    e.preventDefault();
    alert("Complete todos los campos para efectuar la venta")
  }
}

  const limpiarInputs = () => {
    setPtotal(0);
    setCantidad(0);
    setIdP("");
    setTalleP("");
    setColorP("");
    setIdMP(""), setIdC("");
    setDetalle("");
    setIdC(""), setProductos("");
    setPVenta("");
    setPProducto(0);
    setSubtotalProducto(0);
    setIdVenta("");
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
  const handleGenerarNuevoDetalleVenta = async (e) => {
    const detalle_venta = {
      id_venta,
      id_producto,
      talle_producto,
      color_producto,
      cantidad_producto,
      subtotal_producto,
    };

    try {
      const response = await axios.post(
        "http://localhost:3000/api/detalleVenta",
        detalle_venta
      );
      console.log(response.data);
/*       alert("Producto Confirmado");
 */    } catch (error) {
      console.error("Ocurrió un error:", error);
      alert("No se pudo confirmar el Producto");
    }
  };
  const handleGenerarNuevaVenta = async (e) => {
    const venta = {
      id_venta,
      precio_total,
      id_medio_pago,
      id_cliente,
    };

    try {
      const response = await axios.post(
        "http://localhost:3000/api/venta",
        venta
      );
      console.log(response.data);
      alert("Venta Realizada");
      limpiarInputs();
    } catch (error) {
      console.error("Ocurrió un error:", error);
      alert("No se pudo realizar la Venta");
    }
  };

  return (
    <div className="flex flex-col space-y-4">
      <Menu flag={flag} setFlag={setFlag} />

      <h1 className="text-xl font-bold text-center mb-6">Punto de Venta</h1>
      <form
        className="w-[45%] mx-auto mt-48 p-8 bg-white 
    backdrop-brightness-75 rounded-lg shadow-lg"
      >
        <label
          className="block text-sm font-medium text-gray-700"
          htmlFor="id_venta"
        >
          ID Venta
        </label>
        <input
          type="text"
          id="id_venta"
          value={id_venta}
          onChange={(e) => {
            setIdVenta(e.target.value);
          }}
          placeholder="Ingrese un ID de Venta"
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
        />
        <label
          className="block text-sm font-medium text-gray-700"
          htmlFor="id_cliente"
        >
          ID Cliente
        </label>
        <input
          type="text"
          id="id_cliente"
          value={id_cliente}
          onChange={(e) => {
            setIdC(e.target.value);
          }}
          placeholder="Ingrese un Cliente"
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
        />
        <label
          className="block text-sm font-medium text-gray-700"
          htmlFor="id_mp"
        >
          ID Medio de Págo
        </label>
        <input
          type="text"
          id="id_mp"
          value={id_medio_pago}
          onChange={(e) => {
            setIdMP(e.target.value);
          }}
          placeholder="Ingrese un Medio de Págo"
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
        />
      </form>
      <form className="w-[45%] mx-auto mt-48 p-8 bg-white backdrop-brightness-75 rounded-lg shadow-lg">
        <h1 className="text-m font-bold text-center mb-6">
          Seleccione el/los productos a vender
        </h1>
        <div className="mb-4 flex items-baseline space-x-4">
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
                        className="mt-4 bg-lime-400 text-white px-4 py-2 rounded size-4/12 h-6 w-auto text-sm flex p-2 items-center justify-center border"
                        onClick={(e) => {
                          e.preventDefault();
                          setPVenta((prevProd) => {
                            return [...prevProd, producto];
                          });
                        }}
                      >
                        Agregar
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
      </form>

      <form className="w-[45%] mx-auto mt-4 p-8 bg-white backdrop-brightness-75 rounded-lg shadow-lg place-items-stretch">
        <h1 className="text-m font-bold text-center mb-6">
          Lista de productos a vender
        </h1>
        <div className="overflow-x-auto mt-4 ">
          <table className="min-w-full bg-white border border-gray-300">
            <thead>
              <tr className="bg-amber-50">
                <th className="py-2 px-4 border-b">Producto</th>
                <th className="py-2 px-4 border-b">Talle</th>
                <th className="py-2 px-4 border-b">Color</th>
                <th className="py-2 px-4 border-b">Cantidad</th>
                <th className="py-2 px-4 border-b">Precio</th>
                <th className="py-2 px-4 border-b">Sub Total</th>
              </tr>
            </thead>
            <tbody>
              {productos_venta.length > 0 ? (
                productos_venta.map((producto, index) => (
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
                      <input
                        type="number"
                        id="cantidad"
                        value={cantidad_producto}
                        onChange={(e) => {
                          setCantidad(e.target.value);
                          setColorP(producto.color_producto);
                          setTalleP(producto.talle_producto);
                          setIdP(producto.id_producto);
                          setSubtotalProducto(precio_producto * e.target.value);
                        }}
                        placeholder="Ingrese una Cantidad"
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
                      />
                    </td>
                    <td className="text-center py-2 px-4 border-b">
                      <input
                        type="number"
                        id="precio"
                        value={precio_producto}
                        onChange={(e) => {
                          setPProducto(e.target.value);
                          setSubtotalProducto(
                            cantidad_producto * e.target.value
                          );
                          setColorP(producto.color_producto);
                          setTalleP(producto.talle_producto);
                          setIdP(producto.id_producto);
                        }}
                        placeholder="Ingrese un Precio"
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
                      />
                    </td>
                    <td className="text-center py-2 px-4 border-b">
                      <span>{subtotal_producto}</span>
                    </td>
                    <td className="py-2 w-0 border-b">
                      <button
                        className="mt-4 bg-lime-400 text-white px-4 py-2 rounded size-4/12 h-6 w-auto text-sm flex p-2 items-center justify-center border"
                        onClick={(e) => {
                          e.preventDefault();
                          handleGenerarNuevoDetalleVenta();
                          setPtotal(
                            Number(precio_total) + Number(subtotal_producto)
                          );
                          console.log(id_producto);
                        }}
                      >
                        Confirmar
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="py-2 px-4 border-b text-center" colSpan={6}>
                    Lista de productos vacía
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div class="flex items-center justify-end">
          <span className="text-xl font-bold">{`Importe Final $${precio_total}`}</span>
        </div>

        <button
          className="mt-4 bg-lime-400 text-white px-6 py-4 rounded  h-6 w-auto text-xl flex p-2 items-center justify-center border"
          onClick={validarCampos}
        >
          Finalizar Venta
        </button>
      </form>
    </div>
  );
}
