import { ArrowLeft, Heart, Rocket, ShieldCheck } from 'lucide-react';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import { COLOR_THEMES, PRESET_TAGS } from '../data/initialData';
import type { ProblemItem, SessionUser, ShowcaseItem } from '../types';

interface SubmitWorkViewProps {
  problems: ProblemItem[];
  currentUser: SessionUser | null;
  preselectProblemId: number | null;
  onBack: () => void;
  onSubmitShowcase: (item: Omit<ShowcaseItem, 'id' | 'likes'>) => void;
}

export function SubmitWorkView({
  problems,
  currentUser,
  preselectProblemId,
  onBack,
  onSubmitShowcase,
}: SubmitWorkViewProps) {
  const [title, setTitle] = useState('');
  const [team, setTeam] = useState(
    currentUser ? `${currentUser.name} (${currentUser.role})` : ''
  );
  const [year, setYear] = useState('2569');
  const [selectedProblemValue, setSelectedProblemValue] = useState<string>(
    preselectProblemId ? String(preselectProblemId) : problems[0] ? String(problems[0].id) : 'custom'
  );
  const [customProblem, setCustomProblem] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [customTagsInput, setCustomTagsInput] = useState('');
  const [concept, setConcept] = useState('');
  const [impact, setImpact] = useState('');
  const [mediaUrl, setMediaUrl] = useState('');
  const [selectedColor, setSelectedColor] = useState(COLOR_THEMES[0].gradientClass);
  const [formError, setFormError] = useState<string | null>(null);
  const initializedUserRef = useRef<string | null>(currentUser?.email ?? null);

  useEffect(() => {
    if (preselectProblemId) {
      setSelectedProblemValue(String(preselectProblemId));
    }
  }, [preselectProblemId]);

  useEffect(() => {
    if (currentUser && initializedUserRef.current !== currentUser.email) {
      initializedUserRef.current = currentUser.email;
      setTeam(`${currentUser.name} (${currentUser.role})`);
    }
  }, [currentUser]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const combinedTags = (() => {
    const customList = customTagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    const merged = Array.from(new Set([...selectedTags, ...customList]));
    return merged.length > 0 ? merged : ['นวัตกรรมนักเรียน'];
  })();

  const problemInfo = (() => {
    if (selectedProblemValue === 'custom') {
      return {
        problemId: 0,
        problemTitle: customProblem.trim() || 'แก้ปัญหาในโรงเรียนและชุมชน',
      };
    }
    const found = problems.find((p) => String(p.id) === selectedProblemValue);
    return found
      ? { problemId: found.id, problemTitle: found.title }
      : { problemId: 0, problemTitle: 'แก้ปัญหาในชุมชน' };
  })();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanTeam = team.trim();
    const cleanConcept = concept.trim();
    const cleanImpact = impact.trim();
    const cleanMedia = mediaUrl.trim();

    if (!cleanTitle || !cleanTeam || !cleanConcept || !cleanImpact) {
      setFormError('กรุณากรอกข้อมูลในช่องที่จำเป็นให้ครบถ้วน');
      return;
    }
    if (selectedProblemValue === 'custom' && !customProblem.trim()) {
      setFormError('กรุณาระบุชื่อปัญหาชุมชนที่ผลงานนี้ช่วยแก้ไข');
      return;
    }
    if (cleanMedia && !cleanMedia.startsWith('http://') && !cleanMedia.startsWith('https://')) {
      setFormError('ลิงก์รูปภาพหรือวิดีโอสาธิตต้องขึ้นต้นด้วย http:// หรือ https://');
      return;
    }

    setFormError(null);
    onSubmitShowcase({
      title: cleanTitle,
      team: cleanTeam,
      year,
      problemId: problemInfo.problemId,
      problemTitle: problemInfo.problemTitle,
      tags: combinedTags,
      color: selectedColor,
      concept: cleanConcept,
      impact: cleanImpact,
      mediaUrl: cleanMedia,
    });
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Inno-Showcase Submission
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900">
            ส่งผลงานนวัตกรรมนักเรียน
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            บันทึกเรื่องราวสิ่งประดิษฐ์ของคุณเพื่อนำไปจัดแสดงบนหอแสดงผลงาน PHICHAI INNO-LAB
          </p>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 self-start rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>กลับไปหน้าผลงาน</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Column */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
        >
          <div>
            <label htmlFor="sub-title" className="mb-1.5 block text-sm font-medium text-slate-800">
              1. ชื่อผลงานนวัตกรรม *
            </label>
            <input
              id="sub-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="เช่น Smart Flood: เซ็นเซอร์แจ้งเตือนน้ำท่วมฉับพลัน"
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="sub-team" className="mb-1.5 block text-sm font-medium text-slate-800">
                2. ชื่อทีม / ผู้พัฒนา & ระดับชั้น *
              </label>
              <input
                id="sub-team"
                type="text"
                required
                value={team}
                onChange={(e) => setTeam(e.target.value)}
                placeholder="เช่น ทีมนักคิด ม.2/1 (น้องนนท์, น้องมิน)"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              />
            </div>
            <div>
              <label htmlFor="sub-year" className="mb-1.5 block text-sm font-medium text-slate-800">
                ปีการศึกษา *
              </label>
              <select
                id="sub-year"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              >
                <option value="2569">2569</option>
                <option value="2568">2568</option>
                <option value="2567">2567</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="sub-problem" className="mb-1.5 block text-sm font-medium text-slate-800">
              3. ผลงานนี้แก้ปัญหาชุมชนเรื่องใด? *
            </label>
            <select
              id="sub-problem"
              value={selectedProblemValue}
              onChange={(e) => setSelectedProblemValue(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            >
              {problems.map((p) => (
                <option key={p.id} value={String(p.id)}>
                  [{p.category}] {p.title}
                </option>
              ))}
              <option value="custom">อื่นๆ (ระบุชื่อปัญหาด้วยตนเอง)</option>
            </select>

            {selectedProblemValue === 'custom' && (
              <input
                type="text"
                required
                value={customProblem}
                onChange={(e) => setCustomProblem(e.target.value)}
                placeholder="ระบุชื่อปัญหาชุมชนที่ผลงานนี้ช่วยแก้ไข..."
                className="mt-2.5 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              />
            )}
            <p className="mt-1.5 text-xs text-emerald-700">
              หากเลือกปัญหาจากธนาคารปัญหา ระบบจะอัปเดตสถานะปัญหานั้นเป็น &ldquo;มีนวัตกรรมแก้แล้ว&rdquo; ให้อัตโนมัติ
            </p>
          </div>

          <div>
            <span className="mb-2 block text-sm font-medium text-slate-800">
              4. เทคโนโลยี / หมวดหมู่ที่ใช้ (เลือกได้หลายข้อ)
            </span>
            <div className="mb-2.5 flex flex-wrap gap-2">
              {PRESET_TAGS.map((tag) => {
                const active = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-emerald-600 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    #{tag}
                  </button>
                );
              })}
            </div>
            <input
              type="text"
              value={customTagsInput}
              onChange={(e) => setCustomTagsInput(e.target.value)}
              placeholder="หรือพิมพ์แท็กเพิ่มเติม คั่นด้วยเครื่องหมายจุลภาค เช่น หุ่นยนต์, รักษ์โลก"
              aria-label="แท็กเทคโนโลยีเพิ่มเติม"
              className="w-full rounded-xl border border-slate-200 px-4 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            />
          </div>

          <div>
            <label htmlFor="sub-concept" className="mb-1.5 block text-sm font-medium text-slate-800">
              5. แนวคิดและหลักการทำงานของสิ่งประดิษฐ์ *
            </label>
            <textarea
              id="sub-concept"
              rows={3}
              required
              value={concept}
              onChange={(e) => setConcept(e.target.value)}
              placeholder="อธิบายว่าผลงานนี้ทำงานอย่างไร ใช้อุปกรณ์หรือเซ็นเซอร์อะไรบ้าง..."
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            />
          </div>

          <div>
            <label htmlFor="sub-impact" className="mb-1.5 block text-sm font-medium text-slate-800">
              6. ผลลัพธ์จากการทดลองใช้จริง *
            </label>
            <textarea
              id="sub-impact"
              rows={2}
              required
              value={impact}
              onChange={(e) => setImpact(e.target.value)}
              placeholder="เช่น นำไปทดลองใช้ที่โรงอาหาร 1 สัปดาห์ พบว่าช่วยลดปัญหาได้..."
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="sub-media" className="mb-1.5 block text-sm font-medium text-slate-800">
                7. ลิงก์รูปภาพ / วิดีโอสาธิต (ถ้ามี)
              </label>
              <input
                id="sub-media"
                type="url"
                value={mediaUrl}
                onChange={(e) => setMediaUrl(e.target.value)}
                placeholder="https://youtube.com/... หรือ Google Drive"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              />
            </div>

            <div>
              <span className="mb-2 block text-sm font-medium text-slate-800">
                8. เลือกสีธีมของการ์ดผลงาน
              </span>
              <div className="flex items-center gap-3 pt-1">
                {COLOR_THEMES.map((theme) => {
                  const active = selectedColor === theme.gradientClass;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => setSelectedColor(theme.gradientClass)}
                      aria-label={`เลือกสีธีม ${theme.label}`}
                      aria-pressed={active}
                      className={`h-8 w-8 rounded-full ${theme.previewBg} transition-transform ${
                        active ? 'ring-2 ring-slate-900 ring-offset-2 scale-105' : 'opacity-85 hover:opacity-100'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {formError && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
              {formError}
            </div>
          )}

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
          >
            <Rocket className="h-5 w-5" aria-hidden="true" />
            <span>ส่งผลงานขึ้นหอแสดง PHICHAI INNO-LAB</span>
          </button>
        </form>

        {/* Live Preview Column */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold uppercase tracking-wider text-slate-500">
              ตัวอย่างการ์ดผลงานที่จะแสดงบนเว็บ
            </span>
            <span className="font-medium text-blue-700">Live Preview</span>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className={`flex h-36 flex-col justify-between bg-gradient-to-br ${selectedColor} p-5 text-white transition-all`}>
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/85">
                  ปีการศึกษา <span className="tabular-nums">{year}</span>
                </span>
                <span className="inline-flex items-center gap-1 tabular-nums text-white/95">
                  <Heart className="h-3.5 w-3.5 text-rose-200" aria-hidden="true" />
                  <span>0</span>
                </span>
              </div>
              <h3 className="font-display text-lg font-bold leading-snug line-clamp-2">
                {title.trim() || 'ชื่อผลงานนวัตกรรมของคุณ'}
              </h3>
            </div>

            <div className="p-5 space-y-3">
              <p className="text-xs text-slate-500">
                ผู้พัฒนา: <strong className="font-medium text-slate-800">{team.trim() || 'ทีมนักประดิษฐ์ PHICHAI INNO-LAB'}</strong>
              </p>

              <div className="rounded-xl bg-orange-50/80 px-3.5 py-2.5 text-xs text-orange-900">
                <strong className="font-semibold text-orange-800">แก้ปัญหาชุมชน: </strong>
                {problemInfo.problemTitle}
              </div>

              <p className="text-sm leading-relaxed text-slate-600 line-clamp-2">
                {concept.trim() || 'คำอธิบายแนวคิดและหลักการทำงานของสิ่งประดิษฐ์จะแสดงที่นี่...'}
              </p>

              <p className="border-t border-slate-100 pt-3 text-xs font-medium text-slate-500">
                {combinedTags.join(' · ')}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
            <div>
              <p className="font-semibold">คำแนะนำเรื่องความปลอดภัย (PDPA)</p>
              <p className="mt-0.5 text-amber-800">
                แนะนำให้ใช้ชื่อทีมหรือชื่อเล่น + ระดับชั้น เช่น{' '}
                <em>&ldquo;ทีมนักคิด (ม.2)&rdquo;</em> แทนการใส่ชื่อ-นามสกุลจริงบนหน้าเว็บสาธารณะ
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
