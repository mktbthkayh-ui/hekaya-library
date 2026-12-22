import { Link } from "react-router-dom";
export function NotFound() {
  return <section className="section container empty-state page-section"><h1>الصفحة غير موجودة</h1><p>ممكن تكون الصفحة اتنقلت أو الرابط غير صحيح.</p><Link className="button button-primary" to="/">العودة للرئيسية</Link></section>;
}
