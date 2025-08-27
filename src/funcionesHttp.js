import axios from 'axios'

const handleGenerarNuevo = async (e, ruta, datos) => {
    e.preventDefault(); // Evitar el comportamiento por defecto del formulario

    try {
      const response = await axios.post(ruta, datos);
      console.log(response.data);
      // Manejar la respuesta de acuerdo a tus necesidades
    } catch (error) {
      console.error("Ocurrió un error:", error);
      // Manejar errores de acuerdo a tus necesidades
    }
  };

  export {
  handleGenerarNuevo  
  }