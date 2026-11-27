import { useEffect, useState } from 'react';
import { ArrowUpRight, Calendar, FileText, MapPin, Phone, X } from 'lucide-react';

interface RecruitmentNotice {
  id: string;
  noticeNumber: string;
  categoryLabel: string;
  title: string;
  period: string;
  targetAge: string;
  hoursAndPay: string;
  duration: string;
  summary: string;
  programs: string[];
  requiredDocs: string[];
  applicationMethod: string;
}

const RECRUITMENT_NOTICES: RecruitmentNotice[] = [
  {
    id: '2027-public-activity',
    noticeNumber: '공고 제2027-01호',
    categoryLabel: '노인공익활동사업',
    title: '2027년 노인공익활동사업 참여자 모집',
    period: '2026. 11. 30.(월) ~ 12. 18.(금)',
    targetAge: '천안시 거주 만 65세 이상 기초연금수급자 (기준 충족 직역연금 수급자 포함)',
    hoursAndPay: '월 30시간 (1일 3시간 이내) · 만근 시 월 290,000원',
    duration: '10 ~ 11개월',
    summary:
      '지역사회 공익 증진을 위해 초등학교 환경·급식·안전 지원, 공공시설 환경정비, 에코천안 캠페인 등에 참여하실 어르신을 모집합니다.',
    programs: [
      '학교가꿈이 (초·중·고 실내외 환경정리 지원)',
      '급식돌봄이 (초등학교 식생활관 정리 및 배식 지원)',
      '아동안전돌봄이 (초등학교 주변 교통·안전지도)',
      '마을사랑 (버스정류장·공원·하천 모니터링 및 환경정비)',
      '도시농부 (텃밭 작물 재배 및 취약계층 나눔)',
      '에코천안 (종이팩 수거·세척 및 ESG 환경캠페인)',
    ],
    requiredDocs: [
      '신분증 (주민등록증 또는 운전면허증)',
      '주민등록등본 1부 (최근 3개월 이내 발급)',
      '본인 명의 통장 사본 (선발 시 제출 가능)',
    ],
    applicationMethod:
      '평일 09:00 ~ 17:00 기관 직접 방문 접수 (점심시간 12:00 ~ 13:00 제외, 공휴일 휴무)',
  },
  {
    id: '2027-capacity-service',
    noticeNumber: '공고 제2027-02호',
    categoryLabel: '노인역량활용사업',
    title: '2027년 노인역량활용사업(사회서비스형) 참여자 모집',
    period: '2026. 11. 30.(월) ~ 12. 18.(금)',
    targetAge: '천안시 거주 만 65세 이상 (일부 특화 사업단 만 60세 이상 신청 가능)',
    hoursAndPay: '주 15시간 · 월 60시간 이상 · 만근 시 월 761,040원 수준 (주휴수당 포함)',
    duration: '10개월 (연차수당 별도)',
    summary:
      '어르신의 경력과 역량을 살려 가스안전 점검, 시니어 금융·공공서비스 지원, 보육·돌봄시설 및 도서관·공공의료 지원에 참여할 인력을 모집합니다.',
    programs: [
      '가스안전관리원 · 시니어안전지킴이 (안전점검 및 민원·경로당 지원)',
      '시니어공공서비스지원단 · 공공의료서포터즈 · 도서관서포터즈',
      '참사랑·아이사랑·어린이집돌봄이 · 유아돌봄 (보육·유치원 지원)',
      '시니어컨설턴트 · 시니어금융서비스지원단 (보이스피싱 예방 및 상담)',
      '발달장애인활동매니저 · 남산센터돌봄이 · 강사파견(보드게임·바둑)',
      '통합돌봄지원단 · 시니어푸드뱅크매니저 등 신규·확대 직무',
    ],
    requiredDocs: [
      '신분증 및 주민등록등본 1부',
      '관련 직무 자격증 또는 경력증명서 (보유자에 한함)',
      '본인 명의 통장 사본',
    ],
    applicationMethod:
      '평일 09:00 ~ 17:00 천안시시니어클럽 방문 상담 후 신청서 작성 (정원 미달 시 수시 접수)',
  },
  {
    id: '2027-community-market',
    noticeNumber: '공고 제2027-03호',
    categoryLabel: '공동체사업단',
    title: '2027년 공동체사업단(시장형) 참여자 모집',
    period: '2026. 11. 30.(월) ~ 12. 18.(금) (미달 시 상시 접수)',
    targetAge: '천안시 거주 만 60세 이상 사업 특성 적합자 (기초연금 수급 여부 무관)',
    hoursAndPay: '근로계약 기준 (일 8시간 이내) · 월 35만 원 이상 (매장·사업단별 상이)',
    duration: '12개월 (연중 운영)',
    summary:
      '실버카페 바리스타, 시니어동행편의점, 호두과자 제조, 식당·공방 등 소규모 매장 및 수익형 사업단에서 함께 일하실 어르신을 모집합니다.',
    programs: [
      '실버카페 (남산의봄 · 버들의봄 · 독립기념관 Cafe 별무리)',
      'GS25 시니어동행편의점 (상품 진열·판매 및 매장 관리)',
      '너두나두 호두과자 (천안 특산품 제조·판매 및 체험 운영)',
      '고기밥상 · 밥상피자 (외식 매장 조리 및 홀 서비스)',
      '힐링 족욕카페 까멜리아 · 별꽃공작소 (체험 및 공예품 제작·판매)',
    ],
    requiredDocs: [
      '신분증 및 주민등록등본 1부',
      '보건증 (실버카페 · 식품 제조·외식 사업단 지원 시)',
      '관련 분야 근무 경험 또는 직무 적합성 확인 (면접 상담)',
    ],
    applicationMethod:
      '기관 방문 접수 후 사업단별 직무 적합성 면접 진행 (천안시 동남구 천안천공원3길 27-20, 2층)',
  },
];

