import { categories } from "../data/catalog";
import { CategoryCard } from "../components/categories/CategoryCard";

export function Categories() {
  return <section className="section container page-section">
    <span className="eyebrow">منتجات مكتبة حكايه</span><h1 className="page-title">كل الأقسام</h1>
    <p className="page-lead">اختار القسم اللي يناسبك واستكشف المنتجات المتاحة.</p>
    <div className="category-grid">{categories.map((category) => <CategoryCard key={category.id} category={category}/>)}</div>
  </section>;
}
