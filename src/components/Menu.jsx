import React from "react";
import { useState } from "react";
import { SiGooglehome } from "react-icons/si";
import { Link, useNavigate } from "react-router-dom";
export function Menu({ setFlag, flag }) {
  const [isDropdownOpen1, setDropdownOpen1] = useState(false);
  const [isDropdownOpen2, setDropdownOpen2] = useState(false);
  const [isDropdownOpen3, setDropdownOpen3] = useState(false);
  const [isDropdownOpen4, setDropdownOpen4] = useState(false);

  const toggleDropdown1 = () => setDropdownOpen1(!isDropdownOpen1);
  const toggleDropdown2 = () => setDropdownOpen2(!isDropdownOpen2);
  const toggleDropdown3 = () => setDropdownOpen3(!isDropdownOpen3);
  const toggleDropdown4 = () => setDropdownOpen4(!isDropdownOpen4);

   const navigate = useNavigate();

  return (
    <div>
      <nav className="bg-blue-600 p-4 text-white ">
        <div className="flex space-x-10">
          <div className="relative">
            <button
              onClick={toggleDropdown1}
              className="hover:underline bg-blue-500 px-4 py-2 rounded"
            >
              Ventas{" "}
            </button>
            {isDropdownOpen1 && (
              <div className="absolute bg-white text-black border border-gray-300 mt-1 rounded shadow-lg w-40">
                <button
                  className="block px-4 py-2 hover:bg-gray-100 text-sm "
                  onClick={() => {
                    navigate('/pVenta')
                  }}
                >
                  Punto de Venta
                </button>
                 <button
                  className="block px-4 py-2 hover:bg-gray-100 text-sm "
                  onClick={() => {
                    navigate('/iVenta')
                  }}
                >
                  Informe
                </button>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={toggleDropdown2}
              className="hover:underline bg-blue-500 px-4 py-2 rounded "
            >
              Productos
            </button>
            {isDropdownOpen2 && (
              <div className="absolute bg-white text-black border border-gray-300 mt-1 rounded shadow-lg w-40">
                <button
                  className="block px-4 py-2 hover:bg-gray-100 text-sm "
                  onClick={() => {
                    navigate('/nProducto')
                  }}
                >
                  Nuevo
                </button>
                <button
                  className="block px-4 py-2 hover:bg-gray-100 text-sm "
                  onClick={() => {
                   navigate('/e-mProducto')
                  }}
                >
                  Eliminar/Modificar
                </button>
                <button
                  className="block px-4 py-2 hover:bg-gray-100 text-sm"
                  onClick={() => {
                    navigate('/iProducto')
                  }}
                >
                  Informe
                </button>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={toggleDropdown3}
              className="hover:underline bg-blue-500 px-4 py-2 rounded "
            >
              Proveedores
            </button>
            {isDropdownOpen3 && (
              <div className="absolute bg-white text-black border border-gray-300 mt-1 rounded shadow-lg w-40">
                <button
                  className="block px-4 py-2 hover:bg-gray-100 text-sm"
                  onClick={() => {
                    navigate('/nProveedor')
                  }}
                >
                  Nuevo
                </button>
                <button
                  className="block px-4 py-2 hover:bg-gray-100 text-sm "
                  onClick={() => {
                    navigate('/e-mProveedor')
                  }}
                >
                  Eliminar/Modificar
                </button>

                <button
                  className="block px-4 py-2 hover:bg-gray-100 text-sm"
                  onClick={() => {
                   navigate('/iProveedor')
                  }}
                >
                  Informe
                </button>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={toggleDropdown4}
              className="hover:underline bg-blue-500 px-4 py-2 rounded "
            >
              Clientes
            </button>
            {isDropdownOpen4 && (
              <div className="absolute bg-white text-black border border-gray-300 mt-1 rounded shadow-lg w-40">
                <button
                  className="block px-4 py-2 hover:bg-gray-100 text-sm"
                  onClick={() => {
                    navigate('/nCliente')
                  }}
                >
                  Nuevo
                </button>
                <button
                  className="block px-4 py-2 hover:bg-gray-100 text-sm"
                  onClick={() => {
                    navigate('/e-mCliente')
                  }}
                >
                  Eliminar/Modificar
                </button>
                <button
                  className="block px-4 py-2 hover:bg-gray-100 text-sm"
                  onClick={() => {
                    navigate('/iCliente')
                  }}
                >
                  Informe
                </button>
              </div>
            )}
          </div>
          <SiGooglehome
            className="text-4xl cursor-pointer ml-auto"
            onClick={() => {
              navigate('/')
            }}
            s
          />
        </div>
      </nav>
      <div className="fixed bottom-4 right-4">
        <button
          onClick={(e) => {
            navigate('/login')
          }}
          className="mt-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-500"
        >
          Cerrar Sesión
        </button>
      </div>
    </div>
  );
}
