import nexusShopBaseUrl from "@/api/nexushopApi";

export interface Category {
  id: string;
  name: string;
  description?: string | null;
  img_url: string;
  total_categories?: string;
  category_total?: number | string;
}

const getProducts = async (
  {
    categories,
    sort,
    search,
    featured,
    onSale,
    maxPrice,
    inStock,
  }: {
    categories?: string;
    sort?: string;
    search?: string;
    featured?: boolean | string;
    onSale?: boolean | string;
    maxPrice?: string;
    inStock?: boolean | string;
  },
  offset?: number,
  limit?: number | string,
  token?: string,
) => {
  try {
    const res = await fetch(
      `${nexusShopBaseUrl}/api/v1/products?category=${categories ?? "All"}&sort=${sort ?? "newest-first"}&search=${search ?? ""}&offset=${offset ?? 0}&featured=${featured ?? false}&limit=${limit ?? 5}&onSale=${onSale ?? false}&inStock=${inStock ?? false}&maxPrice=${maxPrice}`,
      {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      },
    );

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

const addProductService = async (
  product: {
    name: string;
    description: string;
    category_id: string;
    price: number;
    stock: number;
    published: boolean;
    featured: boolean;
    image: string | undefined;
    discountedPrice?: number | undefined;
  },
  token?: string,
) => {
  try {
    const res = await fetch(`${nexusShopBaseUrl}/api/v1/products/add`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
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
const deleteProductService = async (productId: string, token?: string) => {
  try {
    const res = await fetch(
      `${nexusShopBaseUrl}/api/v1/products/${productId}`,
      {
        method: "DELETE",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      },
    );
    const parsedRes = await res.json();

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

const getProductService = async (productId: string, token?: string) => {
  try {
    const res = await fetch(
      `${nexusShopBaseUrl}/api/v1/products/${productId}`,
      {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      },
    );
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
  token?: string,
) => {
  try {
    const res = await fetch(`${nexusShopBaseUrl}/api/v1/products/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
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

const getDashboardStatsService = async (token?: string) => {
  try {
    const res = await fetch(`${nexusShopBaseUrl}/api/v1/dashboard/stats`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    const parsedRes = await res.json();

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

const getRecentProductsService: (
  offset?: number,
  limit?: number,
  token?: string,
) => Promise<{
  data: {
    name: string;
    price: number;
    stock: number;
    featured: boolean;
    category: string;
    id: string;
    image: string;
    discount_price: number;
    published: boolean;
    description: string;
    created_at: string;
  }[];
  count?: number;
  error: { message: string };
}> = async (offset = 0, limit = 5, token?: string) => {
  try {
    const res = await fetch(
      `${nexusShopBaseUrl}/api/v1/products/recent?offset=${offset}&limit=${limit}`,
      {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      },
    );
    const parsedRes = await res.json();

    return parsedRes;
  } catch (err) {
    if (err instanceof Error) {
      console.error(err);
      return { error: { message: err.message } };
    }
    console.error(
      "An unknown error occurred while getting the recent products.",
    );
    return {
      error: {
        message:
          "An unknown error occurred while  getting the recent products.",
      },
    };
  }
};

const getCategoriesService: (
  offset?: number,
  limit?: number,
  token?: string,
) => Promise<
  | {
      data: Category[];
      message: "string";
      total_categories: number;
      error?: undefined;
    }
  | {
      data?: undefined;
      error: {
        message: string;
      };
    }
> = async (offset = 0, limit = 5, token) => {
  try {
    const url =
      offset !== undefined
        ? `${nexusShopBaseUrl}/api/v1/categories?offset=${offset}&limit=${limit}`
        : `${nexusShopBaseUrl}/api/v1/categories`;
    const res = await fetch(url, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    const parsedRes: {
      data: {
        id: string;
        name: string;
        description?: string | null;
        img_url: string;
        total_categories?: string;
        category_total?: number | string;
      }[];
      message: "string";
      total_categories: number;
    } = await res.json();

    return parsedRes;
  } catch (err) {
    if (err instanceof Error) {
      console.error(err);
      return { error: { message: err.message } };
    }
    console.error("An unknown error occurred while getting categories");
    return {
      error: {
        message: "An unknown error occurred while getting categories",
      },
    };
  }
};

const createCategoryService = async (
  categoryData: {
    name: string;
    description: string;
    img_url: string;
  },
  token?: string,
) => {
  try {
    const res = await fetch(`${nexusShopBaseUrl}/api/v1/categories`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(categoryData),
    });
    const parsedRes = await res.json();

    return parsedRes;
  } catch (err) {
    if (err instanceof Error) {
      console.error(err);
      return { error: { message: err.message } };
    }
    console.error("An unknown error occurred while creating category");
    return {
      error: {
        message: "An unknown error occurred while creating category",
      },
    };
  }
};

const deleteCategoryService = async (categoryId: string, token?: string) => {
  try {
    const res = await fetch(
      `${nexusShopBaseUrl}/api/v1/categories/${categoryId}`,
      {
        method: "DELETE",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      },
    );
    const parsedRes = await res.json();

    return parsedRes;
  } catch (err) {
    if (err instanceof Error) {
      console.error(err.cause);
      return { error: { message: err.message } };
    }
    console.error("An unknown error occurred while deleting category");
    return {
      error: {
        message: "An unknown error occurred while deleting category",
      },
    };
  }
};

const getCategoryService = async (categoryId: string, token?: string) => {
  try {
    const res = await fetch(
      `${nexusShopBaseUrl}/api/v1/categories/${categoryId}`,
      {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      },
    );
    const parsedRes = await res.json();

    return parsedRes;
  } catch (err) {
    if (err instanceof Error) {
      console.error(err);
      return { error: { message: err.message } };
    }
    console.error("An unknown error occurred while getting the category.");
    return {
      error: {
        message: "An unknown error occurred while getting the category.",
      },
    };
  }
};

const updateCategoryService = async (
  categoryData: {
    name: string;
    description: string;
    img_url: string;
  },
  id: string | undefined,
  token?: string,
) => {
  try {
    const res = await fetch(`${nexusShopBaseUrl}/api/v1/categories/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(categoryData),
    });
    const parsedRes = await res.json();

    return parsedRes;
  } catch (err) {
    if (err instanceof Error) {
      console.error(err);
      return { error: { message: err.message } };
    }
    console.error("An unknown error occurred while updating category");
    return {
      error: {
        message: "An unknown error occurred while updating category",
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
  getDashboardStatsService,
  getRecentProductsService,
  getCategoriesService,
  createCategoryService,
  deleteCategoryService,
  getCategoryService,
  updateCategoryService,
};
