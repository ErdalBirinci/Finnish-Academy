// Dosya yolu yardimcisi. Uygulama kok altinda da (Vite base "/"),
// GitHub Pages alt dizininde de ("/Finnish-Academy/") dogru yolu uretir.

export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || '/'
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`
}
