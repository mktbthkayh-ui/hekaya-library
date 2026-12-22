export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
};

export type Product = {
  id: string;
  sku: string;
  name: string;
  slug: string;
  categorySlug: string;
  description: string;
  price: number;
  images: string[];
  available: boolean;
  featured?: boolean;
};
