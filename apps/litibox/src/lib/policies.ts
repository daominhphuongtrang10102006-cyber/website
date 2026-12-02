import { SITE_IMAGES } from './siteImages';

export const CONTACT = {
  phone: '0374108645',
  email: 'litibox123@gmail.com',
  hours: '7:00 – 22:00 hằng ngày',
  tiktok: 'https://www.tiktok.com/@litibox123',
  facebook: 'https://www.facebook.com/share/1EMj847PfH/',
};

/** Icon names are mapped to lucide icons in the policy page. */
export type IconName =
  | 'info' | 'cart' | 'wallet' | 'refresh' | 'lock' | 'file' | 'handshake'
  | 'sparkles' | 'box' | 'gift' | 'palette' | 'truck' | 'shield'
  | 'banknote' | 'bank' | 'alert' | 'packageX' | 'packageMinus' | 'user' | 'tag' | 'copyright'
  | 'database' | 'target' | 'eye' | 'megaphone' | 'building' | 'school' | 'phone' | 'mail';

export type Block =
  | { type: 'p'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'cards'; cols?: 2 | 3 | 4; items: { icon?: IconName; title: string; text?: string; bullets?: string[] }[] }
  | { type: 'steps'; items: { title: string; text: string }[] }
  | { type: 'flow'; label?: string; items: string[] }
  | { type: 'table'; caption?: string; head: [string, string]; rows: [string, string][]; foot?: string }
  | { type: 'note'; tone?: 'info' | 'warn'; title: string; bullets: string[] }
  | { type: 'features'; heading: string; items: { icon: IconName; title: string; text: string }[] }
  | { type: 'contact'; title: string; text: string }
  | { type: 'image'; src: string; alt: string; caption?: string; side?: string };

export type Policy = {
  slug: string;
  label: string;
  title: string;
  icon: IconName;
  summary: string;
  intro?: string;
  /** Wide banner shown above the page title. */
  cover?: string;
  blocks: Block[];
};

const HOTLINE_NOTE = `Hotline ${CONTACT.phone} · Email ${CONTACT.email} · ${CONTACT.hours}`;

