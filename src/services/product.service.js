import * as productModel from '../models/product.model.js';

// Función de validación de precio (reutilizable)
function validarPrecio(price) {
  const num = Number(price);
  if (typeof price !== 'number' || !Number.isFinite(num) || num <= 0) {
    return { valid: false, message: 'El precio debe ser un número finito mayor que cero' };
  }
  return { valid: true };
}

// Obtener todos los productos
export const getAllProductsService = async () => {
  try {
    const products = await productModel.getAllProducts();
    
    if (products.length === 0) {
      return { success: true, data: [], message: 'No hay productos registrados' };
    }
    
    return { success: true, data: products, count: products.length };
  } catch (error) {
    return { success: false, status: 500, message: `Error al obtener productos: ${error.message}` };
  }
};

// Obtener un producto por ID
export const getProductByIdService = async (id) => {
  try {
    const product = await productModel.getProductById(id);
    
    if (!product) {
      return { success: false, status: 404, message: `Producto con ID ${id} no encontrado` };
    }
    
    return { success: true, data: product };
  } catch (error) {
    return { success: false, status: 500, message: `Error al obtener producto: ${error.message}` };
  }
};

// Crear un nuevo producto
export const createProductService = async (productData) => {
  try {
    if (!productData.title || !productData.price || !productData.category) {
      return { 
        success: false, 
        status: 400,
        message: 'Los campos title, price y category son obligatorios' 
      };
    }
    
    const validacion = validarPrecio(productData.price);
    if (!validacion.valid) {
      return { success: false, status: 400, message: validacion.message };
    }
    
    const newProduct = await productModel.createProduct(productData);
    return { success: true, data: newProduct, message: 'Producto creado exitosamente' };
  } catch (error) {
    return { success: false, status: 500, message: `Error al crear producto: ${error.message}` };
  }
};

// Actualizar un producto
export const updateProductService = async (id, productData) => {
  try {
    const product = await productModel.getProductById(id);
    
    if (!product) {
      return { success: false, status: 404, message: `Producto con ID ${id} no encontrado` };
    }
    
    if (productData.price !== undefined) {
      const validacion = validarPrecio(productData.price);
      if (!validacion.valid) {
        return { success: false, status: 400, message: validacion.message };
      }
    }
    
    const updatedProduct = await productModel.updateProduct(id, productData);
    return { success: true, data: updatedProduct, message: 'Producto actualizado exitosamente' };
  } catch (error) {
    return { success: false, status: 500, message: `Error al actualizar producto: ${error.message}` };
  }
};

// Eliminar un producto
export const deleteProductService = async (id) => {
  try {
    const product = await productModel.getProductById(id);
    
    if (!product) {
      return { success: false, status: 404, message: `Producto con ID ${id} no encontrado` };
    }
    
    await productModel.deleteProduct(id);
    return { success: true, message: `Producto con ID ${id} eliminado correctamente` };
  } catch (error) {
    return { success: false, status: 500, message: `Error al eliminar producto: ${error.message}` };
  }
};