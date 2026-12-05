import { ArrowRight, CheckCircle2, CircleDot, Clock, MapPin, Plus, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { ProblemItem, ProblemStatus } from '../types';

interface ProblemsViewProps {
  problems: ProblemItem[];
  onOpenProblemDetail: (id: number) => void;
  onOpenSubmitProblemModal: () => void;
}

function StatusLabel({ status }: { status: ProblemStatus }) {
  if (status === 'open') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
        <CircleDot className="h-3.5 w-3.5" aria-hidden="true" />
        <span>รอผู้พิชิต</span>
      </span>
    );
  }
  if (status === 'progress') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
        <span>กำลังพัฒนา</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
      <span>มีนวัตกรรมแก้แล้ว</span>
    </span>
  );
}

export function ProblemsView({
  problems,
  onOpenProblemDetail,
  onOpenSubmitProblemModal,
}: ProblemsViewProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [status, setStatus] = useState<string>('all');

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return problems.filter((p) => {
      const matchSearch =
        !query ||
        p.title.toLowerCase().includes(query) ||
        p.desc.toLowerCase().includes(query) ||
        p.location.toLowerCase().includes(query);
      const matchCat = category === 'all' || p.category === category;
      const matchStatus = status === 'all' || p.status === status;
      return matchSearch && matchCat && matchStatus;
    });
  }, [problems, search, category, status]);

  return (
    <section className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            ธนาคารปัญหาชุมชน (Community Problem Radar)
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            ค้นหาโจทย์ปัญหาจริงในท้องถิ่น เพื่อรับไปพัฒนาเป็นโครงงานหรือสิ่งประดิษฐ์
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenSubmitProblemModal}
          className="inline-flex items-center gap-1.5 self-start rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>แจ้งปัญหาชุมชนใหม่</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-grow">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ค้นหาปัญหา เช่น ขยะ, ผู้สูงอายุ, เกษตร, น้ำ..."
              aria-label="ค้นหาปัญหาชุมชน"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="กรองตามหมวดหมู่ปัญหา"
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          >
            <option value="all">ทุกหมวดหมู่ปัญหา</option>
            <option value="สิ่งแวดล้อม">สิ่งแวดล้อม</option>
            <option value="สุขภาพ/ผู้สูงอายุ">สุขภาพ/ผู้สูงอายุ</option>
            <option value="เกษตรอัจฉริยะ">เกษตรกรรม</option>
            <option value="ความปลอดภัย">ความปลอดภัย</option>
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            aria-label="กรองตามสถานะ"
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          >
            <option value="all">ทุกสถานะ</option>
            <option value="open">รอผู้พิชิต (ยังไม่มีคนทำ)</option>
            <option value="progress">กำลังพัฒนา</option>
            <option value="solved">มีนวัตกรรมแก้แล้ว</option>
          </select>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
          <span>
            แสดง <strong className="tabular-nums text-slate-800">{filtered.length}</strong> จาก{' '}
            <span className="tabular-nums">{problems.length}</span> ปัญหาในระบบ
          </span>
          {(search || category !== 'all' || status !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setCategory('all');
                setStatus('all');
              }}
              className="font-medium text-blue-700 hover:underline"
            >
              ล้างตัวกรอง
            </button>
          )}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white py-14 text-center">
          <p className="text-sm font-medium text-slate-600">ไม่พบปัญหาที่ตรงกับคำค้นหา</p>
          <p className="mt-1 text-xs text-slate-400">ลองเปลี่ยนคำค้นหาหรือล้างตัวกรองเพื่อดูโจทย์ทั้งหมด</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <article
              key={p.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-slate-500">
                    {p.category} · ความเร่งด่วน{p.urgency}
                  </span>
                  <StatusLabel status={p.status} />
                </div>
                <h3 className="font-display text-base font-bold leading-snug text-slate-900">
                  {p.title}
                </h3>
                <p className="mt-2.5 flex items-center gap-1.5 text-xs text-slate-500">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                  <span>{p.location}</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 line-clamp-3">
                  {p.desc}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-xs text-slate-500">
                  ทีมที่รับโจทย์: <strong className="tabular-nums text-slate-800">{p.challengeCount}</strong> ทีม
                </span>
                <button
                  type="button"
                  onClick={() => onOpenProblemDetail(p.id)}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                >
                  <span>ดูรายละเอียด</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
