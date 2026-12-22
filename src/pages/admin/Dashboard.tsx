import { Link } from "react-router-dom";
import { Package, FolderOpen, Eye, Plus } from "lucide-react";
import { products, categories } from "../../data/catalog";

export function Dashboard() {
  return <div className="admin-page">
    <div className="admin-page-heading"><div><span className="eyebrow">نظرة عامة</span><h1>لوحة التحكم</h1><p>إدارة كتالوج مكتبة حكايه.</p></div><Link className="button button-primary" to="/admin/products/new"><Plus/> إضافة منتج</Link></div>
    <div className="stats-grid">
      <div className="stat-card"><Package/><span>إجمالي المنتجات</span><strong>{products.length}</strong></div>
      <div className="stat-card"><FolderOpen/><span>الأقسام</span><strong>{categories.length}</strong></div>
      <div className="stat-card"><Eye/><span>منتجات متاحة</span><strong>{products.filter(p=>p.available).length}</strong></div>
    </div>
    <div className="admin-placeholder">لوحة الإدارة الفعلية ستعمل بعد ربط Supabase وتفعيل تسجيل الدخول والصلاحيات.</div>
  </div>;
}
