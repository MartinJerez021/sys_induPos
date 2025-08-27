import {pool} from '../bd.js'

export const obtenerProductos = async(req, res) =>{
   try {
    const [rows] = await pool.query('select * from productos')
    if (rows.length <= 0){
        res.send('No se encontraron productos')
    }
    else{
        res.send({rows})
    }

   }
  catch(error){
    res.send(error)
  }
}

export const obtenerProducto = async(req, res) =>{
    try {
     const [rows] = await pool.query('select * from productos where detalle_producto like(?)', [`%${req.params.detalle}%`])
            res.send(rows)
    }
   catch(error){
     res.send(error)
   }
 }

export const crearProducto = async(req, res) =>{
    const {id_producto, detalle_producto, talle_producto, color_producto, cantidad_producto } = req.body;

    try{
        const [result] = await pool.query('insert into productos (id_producto, detalle_producto, talle_producto, color_producto, cantidad_producto) values (?,?,?,?,?)', [id_producto, detalle_producto, talle_producto, color_producto, cantidad_producto ])
        if (result.affectedRows <= 0){
            res.sen('No fue posible crear el producto')
        }
        else{
            res.send('Producto creado correctamente' )
        }
    }
        catch(error){
            return res.status(500).json({
                mensaje: error
              })
        }

}

export const modificarProducto = async(req, res) => {
    const {detalle_producto, talle_producto, color_producto, cantidad_producto, keyColor, keyTalle } = req.body;
try {
    const [result] = await pool.query('update productos set detalle_producto = ?, talle_producto = ?, color_producto = ?, cantidad_producto = ? where id_producto = ? and talle_producto = ? and color_producto = ?', [
        detalle_producto, talle_producto, color_producto, cantidad_producto, req.params.id, keyTalle, keyColor
    ])
    if(result.affectedRows === 0) {
        res.send('No se encontro un producto con el id especificado')
    }
    else{
        res.send('Producto modificado exitosamente')
    }
} catch (error) {
    res.status(500).json({
        mensaje : error
    })
}
}

export const eliminarProducto = async(req, res) =>{
    const {keyId, keyTalle, keyColor} = req.body;
    try {
     const [result] = await pool.query('delete from productos where id_producto = ? and talle_producto = ? and color_producto = ?', [keyId, keyTalle, keyColor])
        if (result.affectedRows <= 0){
            res.send('No se encontro el producto especificado')
        }
        else{
            res.send('Producto eliminado exitosamente')
        }

    }
   catch(error){
     res.send(error)
   }
 }

