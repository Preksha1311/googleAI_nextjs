/**
 * Strict HTML sanitizer for WordPress / WooCommerce rich-text fields
 * rendered via dangerouslySetInnerHTML.
 *
 * Removes active/embedded tags (<script>, <iframe>, <object>, <embed>, <style>,
 * <form>, <input>, <textarea>, <select>, <button>, <svg>, <math>, <base>, <meta>, <link>),
 * inline event handlers (on*=), inline style attributes, and unsafe URL schemes
 * (javascript:, vbscript:, data:).
 */
export function sanitizeCmsHtml(rawHtml: string | undefined | null): string {
  if (!rawHtml) return "";

  let html = String(rawHtml);

  // 1. Remove dangerous paired tags and their inner contents
  html = html.replace(
    /<\s*(script|style|iframe|object|embed|svg|math|form|noscript|template)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi,
    ""
  );

  // 2. Remove dangerous standalone/unclosed tags
  html = html.replace(
    /<\s*\/?\s*(script|style|iframe|object|embed|svg|math|form|input|textarea|select|button|base|meta|link|applet|frame|frameset)[^>]*>/gi,
    ""
  );

  // 3. Remove inline event handlers (onClick, onerror, onload, etc.)
  html = html.replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");

  // 4. Remove inline style attributes to avoid CSS injection / UI clobbering
  html = html.replace(/\s+style\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");

  // 5. Neutralize javascript:, vbscript:, and data: schemes in href / src / xlink:href
  html = html.replace(
    /\s+(href|src|xlink:href)\s*=\s*(?:"\s*(?:javascript|vbscript|data):[^"]*"|'\s*(?:javascript|vbscript|data):[^']*'|(?:javascript|vbscript|data):[^\s>]+)/gi,
    ' $1="#"'
  );

  return html;
}
