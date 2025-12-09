import Color from "../models/color.js";

export const test = (req, res) => {
  res.status(200);
  res.send("Primera prueba desde el backend");
};

export const leerPaletas = async (req, res) => {
  try {
    //1- Buscar todos los productos en la base de datos
    const listaColores = await Color.find();
    //2- enviar la respuesta al front
    res.status(200).json(listaColores);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al leer los colores" });
  }
};

//agregar funcion para crear Paleta
export const crearPaleta = async (req, res) => {
  try {
    //1- recibir el objeto que tengo que agregar a la BD
    //2- validar los datos del objeto
    //3- guardar el objeto en la base de datos
    const nuevoColor = new Color(req.body);
    await nuevoColor.save();
    //4- enviar respuesta
    res.status(201).json({ mensaje: "El color fue creado exitosamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al crear el color" });
  }
};

export const leerPaletasPorId = async (req, res) => {
  try {
    //1- obtener el parametro del request
    console.log(req.params)
    console.log(req.params.id)
    //2- pedir a mongoose que encuentre el color con tal id
    const colorBuscado = await Color.findById(req.params.id)
    if(!colorBuscado){
      return res.status(404).json({ mensaje : "Color no encontrado"})
    }
    console.log(colorBuscado)
    //3- contestar al front
    res.status(200).json(colorBuscado)
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al obtener el color" });
  }
};

//agregar funcion para editar Paleta