export const POLICIES: Policy[] = [
  {
    slug: 'gioi-thieu',
    label: 'Về Litibox',
    title: 'Về Litibox',
    icon: 'info',
    cover: SITE_IMAGES.aboutCover,
    summary: 'Chọn đúng tông màu, makeup nhẹ nhàng mỗi ngày.',
    intro: 'Chọn đúng tông màu, makeup nhẹ nhàng mỗi ngày.',
    blocks: [
      { type: 'image', src: SITE_IMAGES.about1, alt: 'Swatch son và má theo 4 mùa Personal Color',
        side: 'Litibox ra đời để giải bài toán quen thuộc của người yêu làm đẹp: đứng trước quá nhiều bảng màu son, má, mắt nhưng không biết tông nào thực sự hợp với sắc da của mình.\n\nThông qua bài quiz 7 câu theo 4 mùa Personal Color (Spring Warm, Autumn Warm, Summer Cool, Winter Cool), Litibox gợi ý sẵn các set phối màu hài hòa để bạn tiết kiệm thời gian chọn lựa mà vẫn giữ nét tự nhiên, cuốn hút.' },
      { type: 'heading', text: '3 phân khúc set rõ nhu cầu' },
      { type: 'cards', cols: 3, items: [
        { icon: 'sparkles', title: 'Set Mini', text: 'Bản mini, khối lượng nhỏ giúp dùng thử đúng tông trước khi nâng cấp.' },
        { icon: 'box', title: 'Set Tiêu chuẩn', text: 'Bản full-size kèm bộ cọ trang điểm 6 món cho nhu cầu trang điểm hằng ngày.' },
        { icon: 'gift', title: 'Set Quà tặng', text: 'Hộp quà chỉn chu kèm bộ cọ 6 món và thiệp viết thư tay theo yêu cầu.' },
      ] },
      { type: 'image', src: SITE_IMAGES.about2, alt: 'Litibox đóng gói đơn hàng kèm thẻ phối màu',
        side: 'Mỗi đơn hàng đều được Litibox đóng gói cẩn thận, kèm thẻ hướng dẫn phối màu theo Personal Color để bạn dùng đúng cách ngay từ lần đầu.' },
      { type: 'features', heading: 'Giá trị đồng hành cùng khách hàng', items: [
        { icon: 'palette', title: 'Thẻ phối màu miễn phí', text: 'Tặng thẻ hướng dẫn phối màu theo Personal Color cho mọi đơn hàng.' },
        { icon: 'truck', title: 'Freeship từ 340.000đ', text: 'Bao ship toàn bộ Set Tiêu chuẩn và Set Quà tặng.' },
        { icon: 'shield', title: '100% chính hãng', text: 'Hoàn tiền 200% nếu phát hiện hàng giả.' },
      ] },
    ],
  },
  {
    slug: 'huong-dan-mua-hang',
    label: 'Hướng dẫn mua hàng',
    title: 'Hướng dẫn mua hàng',
    icon: 'cart',
    summary: '5 bước từ tìm tông màu đến nhận hàng.',
    intro: 'Chỉ 5 bước đơn giản để chọn đúng set hợp tông và nhận hàng tận tay.',
    blocks: [
      { type: 'steps', items: [
        { title: 'Tìm tông màu phù hợp', text: 'Làm bài Quiz 7 câu Personal Color (khi đăng nhập lần đầu hoặc trong mục Tài khoản) để biết mùa sắc da của bạn. Hoặc tự chọn nhóm màu trong mục Khám phá / Danh mục sản phẩm.' },
        { title: 'Chọn phân khúc set', text: 'Xem chi tiết mã son, má, mắt trong từng set (Mini, Tiêu chuẩn hoặc Quà tặng), sau đó bấm Bỏ vào giỏ hàng hoặc Mua ngay.' },
        { title: 'Kiểm tra giỏ hàng & lời chúc', text: 'Nếu đặt Set Quà tặng, điền lời nhắn tại ô "Viết thông điệp của bạn" để shop viết thư tay kèm hộp quà. Kiểm tra xem đơn đã đạt Freeship từ 340.000đ chưa.' },
        { title: 'Xác nhận đơn hàng', text: 'Kiểm tra đơn vị vận chuyển (Giao hàng nhanh – GHN, ước tính giao sau 5 ngày kể từ ngày đặt), chọn hình thức thanh toán (Tiền mặt hoặc Chuyển khoản ngân hàng) và bấm Xác nhận đặt hàng.' },
        { title: 'Theo dõi hành trình', text: 'Vào Tài khoản → Đơn hàng, hoặc mục Tra cứu đơn hàng để xem đơn đang ở bước nào.' },
      ] },
      { type: 'flow', label: 'Các trạng thái đơn hàng', items: ['Chờ xác nhận', 'Shop đang xác nhận', 'Đang đóng gói', 'Đang giao', 'Đã giao'] },
    ],
  },
  {
    slug: 'thanh-toan',
    label: 'Chính sách thanh toán',
    title: 'Chính sách thanh toán',
    icon: 'wallet',
    summary: 'COD hoặc chuyển khoản ngân hàng.',
    intro: 'Litibox hỗ trợ 2 hình thức thanh toán, bạn chọn ở bước xác nhận đơn hàng.',
    blocks: [
      { type: 'cards', cols: 2, items: [
        { icon: 'banknote', title: 'Thanh toán khi nhận hàng (COD)', text: 'Thanh toán bằng tiền mặt cho nhân viên giao hàng khi nhận được hàng.' },
        { icon: 'bank', title: 'Chuyển khoản ngân hàng', text: 'Thông tin chi tiết về số tài khoản sẽ hiển thị tại bước xác nhận đơn hàng hoặc được gửi qua email cho quý khách.' },
      ] },
      { type: 'note', tone: 'info', title: 'Lưu ý khi chuyển khoản', bullets: [
        'Nội dung chuyển khoản ghi rõ họ tên (hoặc số điện thoại) và mã đơn hàng thanh toán.',
        'Sau khi nhận được chuyển khoản, Litibox sẽ liên hệ xác nhận và tiến hành đóng gói, giao hàng qua Giao hàng nhanh – GHN (ước tính giao sau 5 ngày kể từ ngày đặt).',
      ] },
      { type: 'heading', text: 'Cách tính số tiền thanh toán' },
      { type: 'p', text: 'Số tiền thanh toán = Tổng giá niêm yết − Voucher gói (trừ trực tiếp). Mỗi set chỉ áp dụng 1 voucher gói, không cộng dồn nhiều voucher trên cùng 1 set.' },
      { type: 'table', head: ['Loại set', 'Voucher gói'], rows: [
        ['Set Mini', 'Giảm 10.000đ'],
        ['Set Tiêu chuẩn', 'Giảm 15.000đ'],
        ['Set Quà tặng', 'Giảm 35.000đ'],
      ], foot: 'Miễn phí vận chuyển cho đơn có giá sau giảm từ 340.000đ trở lên.' },
      { type: 'note', tone: 'warn', title: 'Chưa nhận được hàng hoặc phản hồi?', bullets: [
        'Nếu sau thời gian thỏa thuận mà Litibox chưa giao hàng hoặc chưa phản hồi, quý khách vui lòng liên hệ trực tiếp bộ phận CSKH để được kiểm tra, hỗ trợ xử lý và giải quyết quyền lợi kịp thời.',
        HOTLINE_NOTE,
      ] },
    ],
  },
  {
    slug: 'doi-tra',
    label: 'Chính sách đổi trả',
    title: 'Chính sách đổi trả',
    icon: 'refresh',
    summary: '4 trường hợp được hỗ trợ đổi trả.',
    intro: 'Litibox hỗ trợ đổi trả minh bạch sau khi đơn hàng chuyển sang trạng thái Đã giao, với 4 trường hợp sau:',
    blocks: [
      { type: 'cards', cols: 2, items: [
        { icon: 'alert', title: 'Không đúng mô tả', text: 'Giao sai phân khúc set, sai nhóm Personal Color hoặc khác cấu hình sản phẩm đã đặt.' },
        { icon: 'packageX', title: 'Sản phẩm bị hư hỏng', text: 'Bị vỡ, móp méo, rò rỉ hoặc hư hại phát sinh trong quá trình vận chuyển.' },
        { icon: 'packageMinus', title: 'Thiếu hàng / Sai hàng', text: 'Thiếu sản phẩm trong set, thiếu quà tặng/phụ kiện đi kèm hoặc giao nhầm mã màu.' },
        { icon: 'refresh', title: 'Đổi ý', text: 'Có nhu cầu đổi/trả sau khi nhận hàng theo chính sách hỗ trợ của cửa hàng.' },
      ] },
      { type: 'heading', text: 'Cách gửi yêu cầu đổi trả' },
      { type: 'steps', items: [
        { title: 'Mở đơn đã giao', text: 'Vào Tài khoản → Đơn hàng → Đã giao.' },
        { title: 'Bấm Đổi trả', text: 'Chọn 1 trong 4 lý do ở trên để hệ thống ghi nhận yêu cầu.' },
        { title: 'Gửi hình ảnh cho shop', text: `Liên hệ CSKH kèm hình ảnh/video thực tế của sản phẩm. ${HOTLINE_NOTE}.` },
      ] },
      { type: 'note', tone: 'info', title: 'Muốn huỷ đơn chưa giao?', bullets: [
        'Đơn đang ở Chờ xác nhận, Shop đang xác nhận, Đang đóng gói hoặc Đang giao: bấm Hủy đơn, đơn sẽ chuyển thẳng sang Đã huỷ.',
        'Đơn đã ở Đã giao: chọn lý do đổi trả, hệ thống ghi nhận yêu cầu và chuyển đơn sang trạng thái hủy/đổi trả theo quy trình.',
      ] },
    ],
  },
  {
    slug: 'bao-mat',
    label: 'Chính sách bảo mật',
    title: 'Chính sách bảo mật',
    icon: 'lock',
    summary: 'Thông tin nào được thu thập và dùng để làm gì.',
    intro: 'Litibox tôn trọng và bảo vệ thông tin cá nhân của bạn.',
    blocks: [
      { type: 'cards', cols: 2, items: [
        { icon: 'user', title: 'Thông tin tài khoản & giao nhận', bullets: ['Họ tên, ID người dùng, ngày tháng năm sinh', 'Email, số điện thoại', 'Địa chỉ nhận hàng'] },
        { icon: 'palette', title: 'Hồ sơ màu sắc & lịch sử', bullets: ['Kết quả quiz 7 câu: Personal Color, Best color, Avoid color', 'Lịch sử mua hàng và lịch sử tư vấn', 'Lời chúc kèm đơn Set Quà tặng'] },
      ] },
      { type: 'heading', text: 'Thông tin được dùng để' },
      { type: 'cards', cols: 3, items: [
        { icon: 'target', title: 'Gợi ý đúng set', text: 'Đề xuất set mỹ phẩm hợp tông màu cá nhân của bạn.' },
        { icon: 'truck', title: 'Xử lý & giao đơn', text: 'Xử lý đơn hàng và giao vận qua đơn vị vận chuyển.' },
        { icon: 'sparkles', title: 'Chăm sóc sau bán', text: 'Hỗ trợ đổi trả, giải đáp và tư vấn sau khi mua.' },
      ] },
      { type: 'note', tone: 'info', title: 'Cam kết của Litibox', bullets: [
        'Không mua bán, trao đổi hoặc chia sẻ thông tin khách hàng cho bên thứ ba ngoài mục đích giao nhận và thanh toán đơn hàng.',
        'Bạn có toàn quyền xem, chỉnh sửa hoặc cập nhật thông tin cá nhân và hồ sơ Personal Color bất cứ lúc nào trong mục Tài khoản.',
      ] },
    ],
  },
  {
    slug: 'dieu-khoan',
    label: 'Điều khoản dịch vụ',
    title: 'Điều khoản dịch vụ',
    icon: 'file',
    summary: 'Quy định khi sử dụng website Litibox.',
    intro: 'Khi mua sắm tại Litibox, bạn đồng ý với các điều khoản sau:',
    blocks: [
      { type: 'cards', cols: 3, items: [
        { icon: 'user', title: 'Tài khoản người dùng', text: 'Khách hàng tự bảo mật thông tin đăng nhập và cung cấp chính xác số điện thoại, địa chỉ nhận hàng để được giao đúng hẹn.' },
        { icon: 'tag', title: 'Sản phẩm & khuyến mãi', text: 'Hình ảnh, bảng mã màu, giá niêm yết và mức giảm theo từng gói được công bố rõ trên website. Mỗi set áp dụng 1 mức ưu đãi gói tương ứng.' },
        { icon: 'copyright', title: 'Quyền sở hữu nội dung', text: 'Logo Litibox, nội dung quiz 7 câu Personal Color, thẻ hướng dẫn phối màu và hình ảnh giới thiệu thuộc quyền quản lý của Litibox.' },
      ] },
    ],
  },
  {
    slug: 'hop-tac',
    label: 'Liên hệ hợp tác',
    title: 'Liên hệ hợp tác',
    icon: 'handshake',
    summary: 'Dành cho KOC, nhà cung cấp và đối tác.',
    intro: 'Litibox luôn mở rộng kết nối với các đối tác cùng yêu cái đẹp.',
    blocks: [
      { type: 'heading', text: 'Litibox tìm kiếm' },
      { type: 'cards', cols: 4, items: [
        { icon: 'megaphone', title: 'KOC / Creator làm đẹp' },
        { icon: 'shield', title: 'Nhà cung cấp mỹ phẩm chính hãng' },
        { icon: 'building', title: 'Đơn vị quà tặng doanh nghiệp' },
        { icon: 'school', title: 'Đối tác truyền thông sinh viên' },
      ] },
      { type: 'heading', text: 'Nội dung hợp tác' },
      { type: 'cards', cols: 2, items: [
        { icon: 'sparkles', title: 'Review & Affiliate', text: 'Hợp tác review, affiliate và chiến dịch trải nghiệm set Personal Color cùng KOC/Creator.' },
        { icon: 'gift', title: 'Cung ứng & Quà tặng số lượng lớn', text: 'Cung ứng nguồn mỹ phẩm chính hãng hoặc thiết kế Set Quà tặng theo yêu cầu số lượng lớn.' },
      ] },
      { type: 'contact', title: 'Gửi đề xuất hợp tác', text: 'Tiêu đề email gợi ý: [Hợp tác Litibox] Tên đối tác / Lĩnh vực' },
    ],
  },
];

export const getPolicy = (slug: string) => POLICIES.find(p => p.slug === slug);