interface RecruitmentNoticesProps {
  onGoToDiagnosis: () => void;
}

export function RecruitmentNotices({ onGoToDiagnosis }: RecruitmentNoticesProps) {
  const [selectedNotice, setSelectedNotice] = useState<RecruitmentNotice | null>(null);

  useEffect(() => {
    if (!selectedNotice) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedNotice(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedNotice]);

  const handleOpenDiagnosis = () => {
    setSelectedNotice(null);
    onGoToDiagnosis();
  };

  return (
    <section id="notices" className="w-full border-t border-stone-200 bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#14532D]">
              천안시시니어클럽 참여 안내 · 2027년 모집 공고
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-stone-900 sm:text-3xl">
              2027년 노인일자리 참여자 모집 안내
            </h2>
            <p className="mt-2.5 text-base text-stone-600">
              천안시시니어클럽에서 운영하는 3대 주요 사업 유형별 2027년도 참여자 모집 요강을 확인하시고, 방문 접수 전 자가진단으로 참여 자격을 먼저 살펴보세요.
            </p>
          </div>

          <a
            href="https://www.cascsniorclub.co.kr/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] underline underline-offset-4 hover:text-[#0F3F22] whitespace-nowrap shrink-0"
          >
            <span>천안시시니어클럽 공지사항 바로가기</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* 3 Recruitment Notice Posts */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {RECRUITMENT_NOTICES.map((notice) => (
            <article
              key={notice.id}
              className="flex flex-col justify-between rounded-xl border border-stone-200 bg-[#F8F9F7] p-6 sm:p-7"
            >
              <div>
                <p className="text-xs font-medium text-stone-500">
                  <span className="font-semibold text-[#14532D]">{notice.categoryLabel}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="font-mono tabular-nums">{notice.noticeNumber}</span>
                </p>
                <h3 className="mt-2 font-display text-xl font-bold leading-snug text-stone-900">
                  {notice.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">
                  {notice.summary}
                </p>

                <dl className="mt-5 space-y-2.5 border-t border-stone-200 pt-4 text-sm">
                  <div>
                    <dt className="text-xs font-medium text-stone-500">집중 모집 기간</dt>
                    <dd className="mt-0.5 font-semibold text-stone-900 tabular-nums">
                      {notice.period}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-stone-500">참여 대상</dt>
                    <dd className="mt-0.5 text-stone-800">{notice.targetAge}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-stone-500">활동 시간 및 급여</dt>
                    <dd className="mt-0.5 font-semibold text-[#14532D] tabular-nums">
                      {notice.hoursAndPay}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 border-t border-stone-200 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedNotice(notice)}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-900 hover:border-[#14532D] hover:text-[#14532D] transition-colors cursor-pointer"
                >
                  모집 요강 · 사업단 자세히 보기
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Institutional Visit & Inquiry Bar */}
        <div className="mt-8 flex flex-col gap-4 rounded-xl border border-stone-200 bg-white p-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5 text-sm text-stone-700">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <MapPin className="h-4 w-4 text-[#14532D] shrink-0" aria-hidden="true" />
              <span className="font-semibold text-stone-900">방문 접수처:</span>
              <span>충청남도 천안시 동남구 천안천공원3길 27-20 (사직동, 어르신일자리복지센터 2층)</span>
            </p>
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 tabular-nums">
              <Phone className="h-4 w-4 text-[#14532D] shrink-0" aria-hidden="true" />
              <span className="font-semibold text-stone-900">방문·전화 문의:</span>
              <span>평일 09:00 ~ 17:00 (점심 12:00 ~ 13:00 제외) · 041-415-2090 / 041-415-2000</span>
            </p>
          </div>

          <a
            href="https://www.cascsniorclub.co.kr/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F3F22] transition-colors whitespace-nowrap shrink-0"
          >
            <span>기관 홈페이지에서 공고 확인</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Recruitment Notice Detail Modal */}
      {selectedNotice && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="notice-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setSelectedNotice(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-stone-200 bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-stone-200 px-6 py-4">
              <p className="text-xs font-medium text-stone-500">
                <span className="font-semibold text-[#14532D]">{selectedNotice.categoryLabel}</span>
                <span aria-hidden="true"> · </span>
                <span className="font-mono tabular-nums">{selectedNotice.noticeNumber}</span>
              </p>
              <button
                type="button"
                aria-label="창 닫기"
                onClick={() => setSelectedNotice(null)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-stone-500 hover:bg-stone-100 hover:text-stone-900 cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h3
                  id="notice-modal-title"
                  className="font-display text-2xl font-bold text-stone-900"
                >
                  {selectedNotice.title}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-stone-600">
                  {selectedNotice.summary}
                </p>
              </div>

              <dl className="grid grid-cols-1 gap-4 border-t border-b border-stone-200 py-5 sm:grid-cols-2 text-sm">
                <div>
                  <dt className="flex items-center gap-1.5 text-xs font-medium text-stone-500">
                    <Calendar className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
                    <span>모집 기간</span>
                  </dt>
                  <dd className="mt-1 font-semibold text-stone-900 tabular-nums">
                    {selectedNotice.period}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-stone-500">활동 기간</dt>
                  <dd className="mt-1 font-semibold text-stone-900 tabular-nums">
                    {selectedNotice.duration}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-medium text-stone-500">참여 자격</dt>
                  <dd className="mt-1 font-medium text-stone-900">{selectedNotice.targetAge}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-medium text-stone-500">근무 시간 및 급여</dt>
                  <dd className="mt-1 font-semibold text-[#14532D] tabular-nums">
                    {selectedNotice.hoursAndPay}
                  </dd>
                </div>
              </dl>

              <div>
                <h4 className="text-sm font-bold text-stone-900">주요 모집 사업단</h4>
                <ul className="mt-2.5 space-y-1.5 text-sm text-stone-700">
                  {selectedNotice.programs.map((prog, idx) => (
                    <li key={prog} className="flex items-start gap-2">
                      <span className="font-mono text-xs font-bold text-[#14532D] pt-0.5 tabular-nums shrink-0">
                        0{idx + 1}.
                      </span>
                      <span>{prog}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="flex items-center gap-1.5 text-sm font-bold text-stone-900">
                  <FileText className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
                  <span>구비 서류 및 접수 안내</span>
                </h4>
                <ul className="mt-2 space-y-1 text-sm text-stone-700">
                  {selectedNotice.requiredDocs.map((doc) => (
                    <li key={doc}>- {doc}</li>
                  ))}
                </ul>
                <p className="mt-3 text-sm text-stone-600">{selectedNotice.applicationMethod}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-5">
                <a
                  href="https://www.cascsniorclub.co.kr/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] underline underline-offset-4 hover:text-[#0F3F22]"
                >
                  <span>천안시시니어클럽 공식 사이트 보기</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleOpenDiagnosis}
                    className="rounded-lg bg-[#14532D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0F3F22] transition-colors cursor-pointer"
                  >
                    내 자격 자가진단하기
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedNotice(null)}
                    className="rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-800 hover:bg-stone-50 transition-colors cursor-pointer"
                  >
                    닫기
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
