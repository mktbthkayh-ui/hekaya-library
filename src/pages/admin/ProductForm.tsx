import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ImagePlus, Loader2 } from "lucide-react";
import { supabase } from "../../lib/supabase";
import { categories } from "../../data/catalog";

export function ProductForm() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  // حالات الفورم
  const [name, setName] = useState("");
  const [categorySlug, setCategorySlug] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return alert("خطأ في الاتصال بقاعدة البيانات");
    if (!imageFile) return alert("يرجى اختيار صورة للمنتج");

    setLoading(true);

    try {
      // 1. رفع الصورة على Supabase Storage
      const fileExt = imageFile.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const { error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(fileName, imageFile);

      if (uploadError) throw uploadError;

      // 2. الحصول على الرابط المباشر للصورة
      const { data: { publicUrl } } = supabase.storage
        .from('product-images')
        .getPublicUrl(fileName);

      // 3. حفظ بيانات المنتج في الجدول
      const { error: dbError } = await supabase
        .from('products')
        .insert([
          {
            name,
            description,
            price: Number(price),
            image_url: publicUrl,
            category_slug: categorySlug // تأكد إن العمود ده موجود في الجدول أو امسح السطر
          }
        ]);

      if (dbError) throw dbError;

      alert("تم حفظ المنتج بنجاح!");
      navigate("/admin/products"); // العودة للصفحة المنتجات
    } catch (error: any) {
      console.error(error);
      alert("حدث خطأ: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-page">
      <Link to="/admin/products" className="back-link"><ArrowRight size={16}/> العودة للمنتجات</Link>
      <div className="admin-page-heading">
        <div>
          <span className="eyebrow">إدارة الكتالوج</span>
          <h1>إضافة منتج جديد</h1>
          <p>أضف المنتج والتفاصيل والصورة ليظهر في المتجر.</p>
        </div>
      </div>
      <form className="admin-form" onSubmit={handleSubmit}>
        <label>اسم المنتج
          <input required value={name} onChange={e => setName(e.target.value)} placeholder="مثال: مج حراري بصورة شخصية"/>
        </label>
        
        <label>التصنيف
          <select required value={categorySlug} onChange={e => setCategorySlug(e.target.value)}>
            <option value="" disabled>اختر التصنيف</option>
            {categories.map(cat => (
              <option key={cat.slug} value={cat.slug}>{cat.name}</option>
            ))}
          </select>
        </label>

        <label>السعر بالجنيه المصري
          <input required type="number" min="0" step="0.01" value={price} onChange={e => setPrice(e.target.value)} placeholder="السعر"/>
        </label>
        
        <label>وصف المنتج
          <textarea rows={4} value={description} onChange={e => setDescription(e.target.value)} placeholder="اكتب وصفًا مختصرًا للمنتج"/>
        </label>

        <label className="upload-placeholder">
          <ImagePlus/>
          <strong>{imageFile ? imageFile.name : "رفع الصورة الرئيسية"}</strong>
          <small>اضغط لاختيار صورة من جهازك</small>
          <input type="file" accept="image/*" hidden onChange={e => setImageFile(e.target.files?.[0] || null)} />
        </label>

        <button className="button button-primary" type="submit" disabled={loading}>
          {loading ? <><Loader2 className="animate-spin" size={18}/> جاري الحفظ...</> : "حفظ المنتج"}
        </button>
      </form>
    </div>
  );
}