import { PRODUCTS, finalPrice, type Product, type Season, type SetType } from './products';

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');

export interface SearchIntent { season?: Season; type?: SetType; maxPrice?: number; minPrice?: number; keywords: string[]; need?: string }

export function parseQuery(raw: string): SearchIntent {
  const q = norm(raw);
  const intent: SearchIntent = { keywords: [] };
  if (/spring|xuan/.test(q)) intent.season = 'Spring Warm';
  else if (/autumn|thu\b|mua thu/.test(q)) intent.season = 'Autumn Warm';
  else if (/summer|\bha\b|he\b|mua he/.test(q)) intent.season = 'Summer Cool';
  else if (/winter|dong\b|mua dong/.test(q)) intent.season = 'Winter Cool';
  if (/mini|dung thu|trial/.test(q)) { intent.type = 'Mini'; if (/dung thu/.test(q)) intent.need = 'Dùng thử'; }
  else if (/qua tang|gift|tang ban|sinh nhat/.test(q)) { intent.type = 'Quà tặng'; intent.need = 'Quà tặng'; }
  else if (/tieu chuan|standard/.test(q)) intent.type = 'Tiêu chuẩn';
  else if (/\bco\b|brush/.test(q)) intent.type = 'Dụng cụ';
  if (/daily|hang ngay|di hoc|di lam/.test(q)) intent.need = 'Daily';
  const m = q.match(/(duoi|<|toi da|max|khong qua)\s*(\d+(?:[.,]\d+)?)\s*(k|nghin|ngan|000|d)?/);
  if (m) { let n = parseFloat(m[2].replace(',', '.')); if (n < 10000) n *= 1000; intent.maxPrice = n; }
  const mn = q.match(/(tren|>|tu|it nhat|min|hon)\s*(\d+(?:[.,]\d+)?)\s*(k|nghin|ngan|000|d)?/);
  if (mn) { let n = parseFloat(mn[2].replace(',', '.')); if (n < 10000) n *= 1000; intent.minPrice = n; }
  const kw: [RegExp, string][] = [[/dang kem|kem\b/, 'kem'], [/bong/, 'bong'], [/\bli\b|li min|matte/, 'li'], [/tint/, 'tint'], [/long/, 'long'], [/duong/, 'duong']];
  for (const [re, k] of kw) if (re.test(q)) intent.keywords.push(k);
  return intent;
}

export function searchProducts(raw: string) {
  const intent = parseQuery(raw);
  const q = norm(raw).trim();
  const scored = PRODUCTS.map(p => {
    let score = 0;
    const text = norm(p.name + ' ' + p.components.map(c => c.name + ' ' + c.shade).join(' '));
    if (intent.season) score += p.season === intent.season ? 5 : -10;
    if (intent.type) score += p.type === intent.type ? 4 : -2;
    if (intent.need === 'Daily' && (p.type === 'Tiêu chuẩn' || p.type === 'Mini')) score += 2;
    if (intent.maxPrice !== undefined) score += finalPrice(p) <= intent.maxPrice ? 3 : -20;
    if (intent.minPrice !== undefined) score += finalPrice(p) >= intent.minPrice ? 3 : -20;
    for (const k of intent.keywords) if (text.includes(k)) score += 2;
    if (!intent.season && !intent.type && !intent.keywords.length && intent.maxPrice === undefined && intent.minPrice === undefined && q) {
      score += q.split(/\s+/).filter(w => w.length > 1 && text.includes(w)).length * 2;
    }
    if (p.type === 'Dụng cụ' && intent.type !== 'Dụng cụ') score -= 3;
    return { p, score };
  }).filter(x => x.score > 0).sort((a, b) => b.score - a.score || a.p.price - b.p.price);
  return { intent, results: scored.map(x => x.p) as Product[] };
}

export function describeIntent(i: SearchIntent) {
  const parts: string[] = [];
  if (i.season) parts.push(i.season);
  if (i.type) parts.push(i.type === 'Dụng cụ' ? 'Bộ cọ' : 'Set ' + i.type);
  if (i.need) parts.push(i.need);
  if (i.maxPrice) parts.push('≤ ' + i.maxPrice.toLocaleString('vi-VN') + 'đ (sau giảm)');
  if (i.minPrice) parts.push('≥ ' + i.minPrice.toLocaleString('vi-VN') + 'đ (sau giảm)');
  if (i.keywords.length) parts.push('ưu tiên: ' + i.keywords.join(', '));
  return parts;
}
