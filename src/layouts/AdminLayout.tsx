import { NavLink, Outlet, Navigate, Link } from "react-router-dom";
import { LayoutDashboard, Package, FolderOpen, Settings, LogOut, Receipt } from "lucide-react";

export function AdminLayout() {
  // حماية تسجيل الدخول الفعلية ستُربط بـ Supabase Auth في مرحلة المصادقة.
  const isAuthenticated = true;
  if (!isAuthenticated) return <Navigate to="/admin/login" replace />;

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link to="/" className="brand"><span className="brand-mark">ح</span><span><strong>مكتبة حكايه</strong><small>لوحة الإدارة</small></span></Link>
        <nav>
          <NavLink to="/admin"><LayoutDashboard/> الرئيسية</NavLink>
          <NavLink to="/admin/products"><Package/> المنتجات</NavLink>
          <NavLink to="/admin/sales"><Receipt/> المبيعات</NavLink>
          <NavLink to="/admin/categories"><FolderOpen/> الأقسام</NavLink>
          <NavLink to="/admin/settings"><Settings/> الإعدادات</NavLink>
        </nav>
        <button className="admin-logout"><LogOut/> تسجيل الخروج</button>
      </aside>
      <main className="admin-content"><Outlet/></main>
    </div>
  );
}