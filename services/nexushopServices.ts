import nexusShopBaseUrl from "@/api/nexushopApi";

const getProducts = async (
  {
    categories,
    sort,
    search,
  }: {
    page?: string;
    categories?: string;
    sort?: string;
    search?: string;
  },
  offset: number,
) => {
  try {
    const res = await fetch(
      `${nexusShopBaseUrl}/api/v1/products?category=${categories ?? "All"}&sort=${sort ?? "newest-first"}&search=${search ?? ""}&offset=${offset ?? 0}`,
    );

    const parsedRes = await res.json();

    return parsedRes;
  } catch (err) {
    if (err instanceof Error) {
      console.error(err);
      throw new Error(err.message);
    }
  }
};

const addProductService = async (product: {
  name: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  published: boolean;
  featured: boolean;
  image: string | undefined;
  discountedPrice?: number | undefined;
}) => {
  console.log("addProductService called with product:", product);
  try {
    const res = await fetch(`${nexusShopBaseUrl}/api/v1/products/add`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(product),
    });
    const parsedRes = await res.json();

    return parsedRes;
  } catch (err) {
    if (err instanceof Error) {
      console.error(err);
      return { error: { message: err.message } };
    }
    console.error("An unknown error occurred while adding the product.");
    return {
      error: { message: "An unknown error occurred while adding the product." },
    };
  }
};
const deleteProductService = async (productId: string) => {
  try {
    const res = await fetch(
      `${nexusShopBaseUrl}/api/v1/products/${productId}`,
      {
        method: "DELETE",
      },
    );
    const parsedRes = await res.json();

    console.log("parsedRes from deleteProductService:", parsedRes);
    return parsedRes;
  } catch (err) {
    if (err instanceof Error) {
      console.error(err);
      return { error: { message: err.message } };
    }
    console.error("An unknown error occurred while deleting the product.");
    return {
      error: {
        message: "An unknown error occurred while deleting the product.",
      },
    };
  }
};

const getProductService = async (productId: string) => {
  try {
    const res = await fetch(`${nexusShopBaseUrl}/api/v1/products/${productId}`);
    const parsedRes = await res.json();

    return parsedRes;
  } catch (err) {
    if (err instanceof Error) {
      console.error(err);
      return { error: { message: err.message } };
    }
    console.error("An unknown error occurred while getting the product.");
    return {
      error: {
        message: "An unknown error occurred while getting the product.",
      },
    };
  }
};

const updateProductService = async (
  productData: {
    name: string;
    description: string;
    category: string;
    price: number;
    stock: number;
    image: string;
    published: boolean;
    featured: boolean;
    discountedPrice?: number | undefined;
  },
  id: string | undefined,
) => {
  try {
    const res = await fetch(`${nexusShopBaseUrl}/api/v1/products/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(productData),
    });
    const parsedRes = await res.json();

    return parsedRes;
  } catch (err) {
    if (err instanceof Error) {
      console.error(err);
      return { error: { message: err.message } };
    }
    console.error("An unknown error occurred while updating the product.");
    return {
      error: {
        message: "An unknown error occurred while updating the product.",
      },
    };
  }
};

const getDashboardStatsService = async () => {
  try {
    const res = await fetch(`${nexusShopBaseUrl}/api/v1/dashboard/stats`);
    const parsedRes = await res.json();

    console.log("stats", parsedRes);
    return parsedRes;
  } catch (err) {
    if (err instanceof Error) {
      console.error(err);
      return { error: { message: err.message } };
    }
    console.error(
      "An unknown error occurred while getting the dashboard stats.",
    );
    return {
      error: {
        message: "An unknown error occurred while getting the dashboard stats.",
      },
    };
  }
};

export {
  getProducts,
  addProductService,
  deleteProductService,
  getProductService,
  updateProductService,
  getDashboardStatsService
};
