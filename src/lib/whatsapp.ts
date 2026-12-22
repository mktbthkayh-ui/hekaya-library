const WHATSAPP_NUMBER = "201080880127";

export function getProductWhatsAppUrl(product: {
  name: string;
  sku: string;
  price: number;
}) {
  const priceText = product.price > 0
    ? `${product.price.toLocaleString("ar-EG")} جنيه مصري`
    : "يرجى تأكيد السعر";
  const message = [
    "السلام عليكم، مكتبة حكايه.",
    "أنا مهتم بالمنتج التالي:",
    `اسم المنتج: ${product.name}`,
    `السعر المعروض: ${priceText}`,
    "هل المنتج متاح؟"
  ].join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}