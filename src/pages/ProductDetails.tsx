import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { MessageCircle, CheckCircle2, AlertCircle } from "lucide-react";
import { products as catalogProducts, categories } from "../data/catalog";
import { supabase, isSupabaseConfigured } from "../lib/supabase";
import { getProductWhatsAppUrl } from "../lib/whatsapp";
import { NotFound } from "./NotFound";
import type { Product } from "../types/product";

export function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      setLoading(true);
      setActiveImage(0);

      // 1) دوّر في catalog الثابت أولاً
      const fromCatalog = catalogProducts.find((item) => item.id === id);
      if (fromCatalog) {
        setProduct(fromCatalog);
        setLoading(false);
        return;
      }

      // 2) لو مش موجود، دوّر في Supabase بالـ id الرقمي
      if (!isSupabaseConfigured || !supabase) {
        setProduct(null);
        setLoading(false);
        return;
      }

      const numericId = Number(id);
      if (Number.isNaN(numericId)) {
        setProduct(null);
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", numericId)
        .maybeSingle();

      if (!error && data) {
        const mapped: Product = {
          id: String(data.id),
          sku: `HK-${String(data.id).padStart(3, "0")}`,
          name: data.name ?? "",
          slug: data.name ?? "",
          categorySlug: data.category_slug ?? "",
          description: data.description ?? "",
          price: Number(data.price ?? 0),
          images: data.image_url ? [data.image_url] : [],
          available: true,
          featured: false,
        };
        setProduct(mapped);
      } else {
        setProduct(null);
      }
      setLoading(false);
    };
    load();
  }, [id]);

  if (loading) {
    return (
      <section className="section container page-section">
        <div className="empty-state">جاري التحميل...</div>
      </section>
    );
  }

  if (!product) return <NotFound />;

  const category = categories.find((item) => item.slug === product.categorySlug);
  const images = product.images.length > 0 ? product.images : ["/products/placeholder.jpg"];

  return (
    <section className="section container page-section">
      <div className="breadcrumbs">
        <Link to="/">الرئيسية</Link><span>/</span>
        <Link to={`/category/${category?.slug}`}>{category?.name}</Link><span>/</span>
        <strong>{product.name}</strong>
      </div>
      <div className="product-detail">
        <div className="detail-gallery">
          <div className="detail-main-image">
            <img src={images[activeImage] ?? images[0]} alt={product.name} />
          </div>
          {images.length > 1 && (
            <div className="detail-thumbnails">
              {images.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  className={activeImage === index ? "active" : ""}
                  onClick={() => setActiveImage(index)}
                >
                  <img src={image} alt={`${product.name} ${index + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="detail-copy">
          <span className="eyebrow">{category?.name}</span>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <div className="detail-price">
            {product.price > 0
              ? `${product.price.toLocaleString("ar-EG")} جنيه مصري`
              : "السعر عند الاستفسار"}
          </div>
          <div className={product.available ? "availability available" : "availability unavailable"}>
            {product.available
              ? <><CheckCircle2 size={17} /> متاح للاستفسار والطلب</>
              : <><AlertCircle size={17} /> غير متوفر حاليًا</>}
          </div>
          {product.available && (
            <a
              className="button button-whatsapp detail-order"
              href={getProductWhatsAppUrl(product)}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle /> اطلب عبر واتساب
            </a>
          )}
          <div className="detail-hint">
            السعر والتوفر النهائي يتم تأكيدهما من خلال المكتبة قبل إتمام الطلب.
          </div>
        </div>
      </div>
    </section>
  );
}