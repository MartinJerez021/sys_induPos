import { pool } from "../bd.js";

export const obtenerClientes = async (req, res) => {
  try {
    const [rows] = await pool.query("select * from clientes");
    if (rows.length <= 0) {
      res.send("No se encontraron clientes");
    } else {
      res.send({ rows });
    }
  } catch (error) {
    res.send(error);
  }
};

export const obtenerCliente = async (req, res) => {
  try {
    const [rows] = await pool.query(
      "select * from clientes where razon_social_cliente like (?)",
      [`%${req.params.nombre}%`]
    );
    res.send(rows);
  } catch (error) {
    res.send(error);
  }
};

export const crearCliente = async (req, res) => {
  const { razon_social_cliente, dni_cliente, telefono_cliente } = req.body;

  try {
    const [result] = await pool.query(
      "insert into clientes ( razon_social_cliente, dni_cliente, telefono_cliente) values (?,?,?)",
      [razon_social_cliente, dni_cliente, telefono_cliente]
    );
    if (result.affectedRows <= 0) {
      res.sen("No fue posible crear el cliente");
    } else {
      res.send("Cliente creado correctamente");
    }
  } catch (error) {
    return res.status(500).json({
      mensaje: error,
    });
  }
};

export const modificarCliente = async (req, res) => {
  const { razon_social_cliente, dni_cliente, telefono_cliente } = req.body;
  try {
    const [result] = await pool.query(
      "update clientes set razon_social_cliente = ?, dni_cliente = ?, telefono_cliente = ?where id_cliente = ?",
      [razon_social_cliente, dni_cliente, telefono_cliente, req.params.id]
    );
    if (result.affectedRows === 0) {
      res.send("No se encontro un cliente con el id especificado");
    } else {
      res.send("Cliente modificado exitosamente");
    }
  } catch (error) {
    res.status(500).json({
      mensaje: error,
    });
  }
};

export const eliminarCliente = async (req, res) => {
  try {
    const [result] = await pool.query(
      "delete from clientes where id_cliente = ?",
      [req.params.id]
    );
    if (result.affectedRows <= 0) {
      res.send("No se encontro un cliente con el id especificado");
    } else {
      res.send("Cliente eliminado exitosamente");
    }
  } catch (error) {
    res.send(error);
  }
};
