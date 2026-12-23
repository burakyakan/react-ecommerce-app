function slugify(value) {
  return String(value ?? '')
    .toLowerCase()
    .trim()
    .replace(/İ/g, 'I')
    .replace(/ı/g, 'i')
    .replace(/Ğ/g, 'G')
    .replace(/ğ/g, 'g')
    .replace(/Ü/g, 'U')
    .replace(/ü/g, 'u')
    .replace(/Ş/g, 'S')
    .replace(/ş/g, 's')
    .replace(/Ö/g, 'O')
    .replace(/ö/g, 'o')
    .replace(/Ç/g, 'C')
    .replace(/ç/g, 'c')
    .replace(/\s+/g, '-');
}

export default function productPath(product) {
  return `/urun/${slugify(product.category)}/${slugify(product.brand)}/${slugify(product.title)}/${product.id}`;
}
