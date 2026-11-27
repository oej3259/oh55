import { EXCLUSION_CRITERIA } from '../data/eligibilityData';

export function ExclusionGuide() {
  return (
    <section id="exclusions" className="w-full border-t border-stone-200 bg-[#F8F9F7] py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#14532D]">신청 전 꼭 확인하세요</p>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-stone-900 sm:text-3xl">
            노인일자리 공통 참여 제외 대상 5가지
          </h2>
          <p className="mt-2.5 text-base text-stone-600">
            연령과 기초연금 요건을 충족하더라도 아래 항목에 해당할 경우 일부 또는 전체 사업 참여가 제한될 수 있습니다.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {EXCLUSION_CRITERIA.map((item) => (
            <article
              key={item.number}
              className="rounded-xl border border-stone-200 bg-white p-6"
            >
              <p className="font-mono text-sm font-bold text-[#14532D] tabular-nums">
                {item.number}.
              </p>
              <h3 className="mt-2 text-lg font-bold text-stone-900">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-stone-600">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
