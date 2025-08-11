import type { Product } from "@shared/schema";
import type { Language } from "./translations";

export function getLocalizedProduct(product: Product, language: Language) {
  return {
    ...product,
    name: language === 'zh' && product.nameZh && product.nameZh.trim() !== '' ? product.nameZh : product.name,
    description: language === 'zh' && product.descriptionZh && product.descriptionZh.trim() !== '' ? product.descriptionZh : product.description,
    category: language === 'zh' && product.categoryZh && product.categoryZh.trim() !== '' ? product.categoryZh : product.category,
  };
}

export function getLocalizedProducts(products: Product[], language: Language) {
  return products.map(product => getLocalizedProduct(product, language));
}