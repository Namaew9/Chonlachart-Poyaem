import {
  Check,
  CheckCircle2,
  CircleDot,
  Clock,
  ExternalLink,
  MapPin,
  Rocket,
  Users,
  X,
} from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import type { LearningModule, ProblemCategory, ProblemItem, ShowcaseItem } from '../types';

interface ModalShellProps {
  onClose: () => void;
  maxWidthClass?: string;
  children: React.ReactNode;
}

function ModalShell({ onClose, maxWidthClass = 'max-w-2xl', children }: ModalShellProps) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className={`relative max-h-[90vh] w-full ${maxWidthClass} overflow-y-auto rounded-2xl bg-white p-6 sm:p-8 shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="ปิดหน้าต่าง"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 hover:text-slate-900"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
        {children}
      </div>
    </div>
  );
}

interface ProblemDetailModalProps {
  problem: ProblemItem;
  hasAccepted: boolean;
  recommendedLesson?: LearningModule;
  relatedShowcase?: ShowcaseItem;
  onClose: () => void;
  onOpenLesson: (lessonId: number) => void;
  onOpenShowcase: (showcaseId: number) => void;
  onAcceptChallenge: (problemId: number) => void;
  onSubmitForProblem: (problemId: number) => void;
}

export function ProblemDetailModal({
  problem,
  hasAccepted,
  recommendedLesson,
  relatedShowcase,
  onClose,
  onOpenLesson,
  onOpenShowcase,
  onAcceptChallenge,
  onSubmitForProblem,
}: ProblemDetailModalProps) {
  return (
    <ModalShell onClose={onClose}>
      <div className="space-y-5 pr-4">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="font-medium text-slate-500">
            {problem.category} · ความเร่งด่วน{problem.urgency}
          </span>
          <span aria-hidden="true" className="text-slate-300">
            |
          </span>
          {problem.status === 'open' && (
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
              <CircleDot className="h-3.5 w-3.5" aria-hidden="true" />
              รอผู้พิชิต
            </span>
          )}
          {problem.status === 'progress' && (
            <span className="inline-flex items-center gap-1 font-semibold text-amber-700">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              กำลังพัฒนา
            </span>
          )}
          {problem.status === 'solved' && (
            <span className="inline-flex items-center gap-1 font-semibold text-blue-700">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              มีนวัตกรรมแก้แล้ว
            </span>
          )}
        </div>

        <h2 className="font-display text-2xl font-bold leading-snug text-slate-900">
          {problem.title}
        </h2>

        <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-slate-400" aria-hidden="true" />
            <span>
              พื้นที่ที่พบ: <strong className="text-slate-800">{problem.location}</strong>
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-4 w-4 text-slate-400" aria-hidden="true" />
            <span>
              ผู้ได้รับผลกระทบ: <strong className="text-slate-800">{problem.affected}</strong>
            </span>
          </span>
        </div>

        <div className="rounded-xl bg-slate-50 p-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            รายละเอียดปัญหา
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{problem.desc}</p>
        </div>

        {recommendedLesson && (
          <div className="flex items-center justify-between gap-4 rounded-xl bg-blue-50 p-4">
            <div>
              <p className="text-xs font-semibold text-blue-700">บทเรียนแนะนำสำหรับแก้โจทย์นี้</p>
              <p className="mt-0.5 text-sm font-semibold text-slate-900">
                {recommendedLesson.title}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenLesson(recommendedLesson.id)}
              className="shrink-0 rounded-xl bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-800"
            >
              เรียนเลย
            </button>
          </div>
        )}

        {relatedShowcase && (
          <div className="flex items-center justify-between gap-4 rounded-xl bg-emerald-50 p-4">
            <div>
              <p className="text-xs font-semibold text-emerald-700">
                นวัตกรรมที่สร้างเพื่อแก้ปัญหานี้แล้ว
              </p>
              <p className="mt-0.5 text-sm font-semibold text-slate-900">
                {relatedShowcase.title}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenShowcase(relatedShowcase.id)}
              className="shrink-0 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
            >
              ดูผลงาน
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            onClick={() => onAcceptChallenge(problem.id)}
            className={`rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
              hasAccepted
                ? 'border border-orange-300 bg-orange-50 text-orange-800 hover:bg-orange-100'
                : 'bg-orange-600 text-white hover:bg-orange-700'
            }`}
          >
            {hasAccepted ? 'รับโจทย์นี้แล้ว (คลิกเพื่อยกเลิก)' : 'รับโจทย์นี้ไปพัฒนา'}
          </button>
          <button
            type="button"
            onClick={() => onSubmitForProblem(problem.id)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
          >
            <Rocket className="h-4 w-4" aria-hidden="true" />
            <span>ส่งผลงานแก้โจทย์นี้</span>
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

interface LearnDetailModalProps {
  module: LearningModule;
  completedStepIndices: number[];
  onToggleStep: (moduleId: number, stepIndex: number) => void;
  onClose: () => void;
}

export function LearnDetailModal({
  module,
  completedStepIndices,
  onToggleStep,
  onClose,
}: LearnDetailModalProps) {
  return (
    <ModalShell onClose={onClose}>
      <div className="space-y-5">
        <div className={`rounded-xl bg-gradient-to-r ${module.color} p-6 pr-12 text-white`}>
          <p className="text-xs font-medium text-white/85">
            {module.category} · เวลาเรียนรู้ {module.duration} · ระดับ{module.level}
          </p>
          <h2 className="mt-2 font-display text-xl sm:text-2xl font-bold leading-snug">
            {module.title}
          </h2>
        </div>

        <p className="text-sm leading-relaxed text-slate-700">{module.summary}</p>

        <div className="rounded-xl bg-slate-50 p-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-slate-900">
              หัวข้อการเรียนรู้ในบทนี้ (คลิกเพื่อบันทึกความคืบหน้า)
            </h3>
            <span className="font-mono text-xs font-medium tabular-nums text-slate-500">
              {completedStepIndices.length}/{module.steps.length}
            </span>
          </div>
          <ul className="space-y-2">
            {module.steps.map((step, idx) => {
              const checked = completedStepIndices.includes(idx);
              return (
                <li key={idx}>
                  <button
                    type="button"
                    onClick={() => onToggleStep(module.id, idx)}
                    className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors ${
                      checked
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100/70'
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                        checked
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {checked && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                    </span>
                    <span className={checked ? 'font-medium' : ''}>{step}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </ModalShell>
  );
}

interface ShowcaseDetailModalProps {
  showcase: ShowcaseItem;
  onClose: () => void;
  onOpenProblem: (problemId: number) => void;
  onLike: (showcaseId: number) => void;
}

export function ShowcaseDetailModal({
  showcase,
  onClose,
  onOpenProblem,
  onLike,
}: ShowcaseDetailModalProps) {
  const [imgErr, setImgErr] = useState(false);

  useEffect(() => {
    setImgErr(false);
  }, [showcase.id]);

  const hasValidMedia =
    showcase.mediaUrl &&
    (showcase.mediaUrl.startsWith('http://') || showcase.mediaUrl.startsWith('https://'));

  return (
    <ModalShell onClose={onClose}>
      <div className="space-y-5">
        {showcase.imageUrl && !imgErr ? (
          <div className="relative overflow-hidden rounded-xl bg-slate-100">
            <img
              src={showcase.imageUrl}
              alt={showcase.title}
              referrerPolicy="no-referrer"
              onError={() => setImgErr(true)}
              className="aspect-[16/9] w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="text-xs text-white/80">
                ปีการศึกษา <span className="tabular-nums">{showcase.year}</span> · {showcase.team}
              </p>
              <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold leading-snug">
                {showcase.title}
              </h2>
            </div>
          </div>
        ) : (
          <div className={`rounded-xl bg-gradient-to-br ${showcase.color} p-6 pr-12 text-white`}>
            <p className="text-xs text-white/85">
              ปีการศึกษา <span className="tabular-nums">{showcase.year}</span>
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold leading-snug">
              {showcase.title}
            </h2>
            <p className="mt-1 text-sm text-white/90">{showcase.team}</p>
          </div>
        )}

        <div className="flex items-center justify-between gap-3 rounded-xl bg-orange-50 p-4">
          <div>
            <p className="text-xs font-semibold text-orange-700">โจทย์ปัญหาที่แก้ไข</p>
            <p className="mt-0.5 text-sm font-medium text-slate-900">{showcase.problemTitle}</p>
          </div>
          {showcase.problemId > 0 && (
            <button
              type="button"
              onClick={() => onOpenProblem(showcase.problemId)}
              className="shrink-0 rounded-lg border border-orange-200 bg-white px-3 py-1.5 text-xs font-semibold text-orange-700 transition-colors hover:bg-orange-100"
            >
              ดูโจทย์เดิม
            </button>
          )}
        </div>

        <div className="space-y-3">
          <div className="rounded-xl bg-slate-50 p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              แนวคิดและหลักการทำงาน
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{showcase.concept}</p>
          </div>
          <div className="rounded-xl bg-emerald-50 p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
              ผลลัพธ์จากการนำไปใช้จริง
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-emerald-950">{showcase.impact}</p>
          </div>
        </div>

        <p className="text-xs font-medium text-slate-500">
          เทคโนโลยีที่ใช้: {showcase.tags.join(' · ')}
        </p>

        {hasValidMedia && (
          <a
            href={showcase.mediaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 py-2.5 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-100"
          >
            <span>เปิดดูรูปภาพ / วิดีโอสาธิตการทำงาน</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        )}

        <button
          type="button"
          onClick={() => onLike(showcase.id)}
          className="w-full rounded-xl bg-rose-600 py-3 text-sm font-semibold text-white tabular-nums transition-colors hover:bg-rose-700"
        >
          👏 ปรบมือให้กำลังใจนักประดิษฐ์ ({showcase.likes} ครั้ง)
        </button>
      </div>
    </ModalShell>
  );
}

interface SubmitProblemModalProps {
  onClose: () => void;
  onSubmit: (data: {
    title: string;
    category: ProblemCategory;
    location: string;
    desc: string;
  }) => void;
}

export function SubmitProblemModal({ onClose, onSubmit }: SubmitProblemModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ProblemCategory>('สิ่งแวดล้อม');
  const [location, setLocation] = useState('');
  const [desc, setDesc] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanLocation = location.trim();
    const cleanDesc = desc.trim();
    if (!cleanTitle || !cleanLocation || !cleanDesc) {
      setFormError('กรุณากรอกข้อมูลปัญหาให้ครบทุกช่อง');
      return;
    }
    setFormError(null);
    onSubmit({
      title: cleanTitle,
      category,
      location: cleanLocation,
      desc: cleanDesc,
    });
  };

  return (
    <ModalShell onClose={onClose} maxWidthClass="max-w-lg">
      <div className="pr-4">
        <h3 className="font-display text-xl font-bold text-slate-900">แจ้งปัญหาในชุมชน</h3>
        <p className="mt-1 text-sm text-slate-600">
          ส่งต่อปัญหาที่คุณพบ เพื่อให้เหล่านักประดิษฐ์รุ่นเยาว์นำไปคิดค้นวิธีแก้ไข
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div>
          <label htmlFor="new-p-title" className="mb-1.5 block text-sm font-medium text-slate-800">
            ชื่อปัญหา *
          </label>
          <input
            id="new-p-title"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="เช่น น้ำขังบริเวณทางเดินหน้าอาคารเรียน"
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-600/20"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="new-p-cat" className="mb-1.5 block text-sm font-medium text-slate-800">
              หมวดหมู่ *
            </label>
            <select
              id="new-p-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value as ProblemCategory)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-600/20"
            >
              <option value="สิ่งแวดล้อม">สิ่งแวดล้อม</option>
              <option value="สุขภาพ/ผู้สูงอายุ">สุขภาพ/ผู้สูงอายุ</option>
              <option value="เกษตรอัจฉริยะ">เกษตรอัจฉริยะ</option>
              <option value="ความปลอดภัย">ความปลอดภัย</option>
            </select>
          </div>
          <div>
            <label htmlFor="new-p-loc" className="mb-1.5 block text-sm font-medium text-slate-800">
              พื้นที่ที่พบ *
            </label>
            <input
              id="new-p-loc"
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="เช่น ชุมชนตลาด / โรงเรียน"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-600/20"
            />
          </div>
        </div>

        <div>
          <label htmlFor="new-p-desc" className="mb-1.5 block text-sm font-medium text-slate-800">
            รายละเอียดและผลกระทบ *
          </label>
          <textarea
            id="new-p-desc"
            rows={3}
            required
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="อธิบายว่าปัญหานี้เกิดขึ้นเมื่อไหร่ และส่งผลกระทบกับใครบ้าง..."
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-600/20"
          />
        </div>

        {formError && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
            {formError}
          </div>
        )}

        <button
          type="submit"
          className="w-full rounded-xl bg-orange-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-700"
        >
          ส่งข้อมูลเข้าธนาคารปัญหา
        </button>
      </form>
    </ModalShell>
  );
}
