import { Link, NavLink, Outlet } from "react-router-dom";
import { BookOpen, Menu, MessageCircle } from "lucide-react";

export function PublicLayout() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container nav-wrap">
          <Link to="/" className="brand">
            <span className="brand-mark"><BookOpen size={25} /></span>
            <span><strong>مكتبة حكايه</strong><small>كل حكاية وليها هدية</small></span>
          </Link>
          <nav className="desktop-nav">
            <NavLink to="/">الرئيسية</NavLink>
            <NavLink to="/categories">الأقسام</NavLink>
            <NavLink to="/contact">تواصل معنا</NavLink>
          </nav>
          <a className="button button-whatsapp header-cta" href="https://wa.me/201080880127" target="_blank" rel="noreferrer">
            <MessageCircle size={17} /> تواصل معنا
          </a>
          <button className="mobile-menu" aria-label="القائمة"><Menu /></button>
        </div>
      </header>
      <main><Outlet /></main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="brand footer-brand"><span className="brand-mark"><BookOpen size={22}/></span><span><strong>مكتبة حكايه</strong><small>كل حكاية وليها هدية</small></span></div>
          <p>منتجات وهدايا بتفاصيل تحكي حكايتك.</p>
          <a href="https://wa.me/201080880127" target="_blank" rel="noreferrer">واتساب المكتبة: 01080880127</a>
          <small>© {new Date().getFullYear()} مكتبة حكايه. جميع الحقوق محفوظة.</small>
        </div>
      </footer>
    </div>
  );
}
