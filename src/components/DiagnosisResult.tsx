import { useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  CheckCircle2,
  Copy,
  FileText,
  Phone,
  Printer,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  DIAGNOSIS_QUESTIONS,
  DiagnosisAnswers,
  DiagnosisSummary,
  EligibilityLevel,
} from '../data/eligibilityData';

interface DiagnosisResultProps {
  answers: DiagnosisAnswers;
  summary: DiagnosisSummary;
  largeText: boolean;
  onEditStep: (stepIndex: number) => void;
  onReset: () => void;
  onViewMatchedUnits: () => void;
}

export function DiagnosisResult({
  answers,
  summary,
  largeText,
  onEditStep,
  onReset,
  onViewMatchedUnits,
}: DiagnosisResultProps) {
  const [copied, setCopied] = useState(false);

  const getAnswerLabel = (questionIndex: number) => {
    const q = DIAGNOSIS_QUESTIONS[questionIndex];
    const selectedValue = answers[q.id];
    const found = q.options.find((o) => o.value === selectedValue);
    if (q.id === 'ageBracket' && answers.calculatedAge !== undefined) {
      return `${found?.label ?? ''} (만 ${answers.calculatedAge}세)`;
    }
    return found?.label ?? '미선택';
  };

  const handleCopySummary = async () => {
    const lines = [
      '[노인일자리 참여자격 자가진단 결과]',
      `종합 안내: ${summary.headline}`,
      '',
      '[유형별 판정 결과]',
      ...summary.programResults.map(
        (p) => `- ${p.name} (${p.legacyName}): ${p.statusLabel} | ${p.summaryReason}`
      ),
      '',
      '[기본 준비 서류]',
      ...summary.generalChecklist.map((doc) => `- ${doc}`),
      '',
      '수행기관: 사회복지법인 중문복지재단 천안시시니어클럽 (041-415-2000)',
      '기관주소: 충청남도 천안시 동남구 천안천공원3길 27-20 (사직동, 어르신일자리복지센터 2층)',
      '기관홈페이지: https://www.cascsniorclub.co.kr/',
      '정부문의처: 보건복지상담센터 129 / 한국노인인력개발원 1588-1697',
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const renderStatusBadge = (status: EligibilityLevel, label: string) => {
    if (status === 'eligible') {
      return (
        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#14532D]">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{label}</span>
        </span>
      );
    }
    if (status === 'conditional') {
      return (
        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#9A3412]">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{label}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-500">
        <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  };

  const bodyTextClass = largeText ? 'text-base leading-relaxed' : 'text-sm leading-relaxed';
  const cardTitleClass = largeText ? 'text-xl font-bold' : 'text-lg font-bold';

  return (
    <div className="space-y-8">
      {/* Overall Verdict Banner */}
      <div className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#14532D]">
              자가진단 판정 결과 · 총 4대 유형 분석 완료
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-stone-900 sm:text-3xl">
              {summary.headline}
            </h3>
            <p className={`mt-3 text-stone-600 ${largeText ? 'text-lg' : 'text-base'}`}>
              {summary.subtext}
            </p>
            {(summary.eligibleCount > 0 || summary.conditionalCount > 0) && (
              <div className="no-print mt-5">
                <button
                  type="button"
                  onClick={onViewMatchedUnits}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F3F22] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>내 자격에 맞는 천안시시니어클럽 사업단 보기</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          <div className="no-print flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-800 hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>{copied ? '결과가 복사되었습니다' : '결과 요약 복사'}</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-800 hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>인쇄하기</span>
            </button>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-stone-900 px-4 py-2 text-sm font-medium text-white hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>처음부터 다시하기</span>
            </button>
          </div>
        </div>

        {/* Editable Input Summary Strip */}
        <div className="mt-8 border-t border-stone-200 pt-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <p className="text-sm font-semibold text-stone-800">
              내가 선택한 조건 확인 (항목을 누르면 해당 질문만 바로 수정할 수 있습니다)
            </p>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {DIAGNOSIS_QUESTIONS.map((q, idx) => (
              <button
                key={q.id}
                type="button"
                onClick={() => onEditStep(idx)}
                className="flex items-center justify-between gap-3 rounded-lg border border-stone-200 bg-[#F8F9F7] px-3.5 py-2.5 text-left hover:border-stone-400 hover:bg-stone-100 transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <span className="block text-xs font-medium text-stone-500">
                    {q.stepNumber}. {q.id === 'ageBracket' ? '연령' : q.id === 'residency' ? '거주 상태' : q.id === 'pension' ? '연금 수급' : q.id === 'livelihood' ? '기초생활수급' : q.id === 'healthInsurance' ? '건강보험' : q.id === 'longTermCare' ? '장기요양등급' : '타 일자리 참여'}
                  </span>
                  <span className="block truncate text-sm font-semibold text-stone-900">
                    {getAnswerLabel(idx)}
                  </span>
                </div>
                <span className="text-xs font-medium text-[#14532D] shrink-0">수정</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 4 Program Results Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {summary.programResults.map((program) => {
          const isEligible = program.status === 'eligible';
          const isConditional = program.status === 'conditional';
          const cardSurface = isEligible
            ? 'border-[#14532D]/30 bg-white'
            : isConditional
              ? 'border-[#9A3412]/25 bg-white'
              : 'border-stone-200 bg-stone-50/70';

          return (
            <article
              key={program.id}
              className={`flex flex-col justify-between rounded-xl border p-6 sm:p-7 ${cardSurface}`}
            >
              <div>
                <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-4">
                  <div>
                    <p className="text-xs font-medium text-stone-500">
                      {program.legacyName} · {program.ageRule}
                    </p>
                    <h4 className={`mt-1 text-stone-900 ${cardTitleClass}`}>{program.name}</h4>
                  </div>
                  <div className="shrink-0 pt-0.5">
                    {renderStatusBadge(program.status, program.statusLabel)}
                  </div>
                </div>

                <dl className="mt-4 space-y-3">
                  <div>
                    <dt className="text-xs font-medium text-stone-500">활동 시간 및 예상 보수</dt>
                    <dd className={`mt-0.5 font-semibold text-stone-900 tabular-nums ${largeText ? 'text-base' : 'text-sm'}`}>
                      {program.hoursAndPay}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-medium text-stone-500">판정 사유</dt>
                    <dd className={`mt-0.5 text-stone-700 ${bodyTextClass}`}>
                      {program.summaryReason}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-medium text-stone-500">안내 및 권장 사항</dt>
                    <dd
                      className={`mt-0.5 font-medium ${
                        isEligible
                          ? 'text-[#14532D]'
                          : isConditional
                            ? 'text-[#9A3412]'
                            : 'text-stone-600'
                      } ${bodyTextClass}`}
                    >
                      {program.actionTip}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-5 border-t border-stone-200 pt-4">
                <p className="text-xs font-medium text-stone-500">대표 활동 예시</p>
                <p className="mt-1 text-sm text-stone-700">
                  {program.examples.join(' · ')}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Checklist & Official Helpline Strip */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-stone-200 bg-white p-6 lg:col-span-7">
          <div className="flex items-center gap-2 text-stone-900">
            <FileText className="h-5 w-5 text-[#14532D]" aria-hidden="true" />
            <h4 className="text-lg font-bold">신청 시 기본 준비 서류 및 선발 참고사항</h4>
          </div>
          <ul className={`mt-4 space-y-2.5 text-stone-700 ${bodyTextClass}`}>
            {summary.generalChecklist.map((item, idx) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="font-mono text-xs font-bold text-[#14532D] pt-1 tabular-nums shrink-0">
                  0{idx + 1}.
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className={`mt-5 border-t border-stone-200 pt-4 text-stone-600 ${bodyTextClass}`}>
            {summary.priorityTip}
          </p>
        </div>

        <div className="rounded-xl border border-stone-200 bg-white p-6 lg:col-span-5">
          <div className="flex items-center gap-2 text-stone-900">
            <Phone className="h-5 w-5 text-[#14532D]" aria-hidden="true" />
            <h4 className="text-lg font-bold">공식 상담 및 신청 창구</h4>
          </div>
          <div className="mt-4 space-y-4">
            <div className="border-b border-stone-200 pb-3">
              <p className="text-xs font-medium text-stone-500">천안시시니어클럽 (방문·전화 상담)</p>
              <p className="mt-0.5 font-mono text-lg font-bold text-stone-900 tabular-nums">
                041-415-2000 · 041-415-2090
              </p>
              <p className="mt-1 text-sm text-stone-600">
                충청남도 천안시 동남구 천안천공원3길 27-20 (사직동, 어르신일자리복지센터 2층)
              </p>
            </div>
            <div className="border-b border-stone-200 pb-3">
              <p className="text-xs font-medium text-stone-500">정부·유관기관 대표 안내</p>
              <p className="mt-0.5 font-mono text-base font-bold text-stone-900 tabular-nums">
                보건복지상담센터 129 · 한국노인인력개발원 1588-1697
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-stone-500">기관 및 온라인 일자리 안내</p>
              <div className="mt-1.5 flex flex-wrap gap-4 text-sm font-semibold text-[#14532D]">
                <a
                  href="https://www.cascsniorclub.co.kr/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-[#0F3F22]"
                >
                  천안시시니어클럽 홈페이지
                </a>
                <a
                  href="https://www.seniorro.or.kr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-[#0F3F22]"
                >
                  노인일자리 여기
                </a>
                <a
                  href="https://www.bokjiro.go.kr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-[#0F3F22]"
                >
                  복지로
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
