import { useState } from 'react';
import { ArrowDown, Users } from 'lucide-react';

interface HeroSectionProps {
  onStartDiagnosis: () => void;
}

export function HeroSection({ onStartDiagnosis }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="w-full border-b border-stone-200 bg-[#F8F9F7]">
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-10 lg:pt-16 lg:pb-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-[#14532D] tracking-tight">
                보건복지부 노인일자리 및 사회활동 지원사업 안내 기준
              </p>
              <h1 className="mt-4 font-display text-3xl font-bold leading-snug tracking-tight text-stone-900 break-keep sm:text-4xl lg:text-[2.65rem] lg:leading-[1.28]">
                어르신께 꼭 맞는 노인일자리 참여자격,{' '}
                <span className="sm:block">1분 만에 확인하세요</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-600 break-keep sm:text-lg">
                만 나이, 기초연금 수급 여부, 기초생활수급 현황, 건강보험 가입 형태 등 7가지 핵심 질문에 답하시면 참여 가능한 4대 사업 유형과 준비 서류를 바로 안내해 드립니다.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onStartDiagnosis}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg bg-[#14532D] px-7 py-3.5 text-base font-semibold text-white hover:bg-[#0F3F22] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                지금 자격 확인하기
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="#programs"
                className="inline-flex min-h-[48px] items-center px-2 py-2 text-base font-medium text-stone-700 underline decoration-stone-300 underline-offset-4 hover:text-stone-900 hover:decoration-stone-700 transition-colors whitespace-nowrap shrink-0"
              >
                4대 사업 유형 비교 보기
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-xl border border-stone-200 bg-stone-100">
              {!imgFailed ? (
                <img
                  src="/src/assets/images/senior_community_work_hero_1795753689366.jpg"
                  alt="햇살 가득한 커뮤니티 공간에서 함께 화분을 가꾸며 활기차게 활동하시는 어르신들의 모습"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[260px] flex-col items-center justify-center bg-gradient-to-br from-stone-100 to-stone-200 p-8 text-center">
                  <Users className="h-10 w-10 text-[#14532D]" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-bold text-stone-800">
                    활기찬 노후를 위한 사회활동 지원
                  </p>
                  <p className="mt-1 text-sm text-stone-600">
                    만 60세 이상 어르신 맞춤형 일자리 안내
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 border-t border-stone-200 pt-8 sm:grid-cols-4 sm:gap-8 gap-y-6">
          <div>
            <p className="text-xs font-medium text-stone-500">기본 연령 기준</p>
            <p className="mt-1.5 text-xl font-bold text-stone-900 tabular-nums">만 60세 이상</p>
            <p className="mt-1 text-xs text-stone-600">유형별 만 65세 이상 구분</p>
          </div>
          <div>
            <p className="text-xs font-medium text-stone-500">판정 대상 사업</p>
            <p className="mt-1.5 text-xl font-bold text-stone-900 tabular-nums">4대 주요 유형</p>
            <p className="mt-1 text-xs text-stone-600">공익·역량·공동체·취업지원</p>
          </div>
          <div>
            <p className="text-xs font-medium text-stone-500">진단 문항 수</p>
            <p className="mt-1.5 text-xl font-bold text-stone-900 tabular-nums">총 7단계 문항</p>
            <p className="mt-1 text-xs text-stone-600">만 나이 자동 계산 포함</p>
          </div>
          <div>
            <p className="text-xs font-medium text-stone-500">결과 제공</p>
            <p className="mt-1.5 text-xl font-bold text-stone-900 tabular-nums">즉시 맞춤 안내</p>
            <p className="mt-1 text-xs text-stone-600">제출 서류 및 상담처 포함</p>
          </div>
        </div>
      </div>
    </section>
  );
}
