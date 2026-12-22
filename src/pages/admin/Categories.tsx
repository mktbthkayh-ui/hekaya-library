import { categories } from "../../data/catalog";
export function AdminCategories() {
  return <div className="admin-page"><div className="admin-page-heading"><div><span className="eyebrow">تنظيم المتجر</span><h1>إدارة الأقسام</h1><p>الأقسام السبعة الأساسية لمكتبة حكايه.</p></div></div><div className="admin-category-list">{categories.map(c=><div key={c.id}><img src={c.image} alt=""/><strong>{c.name}</strong><span>قسم ثابت</span></div>)}</div><p className="demo-note">يمكن تعديل الأسماء والصور والترتيب بعد ربط قاعدة البيانات.</p></div>;
}
