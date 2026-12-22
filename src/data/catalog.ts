import type { Category, Product } from "../types/product";

export const categories: Category[] = [
  { id: "1", name: "بورتريه", slug: "portraits", description: "صور وتصميمات شخصية وهدايا مميزة", image: "/categories/portrait.jpg" },
  { id: "2", name: "دروع", slug: "shields", description: "دروع تكريم وتقدير للمناسبات", image: "/categories/shield.jpg" },
  { id: "3", name: "مج حراري", slug: "thermal-mugs", description: "مجّات بتصميمات وصور حسب الطلب", image: "/categories/mug.jpg" },
  { id: "4", name: "كروت فرح", slug: "wedding-cards", description: "دعوات أفراح وتصميمات مناسبات", image: "/categories/wedding.jpg" },
  { id: "5", name: "مرايات سحرية", slug: "magic-mirrors", description: "مرايات بهدايا وتصميمات مميزة", image: "/categories/mirror.jpg" },
  { id: "6", name: "براويز إزاز", slug: "glass-frames", description: "براويز زجاج للصور والهدايا", image: "/categories/frame.jpg" },
  { id: "7", name: "انسيال وسلاسل", slug: "bracelets-necklaces", description: "إكسسوارات وهدايا متنوعة", image: "/categories/bracelet.jpg" }
];

export const products: Product[] = [
  { id: "p1", sku: "HK-001", name: "مج حراري بتصميم مميز", slug: "custom-mug", categorySlug: "thermal-mugs", description: "مج حراري قابل للتخصيص بصورة أو تصميم من اختيارك.", price: 0, images: ["/products/mug.jpg"], available: true, featured: true },
  { id: "p2", sku: "HK-002", name: "مج بصورة شخصية", slug: "photo-mug", categorySlug: "thermal-mugs", description: "مج بصورة شخصية، مناسب للهدايا والمناسبات.", price: 0, images: ["/products/mug.jpg"], available: true, featured: true },
  { id: "p3", sku: "HK-003", name: "برواز صورة زجاج", slug: "glass-photo-frame", categorySlug: "glass-frames", description: "برواز زجاج بتصميم أنيق لحفظ أجمل الصور.", price: 0, images: ["/products/frame.jpg"], available: true, featured: false },
  { id: "p4", sku: "HK-004", name: "كارت دعوة زفاف", slug: "wedding-invitation", categorySlug: "wedding-cards", description: "تصميم دعوة زفاف أنيق قابل للتخصيص.", price: 0, images: ["/products/wedding.jpg"], available: true, featured: false },
  
  // المنتج الجديد (كارت الفرح)
  { id: "p5", sku: "HK-005", name: "كارت فرح مخصص", slug: "custom-wedding-card", categorySlug: "wedding-cards", description: "كارت فرح مطبوع بأجود الخامات وبتصميم حسب طلبك.", price: 150, images: ["/products/22cc562b-8225-471c-b738-1ebb6b213099.jpg"], available: true, featured: true }
];