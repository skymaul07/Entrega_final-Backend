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
  const products = await productModel.getAllProducts();
  
  if (products.length === 0) {
    return { success: true, data: [], message: 'No hay productos registrados' };
  }
  
  return { success: true, data: products, count: products.length };
};

// Obtener un producto por ID
export const getProductByIdService = async (id) => {
  const product = await productModel.getProductById(id);
  
  if (!product) {
    return { success: false, status: 404, message: `Producto con ID ${id} no encontrado` };
  }
  
  return { success: true, data: product };
};

// Crear un nuevo producto
export const createProductService = async (productData) => {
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
};

// Actualizar un producto
export const updateProductService = async (id, productData) => {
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
};

// Eliminar un producto
export const deleteProductService = async (id) => {
  const product = await productModel.getProductById(id);
  
  if (!product) {
    return { success: false, status: 404, message: `Producto con ID ${id} no encontrado` };
  }
  
  await productModel.deleteProduct(id);
  return { success: true, message: `Producto con ID ${id} eliminado correctamente` };
};
