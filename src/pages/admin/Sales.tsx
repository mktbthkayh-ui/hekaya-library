import { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "../../lib/supabase";
import { categories } from "../../data/catalog";
import { Plus, Trash2, DollarSign, ShoppingBag, Package, Receipt, FileText, ImagePlus, X, Pencil } from "lucide-react";

type Sale = {
  id: number;
  product_name: string;
  details: string | null;
  category: string | null;
  image_url: string | null;
  quantity: number | null;
  price: number | null;
  sale_date: string;
  created_at: string;
};

export function Sales() {
  const [sales, setSales] = useState<Sale[]>([]);
  const [productName, setProductName] = useState("");
  const [details, setDetails] = useState("");
  const [categorySlug, setCategorySlug] = useState(categories[0]?.slug ?? "");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [editingId, setEditingId] = useState<number | null>(null);

  const loadSales = async () => {
    if (!isSupabaseConfigured || !supabase) {
      setMessage("Supabase غير مهيأ");
      return;
    }
    const { data, error } = await supabase
      .from("sales")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) setMessage("خطأ في تحميل المبيعات: " + error.message);
    else setSales((data as Sale[]) ?? []);
  };

  useEffect(() => {
    loadSales();
  }, []);

  const resetForm = () => {
    setProductName("");
    setDetails("");
    setCategorySlug(categories[0]?.slug ?? "");
    setQuantity("");
    setPrice("");
    clearFile();
    setEditingId(null);
  };

  const onPickFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null;
    setFile(f);
    if (preview) URL.revokeObjectURL(preview);
    setPreview(f ? URL.createObjectURL(f) : null);
  };

  const clearFile = () => {
    if (preview) URL.revokeObjectURL(preview);
    setFile(null);
    setPreview(null);
  };

  const uploadImageIfAny = async (): Promise<string | null> => {
    if (!file || !supabase) return null;
    const ext = file.name.split(".").pop() || "jpg";
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error: upErr } = await supabase.storage
      .from("product-images")
      .upload(fileName, file, { upsert: false });
    if (upErr) throw new Error("خطأ في رفع الصورة: " + upErr.message);
    const { data: pub } = supabase.storage.from("product-images").getPublicUrl(fileName);
    return pub.publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    if (!isSupabaseConfigured || !supabase) return;
    if (!productName.trim()) {
      setMessage("خطأ: اكتب اسم المنتج");
      return;
    }

    setLoading(true);
    try {
      const finalPrice = price === "" ? 0 : Number(price);
      const finalQuantity = quantity === "" ? 0 : Number(quantity);
      const uploaded = await uploadImageIfAny();

      if (editingId) {
        // === تعديل ===
        const current = sales.find((s) => s.id === editingId);
        const imageUrl = uploaded ?? current?.image_url ?? null;

        // 1) عدل sales
        const { error: sErr } = await supabase
          .from("sales")
          .update({
            product_name: productName.trim(),
            details: details.trim() || null,
            category: categorySlug || null,
            image_url: imageUrl,
            quantity: finalQuantity,
            price: finalPrice,
          })
          .eq("id", editingId);
        if (sErr) throw new Error("خطأ في تعديل البيعة: " + sErr.message);

        // 2) عدل products — الأول نجرب بالـ sale_id
        const { data: bySale } = await supabase
          .from("products")
          .select("id")
          .eq("sale_id", editingId)
          .maybeSingle();

        let targetId = bySale?.id ?? null;

        // Fallback: لو ملقيناش sale_id، نجرب بالاسم القديم
        if (!targetId && current?.product_name) {
          const { data: byName } = await supabase
            .from("products")
            .select("id")
            .eq("name", current.product_name)
            .maybeSingle();
          targetId = byName?.id ?? null;
        }

        if (targetId) {
          const { error: pErr } = await supabase
            .from("products")
            .update({
              name: productName.trim(),
              description: details.trim() || "",
              price: finalPrice,
              image_url: imageUrl,
              category_slug: categorySlug,
            })
            .eq("id", targetId);
          if (pErr) throw new Error("خطأ في تعديل المنتج: " + pErr.message);
        } else {
          // مفيش منتج مرتبط، نضيف واحد جديد
          const { error: pErr } = await supabase.from("products").insert([
            {
              name: productName.trim(),
              description: details.trim() || "",
              price: finalPrice,
              image_url: imageUrl,
              category_slug: categorySlug,
              sale_id: editingId,
            },
          ]);
          if (pErr) throw new Error("خطأ في إضافة المنتج: " + pErr.message);
        }

        setMessage("تم تعديل البيعة والمنتج بنجاح");
      } else {
        // === إضافة ===
        const { data: insertedSale, error: saleErr } = await supabase
          .from("sales")
          .insert([
            {
              product_name: productName.trim(),
              details: details.trim() || null,
              category: categorySlug || null,
              image_url: uploaded,
              quantity: finalQuantity,
              price: finalPrice,
            },
          ])
          .select()
          .single();
        if (saleErr) throw new Error("خطأ في حفظ البيعة: " + saleErr.message);

        const { error: prodErr } = await supabase.from("products").insert([
          {
            name: productName.trim(),
            description: details.trim() || "",
            price: finalPrice,
            image_url: uploaded,
            category_slug: categorySlug,
            sale_id: insertedSale?.id,
          },
        ]);
        if (prodErr) {
          setMessage("تم حفظ البيعة، لكن ظهر خطأ في إضافة المنتج: " + prodErr.message);
          setLoading(false);
          loadSales();
          return;
        }

        setMessage("تمت الإضافة للمبيعات وللمنتجات بنجاح");
      }

      resetForm();
      loadSales();
    } catch (err: any) {
      setMessage(err.message || "حدث خطأ");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (s: Sale) => {
    setEditingId(s.id);
    setProductName(s.product_name);
    setDetails(s.details ?? "");
    setCategorySlug(s.category ?? categories[0]?.slug ?? "");
    setQuantity(s.quantity ? String(s.quantity) : "");
    setPrice(s.price ? String(s.price) : "");
    clearFile();
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    resetForm();
    setMessage("");
  };

  const handleDelete = async (s: Sale) => {
    if (!supabase) return;
    if (!confirm("متأكد من حذف البيعة والمنتج المرتبط بها؟")) return;
    setLoading(true);
    try {
      // احذف المنتج المرتبط (بالـ sale_id أو بالاسم كـ fallback)
      const { data: bySale } = await supabase
        .from("products")
        .select("id")
        .eq("sale_id", s.id)
        .maybeSingle();
      if (bySale?.id) {
        await supabase.from("products").delete().eq("id", bySale.id);
      } else if (s.product_name) {
        await supabase.from("products").delete().eq("name", s.product_name);
      }

      const { error } = await supabase.from("sales").delete().eq("id", s.id);
      if (error) throw new Error("خطأ في حذف البيعة: " + error.message);

      if (editingId === s.id) resetForm();
      setMessage("تم حذف البيعة والمنتج المرتبط");
      loadSales();
    } catch (err: any) {
      setMessage(err.message || "حدث خطأ");
    } finally {
      setLoading(false);
    }
  };

  const totalRevenue = sales.reduce((sum, s) => sum + (s.quantity ?? 0) * (s.price ?? 0), 0);
  const totalQuantity = sales.reduce((sum, s) => sum + (s.quantity ?? 0), 0);

  const categoryName = (slug: string | null) => {
    if (!slug) return "—";
    return categories.find((c) => c.slug === slug)?.name ?? slug;
  };

  const isEditing = editingId !== null;

  return (
    <div className="admin-page">
      <div className="sales-hero">
        <span className="hero-badge"><Receipt size={13} /> لوحة المبيعات</span>
        <h1>المبيعات</h1>
        <p>سجّل عمليات البيع وتابع الإيرادات لحظة بلحظة</p>
      </div>

      <div className="sales-stats">
        <div className="sales-stat">
          <span className="ico"><DollarSign size={22} /></span>
          <div><small>إجمالي الإيرادات</small><strong>{totalRevenue.toLocaleString()} ج.م</strong></div>
        </div>
        <div className="sales-stat">
          <span className="ico blue"><ShoppingBag size={22} /></span>
          <div><small>عدد عمليات البيع</small><strong>{sales.length}</strong></div>
        </div>
        <div className="sales-stat">
          <span className="ico amber"><Package size={22} /></span>
          <div><small>الكمية المباعة</small><strong>{totalQuantity}</strong></div>
        </div>
      </div>

      <div className="sales-form-card">
        <h3>{isEditing ? <><Pencil size={16} /> تعديل بيعة</> : <><Plus size={16} /> إضافة بيعة جديدة</>}</h3>
        <form className="sales-form-grid sales-form-v2" onSubmit={handleSubmit}>
          <label>
            الخانة / الفئة *
            <select value={categorySlug} onChange={(e) => setCategorySlug(e.target.value)}>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </select>
          </label>

          <label className="span-2">
            اسم المنتج *
            <input value={productName} onChange={(e) => setProductName(e.target.value)} placeholder="مثال: برواز خشب" />
          </label>

          <label>
            الكمية (اختياري)
            <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} min={0} placeholder="0" />
          </label>

          <label>
            السعر (اختياري)
            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} min={0} step="0.01" placeholder="0.00" />
          </label>

          <label className="span-4">
            <span className="lbl-with-icon"><FileText size={13} /> التفاصيل (اختياري)</span>
            <textarea value={details} onChange={(e) => setDetails(e.target.value)} rows={2} placeholder="أي تفاصيل إضافية..." />
          </label>

          <div className="span-4 upload-box">
            {!preview ? (
              <label className="upload-drop">
                <ImagePlus size={28} />
                <span>اضغط لاختيار صورة من جهازك</span>
                <small>PNG / JPG / WEBP</small>
                <input type="file" accept="image/*" onChange={onPickFile} hidden />
              </label>
            ) : (
              <div className="upload-preview">
                <img src={preview} alt="معاينة" />
                <button type="button" className="upload-remove" onClick={clearFile} title="حذف الصورة"><X size={16} /></button>
                <span className="upload-name">{file?.name}</span>
              </div>
            )}
          </div>

          <div className="span-4" style={{ display: "flex", gap: 10 }}>
            <button type="submit" className="button button-primary" style={{ flex: 1 }} disabled={loading}>
              {isEditing ? <><Pencil size={16} /> حفظ التعديل</> : <><Plus size={16} /> إضافة</>}
            </button>
            {isEditing && (
              <button type="button" className="button" style={{ background: "#e7ebf0", color: "var(--navy)" }} onClick={handleCancelEdit}>
                إلغاء
              </button>
            )}
          </div>
        </form>

        {message && (
          <div className={`sales-msg ${message.includes("خطأ") ? "err" : "ok"}`}>{message}</div>
        )}
      </div>

      <div className="sales-table-card">
        <div className="head">
          <h3>سجل المبيعات</h3>
          <span>{sales.length} عملية</span>
        </div>
        {sales.length === 0 ? (
          <div className="sales-empty"><Receipt size={34} /><div>لا توجد مبيعات مسجلة بعد</div></div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table>
              <thead>
                <tr>
                  <th>#</th><th>الصورة</th><th>الفئة</th><th>المنتج</th><th>التفاصيل</th>
                  <th>الكمية</th><th>السعر</th><th>الإجمالي</th><th>التاريخ</th><th></th>
                </tr>
              </thead>
              <tbody>
                {sales.map((s) => (
                  <tr key={s.id}>
                    <td>{s.id}</td>
                    <td>{s.image_url ? <img src={s.image_url} alt={s.product_name} className="sales-thumb" /> : <span className="dash">—</span>}</td>
                    <td>{categoryName(s.category)}</td>
                    <td style={{ fontWeight: 700, color: "var(--navy)" }}>{s.product_name}</td>
                    <td className="sales-details" title={s.details ?? ""}>{s.details ? s.details : <span className="dash">—</span>}</td>
                    <td>{s.quantity ?? 0}</td>
                    <td>{(s.price ?? 0).toLocaleString()} ج.م</td>
                    <td className="sales-total">{((s.quantity ?? 0) * (s.price ?? 0)).toLocaleString()} ج.م</td>
                    <td style={{ color: "var(--muted)" }}>{s.sale_date}</td>
                    <td style={{ display: "flex", gap: 6 }}>
                      <button className="sales-edit" onClick={() => handleEdit(s)} title="تعديل"><Pencil size={15} /></button>
                      <button className="sales-del" onClick={() => handleDelete(s)} title="حذف"><Trash2 size={15} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}