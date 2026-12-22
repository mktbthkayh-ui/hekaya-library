import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { products } from "../../data/catalog";

export function Products() {
  return <div className="admin-page">
    <div className="admin-page-heading"><div><span className="eyebrow">الكتالوج</span><h1>إدارة المنتجات</h1><p>عرض المنتجات الحالية.</p></div><Link className="button button-primary" to="/admin/products/new"><Plus/> إضافة منتج</Link></div>
    <div className="admin-table-wrap"><table><thead><tr><th>المنتج</th><th>رقم المنتج</th><th>السعر</th><th>التوفر</th></tr></thead><tbody>{products.map(p=><tr key={p.id}><td>{p.name}</td><td>{p.sku}</td><td>{p.price > 0 ? `${p.price} ج.م` : "غير محدد"}</td><td>{p.available ? "متاح" : "غير متاح"}</td></tr>)}</tbody></table></div>
    <p className="demo-note">البيانات المعروضة تجريبية وغير قابلة للحفظ في هذه المرحلة.</p>
  </div>;
}
