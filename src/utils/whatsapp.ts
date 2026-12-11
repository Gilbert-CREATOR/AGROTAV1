import { COMPANY } from "@/data/company";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY.whatsappInternational}?text=${encodeURIComponent(message)}`;
}

export function buildProductInquiryUrl(
  productName: string,
  presentation: string,
): string {
  return buildWhatsAppUrl(
    `Hola AGROTAV, me interesa recibir información sobre este producto:

Producto: ${productName}
Presentación: ${presentation || "Deseo conocer las presentaciones disponibles."}

¿Podrían confirmarme su disponibilidad y ofrecerme orientación?`,
  );
}