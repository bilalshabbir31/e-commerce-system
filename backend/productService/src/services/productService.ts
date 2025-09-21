import Prisma from "../config/prisma";

const getAll = async () => {
  try {
    const products = await Prisma.product.findMany();
    if (products.length <= 0) {
      return { status: 404, data: { message: "Products doest not exist" } };

    }
    return { status: 200, data: { message: "All Products fetched successfully", products } };
  } catch (error) {
    return { status: 500, data: { message: "Internal server error" } };

  }
}

const createProduct = async (name: string, description: string, price: number, stockQuantity: number) => {
  try {
    const existingProduct = await Prisma.product.findFirst({ where: { name } });
    if (existingProduct) {
      return { status: 400, data: { message: "Product already exist" } };
    }
    await Prisma.product.create({
      data: {
        name,
        description,
        price,
        stockQuantity
      }
    });

    return { status: 201, data: { message: "Product created successfully" } };
  } catch (error) {
    return { status: 500, data: { message: "Internal server error" } };
  }
}

const updateProduct = async (id: string, name: string, description: string, price: number, stockQuantity: number) => {
  try {
    const existingProduct = await Prisma.product.findUnique({ where: { id } });
    if (!existingProduct) {
      return { status: 404, data: { message: "Product does not exist" } };
    }
    await Prisma.product.update({
      where: { id },
      data: {
        name,
        description,
        price,
        stockQuantity
      }
    });

    return { status: 204, data: { message: "Product updated successfully" } };
  } catch (error) {
    return { status: 500, data: { message: "Internal server error" } };
  }
}

const findById = async (id: string) => {
  try {
    const existingProduct = await Prisma.product.findUnique({ where: { id } });
    if (!existingProduct) {
      return { status: 404, data: { message: "Product does not exist" } };
    }

    return { status: 200, data: { message: "Product Found successfully", existingProduct } };
  } catch (error) {
    return { status: 500, data: { message: "Internal server error" } };
  }
}

const deleteById = async (id: string) => {
  try {
    const existingProduct = await Prisma.product.findUnique({ where: { id } });
    if (!existingProduct) {
      return { status: 404, data: { message: "Product does not exist" } };
    }

    await Prisma.product.delete({ where: { id } })

    return { status: 204, data: { message: "Product Found successfully", existingProduct } };
  } catch (error) {
    return { status: 500, data: { message: "Internal server error" } };
  }
}

const checkStockAvailability = async (items: any[]) => {
  try {
    const productIds = items.map(item => item.productId);
    const products = await Prisma.product.findMany({
      where: {
        id: {
          in: productIds
        },
      }, select: {
        id: true,
        stockQuantity: true
      }
    });

    const stockMap = new Map<string, number>(
      products.map(product => [product.id, product.stockQuantity])
    );

    for (const item of items) {
      const { productId, quantity } = item;
      const stockQuantity = stockMap.get(productId);

      // Check if product exists and has enough stock
      if (stockQuantity === undefined) {
        console.log(`Product not found: ${productId}`);
        return false;
      }
      if (stockQuantity < quantity) {
        console.log(`Insufficient stock for product ${productId}: ${stockQuantity} available, ${quantity} requested`);
        return false;
      }
    }
    return true;
  } catch (error) {
    return error
  }
}


const productService = { createProduct, updateProduct, findById, deleteById, getAll, checkStockAvailability };

export default productService;