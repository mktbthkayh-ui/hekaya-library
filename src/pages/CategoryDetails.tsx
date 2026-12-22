import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { categories } from "../data/catalog";
import { supabase, isSupabaseConfigured } from "../lib/supabase";
import { ProductCard } from "../components/products/ProductCard";
import { NotFound } from "./NotFound";
import type { Product } from "../types/product";

export function CategoryDetails() {
  const { slug } = useParams();
  const category = categories.find((item) => item.slug === slug);
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    const load = async () => {
      setLoading(true);
      if (!isSupabaseConfigured || !supabase) {
        setItems([]);
        setLoading(false);
        return;
      }
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("category_slug", slug)
        .order("created_at", { ascending: false });
      if (!error && data) {
        const mapped: Product[] = (data as any[]).map((row) => ({
          id: String(row.id),
          sku: `HK-${String(row.id).padStart(3, "0")}`,
          name: row.name ?? "",
          slug: row.name ?? "",
          categorySlug: row.category_slug ?? slug,
          description: row.description ?? "",
          price: Number(row.price ?? 0),
          images: row.image_url ? [row.image_url] : [],
          available: true,
          featured: false,
        }));
        setItems(mapped);
      } else {
        setItems([]);
      }
      setLoading(false);
    };
    load();
  }, [slug]);

  if (!category) return <NotFound />;

  return (
    <section className="section container page-section">
      <div className="breadcrumbs">
        <Link to="/">الرئيسية</Link><span>/</span>
        <Link to="/categories">الأقسام</Link><span>/</span>
        <strong>{category.name}</strong>
      </div>
      <div className="category-hero">
        <img src={category.image} alt={category.name} />
        <div>
          <span className="eyebrow">تصفح المنتجات</span>
          <h1>{category.name}</h1>
          <p>{category.description}</p>
        </div>
      </div>
      <div className="section-heading compact">
        <div>
          <h2>منتجات {category.name}</h2>
          <p>{loading ? "جاري التحميل..." : `${items.length} منتج`}</p>
        </div>
      </div>
      {loading ? (
        <div className="empty-state">جاري التحميل...</div>
      ) : items.length ? (
        <div className="product-grid">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="empty-state">لسه مفيش منتجات مضافة في القسم ده. تابعنا قريبًا.</div>
      )}
    </section>
  );
}