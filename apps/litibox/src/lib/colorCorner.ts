import type { Season } from './products';

export type Swatch = { name: string; hex: string };
export type Shade = { kind: 'Má' | 'Mắt' | 'Son'; product: string; shade: string; hex: string };
export type Layout = {
  set: 'Mini' | 'Tiêu chuẩn' | 'Quà tặng';
  productSlug: string;
  name: string;
  occasion: string;
  recipe: string;
  shades: Shade[];
};
export type SeasonGuide = {
  vi: string;
  skin: string;
  best: Swatch[];
  avoid: Swatch[];
  avoidNote: string;
  layouts: Layout[];
};

// Hex values are approximate, for illustration of each shade's tone.
export const COLOR_GUIDE: Record<Season, SeasonGuide> = {
  'Spring Warm': {
    vi: 'Xuân ấm',
    skin: 'Nền da ấm áp, tươi sáng và trong trẻo, độ tương phản vừa phải; dễ rạng rỡ và bừng sức sống khi bắt đúng các sắc ấm nhẹ nhàng.',
    best: [
      { name: 'Cam đào', hex: '#F9A178' }, { name: 'Cam nude', hex: '#E8A27C' }, { name: 'Đào ngọt ngào', hex: '#F7B5A0' },
      { name: 'Bưởi ngọt', hex: '#F58B6F' }, { name: 'Hồng đào tươi', hex: '#F89A9A' }, { name: 'Hồng san hô', hex: '#F47C6E' },
    ],
    avoid: [{ name: 'Xám khói trầm', hex: '#6E6A70' }, { name: 'Nâu đất đậm', hex: '#5A3A28' }, { name: 'Tím lạnh', hex: '#6B4C9A' }],
    avoidNote: 'Dễ làm da bị xỉn và kém tươi.',
    layouts: [
      { set: 'Mini', productSlug: 'mini-spring-warm', name: 'Fresh Peach Daily', occasion: 'Đi học / hằng ngày',
        recipe: 'Tán má hồng kem tạo hiệu ứng ửng đào căng bóng, nhấn nhẹ phấn mắt và kết thúc bằng son kem bóng lụa.',
        shades: [
          { kind: 'Má', product: 'Jill Leen Má hồng dạng kem', shade: '110 Half-Baked Peach', hex: '#F4A88A' },
          { kind: 'Mắt', product: 'Jill Leen Bảng mắt 9 ô', shade: 'CC03 Đào Ngọt Ngào', hex: '#E9A88E' },
          { kind: 'Son', product: 'Mooekiss Son Kem Bóng Lụa', shade: 'S01 Soda Đào', hex: '#F28C7C' },
        ] },
      { set: 'Tiêu chuẩn', productSlug: 'tieu-chuan-spring-warm', name: 'Sweet Grapefruit Glow', occasion: 'Đi làm / dạo phố',
        recipe: 'Phủ phấn má hồng đào kết hợp bảng mắt tông bưởi, đánh lòng môi son tint để giữ nét trong trẻo.',
        shades: [
          { kind: 'Má', product: 'Mooekiss Phấn má đơn sắc', shade: '03 Hồng đào', hex: '#F2A096' },
          { kind: 'Mắt', product: 'Jill Leen Bảng mắt 9 ô', shade: 'CC05 Bưởi Ngọt', hex: '#EF8E73' },
          { kind: 'Son', product: 'Mooekiss Son Tint Tinh Chất Hai Tác Dụng', shade: 'D08 Trà Vải Ngọt', hex: '#E8737A' },
        ] },
      { set: 'Quà tặng', productSlug: 'qua-tang-spring-warm', name: 'Juicy Coral Party', occasion: 'Hẹn hò / tiệc nhẹ',
        recipe: 'Tạo nền má căng mọng với má hồng serum, phủ bảng mắt hồng mịn và thoa son tint hồng cam bắt sáng tự nhiên.',
        shades: [
          { kind: 'Má', product: 'Judydoll Liquid Blush Serum', shade: '03 Salmon', hex: '#F48A72' },
          { kind: 'Mắt', product: 'Veecci Bảng mắt 6 ô', shade: 'S04 Phấn hồng bông mịn mờ', hex: '#EDB3AE' },
          { kind: 'Son', product: 'Carslan Son Tint', shade: 'G112 Hồng cam', hex: '#F2715E' },
        ] },
    ],
  },
  'Autumn Warm': {
    vi: 'Thu ấm',
    skin: 'Nền da ấm áp có chiều sâu, thiên về sắc trầm ấm, mộc mạc và hài hòa tự nhiên.',
    best: [
      { name: 'Hạnh nhân', hex: '#C08A64' }, { name: 'Latte đậu phộng', hex: '#B98B67' }, { name: 'Hồng nâu đất', hex: '#A8635A' },
      { name: 'Hồng trà', hex: '#C27B72' }, { name: 'Rosewood', hex: '#9E5452' }, { name: 'Nâu latte cacao', hex: '#8A5A44' },
      { name: 'Đỏ đất', hex: '#9B3F2E' },
    ],
    avoid: [{ name: 'Pastel quá nhạt', hex: '#F3DDE6' }, { name: 'Hồng tím lạnh', hex: '#C77DB0' }],
    avoidNote: 'Dễ khiến gương mặt trông nhợt nhạt, thiếu sức sống.',
    layouts: [
      { set: 'Mini', productSlug: 'mini-autumn-warm', name: 'Earth Almond Daily', occasion: 'Đi học / tự nhiên',
        recipe: 'Phủ nhẹ phấn mắt tông nâu đất, tán má hồng dọc xương gò má và thoa son bùn lì mịn.',
        shades: [
          { kind: 'Mắt', product: 'Veecci Bảng phấn mắt 4 ô', shade: 'D01 Earth Palette', hex: '#9C7055' },
          { kind: 'Má', product: 'Jill Leen Phấn má', shade: '22 Fig', hex: '#B0675E' },
          { kind: 'Son', product: 'Mooekiss Son bùn lì mịn', shade: 'V08 Hạnh nhân rượu nếp', hex: '#A8574A' },
        ] },
      { set: 'Tiêu chuẩn', productSlug: 'tieu-chuan-autumn-warm', name: 'Soft Latte Office', occasion: 'Công sở thanh lịch',
        recipe: 'Nhấn chiều sâu hốc mắt, phớt má hồng trà và đánh son bùn lì mịn tông latte mềm mịn.',
        shades: [
          { kind: 'Mắt', product: 'Jill Leen Bảng mắt 9 ô', shade: 'CC01 Hạt Phỉ Cacao', hex: '#7C5442' },
          { kind: 'Má', product: 'Mooekiss Phấn má', shade: '02 Hồng trà', hex: '#C47E72' },
          { kind: 'Son', product: 'Mooekiss Son bùn lì mịn', shade: 'V19 Latte Đậu phộng', hex: '#B07A62' },
        ] },
      { set: 'Quà tặng', productSlug: 'qua-tang-autumn-warm', name: 'Warm Rosewood Evening', occasion: 'Gặp gỡ / cuối tuần',
        recipe: 'Kết hợp bảng mắt cacao cùng má hồng trà, hoàn thiện đôi môi căng bóng trầm ấm với son dưỡng có màu.',
        shades: [
          { kind: 'Mắt', product: 'Jill Leen Bảng mắt 9 ô', shade: 'CC01 Hạt Phỉ Cacao', hex: '#7C5442' },
          { kind: 'Má', product: 'Mooekiss Phấn má', shade: '02 Hồng trà', hex: '#C47E72' },
          { kind: 'Son', product: 'Judydoll Stay Shine', shade: '105 Đỏ đất, Đỏ trà', hex: '#94392C' },
        ] },
    ],
  },
  'Summer Cool': {
    vi: 'Hè lạnh',
    skin: 'Nền da lạnh dịu nhẹ, độ tương phản mềm mại, hợp với những sắc độ thanh thoát, nhẹ khói và trong trẻo.',
    best: [
      { name: 'Hồng sữa pastel', hex: '#F6CAD3' }, { name: 'Hồng lạnh', hex: '#E78FAE' }, { name: 'Hồng đào khói dịu', hex: '#DDA0A4' },
      { name: 'Ổi hồng', hex: '#EE8296' }, { name: 'Dưa hấu', hex: '#F16A7B' }, { name: 'Hồng xám bông mịn', hex: '#C9A5AE' },
    ],
    avoid: [{ name: 'Cam cháy', hex: '#D2601A' }, { name: 'Cam rực gắt', hex: '#FF6A13' }, { name: 'Nâu sẫm đậm', hex: '#4A2C22' }],
    avoidNote: 'Dễ lấn át nét dịu nhẹ của làn da.',
    layouts: [
      { set: 'Mini', productSlug: 'mini-summer-cool', name: 'Rose Mist Daily', occasion: 'Đi học / trong trẻo',
        recipe: 'Tán bảng mắt khói hoa hồng, dặm má hồng lỏng và phủ son bóng hồng lạnh nhẹ nhàng.',
        shades: [
          { kind: 'Mắt', product: 'Veecci Bảng mắt Mini 10 ô', shade: 'S01 Bột khói hoa hồng', hex: '#C9A0A8' },
          { kind: 'Má', product: 'Mooekiss Má hồng lỏng mờ', shade: '01 Quả vả – Hồng đất', hex: '#B9767C' },
          { kind: 'Son', product: 'Carslan Son bóng minisize', shade: 'G102 Hồng lạnh', hex: '#E37C9E' },
        ] },
      { set: 'Tiêu chuẩn', productSlug: 'tieu-chuan-summer-cool', name: 'Milky Foam Soft', occasion: 'Hằng ngày / thanh thoát',
        recipe: 'Dặm má hồng kem tạo độ ửng hồng sữa tự nhiên, phủ bảng mắt hồng xám và thoa son bùn lì mịn.',
        shades: [
          { kind: 'Má', product: 'Jill Leen Má hồng dạng kem', shade: '101 Milky Foam', hex: '#F3B8C4' },
          { kind: 'Mắt', product: 'Veecci Bảng mắt 6 ô', shade: 'S01 Hồng xám bông mịn', hex: '#C9A5AE' },
          { kind: 'Son', product: 'Mooekiss Son bùn lì mịn', shade: 'V13 Sữa muối', hex: '#D98A98' },
        ] },
      { set: 'Quà tặng', productSlug: 'qua-tang-summer-cool', name: 'Guava Glossy Date', occasion: 'Nữ tính / dự tiệc nhẹ',
        recipe: 'Phối bảng mắt hồng xám với má hồng lỏng, sau đó phủ son tint bóng giúp gương mặt sáng bừng mà vẫn mềm mại.',
        shades: [
          { kind: 'Mắt', product: 'Veecci Bảng mắt 6 ô', shade: 'S01 Hồng xám bông mịn', hex: '#C9A5AE' },
          { kind: 'Má', product: 'Mooekiss Má hồng lỏng', shade: '01 Quả vả', hex: '#C4728A' },
          { kind: 'Son', product: 'Judydoll Son Tint Bóng', shade: 'N03 Ổi hồng', hex: '#EC7A90' },
        ] },
    ],
  },
  'Winter Cool': {
    vi: 'Đông lạnh',
    skin: 'Nền da lạnh sắc nét, độ tương phản rõ ràng giữa tóc, mắt và nền da, hợp với những gam màu đậm đà, dứt khoát.',
    best: [
      { name: 'Đỏ thắm', hex: '#C1121F' }, { name: 'Đỏ lạnh', hex: '#B3123E' }, { name: 'Đỏ rượu vang', hex: '#7B1E35' },
      { name: 'Plum', hex: '#6B2D5C' }, { name: 'Tông mận', hex: '#7E2A4F' }, { name: 'Quả mọng', hex: '#8E1F5A' },
      { name: 'Socola đậm', hex: '#4B2A26' },
    ],
    avoid: [{ name: 'Nude nhạt bợt', hex: '#E8CFC0' }, { name: 'Cam sữa quá nhẹ', hex: '#F5C7A5' }],
    avoidNote: 'Dễ làm gương mặt kém nổi bật.',
    layouts: [
      { set: 'Mini', productSlug: 'mini-winter-cool', name: 'Plum Velvet Daily', occasion: 'Đi học / sắc nét',
        recipe: 'Tán gọn bảng mắt khói hoa hồng, phớt má hồng plum và đánh lòng môi son đỏ thẫm để giữ nét sang trọng.',
        shades: [
          { kind: 'Mắt', product: 'Veecci Bảng mắt Mini 10 ô', shade: 'S01 Bột khói hoa hồng', hex: '#C9A0A8' },
          { kind: 'Má', product: 'Jill Leen Phấn má', shade: '18 Plum', hex: '#9A4A6A' },
          { kind: 'Son', product: 'Mooekiss Son bùn lì mịn', shade: 'V14 Đỏ thẫm', hex: '#8E1B2B' },
        ] },
      { set: 'Tiêu chuẩn', productSlug: 'tieu-chuan-winter-cool', name: 'Berry Contrast Chic', occasion: 'Đi làm / cá tính',
        recipe: 'Nhấn mắt bằng bảng socola quả mọng, tán má hồng mun và thoa son tint tôn độ tương phản.',
        shades: [
          { kind: 'Mắt', product: 'Jill Leen Bảng mắt 9 ô', shade: 'CC02 Socola Trắng Quả Mọng', hex: '#6E3A40' },
          { kind: 'Má', product: 'Mooekiss Phấn má', shade: '09 Hồng mun', hex: '#B04A6E' },
          { kind: 'Son', product: 'Mooekiss Son Tint Hai Tác Dụng', shade: 'D07', hex: '#A0263E' },
        ] },
      { set: 'Quà tặng', productSlug: 'qua-tang-winter-cool', name: 'Wine Statement Night', occasion: 'Tiệc tối / sự kiện',
        recipe: 'Giữ nền mắt sắc sảo, nhấn má hồng mun và tô full môi son tint đỏ rượu vang.',
        shades: [
          { kind: 'Mắt', product: 'Jill Leen Bảng mắt 9 ô', shade: 'CC02 Socola Trắng Quả Mọng', hex: '#6E3A40' },
          { kind: 'Má', product: 'Mooekiss Phấn má', shade: '09 Hồng mun', hex: '#B04A6E' },
          { kind: 'Son', product: 'Carslan Son Tint', shade: 'G107 Đỏ rượu vang', hex: '#7B1E35' },
        ] },
    ],
  },
};
