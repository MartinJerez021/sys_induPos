import React from "react";
import { useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
export function Login({ setFlag, flag }) {
  const [nombreUsuario, setNombreUsuario] = useState("");
  const [contraseña, setContraseña] = useState("");
  const navigate = useNavigate();
  let logueo = (event) => {
    event.preventDefault();
    if ((nombreUsuario === "Martin" && contraseña === "123")) {
      alert("Bienvenido");
      setContraseña("");
      setNombreUsuario("");
      navigate('/');
      console.log(flag);
    } else {
      alert("Usuario y/o Contraseña incorrectos");
      setContraseña("");
      setNombreUsuario("");
    }
  };

  return (
    <div>
      <div>
        <h1 className="text-4xl text-center font-serif py-10">
          {" "}
          Bienvenido a InduPOS{" "}
        </h1>
        <p className="text-xl text-center font-serif ">
          Ingrese su nombre de usuario y contraseña para ser dirigido al menú
          principal
        </p>
      </div>
      <div className="backdrop-brightness-95 ">
        <form className=" max-w-xs mx-auto mt-40 p-8 bg-white rounded-lg shadow-md">
          <div className="flex items-baseline justify-center h-24 ">
            <FaUserCircle className="text-6xl text-blue-500 size-20 " />
          </div>
          <h1 className="text-xl font-semibold mb-4">Nombre de Usuario</h1>
          <input
            value={nombreUsuario}
            placeholder="Escriba nombre de usuario"
            onChange={(e) => {
              setNombreUsuario(e.target.value);
            }}
            className="w-full p-2 mb-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <h1 className="text-xl font-semibold mb-4">Contraseña</h1>
          <input
            value={contraseña}
            placeholder="Escriba una contraseña"
            onChange={(e) => {
              setContraseña(e.target.value);
              console.log(contraseña);
            }}
            className="w-full p-2 mb-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="password"
          />
          <button
            onClick={logueo}
            className="w-full py-2 mt-4 text-white bg-blue-500 rounded hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Ingresar
          </button>
        </form>
      </div>
    </div>
  );
}
