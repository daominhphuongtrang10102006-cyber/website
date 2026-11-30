export type Season = 'Spring Warm' | 'Autumn Warm' | 'Summer Cool' | 'Winter Cool';
export type SetType = 'Mini' | 'Tiêu chuẩn' | 'Quà tặng' | 'Dụng cụ';

export const SEASONS: Season[] = ['Spring Warm', 'Autumn Warm', 'Summer Cool', 'Winter Cool'];
export const SET_TYPES: SetType[] = ['Mini', 'Tiêu chuẩn', 'Quà tặng'];

export const FREESHIP_THRESHOLD = 340000;
export const SHIPPING_FEE = 30000;

export interface Component {
  kind: 'Son' | 'Má hồng' | 'Phấn mắt' | 'Dụng cụ';
  name: string;
  shade: string;
}

export interface Product {
  id: string;
  slug: string;
  type: SetType;
  season?: Season;
  name: string;
  price: number;
  voucher: number;
  components: Component[];
  bestSeller?: boolean;
}

export const finalPrice = (p: Product) => p.price - p.voucher;

export const SEASON_INFO: Record<Season, {
  vi: string; slug: string; tagline: string; swatches: string[]; best: string; avoid: string; tips: string;
}> = {
  'Spring Warm': {
    vi: 'Xuân ấm', slug: 'spring', tagline: 'Tươi tắn, rạng rỡ như nắng sớm',
    swatches: ['#F8B49A', '#FBD3A5', '#F48E8E', '#FFE29A', '#9ED9A0'],
    best: 'Hồng đào, cam san hô, vàng mơ, xanh lá non, be sáng',
    avoid: 'Đen tuyền, xám lạnh, tím than, đỏ rượu đậm',
    tips: 'Ưu tiên chất son bóng/tint trong, má hồng dạng kem tông đào, phấn mắt nâu cam ánh nhũ vàng nhẹ.',
  },
  'Autumn Warm': {
    vi: 'Thu ấm', slug: 'autumn', tagline: 'Trầm ấm, sang trọng như lá thu',
    swatches: ['#B5653F', '#C98B5A', '#8C4A3A', '#D9A86C', '#7A7A3A'],
    best: 'Nâu đất, đỏ gạch, cam cháy, vàng mù tạt, xanh rêu',
    avoid: 'Hồng neon, xanh băng, trắng tinh, bạc lạnh',
    tips: 'Son lì tông nâu đỏ/latte, má hồng trà hoặc sung chín, phấn mắt nâu cacao hạt dẻ.',
  },
  'Summer Cool': {
    vi: 'Hạ mát', slug: 'summer', tagline: 'Dịu dàng, thanh lịch như sương sớm',
    swatches: ['#E8A3B8', '#C9B6D9', '#A9C6E8', '#F2C4CE', '#B8B8C8'],
    best: 'Hồng phấn, hồng lạnh, tím lavender, xanh baby, xám khói',
    avoid: 'Cam chói, vàng nghệ, nâu đất đậm, đen gắt',
    tips: 'Son hồng sữa/hồng lạnh, má hồng sữa hoặc quả vả, phấn mắt hồng xám khói nhẹ nhàng.',
  },
  'Winter Cool': {
    vi: 'Đông lạnh', slug: 'winter', tagline: 'Sắc nét, cuốn hút như đêm đông',
    swatches: ['#9B1B3A', '#5B2A6E', '#1F3A68', '#E0E0EA', '#2B2B2B'],
    best: 'Đỏ rượu vang, mận, xanh hoàng gia, trắng tinh, đen',
    avoid: 'Cam đào, be vàng, nâu cam, pastel ấm',
    tips: 'Son đỏ thẫm/rượu vang, má hồng mận hoặc hồng mun, phấn mắt socola tông lạnh.',
  },
};

const c = (kind: Component['kind'], name: string, shade: string): Component => ({ kind, name, shade });

