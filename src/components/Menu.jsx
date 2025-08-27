import React from "react";
import { useState } from "react";
import { SiGooglehome } from "react-icons/si";
export function Menu({ setFlag, flag }) {
  const [isDropdownOpen1, setDropdownOpen1] = useState(false);
  const [isDropdownOpen2, setDropdownOpen2] = useState(false);
  const [isDropdownOpen3, setDropdownOpen3] = useState(false);
  const [isDropdownOpen4, setDropdownOpen4] = useState(false);

  const toggleDropdown1 = () => setDropdownOpen1(!isDropdownOpen1);
  const toggleDropdown2 = () => setDropdownOpen2(!isDropdownOpen2);
  const toggleDropdown3 = () => setDropdownOpen3(!isDropdownOpen3);
  const toggleDropdown4 = () => setDropdownOpen4(!isDropdownOpen4);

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
                  className="block px-4 py-2 hover:bg-gray-100 text-sm"
                  onClick={() => {
                    setFlag(2);
                  }}
                >
                  Punto de Venta
                </button>
                {/* <button className="block px-4 py-2 hover:bg-gray-100 text-sm">
                  Ajustes de Ventas
                </button> */}
                <button
                  className="block px-4 py-2 hover:bg-gray-100 text-sm"
                  onClick={() => {
                    setFlag(12);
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
                    setFlag(3);
                  }}
                >
                  Nuevo
                </button>
                <button
                  className="block px-4 py-2 hover:bg-gray-100 text-sm "
                  onClick={() => {
                    setFlag(6);
                  }}
                >
                  Eliminar/Modificar
                </button>
                <button
                  className="block px-4 py-2 hover:bg-gray-100 text-sm"
                  onClick={() => {
                    setFlag(9);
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
                    setFlag(4);
                  }}
                >
                  Nuevo
                </button>
                <button
                  className="block px-4 py-2 hover:bg-gray-100 text-sm "
                  onClick={() => {
                    setFlag(7);
                  }}
                >
                  Eliminar/Modificar
                </button>

                <button
                  className="block px-4 py-2 hover:bg-gray-100 text-sm"
                  onClick={() => {
                    setFlag(10);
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
                    setFlag(5);
                  }}
                >
                  Nuevo
                </button>
                <button
                  className="block px-4 py-2 hover:bg-gray-100 text-sm"
                  onClick={() => {
                    setFlag(8);
                  }}
                >
                  Eliminar/Modificar
                </button>
                <button
                  className="block px-4 py-2 hover:bg-gray-100 text-sm"
                  onClick={() => {
                    setFlag(11);
                  }}
                >
                  Informe
                </button>
              </div>
            )}
            <button> 
              PROBANDO
            </button>
          </div>
          <SiGooglehome
            className="text-4xl cursor-pointer ml-auto"
            onClick={() => {
              setFlag(1);
            }}
            s
          />
        </div>
      </nav>
      <div className="fixed bottom-4 right-4">
        <button
          onClick={(e) => {
            setFlag(0);
          }}
          className="mt-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-500"
        >
          Cerrar Sesión 
        </button>
      </div>
    </div>
  );
}
