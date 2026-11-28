import type { Season } from './products';

export interface QuizQuestion { q: string; weight: number; options: { label: string; season: Season }[] }

// Trọng số: 1 + 1 + 1 + 1.5 + 1.5 + 1.5 + 1.5 = 9.0 điểm tối đa mỗi mùa
export const QUESTIONS: QuizQuestion[] = [
  { q: 'Màu tóc tự nhiên của bạn gần nhất với?', weight: 1, options: [
    { label: 'Nâu sáng, ánh vàng mật ong', season: 'Spring Warm' },
    { label: 'Nâu hạt dẻ, ánh đỏ đồng', season: 'Autumn Warm' },
    { label: 'Nâu tro, đen nhạt dịu', season: 'Summer Cool' },
    { label: 'Đen tuyền, sắc nét', season: 'Winter Cool' }] },
  { q: 'Màu mắt (tròng mắt) của bạn?', weight: 1, options: [
    { label: 'Nâu sáng trong, long lanh', season: 'Spring Warm' },
    { label: 'Nâu đậm ánh hổ phách', season: 'Autumn Warm' },
    { label: 'Nâu xám mềm, ít tương phản', season: 'Summer Cool' },
    { label: 'Nâu đen, lòng trắng rất trắng', season: 'Winter Cool' }] },
  { q: 'Khi ra nắng, da bạn thường?', weight: 1, options: [
    { label: 'Ửng hồng đào rồi rám nhẹ', season: 'Spring Warm' },
    { label: 'Dễ rám vàng nâu', season: 'Autumn Warm' },
    { label: 'Dễ đỏ, cháy nắng', season: 'Summer Cool' },
    { label: 'Ít đổi màu, giữ tông', season: 'Winter Cool' }] },
  { q: 'Trang sức nào làm da bạn sáng hơn?', weight: 1.5, options: [
    { label: 'Vàng hồng, vàng sáng bóng', season: 'Spring Warm' },
    { label: 'Vàng đồng, vàng cổ điển', season: 'Autumn Warm' },
    { label: 'Bạc mờ, bạch kim', season: 'Summer Cool' },
    { label: 'Bạc sáng bóng, kim cương', season: 'Winter Cool' }] },
  { q: 'Màu son nào khiến bạn được khen nhiều nhất?', weight: 1.5, options: [
    { label: 'Cam đào, hồng san hô', season: 'Spring Warm' },
    { label: 'Đỏ gạch, nâu đất', season: 'Autumn Warm' },
    { label: 'Hồng sữa, hồng lạnh', season: 'Summer Cool' },
    { label: 'Đỏ rượu, mận chín', season: 'Winter Cool' }] },
  { q: 'Áp tấm vải màu sát mặt, màu nào nâng da nhất?', weight: 1.5, options: [
    { label: 'Vàng mơ, xanh lá non', season: 'Spring Warm' },
    { label: 'Xanh rêu, cam cháy', season: 'Autumn Warm' },
    { label: 'Xanh baby, lavender', season: 'Summer Cool' },
    { label: 'Xanh hoàng gia, đen trắng', season: 'Winter Cool' }] },
  { q: 'Gân tay ở cổ tay bạn có màu?', weight: 1.5, options: [
    { label: 'Xanh lá nhạt, ấm', season: 'Spring Warm' },
    { label: 'Xanh lá olive rõ', season: 'Autumn Warm' },
    { label: 'Xanh dương nhạt', season: 'Summer Cool' },
    { label: 'Xanh tím đậm rõ', season: 'Winter Cool' }] },
];

export type Answers = Season[]; // một mùa cho mỗi câu

const warm = (s: Season) => s === 'Spring Warm' || s === 'Autumn Warm';

export function scoreQuiz(answers: Answers) {
  const scores: Record<Season, number> = { 'Spring Warm': 0, 'Autumn Warm': 0, 'Summer Cool': 0, 'Winter Cool': 0 };
  answers.forEach((s, i) => { scores[s] += QUESTIONS[i].weight; });
  const at = (s: Season, idx: number[]) => idx.reduce((sum, i) => sum + (answers[i] === s ? QUESTIONS[i].weight : 0), 0);
  const tieBreak = (a: Season, b: Season) => {
    if (warm(a) !== warm(b)) return at(b, [5, 6]) - at(a, [5, 6]); // Câu 6 & 7
    if (warm(a)) return at(b, [4]) - at(a, [4]); // Spring vs Autumn: Câu 5
    return at(b, [3, 4]) - at(a, [3, 4]); // Summer vs Winter: Câu 4 & 5
  };
  const ranking = (Object.keys(scores) as Season[]).sort((a, b) => scores[b] - scores[a] || tieBreak(a, b));
  return { scores, winner: ranking[0], runnerUp: ranking[1], ranking };
}
