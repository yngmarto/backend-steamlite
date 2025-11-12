const productModel = require("../model/Products");

async function CreateProduct(req, res) {
  const { nombre, descripcion, precio, imagen } = req.body;
  console.log("nombre");
  console.log(nombre);

  try {
    const nuevoProducto = new productModel({
      nombre,
      descripcion,
      precio,
      imagen,
    });

    const productoGuardado = await nuevoProducto.save();

    if (productoGuardado) {
      res.status(201).json({
        status: "success",
        message: "Producto guardado con exito",
        productoGuardado,
      });
    }
  } catch (error) {
    console.log("503, error de servidor", error);
    res.status(503).json({
      status: "error",
      message: "Error al crear el producto",
    });
  }
}

async function EliminarProducto(req, res) {
  const productoId = req.params.id;

  try {
    const productoEliminar = await productModel.findByIdAndDelete(productoId);

    if (productoEliminar) {
      res.status(201).json({
        status: "success",
        message: "Producto eliminado con exito",
        productoEliminar,
      });
    } else {
      res.status(404).json({
        status: "error",
        message: "Producto no encontrado",
      });
    }
  } catch (error) {
    console.log("503, error al eliminar el producto", error);
    res.status(503).json({
      status: "error",
      message: "Error al eliminar el producto",
    });
  }
}

// editarProducto
async function EditarProducto(req, res) {
  try {
    const { id } = req.params;
    const { nombre, descripcion, precio, imagen } = req.body;

    const productoEditado = await productModel.findByIdAndUpdate(id, {
      nombre,
      descripcion,
      precio,
      imagen
    }, {
      new: true
    });

    if (productoEditado) {
      res.status(201).json({
        status: "success",
        message: "Producto editado con exito",
        productoEditado,
      });
    } else {
      res.status(404).json({
        status: "error",
        message: "Producto no encontrado",
      });
    }
  } catch (error) {
    console.log("503, error al editar el producto", error);
    res.status(503).json({
      status: "error",
      message: "Error al editar el producto",
    });
  }
}

// traerTodosLosProductos

async function TraerProductos(req, res) {
  try {
    const productos = await productModel.find();
    console.log(productos);

    res.status(200).json({
      status: "success",
      message: productos.length === 0 ? "No existen productos, crea uno" : "Productos",
      productos,
    });
  } catch (error) {
    res.status(503).json({
      status: "error",
      message: "Error en el servidor",
    });
  }
}

// traerUnProductoEspecifico

async function traerUnProductoEspecifico (req, res) {
  const {id} = req.params;

  try {
    const productoAMostrar = await productModel.findById(id);

    if (productoAMostrar) {
       res.status(200).json({
        status: "success",
        message: "Producto",
        producto: productoAMostrar,
      });
    } else {
      res.status(404).json({
        status: "error",
        message: "Producto no encontrado",
      });
    }

  } catch (error) {
    res.status(503).json({
      status: "error",
      message: "Error en el servidor",
    });
  }


}

module.exports = {
  CreateProduct,
  EliminarProducto,
  TraerProductos,
  EditarProducto,
  traerUnProductoEspecifico
};
