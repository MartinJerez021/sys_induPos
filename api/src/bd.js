import mysql2 from "mysql2/promise";

//create pool es una funcion que nos permite crear multiples conexiones hacia una bd
export const pool = mysql2.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  port: 3307,
  database: 'sys_indupos',
});
