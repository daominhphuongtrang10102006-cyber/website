import { useState } from 'react';
import { createFileRoute, Link, useRouteContext } from '@tanstack/react-router';
import { useQueryClient } from '@tanstack/react-query';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, RefreshCw } from 'lucide-react';
import { Button } from '@project/components/ui/button';
import { Progress } from '@project/components/ui/progress';
import { ProductGrid } from '../components/Product';
import { QUESTIONS, scoreQuiz, type Answers } from '../lib/quiz';
import { PRODUCTS, SEASON_INFO, type Season } from '../lib/products';
import { saveMyProfile } from '../lib/shop.functions';

export const Route = createFileRoute('/quiz')({
  head: () => ({ meta: [{ title: 'Quiz Personal Color 7 câu · Litibox' }] }),
  component: Quiz,
});

function Quiz() {
  const [answers, setAnswers] = useState<Answers>([]);
  const [result, setResult] = useState<ReturnType<typeof scoreQuiz> | null>(null);
  const { user } = useRouteContext({ from: '__root__' });
  const qc = useQueryClient();
  const step = answers.length;

  const pick = async (s: Season) => {
    const next = [...answers, s];
    setAnswers(next);
    if (next.length === QUESTIONS.length) {
      const r = scoreQuiz(next);
      setResult(r);
      localStorage.setItem('litibox-color', r.winner);
      if (user) {
        const info = SEASON_INFO[r.winner];
        await saveMyProfile({ data: { personalColor: r.winner, bestColors: info.best, avoidColors: info.avoid, quizPrompted: true, quizScores: JSON.stringify(r.scores) } });
        qc.invalidateQueries({ queryKey: ['customerProfiles'] });
      }
    }
  };

  if (result) return <QuizResult result={result} saved={!!user} onRetry={() => { setAnswers([]); setResult(null); }} />;
  const q = QUESTIONS[step];
  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
        <button disabled={!step} onClick={() => setAnswers(answers.slice(0, -1))} className="flex items-center gap-1 disabled:opacity-30"><ArrowLeft className="size-4" />Quay lại</button>
        <span>Câu {step + 1}/7</span>
      </div>
      <Progress value={(step / QUESTIONS.length) * 100} className="h-2 mb-8" />
      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.25 }}>
          <h1 className="font-display text-2xl md:text-3xl font-bold mb-6">{q.q}</h1>
          <div className="grid sm:grid-cols-2 gap-3">
            {q.options.map(o => (
              <button key={o.label} onClick={() => pick(o.season)} className="text-left rounded-2xl border-2 border-border bg-card p-5 hover:border-primary hover:bg-muted transition font-medium">{o.label}</button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function QuizResult({ result, saved, onRetry }: { result: ReturnType<typeof scoreQuiz>; saved: boolean; onRetry: () => void }) {
  const [view, setView] = useState<Season>(result.winner);
  const info = SEASON_INFO[view];
  const isWinner = view === result.winner;
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="rounded-3xl bg-gradient-to-br from-muted via-background to-secondary p-8 md:p-12 text-center space-y-4">
        <p className="text-sm font-semibold text-primary">{isWinner ? 'Personal Color của bạn là' : 'Đang xem mùa lân cận (á quân)'}</p>
        <h1 className="font-display text-5xl font-bold">{view}</h1>
        <p className="text-muted-foreground">{info.tagline}</p>
        <div className="flex justify-center gap-2">{info.swatches.map(c => <span key={c} className="size-10 rounded-full ring-4 ring-white shadow" style={{ background: c }} />)}</div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-w-xl mx-auto pt-2">
          {result.ranking.map(s => (
            <div key={s} className={`rounded-xl p-2 text-xs ${s === view ? 'bg-primary text-primary-foreground' : 'bg-card'}`}><p className="font-semibold">{s}</p><p>{result.scores[s].toFixed(1)} / 9.0</p></div>
          ))}
        </div>
        <p className="text-sm"><b>Best color:</b> {info.best} · <b>Avoid:</b> {info.avoid}</p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Button className="rounded-full" variant="secondary" onClick={() => setView(isWinner ? result.runnerUp : result.winner)}>
            {isWinner ? `Xem thử mùa lân cận (${result.runnerUp})` : `Quay lại ${result.winner}`}
          </Button>
          <Button variant="outline" className="rounded-full" onClick={onRetry}><RefreshCw className="size-4" />Làm lại test</Button>
        </div>
        <p className="text-xs text-muted-foreground">{saved ? <>Đã lưu vào <Link to="/tai-khoan" className="text-primary underline">Hồ sơ màu sắc</Link>.</> : 'Đăng nhập để lưu kết quả vào hồ sơ.'}</p>
      </div>
      <h2 className="font-display text-2xl font-bold mt-12 mb-4">Set gợi ý cho {view}</h2>
      <ProductGrid products={PRODUCTS.filter(p => p.season === view)} />
    </div>
  );
}
