import Color from "../models/color.js";

export const test = (req, res) => {
  res.status(200);
  res.send("Primera prueba desde el backend");
};

export const leerPaletas = (req, res) => {};

//agregar funcion para crear Paleta
export const crearPaleta = async (req, res) => {
  try {
    //1- recibir el objeto que tengo que agregar a la BD
    //2- validar los datos del objeto
    //3- guardar el objeto en la base de datos
    const nuevoColor = new Color(req.body);
    await nuevoColor.save();
    //4- enviar respuesta
    res.status(201).json({mensaje : "El color fue creado exitosamente"});
  } catch (error) {
    console.error(error)
    res.status(500).json({mensaje: "Error al crear el color"})
  }
};

//agregar funcion para editar Paleta
