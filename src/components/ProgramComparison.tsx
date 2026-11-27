import { useState } from 'react';
import { PROGRAM_REFERENCES } from '../data/eligibilityData';

type AgeFilter = 'all' | '65' | '60';

export function ProgramComparison() {
  const [filter, setFilter] = useState<AgeFilter>('all');

  const filteredPrograms = PROGRAM_REFERENCES.filter((p) => {
    if (filter === 'all') return true;
    return p.ageCategory === filter;
  });

  return (
    <section id="programs" className="w-full border-t border-stone-200 bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#14532D]">노인일자리 4대 사업 안내</p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-stone-900 sm:text-3xl">
              연령과 활동 형태에 따른 사업 유형 비교
            </h2>
            <p className="mt-2.5 text-base text-stone-600">
              보건복지부 개편 명칭과 기존 명칭을 함께 표기하여 어르신과 가족 모두가 쉽게 구분하실 수 있습니다.
            </p>
          </div>

          <div
            role="group"
            aria-label="연령별 사업 필터"
            className="flex items-center gap-1 self-start rounded-lg border border-stone-200 bg-[#F8F9F7] p-1"
          >
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'all'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              전체 유형
            </button>
            <button
              type="button"
              onClick={() => setFilter('65')}
              className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === '65'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              만 65세 이상
            </button>
            <button
              type="button"
              onClick={() => setFilter('60')}
              className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === '60'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              만 60세 이상
            </button>
          </div>
        </div>

        {/* Desktop Table & Mobile Cards */}
        <div className="mt-8 overflow-x-auto rounded-xl border border-stone-200">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="border-b border-stone-200 bg-[#F8F9F7] text-xs font-semibold text-stone-600">
                <th scope="col" className="px-5 py-4">사업 유형</th>
                <th scope="col" className="px-5 py-4">참여 대상</th>
                <th scope="col" className="px-5 py-4">활동 시간</th>
                <th scope="col" className="px-5 py-4">활동비 · 급여 수준</th>
                <th scope="col" className="px-5 py-4">주요 활동 분야</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 bg-white text-sm text-stone-700">
              {filteredPrograms.map((item) => (
                <tr key={item.id} className="align-top hover:bg-stone-50/60 transition-colors">
                  <td className="px-5 py-5">
                    <p className="font-bold text-stone-900 text-base">{item.name}</p>
                    <p className="mt-0.5 text-xs text-stone-500">구 {item.legacyName}</p>
                  </td>
                  <td className="px-5 py-5 leading-relaxed">{item.targetAudience}</td>
                  <td className="px-5 py-5 font-medium text-stone-900 tabular-nums">
                    {item.monthlyHours}
                  </td>
                  <td className="px-5 py-5 font-semibold text-[#14532D] tabular-nums">
                    {item.estimatedPay}
                  </td>
                  <td className="px-5 py-5 leading-relaxed">{item.mainActivities}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs text-stone-500">
          참고: 활동비 및 참여 기간은 매년 보건복지부 사업 안내 지침과 지자체별 수행기관 예산 사정에 따라 일부 조정될 수 있습니다.
        </p>
      </div>
    </section>
  );
}
