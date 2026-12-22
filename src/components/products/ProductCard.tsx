import { Link } from "react-router-dom";
import { MessageCircle, ArrowUpLeft } from "lucide-react";
import type { Product } from "../../types/product";
import { getProductWhatsAppUrl } from "../../lib/whatsapp";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-image">
        <img src={product.images[0]} alt={product.name} loading="lazy" />
        {product.featured && <span className="product-badge">اختيار مميز</span>}
        {!product.available && <span className="unavailable-badge">غير متوفر</span>}
        <span className="image-arrow"><ArrowUpLeft size={18} /></span>
      </Link>
      <div className="product-info">
        <Link to={`/product/${product.id}`}><h3>{product.name}</h3></Link>
        <div className="product-bottom">
          <strong className="product-price">
            {product.price > 0
              ? `${product.price.toLocaleString("ar-EG")} ج.م`
              : "السعر عند الاستفسار"}
          </strong>
          <a
            className="whatsapp-icon"
            href={getProductWhatsAppUrl(product)}
            target="_blank"
            rel="noreferrer"
            aria-label={`اطلب ${product.name} عبر واتساب`}
          >
            <MessageCircle size={19} />
          </a>
        </div>
      </div>
    </article>
  );
}