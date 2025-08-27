import { pool } from "../bd.js";

export const cDetalleVenta = async (req, res) => {
  const {
    id_venta,
    id_producto,
    talle_producto,
    color_producto,
    cantidad_producto,
    subtotal_producto,
  } = req.body;
  try {
    const [rows] = await pool.query(
      "insert into detalle_ventas_productos values (?,?,?,?,?,?)",
      [
        id_venta,
        id_producto,
        talle_producto,
        color_producto,
        cantidad_producto,
        subtotal_producto,
      ]
    );

    const actualicion_stock = await pool.query('update productos set cantidad_producto =(cantidad_producto - ?) where id_producto = ? and talle_producto = ? and color_producto = ?', [cantidad_producto, id_producto, talle_producto, color_producto]) ;

    if (rows.length === 0 || result.affectedRows === 0) {
      res.send("No se registró la venta de forma exitosa");
    } else {
      res.send("Venta registrada correctamente");
    }
  } catch (error) {
    res.send(error);
  }
};
