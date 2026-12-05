import { ArrowRight, BookOpen, CheckCircle2, Cpu, Lightbulb, Sparkles, Wrench } from 'lucide-react';
import { useState } from 'react';
import type { LearnCategory, LearningModule } from '../types';

interface LearnViewProps {
  modules: LearningModule[];
  completedSteps: Record<number, number[]>;
  onOpenLearnDetail: (id: number) => void;
}

const CATEGORIES: { id: 'all' | LearnCategory; label: string }[] = [
  { id: 'all', label: 'ทั้งหมด' },
  { id: 'Design Thinking', label: 'Design Thinking' },
  { id: 'IoT & Coding', label: 'Micro:bit & IoT' },
  { id: 'AI & Digital', label: 'AI เบื้องต้น' },
  { id: 'Prototyping', label: 'ออกแบบ 3D & ต้นแบบ' },
];

function CategoryIcon({ category }: { category: LearnCategory }) {
  switch (category) {
    case 'Design Thinking':
      return <Lightbulb className="h-7 w-7 text-white/90" aria-hidden="true" />;
    case 'IoT & Coding':
      return <Cpu className="h-7 w-7 text-white/90" aria-hidden="true" />;
    case 'AI & Digital':
      return <Sparkles className="h-7 w-7 text-white/90" aria-hidden="true" />;
    case 'Prototyping':
      return <Wrench className="h-7 w-7 text-white/90" aria-hidden="true" />;
  }
}

export function LearnView({ modules, completedSteps, onOpenLearnDetail }: LearnViewProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | LearnCategory>('all');

  const filtered =
    activeFilter === 'all'
      ? modules
      : modules.filter((m) => m.category === activeFilter);

  return (
    <section className="space-y-6">
      <div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          แหล่งเรียนรู้ของนวัตกร (Innovator Learning Hub)
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          ชุดความรู้และคู่มือสร้างสรรค์นวัตกรรม สำหรับนักเรียนตั้งแต่ระดับเริ่มต้นจนถึงขั้นสร้างต้นแบบ
        </p>
      </div>

      {/* Interactive Segmented Category Filters */}
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="กรองบทเรียนตามหมวดหมู่">
        {CATEGORIES.map((cat) => {
          const isActive = activeFilter === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveFilter(cat.id)}
              className={`rounded-xl px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                isActive
                  ? 'bg-blue-700 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((m) => {
          const doneCount = (completedSteps[m.id] || []).length;
          const totalCount = m.steps.length;
          const progressPercent = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

          return (
            <article
              key={m.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-slate-300"
            >
              <div className={`flex items-center justify-between bg-gradient-to-r ${m.color} px-6 py-5 text-white`}>
                <div className="space-y-1">
                  <p className="text-xs font-medium text-white/85">
                    {m.category} · {m.duration} · ระดับ{m.level}
                  </p>
                  <p className="font-mono text-xs text-white/75 tabular-nums">
                    {totalCount} ขั้นตอนการเรียนรู้
                  </p>
                </div>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15">
                  <CategoryIcon category={m.category} />
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
                <div>
                  <h3 className="font-display text-lg font-bold leading-snug text-slate-900">
                    {m.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {m.summary}
                  </p>
                </div>

                <div className="space-y-3 border-t border-slate-100 pt-4">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      {doneCount === totalCount && totalCount > 0 ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      ) : (
                        <BookOpen className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      )}
                      <span>ความคืบหน้าบทเรียน</span>
                    </span>
                    <span className="font-mono font-medium tabular-nums text-slate-700">
                      {doneCount}/{totalCount} ({progressPercent}%)
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenLearnDetail(m.id)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-blue-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <span>เปิดดูเนื้อหาบทเรียน</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
