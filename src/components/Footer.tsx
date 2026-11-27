import { useState } from 'react';

export function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="w-full border-t border-stone-200 bg-[#F8F9F7] py-10">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-2xl">
            {!logoError ? (
              <div className="inline-flex items-center rounded-md border border-stone-200 bg-white px-3 py-1.5">
                <img
                  src="/assets/aistudio/image_3cfd0e0c.png"
                  alt="사회복지법인 중문복지재단 천안시시니어클럽"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="h-8 w-auto object-contain"
                />
              </div>
            ) : (
              <p className="font-display text-lg font-bold text-stone-900">
                사회복지법인 중문복지재단 천안시시니어클럽
              </p>
            )}
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              본 자가진단 결과는 보건복지부 노인일자리 및 사회활동 지원사업 운영 안내를 바탕으로 한 사전 참고용 안내입니다. 실제 참여 가능 여부 및 최종 선발은 행복e음 전산 자격 조회와 관할 지자체·수행기관의 심사 기준에 따라 확정됩니다.
            </p>
            <div className="mt-4 space-y-1 text-sm text-stone-700">
              <p>
                <span className="font-semibold text-stone-900">기관 주소</span>{' '}
                <span aria-hidden="true">·</span>{' '}
                충청남도 천안시 동남구 천안천공원3길 27-20 (사직동, 어르신일자리복지센터 2층)
              </p>
              <p className="tabular-nums">
                <span className="font-semibold text-stone-900">대표 전화</span>{' '}
                <span aria-hidden="true">·</span>{' '}
                041-415-2000 / 041-415-2090
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2 text-sm text-stone-600 md:text-right">
            <p className="font-semibold text-stone-900">공식 문의 및 홈페이지</p>
            <p className="tabular-nums">보건복지상담센터 129 · 한국노인인력개발원 1588-1697</p>
            <div className="flex flex-wrap gap-4 md:justify-end">
              <a
                href="https://www.cascsniorclub.co.kr/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#14532D] underline underline-offset-4 hover:text-[#0F3F22]"
              >
                천안시시니어클럽 홈페이지
              </a>
              <a
                href="https://www.seniorro.or.kr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#14532D] underline underline-offset-4 hover:text-[#0F3F22]"
              >
                노인일자리 여기
              </a>
              <a
                href="https://www.bokjiro.go.kr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#14532D] underline underline-offset-4 hover:text-[#0F3F22]"
              >
                복지로
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
