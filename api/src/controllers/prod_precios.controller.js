import { pool } from "../bd.js";

export const nuevoProd_Precios = async (req, res) => {
  const { id_producto, talle_producto, color_producto, precio_mayorista, precio_minorista } =
    req.body;
  try {
    const [result] = await pool.query(
      "insert into productos_precios (id_producto, talle_producto, color_producto, precio_minorista, precio_mayorista) values (?,?,?,?,?)",
      [id_producto, talle_producto, color_producto, precio_minorista, precio_mayorista]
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
