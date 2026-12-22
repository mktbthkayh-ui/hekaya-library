import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import type { Category } from "../../types/product";

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link to={`/category/${category.slug}`} className="category-card">
      <div className="category-image"><img src={category.image} alt={category.name} loading="lazy" /></div>
      <div className="category-info">
        <div><h3>{category.name}</h3><p>{category.description}</p></div>
        <span className="round-arrow"><ArrowLeft size={18}/></span>
      </div>
    </Link>
  );
}
