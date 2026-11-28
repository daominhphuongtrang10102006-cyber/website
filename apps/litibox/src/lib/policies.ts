export const CONTACT = {
  phone: '0374108645',
  email: 'litibox123@gmail.com',
  hours: '7:00 – 22:00 hằng ngày',
  tiktok: 'https://www.tiktok.com/@litibox123',
  facebook: 'https://www.facebook.com/share/1EMj847PfH/',
};

export type Block =
  | { type: 'p'; text: string }
  | { type: 'list'; items: { title?: string; text: string }[] }
  | { type: 'steps'; items: { title: string; text: string }[] }
  | { type: 'features'; heading: string; items: { icon: 'palette' | 'truck' | 'shield'; title: string; text: string }[] };

export type Policy = { slug: string; label: string; title: string; intro?: string; blocks: Block[] };

export const POLICIES: Policy[] = [
  {
    slug: 'gioi-thieu',
    label: 'Về Litibox (Giới thiệu)',
    title: 'Về Litibox',
    intro: 'Chọn đúng tông màu, makeup nhẹ nhàng mỗi ngày.',
    blocks: [
      { type: 'p', text: 'Litibox ra đời để giải bài toán quen thuộc của người yêu làm đẹp: đứng trước quá nhiều bảng màu son, má, mắt nhưng không biết tông nào thực sự hợp với sắc da của mình. Thông qua bài quiz 7 câu theo 4 mùa Personal Color (Spring Warm, Autumn Warm, Summer Cool, Winter Cool), Litibox gợi ý sẵn các set phối màu hài hòa để bạn tiết kiệm thời gian chọn lựa mà vẫn giữ nét tự nhiên, cuốn hút.' },
      { type: 'list', items: [
        { title: 'Set Mini', text: 'Bản mini / khối lượng nhỏ giúp dùng thử đúng tông trước khi nâng cấp.' },
        { title: 'Set Tiêu chuẩn', text: 'Bản full-size kèm bộ cọ trang điểm 13 món cho nhu cầu trang điểm hằng ngày.' },
        { title: 'Set Quà tặng', text: 'Hộp quà chỉn chu kèm bộ cọ 13 món và thiệp viết thư tay theo yêu cầu.' },
      ] },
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
    blocks: [
      { type: 'steps', items: [
        { title: 'Tìm tông màu phù hợp', text: 'Làm bài Quiz 7 câu Personal Color (khi đăng nhập lần đầu hoặc trong mục Tài khoản) để xác định mùa sắc da, hoặc tự chọn nhóm màu trong mục Khám phá / Danh mục sản phẩm.' },
        { title: 'Chọn phân khúc set', text: 'Xem chi tiết mã son, má, mắt trong từng set (Mini, Tiêu chuẩn hoặc Quà tặng), sau đó bấm Bỏ vào giỏ hàng hoặc Mua ngay.' },
        { title: 'Kiểm tra giỏ hàng & lời chúc', text: 'Nếu đặt Set Quà tặng, điền lời nhắn tại ô "Viết thông điệp của bạn" để shop viết thư tay kèm hộp quà; kiểm tra trạng thái Freeship từ 340.000đ.' },
        { title: 'Xác nhận đơn hàng', text: 'Kiểm tra đơn vị vận chuyển mặc định (Giao hàng nhanh – GHN, ước tính giao sau 5 ngày kể từ ngày đặt), chọn hình thức thanh toán (Tiền mặt hoặc Thanh toán ngân hàng) và bấm Xác nhận đặt hàng.' },
        { title: 'Theo dõi hành trình', text: 'Vào Tài khoản → Đơn hàng (hoặc Tra cứu đơn hàng) để theo dõi các mốc: Chờ xác nhận → Đang đóng gói → Đang giao → Đã giao.' },
      ] },
    ],
  },
  {
    slug: 'thanh-toan',
    label: 'Chính sách thanh toán',
    title: 'Chính sách thanh toán',
    blocks: [
      { type: 'list', items: [
        { title: 'Thanh toán tiền mặt khi nhận hàng (COD)', text: 'Kiểm tra tình trạng kiện hàng bên ngoài và thanh toán trực tiếp cho nhân viên giao hàng.' },
        { title: 'Thanh toán chuyển khoản ngân hàng', text: 'Chuyển khoản trực tiếp theo thông tin tài khoản / ngân hàng liên kết hiển thị tại bước xác nhận đơn hàng.' },
        { title: 'Cách tính giá trị thanh toán', text: 'Tổng tiền bằng giá niêm yết nhân với số lượng đặt mua; trừ trực tiếp ưu đãi theo từng gói set (10.000đ cho Set Mini; 15.000đ cho Set Tiêu chuẩn; 35.000đ cho Set Quà tặng; không cộng dồn nhiều voucher gói trên cùng 1 set) và miễn phí vận chuyển cho đơn có giá sau giảm từ 340.000đ trở lên.' },
      ] },
    ],
  },
  {
    slug: 'doi-tra',
    label: 'Chính sách đổi trả',
    title: 'Chính sách đổi trả',
    intro: 'Litibox hỗ trợ đổi trả minh bạch sau khi đơn hàng chuyển sang trạng thái Đã giao trên hệ thống với 4 trường hợp:',
    blocks: [
      { type: 'list', items: [
        { title: 'Sản phẩm không đúng mô tả', text: 'Giao sai phân khúc set, sai nhóm Personal Color hoặc khác cấu hình sản phẩm đã đặt.' },
        { title: 'Sản phẩm bị hư hỏng', text: 'Sản phẩm bị vỡ, móp méo, rò rỉ hoặc hư hại phát sinh trong quá trình vận chuyển.' },
        { title: 'Thiếu hàng / Sai hàng', text: 'Thiếu sản phẩm trong set, thiếu quà tặng/phụ kiện đi kèm hoặc giao nhầm mã màu.' },
        { title: 'Đổi ý', text: 'Khách hàng có nhu cầu đổi/trả sau khi nhận hàng theo chính sách hỗ trợ của cửa hàng.' },
      ] },
      { type: 'p', text: 'Cách thức thao tác & luồng trạng thái: Truy cập Tài khoản → Đơn hàng → Đã giao, chọn nút Đổi trả và chọn 1 trong 4 lý do trên, đồng thời liên hệ CSKH (0374108645 · litibox123@gmail.com, 7:00 – 22:00 hằng ngày) kèm hình ảnh/video thực tế.' },
      { type: 'p', text: 'Nếu đơn đang ở Chờ xác nhận, Đang đóng gói hoặc Đang giao và bấm Hủy đơn, đơn sẽ chuyển thẳng sang Đã huỷ; khi đơn ở Đã giao và chọn lý do đổi trả, hệ thống ghi nhận yêu cầu và chuyển đơn sang trạng thái hủy/đổi trả theo quy trình.' },
    ],
  },
  {
    slug: 'bao-mat',
    label: 'Chính sách bảo mật',
    title: 'Chính sách bảo mật',
    blocks: [
      { type: 'list', items: [
        { title: 'Phạm vi thông tin thu thập', text: 'Thông tin tài khoản & giao nhận (Họ tên, ID người dùng, ngày tháng năm sinh, email, số điện thoại, địa chỉ nhận hàng) và hồ sơ màu sắc & lịch sử sử dụng (kết quả bài quiz 7 câu gồm Personal Color, Best color, Avoid color, lịch sử mua hàng, lịch sử tư vấn và lời chúc kèm đơn Set Quà tặng).' },
        { title: 'Mục đích sử dụng', text: 'Đề xuất đúng set mỹ phẩm theo tông màu cá nhân, xử lý đơn hàng, giao vận qua đơn vị vận chuyển và chăm sóc sau bán.' },
        { title: 'Cam kết bảo mật', text: 'Không mua bán, trao đổi hoặc chia sẻ thông tin khách hàng cho bên thứ ba ngoài mục đích giao nhận và thanh toán đơn hàng. Khách hàng có toàn quyền xem, chỉnh sửa hoặc cập nhật lại thông tin cá nhân và hồ sơ Personal Color bất cứ lúc nào trong mục Tài khoản.' },
      ] },
    ],
  },
  {
    slug: 'dieu-khoan',
    label: 'Điều khoản dịch vụ',
    title: 'Điều khoản dịch vụ',
    blocks: [
      { type: 'list', items: [
        { title: 'Tài khoản người dùng', text: 'Khách hàng chịu trách nhiệm bảo mật thông tin đăng nhập và cung cấp chính xác số điện thoại, địa chỉ nhận hàng để đảm bảo giao đúng hẹn.' },
        { title: 'Thông tin sản phẩm & khuyến mãi', text: 'Hình ảnh, bảng mã màu, giá niêm yết và mức giảm theo từng gói được công bố rõ ràng trên website; mỗi set áp dụng 1 mức ưu đãi gói tương ứng.' },
        { title: 'Quyền sở hữu nội dung', text: 'Logo Litibox, nội dung bài quiz 7 câu Personal Color, thẻ hướng dẫn phối màu và hình ảnh giới thiệu thuộc quyền quản lý của Litibox.' },
      ] },
    ],
  },
  {
    slug: 'hop-tac',
    label: 'Liên hệ hợp tác',
    title: 'Liên hệ hợp tác',
    intro: 'Litibox luôn mở rộng kết nối với các KOC/Creator làm đẹp, nhà cung cấp mỹ phẩm chính hãng, đơn vị quà tặng doanh nghiệp và đối tác truyền thông sinh viên.',
    blocks: [
      { type: 'list', items: [
        { title: 'Nội dung hợp tác', text: 'Hợp tác review, affiliate và chiến dịch trải nghiệm set Personal Color cùng KOC/Creator; cung ứng nguồn mỹ phẩm chính hãng hoặc thiết kế Set Quà tặng theo yêu cầu số lượng lớn.' },
        { title: 'Kênh tiếp nhận hợp tác', text: 'Email litibox123@gmail.com (Tiêu đề gợi ý: [Hợp tác Litibox] Tên đối tác / Lĩnh vực) hoặc Hotline 0374108645 (Thời gian phản hồi: 7:00 – 22:00 hằng ngày).' },
      ] },
    ],
  },
];

export const getPolicy = (slug: string) => POLICIES.find(p => p.slug === slug);
