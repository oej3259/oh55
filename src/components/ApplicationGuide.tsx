import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { APPLICATION_STEPS, FAQ_ITEMS } from '../data/eligibilityData';

export function ApplicationGuide() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <section id="apply" className="w-full border-t border-stone-200 bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* 4-Step Application Guide */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#14532D]">접수부터 선발까지</p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-stone-900 sm:text-3xl">
              노인일자리 신청 절차 안내
            </h2>
            <p className="mt-2.5 text-base text-stone-600">
              자가진단으로 참여 가능 유형을 확인하셨다면, 거주지 관할 수행기관을 통해 접수하실 수 있습니다.
            </p>

            <ol className="mt-8 divide-y divide-stone-200 border-t border-b border-stone-200">
              {APPLICATION_STEPS.map((item) => (
                <li key={item.step} className="flex gap-5 py-5">
                  <span className="font-mono text-lg font-bold text-[#14532D] tabular-nums shrink-0">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-stone-900">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Interactive FAQ */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#14532D]">자주 묻는 질문</p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-stone-900 sm:text-3xl">
              어르신이 가장 궁금해하시는 점
            </h2>
            <p className="mt-2.5 text-base text-stone-600">
              기초연금 미수급, 부부 동시 신청 등 자주 혼동되는 기준을 정리했습니다.
            </p>

            <div className="mt-8 divide-y divide-stone-200 border-t border-b border-stone-200">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                    >
                      <span className="text-base font-semibold text-stone-900">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-stone-500 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-sm leading-relaxed text-stone-600">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
