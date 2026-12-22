import { MessageCircle } from "lucide-react";

export function Contact() {
  return <section className="section container page-section contact-page">
    <span className="eyebrow">يسعدنا تواصلك</span><h1 className="page-title">تواصل مع مكتبة حكايه</h1>
    <p className="page-lead">للاستفسار عن المنتجات والأسعار، تواصل معنا مباشرة.</p>
    <div className="contact-card">
      <span className="contact-icon"><MessageCircle/></span><div><h2>واتساب المكتبة</h2><p dir="ltr">01080880127</p></div>
      <a className="button button-whatsapp" href="https://wa.me/201080880127" target="_blank" rel="noreferrer">ابدأ المحادثة</a>
    </div>
  </section>;
}
