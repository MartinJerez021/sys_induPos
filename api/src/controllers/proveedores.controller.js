import {pool} from '../bd.js'

export const obtenerProveedores = async(req, res) =>{
   try {
    const [rows] = await pool.query('select * from proveedores')
    if (rows.length <= 0){
        res.send('No se encontraron proveedores')
    }
    else{
        res.send({rows})
    }

   }
  catch(error){
    res.send(error)
  }
}

export const obtenerProveedor = async(req, res) =>{
    try {
     const [rows] = await pool.query('select * from proveedores where id_proveedor = ?', [req.params.id])
        if (rows.length <= 0){
            res.send('No se encontro un proveedor con el id especificado')
        }
        else{
            res.send({rows})
        }

    }
   catch(error){
     res.send(error)
   }
 }


 export const obtenerProveedorPorNombre = async(req, res) =>{
    try {
     const [rows] = await pool.query('select * from proveedores where razon_social_proveedor like (?)', [`%${req.params.nombre}%`])
            res.send(rows)
    }
   catch(error){
     res.send(error)
   }
 }

export const crearProveedor = async(req, res) =>{
    const {razon_social_proveedor, telefono_proveedor, mail_proveedor } = req.body;

    try{
        const [result] = await pool.query('insert into proveedores (razon_social_proveedor, telefono_proveedor, mail_proveedor ) values (?,?,?)', [razon_social_proveedor, telefono_proveedor, mail_proveedor ])
        if (result.affectedRows <= 0){
            res.sen('No fue posible crear el proveedor')
        }
        else{
            res.send('Proveedor creado correctamente' )
        }
    }
        catch(error){
            return res.status(500).json({
                mensaje: error
              })
        }

}

export const modificarProveedor= async(req, res) => {
    const {razon_social_proveedor, telefono_proveedor, mail_proveedor } = req.body;
try {
    const [result] = await pool.query('update proveedores set razon_social_proveedor = ?, telefono_proveedor = ?, mail_proveedor = ? where id_proveedor = ?', [
        razon_social_proveedor, telefono_proveedor, mail_proveedor, req.params.id
    ])
    if(result.affectedRows === 0) {
        res.send('No se encontro un proveedor con el id especificado')
    }
    else{
        res.send('Proveedor modificado exitosamente')
    }
} catch (error) {
    res.status(500).json({
        mensaje : error
    })
}
}

export const eliminarProveedor = async(req, res) =>{
    try {
     const [result] = await pool.query('delete from proveedores where id_proveedor = ?', [req.params.id])
        if (result.affectedRows <= 0){
            res.send('No se encontro un provceedor con el id especificado')
        }
        else{
            res.send('Proveedor eliminado exitosamente')
        }

    }
   catch(error){
     res.send(error)
   }
 }

