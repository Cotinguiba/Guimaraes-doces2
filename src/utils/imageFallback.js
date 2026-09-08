/**
 /**
 * Utilidade para tratamento de fallback de imagens no Guimarães Doces.
 * Garante que quando acessado fora da rede local ou quando um link de imagem (ex: Unsplash) estiver indisponível/bloqueado,
 * a aplicação exiba um gráfico SVG 3D elegante de doce ao invés de quebrar a interface.
 */

export const DEFAULT_FALLBACK_IMAGE = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><defs><linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23fff5f7"/><stop offset="100%" stop-color="%23fce7f3"/></linearGradient><linearGradient id="g2" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23ec4899"/><stop offset="100%" stop-color="%23be185d"/></linearGradient><linearGradient id="g3" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="%23f59e0b"/><stop offset="100%" stop-color="%23b45309"/></linearGradient></defs><rect width="400" height="300" fill="url(%23g1)"/><g transform="translate(100,50)"><circle cx="100" cy="90" r="75" fill="url(%23g2)" opacity="0.9"/><path d="M 40 140 Q 100 120 160 140 L 150 180 Q 100 195 50 180 Z" fill="url(%23g3)"/><circle cx="100" cy="45" r="16" fill="%239333ea"/><circle cx="94" cy="40" r="5" fill="%23ffffff" opacity="0.8"/><text x="100" y="215" font-family="sans-serif" font-weight="bold" font-size="16" fill="%23451a03" text-anchor="middle">Guimarães Doces</text></g></svg>`;

export const handleImageError = (e, customFallback = DEFAULT_FALLBACK_IMAGE) => {
  if (e.target.src !== customFallback) {
    e.target.onerror = null; // Previne loop infinito
    e.target.src = customFallback;
  }
};
