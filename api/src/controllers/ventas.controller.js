import {pool} from '../bd.js'

export const obtenerVentas = async(req, res) =>{
    const {fecha1, fecha2} = req.body
   try {
    const [rows] = await pool.query(' select ventas.id_venta, date_format(ventas.fecha_venta, "%d-%m-%y") as "fecha_venta", ventas.precio_total, clientes.razon_social_cliente, medios_pago.detalle_medio_pago from ventas inner join clientes on ventas.id_cliente = clientes.id_cliente inner join medios_pago on ventas.id_medio_pago = medios_pago.id_medio_pago where ventas.fecha_venta between ? and ?', [fecha1, fecha2])
    if (rows.length <= 0){
        res.send('No se encontraron ventas')
    }
    else{
        res.send(rows)
    }

   }
  catch(error){
    res.send(error)
  }
}


export const crearVenta = async(req, res) =>{
  const {id_venta, precio_total, id_medio_pago, id_cliente } = req.body
 try {
  const [rows] = await pool.query('insert into ventas values (?, curdate(),?,?,?)', [id_venta ,precio_total,id_cliente,id_medio_pago])

  if (rows.length === 0 || result.affectedRows === 0){
      res.send('No se registró la venta de forma exitosa')
  }
  else{
      res.send('Venta registrada correctamente')
  }

 }
catch(error){
  res.send(error)
}
}

