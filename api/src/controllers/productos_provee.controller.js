import { pool } from "../bd.js";

export const nuevoProd_Provee = async (req, res) => {
  const { id_producto, talle_producto, color_producto, id_proveedor } =
    req.body;
  try {
    const [result] = await pool.query(
      "insert into productos_proveedores (id_producto, talle_producto, color_producto, id_proveedor) values (?,?,?, (select id_proveedor from proveedores where razon_social_proveedor like ? ))",
      [id_producto, talle_producto, color_producto, `%${id_proveedor}%`]
    );
    if (result.affectedRows <= 0) {
      res.send("No se pudo realizó el registro");
    } else {
      res.send(result);
    }
  } catch (error) {
    res.send(error);
  }
};
