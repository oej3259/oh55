import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Calculator, Check, RotateCcw } from 'lucide-react';
import {
  AgeBracket,
  DIAGNOSIS_QUESTIONS,
  DiagnosisAnswers,
  DiagnosisSummary,
  evaluateEligibility,
} from '../data/eligibilityData';
import { DiagnosisResult } from './DiagnosisResult';

interface DiagnosisWizardProps {
  onDiagnosisChange?: (summary: DiagnosisSummary | null) => void;
  onViewMatchedUnits?: () => void;
}

export function DiagnosisWizard({
  onDiagnosisChange,
  onViewMatchedUnits,
}: DiagnosisWizardProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<DiagnosisAnswers>({});
  const [showResult, setShowResult] = useState(false);
  const [editingFromResult, setEditingFromResult] = useState(false);
  const [largeText, setLargeText] = useState(false);

  // Birth year calculator helper state
  const currentYear = new Date().getFullYear();
  const [birthYearInput, setBirthYearInput] = useState<string>('');
  const [birthdayPassed, setBirthdayPassed] = useState<boolean>(true);

  const activeQuestion = DIAGNOSIS_QUESTIONS[currentStep];
  const totalSteps = DIAGNOSIS_QUESTIONS.length;
  const currentAnswer = answers[activeQuestion.id];

  const handleSelectOption = (value: string) => {
    const updatedAnswers: DiagnosisAnswers = {
      ...answers,
      [activeQuestion.id]: value,
    };
    if (activeQuestion.id === 'ageBracket' && value !== answers.ageBracket) {
      delete updatedAnswers.calculatedAge;
      delete updatedAnswers.birthYear;
      setBirthYearInput('');
    }
    setAnswers(updatedAnswers);
  };

  const applyBirthYearCalculation = (yearStr: string, passed: boolean) => {
    setBirthYearInput(yearStr);
    setBirthdayPassed(passed);

    const parsedYear = Number(yearStr);
    if (!Number.isInteger(parsedYear) || parsedYear < 1915 || parsedYear > currentYear) {
      return;
    }

    const exactAge = currentYear - parsedYear - (passed ? 0 : 1);
    let bracket: AgeBracket = 'under_60';
    if (exactAge >= 65) {
      bracket = '65_plus';
    } else if (exactAge >= 60) {
      bracket = '60_to_64';
    }

    setAnswers((prev) => ({
      ...prev,
      ageBracket: bracket,
      birthYear: parsedYear,
      birthdayPassed: passed,
      calculatedAge: exactAge,
    }));
  };

  const handleNext = () => {
    if (!currentAnswer) return;

    // Early helpful shortcut: if under 60 or not eligible resident or grade 1-5,
    // allow viewing result or continuing. Wait: let's keep full flow smooth or allow immediate result if under 60?
    // Actually, completing all 7 or jumping to result on hard gate: if user selects under_60,
    // all remaining pension/livelihood questions might feel unnecessary! Let's check:
    // If ageBracket === 'under_60' or residency === 'not_eligible' or longTermCare === 'grade_1_to_5',
    // we can complete immediately OR let them review. Actually, letting users see the result right away
    // when a hard global restriction applies saves seniors unnecessary clicks!
    // Wait: let's show a clear notice or advance normally unless editing from result.
    if (editingFromResult) {
      setEditingFromResult(false);
      setShowResult(true);
      return;
    }

    if (currentStep < totalSteps - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const handlePrev = () => {
    if (editingFromResult) {
      setEditingFromResult(false);
      setShowResult(true);
      return;
    }
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setBirthYearInput('');
    setBirthdayPassed(true);
    setCurrentStep(0);
    setShowResult(false);
    setEditingFromResult(false);
  };

  const handleEditStepFromResult = (stepIndex: number) => {
    setCurrentStep(stepIndex);
    setEditingFromResult(true);
    setShowResult(false);
  };

  const allAnswered = DIAGNOSIS_QUESTIONS.every((q) => Boolean(answers[q.id]));
  const progressPercent = showResult
    ? 100
    : Math.round(((currentStep + (currentAnswer ? 1 : 0)) / totalSteps) * 100);

  const summary = useMemo(() => evaluateEligibility(answers), [answers]);

  useEffect(() => {
    if (!onDiagnosisChange) return;
    if (showResult) {
      onDiagnosisChange(summary);
    } else if (Object.keys(answers).length === 0) {
      onDiagnosisChange(null);
    }
  }, [showResult, answers, onDiagnosisChange, summary]);

  return (
    <section id="diagnosis" className="w-full py-12 lg:py-16">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Heading + Workspace Toolbar */}
        <div className="flex flex-col gap-4 border-b border-stone-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-[#14532D]">단계별 자격 자가진단</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-stone-900 sm:text-3xl">
              참여자격 확인하기
            </h2>
          </div>

          <div className="no-print flex flex-wrap items-center gap-3">
            {/* Large Text Accessibility Toggle (in workspace toolbar, never in top bar) */}
            <div
              role="group"
              aria-label="글자 크기 설정"
              className="flex items-center gap-1 rounded-lg border border-stone-200 bg-white p-1"
            >
              <button
                type="button"
                onClick={() => setLargeText(false)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  !largeText
                    ? 'bg-stone-900 text-white'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                보통 글씨
              </button>
              <button
                type="button"
                onClick={() => setLargeText(true)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  largeText
                    ? 'bg-stone-900 text-white'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                큰 글씨 보기
              </button>
            </div>

            {(Object.keys(answers).length > 0 || showResult) && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>초기화</span>
              </button>
            )}
          </div>
        </div>

        <div className="mt-8">
          {showResult ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
            >
              <DiagnosisResult
                answers={answers}
                summary={summary}
                largeText={largeText}
                onEditStep={handleEditStepFromResult}
                onReset={handleReset}
                onViewMatchedUnits={onViewMatchedUnits ?? (() => {})}
              />
            </motion.div>
          ) : (
            <div className="mx-auto max-w-4xl rounded-xl border border-stone-200 bg-white p-6 sm:p-10">
              {/* Step Progress Header */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-sm font-medium text-stone-600">
                  <span className="font-mono font-bold text-[#14532D] tabular-nums">
                    {activeQuestion.stepNumber} / 0{totalSteps}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{editingFromResult ? '선택 항목 수정 중' : '질문에 해당하는 항목을 선택하세요'}</span>
                </div>

                {allAnswered && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingFromResult(false);
                      setShowResult(true);
                    }}
                    className="text-sm font-semibold text-[#14532D] underline underline-offset-4 hover:text-[#0F3F22] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    진단 결과 바로 보기
                  </button>
                )}
              </div>

              {/* Clean Progress Bar */}
              <div
                className="mt-4 h-2 w-full overflow-hidden rounded-full bg-stone-100"
                role="progressbar"
                aria-valuenow={progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="자가진단 진행률"
              >
                <div
                  className="h-full bg-[#14532D] transition-transform duration-200 origin-left"
                  style={{ transform: `scaleX(${progressPercent / 100})` }}
                />
              </div>

              {/* Step Jump Pills/Buttons (interactive functional navigation for answered steps) */}
              <div className="mt-5 flex flex-wrap items-center gap-1.5">
                {DIAGNOSIS_QUESTIONS.map((q, idx) => {
                  const isAnswered = Boolean(answers[q.id]);
                  const isCurrent = idx === currentStep;
                  const canJump = isAnswered || idx <= currentStep || allAnswered;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      disabled={!canJump}
                      onClick={() => canJump && setCurrentStep(idx)}
                      className={`min-h-[36px] rounded-md px-3 py-1 font-mono text-xs font-medium transition-colors tabular-nums cursor-pointer disabled:cursor-not-allowed ${
                        isCurrent
                          ? 'bg-[#14532D] text-white'
                          : isAnswered
                            ? 'bg-stone-100 text-stone-800 hover:bg-stone-200'
                            : 'bg-stone-50 text-stone-400'
                      }`}
                    >
                      {q.stepNumber}
                    </button>
                  );
                })}
              </div>

              {/* Active Question */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeQuestion.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16 }}
                  className="mt-8 border-t border-stone-200 pt-7"
                >
                  <h3
                    className={`font-display font-bold text-stone-900 leading-snug ${
                      largeText ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                    }`}
                  >
                    {activeQuestion.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-stone-600 leading-relaxed ${
                      largeText ? 'text-base sm:text-lg' : 'text-sm sm:text-base'
                    }`}
                  >
                    {activeQuestion.helpText}
                  </p>

                {/* Step 1 Helper: Birth Year -> Exact Age Calculator */}
                {activeQuestion.id === 'ageBracket' && (
                  <div className="mt-6 rounded-lg border border-stone-200 bg-[#F8F9F7] p-4 sm:p-5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-stone-800">
                      <Calculator className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
                      <span>만 나이 자동 계산기 (출생연도로 바로 확인)</span>
                    </div>
                    <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
                      <div className="flex items-center gap-2">
                        <label htmlFor="birth-year-input" className="text-sm font-medium text-stone-700 whitespace-nowrap">
                          출생연도:
                        </label>
                        <input
                          id="birth-year-input"
                          type="number"
                          inputMode="numeric"
                          min={1915}
                          max={currentYear}
                          placeholder="예: 1958"
                          value={birthYearInput}
                          onChange={(e) => applyBirthYearCalculation(e.target.value, birthdayPassed)}
                          className="w-32 rounded-lg border border-stone-300 bg-white px-3 py-2 font-mono text-base font-medium text-stone-900 tabular-nums focus:border-[#14532D] focus:outline-none"
                        />
                        <span className="text-sm text-stone-600">년생</span>
                      </div>

                      <div
                        role="group"
                        aria-label="올해 생일 경과 여부"
                        className="flex items-center gap-1 rounded-lg border border-stone-200 bg-white p-1"
                      >
                        <button
                          type="button"
                          onClick={() => applyBirthYearCalculation(birthYearInput, true)}
                          className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            birthdayPassed
                              ? 'bg-[#14532D] text-white'
                              : 'text-stone-600 hover:text-stone-900'
                          }`}
                        >
                          올해 생일 지남
                        </button>
                        <button
                          type="button"
                          onClick={() => applyBirthYearCalculation(birthYearInput, false)}
                          className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            !birthdayPassed
                              ? 'bg-[#14532D] text-white'
                              : 'text-stone-600 hover:text-stone-900'
                          }`}
                        >
                          올해 생일 안 지남
                        </button>
                      </div>

                      {answers.calculatedAge !== undefined && (
                        <p className="text-sm font-bold text-[#14532D] tabular-nums">
                          계산 결과: 만 {answers.calculatedAge}세 (자동 선택됨)
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Answer Options */}
                <div
                  role="radiogroup"
                  aria-label={activeQuestion.title}
                  className="mt-6 space-y-3"
                >
                  {activeQuestion.options.map((option) => {
                    const isSelected = currentAnswer === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handleSelectOption(option.value)}
                        className={`flex w-full items-start gap-4 rounded-xl border p-4 sm:p-5 text-left transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-[#14532D] bg-[#14532D]/[0.04]'
                            : 'border-stone-200 bg-white hover:border-stone-400 hover:bg-stone-50/70'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            isSelected
                              ? 'border-[#14532D] bg-[#14532D] text-white'
                              : 'border-stone-300 bg-white text-transparent'
                          }`}
                          aria-hidden="true"
                        >
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <span
                            className={`block font-semibold text-stone-900 ${
                              largeText ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'
                            }`}
                          >
                            {option.label}
                          </span>
                          <span
                            className={`mt-1 block text-stone-600 ${
                              largeText ? 'text-base' : 'text-sm'
                            }`}
                          >
                            {option.description}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
              </AnimatePresence>

              {/* Navigation Footer */}
              <div className="mt-8 flex items-center justify-between gap-4 border-t border-stone-200 pt-6">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={currentStep === 0 && !editingFromResult}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-stone-300 bg-white px-5 py-2.5 text-base font-medium text-stone-800 hover:bg-stone-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{editingFromResult ? '결과로 돌아가기' : '이전 질문'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={!currentAnswer}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#14532D] px-6 py-2.5 text-base font-semibold text-white hover:bg-[#0F3F22] disabled:bg-stone-300 disabled:text-stone-500 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>
                    {editingFromResult
                      ? '수정 완료 · 결과 보기'
                      : currentStep === totalSteps - 1
                        ? '진단 결과 확인하기'
                        : '다음 질문'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
