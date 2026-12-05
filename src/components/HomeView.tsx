import { ArrowRight, BookOpen, Compass, Rocket, Upload } from 'lucide-react';
import { useState } from 'react';
import { HERO_IMAGE_URL } from '../data/initialData';
import type { ShowcaseItem, TabId } from '../types';

interface HomeViewProps {
  problemsCount: number;
  showcasesCount: number;
  lessonsCount: number;
  featuredShowcases: ShowcaseItem[];
  onSwitchTab: (tab: TabId) => void;
  onOpenSubmitWork: () => void;
  onOpenShowcaseDetail: (id: number) => void;
}

function FeaturedShowcaseCard({
  item,
  onSelect,
}: {
  item: ShowcaseItem;
  onSelect: (id: number) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(item.id)}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left transition-colors hover:border-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        {item.imageUrl && !imgFailed ? (
          <img
            src={item.imageUrl}
            alt={item.title}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className={`flex h-full w-full items-end bg-gradient-to-br ${item.color} p-5 text-white`}>
            <span className="font-display text-lg font-bold line-clamp-2">{item.title}</span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col justify-between p-5 space-y-3">
        <div>
          <p className="text-xs text-slate-500">
            <span>ปีการศึกษา <span className="tabular-nums">{item.year}</span></span>
            <span aria-hidden="true"> · </span>
            <span>{item.team}</span>
          </p>
          <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-slate-900 line-clamp-2 group-hover:text-blue-700 transition-colors">
            {item.title}
          </h3>
        </div>
        <p className="text-xs text-slate-500 border-t border-slate-100 pt-3">
          {item.tags.join(' · ')}
        </p>
      </div>
    </button>
  );
}

export function HomeView({
  problemsCount,
  showcasesCount,
  lessonsCount,
  featuredShowcases,
  onSwitchTab,
  onOpenSubmitWork,
  onOpenShowcaseDetail,
}: HomeViewProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <div className="space-y-14">
      {/* Split-Column Hero Section */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between p-7 sm:p-10 lg:p-12 space-y-6">
            <div className="space-y-4">
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-blue-700">
                พื้นที่บ่มเพาะนักประดิษฐ์รุ่นเยาว์ · Young Innovators Platform
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.18] text-slate-900 text-balance">
                เปลี่ยน <span className="text-orange-600">ปัญหาในชุมชน</span>
                <br />
                ให้เป็น <span className="text-blue-700">นวัตกรรมสร้างสรรค์</span>
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-slate-600">
                ยินดีต้อนรับสู่ <strong>PHICHAI INNO-LAB</strong> แพลตฟอร์มการเรียนรู้แบบลงมือทำจริง
                สำรวจโจทย์ปัญหาใกล้ตัว เรียนรู้เครื่องมือสร้างสิ่งประดิษฐ์ และแบ่งปันผลงานสู่ชุมชน
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onSwitchTab('problems')}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>ออกตามหาปัญหาชุมชน</span>
              </button>
              <button
                type="button"
                onClick={onOpenSubmitWork}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                <Upload className="h-4 w-4" aria-hidden="true" />
                <span>ส่งผลงานนักเรียน</span>
              </button>
              <button
                type="button"
                onClick={() => onSwitchTab('showcase')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 whitespace-nowrap transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
              >
                <span>ชมผลงานทั้งหมด</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[400px] bg-slate-100">
            {!heroImgFailed ? (
              <img
                src={HERO_IMAGE_URL}
                alt="นักเรียนกำลังร่วมกันพัฒนาสิ่งประดิษฐ์ Micro:bit และเซ็นเซอร์ในห้องปฏิบัติการ PHICHAI INNO-LAB"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-blue-950 p-8 text-center text-white">
                <Rocket className="mb-3 h-10 w-10 text-blue-300" aria-hidden="true" />
                <p className="font-display text-lg font-semibold">PHICHAI INNO-LAB Maker Space</p>
                <p className="mt-1 text-sm text-slate-300">พื้นที่เรียนรู้และสร้างสรรค์ต้นแบบนวัตกรรม</p>
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent lg:bg-gradient-to-r lg:from-white/10 lg:via-transparent lg:to-transparent"
            />
          </div>
        </div>

        {/* Full-Width 4-Column Live Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-200 border-t border-slate-200 bg-slate-50/70">
          <div className="px-6 py-5">
            <div className="font-display text-2xl sm:text-3xl font-bold tabular-nums text-orange-600">
              {problemsCount}
            </div>
            <div className="mt-1 text-xs sm:text-sm text-slate-600">ปัญหาชุมชนในระบบ</div>
          </div>
          <div className="px-6 py-5">
            <div className="font-display text-2xl sm:text-3xl font-bold tabular-nums text-blue-700">
              {showcasesCount}
            </div>
            <div className="mt-1 text-xs sm:text-sm text-slate-600">ผลงานนวัตกรรมนักเรียน</div>
          </div>
          <div className="px-6 py-5">
            <div className="font-display text-2xl sm:text-3xl font-bold tabular-nums text-indigo-700">
              {lessonsCount}
            </div>
            <div className="mt-1 text-xs sm:text-sm text-slate-600">คอร์สเรียนนวัตกร</div>
          </div>
          <div className="px-6 py-5">
            <div className="font-display text-2xl sm:text-3xl font-bold tabular-nums text-emerald-700">
              32+
            </div>
            <div className="mt-1 text-xs sm:text-sm text-slate-600">นักประดิษฐ์รุ่นเยาว์</div>
          </div>
        </div>
      </section>

      {/* 3-Step Ecosystem Flow */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 text-balance">
              วงจรการพัฒนานวัตกร PHICHAI INNO-LAB
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              3 ขั้นตอนสำคัญในการสร้างสรรค์สิ่งประดิษฐ์ที่ตอบโจทย์และใช้งานได้จริงในชุมชน
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <button
            type="button"
            onClick={() => onSwitchTab('problems')}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 text-left transition-colors hover:border-orange-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            <div>
              <div className="mb-5 flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600 transition-transform group-hover:scale-105">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs font-medium text-slate-400">01 · Empathize</span>
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                1. ค้นหาปัญหาในชุมชน
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                สำรวจโจทย์จริงจากคนในพื้นที่ โรงเรียน และชุมชน เพื่อเลือกปัญหาที่อยากเข้าไปช่วยแก้ไข
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-orange-600">
              <span>เปิดธนาคารปัญหา</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSwitchTab('learn')}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 text-left transition-colors hover:border-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <div>
              <div className="mb-5 flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition-transform group-hover:scale-105">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs font-medium text-slate-400">02 · Learn & Build</span>
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                2. แหล่งเรียนรู้ของนวัตกร
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                ติดอาวุธทักษะ Design Thinking, Micro:bit, IoT, AI และการสร้างต้นแบบอย่างเป็นขั้นตอน
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-blue-700">
              <span>เข้าสู่บทเรียน</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSwitchTab('showcase')}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 text-left transition-colors hover:border-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            <div>
              <div className="mb-5 flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition-transform group-hover:scale-105">
                  <Rocket className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs font-medium text-slate-400">03 · Share Impact</span>
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                3. แสดงผลงานนักเรียน
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                นำเสนอนวัตกรรมที่สร้างเสร็จแล้ว พร้อมบันทึกผลลัพธ์การนำไปแก้ปัญหาจริงในชุมชน
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700">
              <span>ชมหอแสดงผลงาน</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </button>
        </div>
      </section>

      {/* Featured Student Innovations Strip */}
      {featuredShowcases.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 text-balance">
                ผลงานนวัตกรรมเด่นจากนักเรียน
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                ตัวอย่างสิ่งประดิษฐ์ที่พัฒนาจากโจทย์ปัญหาจริงในโรงเรียนและชุมชน
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSwitchTab('showcase')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
            >
              <span>ดูทั้งหมด</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredShowcases.slice(0, 3).map((item) => (
              <FeaturedShowcaseCard
                key={item.id}
                item={item}
                onSelect={onOpenShowcaseDetail}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
