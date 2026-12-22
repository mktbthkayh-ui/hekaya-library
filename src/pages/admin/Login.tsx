import { useState } from "react";
import { Link } from "react-router-dom";
import { LockKeyhole, Mail } from "lucide-react";

export function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return <div className="login-page">
    <form className="login-card" onSubmit={(event) => { event.preventDefault(); alert("تسجيل الدخول الحقيقي سيتم تفعيله بعد إعداد Supabase Auth."); }}>
      <div className="login-logo">ح</div><span className="eyebrow">منطقة الإدارة</span><h1>تسجيل الدخول</h1><p>سجل الدخول لإدارة منتجات مكتبة حكايه.</p>
      <label>البريد الإلكتروني<div className="input-wrap"><Mail size={18}/><input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@example.com"/></div></label>
      <label>كلمة المرور<div className="input-wrap"><LockKeyhole size={18}/><input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="كلمة المرور"/></div></label>
      <button className="button button-primary full-width" type="submit">دخول لوحة التحكم</button>
      <Link to="/" className="back-link">العودة إلى الموقع</Link>
      <small className="demo-note">واجهة تسجيل تجريبية فقط؛ المصادقة الفعلية لم تُفعّل بعد.</small>
    </form>
  </div>;
}
