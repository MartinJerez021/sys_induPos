import express from "express";
import cors from "cors";
import rutasProductos from "./routes/produtos.routes.js";
import rutasUsuarios from "./routes/usuarios.routes.js";
import rutasProveedores from "./routes/proveedores.routes.js";
import rutasClientes from "./routes/clientes.routes.js";
import rutasVentas from "./routes/ventas.routes.js";
import rutasDetalleVentas from "./routes/detalleVentas.routes.js"; 
import rutasProductosPrecios from "./routes/productos_precios.routes.js"; 
import rutasProductosProveedores from "./routes/productos_proveedres.routes.js"; 


const app = express();
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173", // Permitir solo esta dirección
  })
);
app.use("/api", rutasProductos);
app.use("/api", rutasUsuarios);
app.use("/api", rutasProveedores);
app.use("/api", rutasClientes);
app.use("/api", rutasVentas);
app.use("/api", rutasDetalleVentas);
app.use("/api", rutasProductosPrecios);
app.use("/api", rutasProductosProveedores);

export default app;
