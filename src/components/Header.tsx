import { useState } from 'react';

interface HeaderProps {
  onStartDiagnosis: () => void;
}

export function Header({ onStartDiagnosis }: HeaderProps) {
  const [logoError, setLogoError] = useState(false);

  return (
    <header className="w-full border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-3.5">
        <a
          href="#"
          aria-label="사회복지법인 중문복지재단 천안시시니어클럽 노인일자리 자격진단 홈"
          className="flex items-center whitespace-nowrap shrink-0"
        >
          {!logoError ? (
            <img
              src="/assets/aistudio/image_3cfd0e0c.png"
              alt="사회복지법인 중문복지재단 천안시시니어클럽"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-9 w-auto object-contain sm:h-10"
            />
          ) : (
            <span className="font-display text-xl font-bold tracking-tight text-stone-900">
              천안시시니어클럽
            </span>
          )}
        </a>

        <nav
          aria-label="주요 메뉴"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
        >
          <a
            href="#diagnosis"
            className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            자격 진단
          </a>
          <a
            href="#programs"
            className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            사업 유형
          </a>
          <a
            href="#exclusions"
            className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            참여 제외 기준
          </a>
          <a
            href="#notices"
            className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            모집 공고
          </a>
          <a
            href="#apply"
            className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            신청 안내
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onStartDiagnosis}
            className="rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F3F22] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            자가진단 시작
          </button>
        </div>
      </div>
    </header>
  );
}
