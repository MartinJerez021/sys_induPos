import {pool} from '../bd.js'

export const validarUsuario = async(req, res) =>{
    const {nombre_usuario, contraseña_usuario} = req.body
   try {
    const [rows] = await pool.query('select nombre_usuario, contraseña_usuario from usuarios where nombre_usuario = ? and contraseña_usuario = ?', [nombre_usuario, contraseña_usuario])
    if (rows.length <= 0){
        res.send('No se encontro un usuario')
    }
    else{
        res.send('Usuario y contraseña validos')
    }

   }
  catch(error){
    res.send(error)
  }
}