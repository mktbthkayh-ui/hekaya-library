import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles, ShieldCheck, MessageCircle } from "lucide-react";
import { categories, products } from "../data/catalog";
import { CategoryCard } from "../components/categories/CategoryCard";
import { ProductCard } from "../components/products/ProductCard";

export function Home() {
  const featured = products.filter((p) => p.featured);
  return (
    <>
      <section className="hero-section">
        <div className="hero-pattern"/>
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="eyebrow"><Sparkles size={15}/> هدايا بتفاصيل تشبهك</span>
            <h1>من الفكرة للتحفة<br/><em>جودة تحكي حكاية</em></h1>
            <p>اكتشف منتجات مكتبة حكايه، اختار التصميم اللي يعجبك وشوف التفاصيل والأسعار، واطلب بسهولة من خلال واتساب.</p>
            <div className="hero-actions">
              <Link to="/categories" className="button button-primary">تصفح المنتجات <ArrowLeft size={18}/></Link>
              <a href="https://wa.me/201002753444" className="button button-ghost" target="_blank" rel="noreferrer"><MessageCircle size={18}/> كلمنا</a>
            </div>
            <div className="hero-trust">
              <span><ShieldCheck size={17}/> اختيارات متنوعة</span>
              <span><Sparkles size={17}/> هدايا مميزة</span>
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-image-main"><img src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=1000&q=85" alt="مجموعة هدايا" onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=1000&q=85"; }}/></div>
            <div className="floating-note"><span className="note-icon"><Sparkles/></span><span><strong>هدية من القلب</strong><small>اختارها على ذوقك</small></span></div>
            <div className="hero-stamp">HEKAYA<br/><small>GIFT STORE</small></div>
          </div>
        </div>
      </section>

      <section className="benefits-strip">
        <div className="container benefits-grid">
          <div><span><ShieldCheck/></span><p><strong>اختيارات متنوعة</strong><small>منتجات تناسب مناسباتك</small></p></div>
          <div><span><Sparkles/></span><p><strong>تصميمات مميزة</strong><small>تفاصيل على ذوقك</small></p></div>
          <div><span><MessageCircle/></span><p><strong>طلب سهل</strong><small>تواصل مباشر عبر واتساب</small></p></div>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading"><div><span className="eyebrow">اختار اللي بتحبه</span><h2>تصفح الأقسام</h2><p>كل قسم فيه حكاية جديدة وهدية مختلفة.</p></div><Link to="/categories" className="text-link">كل الأقسام <ArrowLeft size={17}/></Link></div>
        <div className="category-grid">{categories.map((category) => <CategoryCard key={category.id} category={category}/>)}</div>
      </section>

      <section className="featured-section">
        <div className="container section">
          <div className="section-heading"><div><span className="eyebrow">اختياراتنا ليك</span><h2>منتجات مميزة</h2><p>شوف مجموعة من المنتجات المختارة من مكتبة حكايه.</p></div><Link to="/categories" className="text-link">اكتشف المزيد <ArrowLeft size={17}/></Link></div>
          <div className="product-grid">{featured.map((product) => <ProductCard key={product.id} product={product}/>)}</div>
          <div className="demo-note">المنتجات المعروضة حاليًا أمثلة تجريبية. هنضيف صورك وأسعارك الحقيقية بعد ربط لوحة الإدارة.</div>
        </div>
      </section>

      <section className="contact-banner container">
        <div><span className="eyebrow">محتاج مساعدة؟</span><h2>مش لاقي اللي بتدور عليه؟</h2><p>كلم مكتبة حكايه واسأل عن المنتج أو التصميم اللي في بالك.</p></div>
        <a className="button button-light" href="https://wa.me/201080880127" target="_blank" rel="noreferrer"><MessageCircle/> تواصل عبر واتساب</a>
      </section>
    </>
  );
}