export const PRODUCTS: Product[] = [
  { id: 'p1', slug: 'mini-spring-warm', type: 'Mini', season: 'Spring Warm', name: 'Set Mini · Spring Warm', price: 259000, voucher: 10000, components: [
    c('Son', 'Mooekiss Son Kem Bóng Lụa 2g', 'S01 Soda Đào'), c('Má hồng', 'Jill Leen Má hồng dạng kem', '110 (Half-Baked Peach)'), c('Phấn mắt', 'Jill Leen Bảng phấn mắt 9 ô 9g', 'CC03 Đào Ngọt Ngào')] },
  { id: 'p2', slug: 'mini-autumn-warm', type: 'Mini', season: 'Autumn Warm', name: 'Set Mini · Autumn Warm', price: 269000, voucher: 10000, components: [
    c('Son', 'Mooekiss Son bùn lì mịn 2g', 'V08 - Hạnh nhân rượu nếp'), c('Má hồng', 'Jill Leen Phấn Má Hồng Đơn Sắc', '22 Fig'), c('Phấn mắt', 'Veecci Bảng Phấn Mắt 4 Ô 4.6g', 'D01 - Earth Palette')] },
  { id: 'p3', slug: 'mini-summer-cool', type: 'Mini', season: 'Summer Cool', name: 'Set Mini · Summer Cool', price: 239000, voucher: 10000, components: [
    c('Son', 'Carslan Son bóng minisize 1g', 'G102 - Hồng lạnh'), c('Má hồng', 'Mooekiss Má hồng lỏng mờ 6.5g', '01 Quả vả - Hồng đất'), c('Phấn mắt', 'Veecci Bảng Phấn Mắt Mini 10 Ô 4.2g', 'S01 - Bột khói hoa hồng')] },
  { id: 'p4', slug: 'mini-winter-cool', type: 'Mini', season: 'Winter Cool', name: 'Set Mini · Winter Cool', price: 259000, voucher: 10000, components: [
    c('Son', 'Mooekiss Son bùn lì mịn 2g', 'V14 - Đỏ thẫm'), c('Má hồng', 'Jill Leen Phấn Má Hồng Đơn Sắc', '18 Plum'), c('Phấn mắt', 'Veecci Bảng Phấn Mắt Mini 10 Ô 4.2g', 'S01 - Bột khói hoa hồng')] },
  { id: 'p5', slug: 'tieu-chuan-spring-warm', type: 'Tiêu chuẩn', season: 'Spring Warm', name: 'Set Tiêu chuẩn · Spring Warm', price: 359000, voucher: 15000, bestSeller: true, components: [
    c('Son', 'Mooekiss Son Tint Tinh Chất Hai Tác Dụng 3ml+3ml', 'D08 Trà Vải Ngọt'), c('Má hồng', 'Mooekiss Phấn má đơn sắc Lãng Mạn Đa Sắc 5g', '03 Hồng đào'), c('Phấn mắt', 'Jill Leen Bảng phấn mắt 9 ô 9g', 'CC05 Bưởi Ngọt')] },
  { id: 'p6', slug: 'tieu-chuan-autumn-warm', type: 'Tiêu chuẩn', season: 'Autumn Warm', name: 'Set Tiêu chuẩn · Autumn Warm', price: 359000, voucher: 15000, bestSeller: true, components: [
    c('Son', 'Mooekiss Son bùn lì mịn 2g', 'V19 - Latte Đậu phộng'), c('Má hồng', 'Mooekiss Phấn má đơn sắc Lãng Mạn Đa Sắc 5g', '02 Hồng trà'), c('Phấn mắt', 'Jill Leen Bảng phấn mắt 9 ô 9g', 'CC01 Hạt Phỉ Cacao')] },
  { id: 'p7', slug: 'tieu-chuan-summer-cool', type: 'Tiêu chuẩn', season: 'Summer Cool', name: 'Set Tiêu chuẩn · Summer Cool', price: 359000, voucher: 15000, bestSeller: true, components: [
    c('Son', 'Mooekiss Son bùn lì mịn 2g', 'V13 Sữa muối'), c('Má hồng', 'Jill Leen Má hồng dạng kem', '101 (Milky Foam)'), c('Phấn mắt', 'Veecci Bảng phấn mắt 6 ô 8g', 'S01 Hồng xám bông mịn')] },
  { id: 'p8', slug: 'tieu-chuan-winter-cool', type: 'Tiêu chuẩn', season: 'Winter Cool', name: 'Set Tiêu chuẩn · Winter Cool', price: 359000, voucher: 15000, bestSeller: true, components: [
    c('Son', 'Mooekiss Son Tint Tinh Chất Hai Tác Dụng 3ml+3ml', 'D07'), c('Má hồng', 'Mooekiss Phấn má đơn sắc Lãng Mạn Đa Sắc 5g', '09 Hồng mun'), c('Phấn mắt', 'Jill Leen Bảng phấn mắt 9 ô 9g', 'CC02 Socola Trắng Quả Mọng')] },
  { id: 'p9', slug: 'qua-tang-spring-warm', type: 'Quà tặng', season: 'Spring Warm', name: 'Set Quà tặng · Spring Warm', price: 559000, voucher: 35000, components: [
    c('Son', 'Carslan Son Tint Cấp Ẩm Căng Mọng 4.5g', 'G112 - Hồng cam'), c('Má hồng', 'Judydoll Má hồng dạng kem Liquid Blush Serum', '03 Salmon'), c('Phấn mắt', 'Veecci Bảng phấn mắt 6 ô 8g', 'S04 Phấn hồng bông mịn mờ')] },
  { id: 'p10', slug: 'qua-tang-autumn-warm', type: 'Quà tặng', season: 'Autumn Warm', name: 'Set Quà tặng · Autumn Warm', price: 539000, voucher: 35000, components: [
    c('Son', 'Judydoll Son Dưỡng Có Màu Stay Shine Lipstick 3g', '105 Đỏ đất, Đỏ trà'), c('Má hồng', 'Mooekiss Phấn má đơn sắc Lãng Mạn Đa Sắc 5g', '02 Hồng trà'), c('Phấn mắt', 'Jill Leen Bảng phấn mắt 9 ô 9g', 'CC01 Hạt Phỉ Cacao')] },
  { id: 'p11', slug: 'qua-tang-summer-cool', type: 'Quà tặng', season: 'Summer Cool', name: 'Set Quà tặng · Summer Cool', price: 519000, voucher: 35000, components: [
    c('Son', 'Judydoll Son Tint Bóng Iced Tea Watery Lip Gloss 2.4g', 'N03 Ổi hồng'), c('Má hồng', 'Mooekiss Má hồng lỏng mờ / lì mịn 6.5g', '01 Quả vả'), c('Phấn mắt', 'Veecci Bảng phấn mắt 6 ô 8g', 'S01 Hồng xám bông mịn')] },
  { id: 'p12', slug: 'qua-tang-winter-cool', type: 'Quà tặng', season: 'Winter Cool', name: 'Set Quà tặng · Winter Cool', price: 509000, voucher: 35000, components: [
    c('Son', 'Carslan Son Tint Cấp Ẩm Căng Mọng 4.5g', 'G107 - Đỏ rượu vang'), c('Má hồng', 'Mooekiss Phấn má đơn sắc Lãng Mạn Đa Sắc 5g', '09 Hồng mun'), c('Phấn mắt', 'Jill Leen Bảng phấn mắt 9 ô 9g', 'CC02 Socola Trắng Quả Mọng')] },
  { id: 'p13', slug: 'bo-co-13-mon', type: 'Dụng cụ', name: 'Bộ cọ trang điểm 13 món', price: 29000, voucher: 0, components: [
    c('Dụng cụ', 'Bộ cọ trang điểm cá nhân 13 món', 'Mua kèm Set Mini · đã tặng sẵn trong Set Tiêu chuẩn & Quà tặng')] },
];

export const BRUSH_ID = 'p13';
export const getProduct = (id: string) => PRODUCTS.find(p => p.id === id);
export const getBySlug = (slug: string) => PRODUCTS.find(p => p.slug === slug);
export const includesBrush = (p: Product) => p.type === 'Tiêu chuẩn' || p.type === 'Quà tặng';

export const vnd = (n: number) => n.toLocaleString('vi-VN') + 'đ';
export const pct = (p: Product) => Math.round((p.voucher / p.price) * 100);

export interface LineItem { productId: string; qty: number }

export function priceCart(items: LineItem[]) {
  let subtotal = 0, discount = 0;
  for (const i of items) {
    const p = getProduct(i.productId);
    if (!p) continue;
    subtotal += p.price * i.qty;
    discount += p.voucher * i.qty; // một voucher gói / set, không cộng dồn
  }
  const afterDiscount = subtotal - discount;
  const freeship = afterDiscount >= FREESHIP_THRESHOLD;
  const shippingFee = items.length === 0 || freeship ? 0 : SHIPPING_FEE;
  return { subtotal, discount, afterDiscount, freeship, shippingFee, total: afterDiscount + shippingFee, missing: Math.max(0, FREESHIP_THRESHOLD - afterDiscount) };
}
