import { Heart, Plus, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { ShowcaseItem } from '../types';

interface ShowcaseViewProps {
  showcases: ShowcaseItem[];
  onOpenSubmitWork: () => void;
  onOpenShowcaseDetail: (id: number) => void;
  onLikeShowcase: (id: number) => void;
}

function ShowcaseCardCover({
  item,
}: {
  item: ShowcaseItem;
}) {
  const [imgError, setImgError] = useState(false);

  if (item.imageUrl && !imgError) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <img
          src={item.imageUrl}
          alt={item.title}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
          <div className="min-w-0">
            <p className="text-xs font-medium text-white/80">
              ปีการศึกษา <span className="tabular-nums">{item.year}</span>
            </p>
            <h3 className="mt-1 font-display text-lg font-bold leading-snug line-clamp-2">
              {item.title}
            </h3>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-black/35 px-2.5 py-1 text-xs font-medium tabular-nums backdrop-blur-sm">
            <Heart className="h-3.5 w-3.5 text-rose-400" aria-hidden="true" />
            <span>{item.likes}</span>
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex h-40 flex-col justify-between bg-gradient-to-br ${item.color} p-6 text-white`}>
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-medium text-white/85">
          ปีการศึกษา <span className="tabular-nums">{item.year}</span>
        </span>
        <span className="inline-flex items-center gap-1 font-medium tabular-nums text-white/95">
          <Heart className="h-3.5 w-3.5 text-rose-200" aria-hidden="true" />
          <span>{item.likes}</span>
        </span>
      </div>
      <h3 className="font-display text-lg font-bold leading-snug line-clamp-2">
        {item.title}
      </h3>
    </div>
  );
}

export function ShowcaseView({
  showcases,
  onOpenSubmitWork,
  onOpenShowcaseDetail,
  onLikeShowcase,
}: ShowcaseViewProps) {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return showcases;
    return showcases.filter(
      (s) =>
        s.title.toLowerCase().includes(query) ||
        s.team.toLowerCase().includes(query) ||
        s.problemTitle.toLowerCase().includes(query) ||
        s.tags.some((t) => t.toLowerCase().includes(query))
    );
  }, [showcases, search]);

  return (
    <section className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            หอแสดงผลงานนักเรียน (Inno-Showcase)
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            รวมสิ่งประดิษฐ์และนวัตกรรมของนักเรียน ที่สร้างขึ้นเพื่อแก้ปัญหาจริงในชุมชน
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ค้นหาชื่อผลงาน / เทคโนโลยี..."
              aria-label="ค้นหาผลงานนักเรียน"
              className="w-full sm:w-64 rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          </div>
          <button
            type="button"
            onClick={onOpenSubmitWork}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>ส่งผลงานเข้าหอแสดง</span>
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white py-14 text-center">
          <p className="text-sm font-medium text-slate-600">ไม่พบผลงานที่ตรงกับคำค้นหา</p>
          <p className="mt-1 text-xs text-slate-400">ลองค้นด้วยคำว่า Micro:bit, IoT, AI หรือชื่อทีม</p>
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              className="mt-3 text-xs font-semibold text-blue-700 hover:underline"
            >
              ล้างคำค้นหา
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((s) => (
            <article
              key={s.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-slate-300"
            >
              <div>
                <ShowcaseCardCover item={s} />

                <div className="p-6 space-y-3.5">
                  <div className="text-xs text-slate-500">
                    ผู้พัฒนา: <strong className="font-medium text-slate-800">{s.team}</strong>
                  </div>

                  <div className="rounded-xl bg-orange-50/80 px-3.5 py-2.5 text-xs leading-relaxed text-orange-900">
                    <strong className="font-semibold text-orange-800">แก้ปัญหาชุมชน: </strong>
                    {s.problemTitle}
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600 line-clamp-2">
                    {s.concept}
                  </p>

                  <p className="text-xs font-medium text-slate-500">
                    {s.tags.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 border-t border-slate-100 px-6 py-4">
                <button
                  type="button"
                  onClick={() => onOpenShowcaseDetail(s.id)}
                  className="flex-1 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  ดูแนวคิดและผลลัพธ์
                </button>
                <button
                  type="button"
                  onClick={() => onLikeShowcase(s.id)}
                  aria-label={`ปรบมือให้กำลังใจผลงาน ${s.title}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-semibold tabular-nums text-rose-700 transition-colors hover:bg-rose-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                >
                  <span>👏</span>
                  <span>{s.likes}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
