const STYLE_FONTS_URL =
  'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Outfit:wght@400;500;600;700&family=Playfair+Display:wght@600;700;800&family=Sora:wght@600;700;800&display=swap';

let loaded = false;

/**
 * Lazily injects secondary Google Fonts used only by non-default StyleStudio themes.
 */
export function loadStyleFonts() {
  if (loaded || typeof document === 'undefined') return;
  loaded = true;
  if (document.querySelector('link[data-style-fonts]')) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = STYLE_FONTS_URL;
  link.setAttribute('data-style-fonts', 'true');
  document.head.appendChild(link);
}
