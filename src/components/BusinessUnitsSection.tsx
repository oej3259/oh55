import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  Briefcase,
  CheckCircle2,
  Copy,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { DiagnosisSummary, EligibilityLevel } from '../data/eligibilityData';

type UnitCategory = 'all' | 'public' | 'capacity' | 'community' | 'employment';

interface BusinessUnit {
  id: string;
  category: Exclude<UnitCategory, 'all'>;
  categoryLabel: string;
  name: string;
  ageRequirement: string;
  description: string;
  detailNote: string;
  workCondition: string;
  imagePath: string;
  imageAlt: string;
}

const BUSINESS_UNITS: BusinessUnit[] = [
  // 노인공익활동사업
  {
    id: 'unit-school-care',
    category: 'public',
    categoryLabel: '노인공익활동사업',
    name: '학교가꿈이',
    ageRequirement: '만 65세 이상 기초연금수급자',
    description: '천안 관내 초·중·고등학교 실내외 환경정리 및 쾌적한 학습공간 유지 지원',
    detailNote:
      '학교 복도·화단·운동장 주변 등 교내 환경정비를 지원하며 학생들에게 쾌적한 배움터를 제공하는 공익활동입니다.',
    workCondition: '월 30시간 · 월 290,000원',
    imagePath: '/src/assets/images/anime_school_care_1795757821136.jpg',
    imageAlt: '따뜻한 동화풍 애니메이션 일러스트: 학교 마당의 낙엽을 쓸고 화단에 물을 주는 어르신들',
  },
  {
    id: 'unit-meal-care',
    category: 'public',
    categoryLabel: '노인공익활동사업',
    name: '급식돌봄이',
    ageRequirement: '만 65세 이상 기초연금수급자',
    description: '초등학교 식생활관 정리정돈 및 학생 중식 배식 보조 활동',
    detailNote:
      '초등학교 급식 시간 전후로 식생활관 위생 점검, 테이블 정리, 질서 유지 및 배식 보조를 돕는 활동입니다.',
    workCondition: '월 30시간 · 월 290,000원',
    imagePath: '/src/assets/images/anime_meal_care_1795757821362.jpg',
    imageAlt: '따뜻한 동화풍 애니메이션 일러스트: 밝은 학교 급식실에서 미소 지으며 급식 배식을 돕는 어르신',
  },
  {
    id: 'unit-child-safety',
    category: 'public',
    categoryLabel: '노인공익활동사업',
    name: '아동안전돌봄이',
    ageRequirement: '만 65세 이상 기초연금수급자',
    description: '초등학교 주변 등·하굣길 안전지도 및 어린이 교통안전 캠페인 수행',
    detailNote:
      '등·하교 시간대 학교 앞 횡단보도와 통학로에서 아이들이 안전하게 건널 수 있도록 교통안전 지도를 진행합니다.',
    workCondition: '월 30시간 · 월 290,000원',
    imagePath: '/src/assets/images/anime_child_safety_1795757821717.jpg',
    imageAlt: '따뜻한 동화풍 애니메이션 일러스트: 노란 안전 깃발을 들고 초등학생들의 횡단보도 이동을 돕는 어르신',
  },
  {
    id: 'unit-village-love',
    category: 'public',
    categoryLabel: '노인공익활동사업',
    name: '마을사랑',
    ageRequirement: '만 65세 이상 기초연금수급자',
    description: '버스정류장, 공원, 하천 등 지역 공공시설 모니터링 및 환경정비 활동',
    detailNote:
      '우리 동네 공원과 버스정류장, 천안천 주변 시설물의 파손 여부와 청결 상태를 살피고 환경정비를 수행합니다.',
    workCondition: '월 30시간 · 월 290,000원',
    imagePath: '/src/assets/images/anime_village_love_1795757822703.jpg',
    imageAlt: '따뜻한 동화풍 애니메이션 일러스트: 하천변 공원과 정류장 주변 화단을 가꾸는 어르신들',
  },
  {
    id: 'unit-urban-farmer',
    category: 'public',
    categoryLabel: '노인공익활동사업',
    name: '도시농부',
    ageRequirement: '만 65세 이상 기초연금수급자',
    description: '공동 텃밭에서 친환경 농작물을 재배하여 지역 취약계층에 나눔 전달',
    detailNote:
      '텃밭을 함께 가꾸며 수확한 신선한 채소를 독거어르신 등 지역 내 도움이 필요한 이웃들에게 나누는 보람찬 사업단입니다.',
    workCondition: '월 30시간 · 월 290,000원',
    imagePath: '/src/assets/images/anime_urban_farmer_1795757822333.jpg',
    imageAlt: '따뜻한 동화풍 애니메이션 일러스트: 밀짚모자를 쓰고 텃밭에서 토마토와 상추를 수확하는 어르신들',
  },
  {
    id: 'unit-eco-cheonan',
    category: 'public',
    categoryLabel: '노인공익활동사업',
    name: '에코천안',
    ageRequirement: '만 65세 이상 기초연금수급자',
    description: '종이팩 수거·세척 및 자원순환 환경캠페인(ESG 실천) 전개',
    detailNote:
      '우유팩·종이팩 분리배출 수거와 세척을 통해 자원 재활용을 돕고 지역사회 탄소중립 및 ESG 실천을 이끄는 사업단입니다.',
    workCondition: '월 30시간 · 월 290,000원',
    imagePath: '/src/assets/images/anime_eco_cheonan_1795757823160.jpg',
    imageAlt: '따뜻한 동화풍 애니메이션 일러스트: 깨끗하게 세척한 종이팩을 분리수거 바구니에 정리하는 어르신들',
  },

  // 노인역량활용사업
  {
    id: 'unit-gas-safety',
    category: 'capacity',
    categoryLabel: '노인역량활용사업',
    name: '가스안전관리원',
    ageRequirement: '만 65세 이상 (사업특성 적합자)',
    description: '지역 내 LPG 가스 사용 가구 방문 안전점검 및 실태조사 수행',
    detailNote:
      '사전 직무교육을 이수한 뒤 LPG 가스 사용 가구를 방문해 노후 호스·밸브 상태를 살피고 안전 사용 수칙을 안내합니다.',
    workCondition: '월 60시간 이상 · 월 761,040원 수준',
    imagePath: '/src/assets/images/anime_gas_safety_1795757824879.jpg',
    imageAlt: '따뜻한 동화풍 애니메이션 일러스트: 점검표를 들고 주택 가스 밸브를 꼼꼼히 살피는 어르신 안전관리원',
  },
  {
    id: 'unit-senior-safety',
    category: 'capacity',
    categoryLabel: '노인역량활용사업',
    name: '시니어안전지킴이',
    ageRequirement: '만 65세 이상 (사업특성 적합자)',
    description: '치안센터 민원 안내 보조 및 경로당 시설·전기 안전점검 지원',
    detailNote:
      '치안센터 방문 민원인 응대 보조 또는 관내 경로당을 순회하며 전기·소방 안전상태를 점검하는 전문 안전지원 활동입니다.',
    workCondition: '월 60시간 이상 · 월 761,040원 수준',
    imagePath: '/src/assets/images/anime_senior_safety_1795757824733.jpg',
    imageAlt: '따뜻한 동화풍 애니메이션 일러스트: 어르신 쉼터 앞에서 반갑게 인사를 나누며 안전을 살피는 시니어안전지킴이',
  },
  {
    id: 'unit-public-service',
    category: 'capacity',
    categoryLabel: '노인역량활용사업',
    name: '시니어공공서비스지원단',
    ageRequirement: '만 65세 이상 (사업특성 적합자)',
    description: '공공기관 및 유관기관 방문객 안내, 행정보조 등 공공업무 지원',
    detailNote:
      '천안시 관내 공공기관과 복지시설에서 민원서류 안내, 무인민원발급기 보조, 기초 행정업무를 지원하는 역량활용 사업단입니다.',
    workCondition: '월 60시간 이상 · 월 761,040원 수준',
    imagePath: '/src/assets/images/anime_public_service_1795757824003.jpg',
    imageAlt: '따뜻한 동화풍 애니메이션 일러스트: 민원 안내 창구에서 방문객의 서류 작성을 친절히 돕는 어르신',
  },
  {
    id: 'unit-childcare-support',
    category: 'capacity',
    categoryLabel: '노인역량활용사업',
    name: '참사랑·아이사랑·어린이집돌봄이 / 유아돌봄',
    ageRequirement: '만 65세 이상 (일부 만 60세 이상 가능)',
    description: '어린이집·유치원 등 보육기관의 급식 보조, 아동 돌봄 및 환경정비 지원',
    detailNote:
      '보육교사의 업무 부담을 덜어드리고 영유아가 안전한 환경에서 생활할 수 있도록 실내 위생 관리와 급식·등하원을 돕습니다.',
    workCondition: '월 60시간 이상 · 월 761,040원 수준',
    imagePath: '/src/assets/images/anime_childcare_support_1795757824690.jpg',
    imageAlt: '따뜻한 동화풍 애니메이션 일러스트: 유치원 교실에서 아이들에게 동화책을 읽어주시는 할머니',
  },
  {
    id: 'unit-namsan-center',
    category: 'capacity',
    categoryLabel: '노인역량활용사업',
    name: '남산센터돌봄이',
    ageRequirement: '만 65세 이상 (사업특성 적합자)',
    description: '어르신일자리복지센터 내·외부 환경정비 및 방문 어르신 시설 이용 안내',
    detailNote:
      '천안시 어르신일자리복지센터를 방문하시는 시민과 어르신들께 층별 시설을 안내하고 쾌적한 센터 환경을 유지합니다.',
    workCondition: '월 60시간 이상 · 월 761,040원 수준',
    imagePath: '/src/assets/images/anime_namsan_center_1795757825990.jpg',
    imageAlt: '따뜻한 동화풍 애니메이션 일러스트: 복지센터 로비에서 안내 책자를 들고 방문객을 맞이하는 어르신',
  },
  {
    id: 'unit-dev-manager',
    category: 'capacity',
    categoryLabel: '노인역량활용사업',
    name: '발달장애인활동매니저',
    ageRequirement: '만 65세 이상 (관련 역량 보유자)',
    description: '발달장애인 이용시설 및 프로그램 현장의 안전관리와 활동 보조',
    detailNote:
      '발달장애인 복지시설에서 교육·여가 프로그램이 안전하고 원활하게 진행될 수 있도록 곁에서 세심히 지원합니다.',
    workCondition: '월 60시간 이상 · 월 761,040원 수준',
    imagePath: '/src/assets/images/anime_dev_manager_1795757905905.jpg',
    imageAlt: '따뜻한 동화풍 애니메이션 일러스트: 함께 종이접기와 그림 그리기를 하며 즐겁게 활동 보조를 하는 모습',
  },
  {
    id: 'unit-instructor',
    category: 'capacity',
    categoryLabel: '노인역량활용사업',
    name: '강사파견 (보드게임·바둑 등)',
    ageRequirement: '만 65세 이상 (관련 자격·경력자)',
    description: '아동·청소년 이용기관에 파견되어 보드게임, 바둑 등 교육지원 서비스 제공',
    detailNote:
      '어르신의 풍부한 경륜과 특기를 살려 지역아동센터·돌봄교실 아동들에게 바둑, 보드게임 등 유익한 프로그램을 지도합니다.',
    workCondition: '월 60시간 이상 · 월 761,040원 수준',
    imagePath: '/src/assets/images/anime_boardgame_instructor_1795757826633.jpg',
    imageAlt: '따뜻한 동화풍 애니메이션 일러스트: 아이들과 테이블에 둘러앉아 바둑을 지도하는 어르신 강사',
  },
  {
    id: 'unit-consultant-finance',
    category: 'capacity',
    categoryLabel: '노인역량활용사업',
    name: '시니어컨설턴트 · 시니어금융서비스지원단',
    ageRequirement: '만 65세 이상 (금융·상담 역량 보유자)',
    description: '노인일자리 참여 상담 지원, 금융기관 업무 안내 및 보이스피싱 예방 홍보',
    detailNote:
      '금융권·행정 퇴직자 등 관련 역량을 보유한 어르신이 시니어 고객의 ATM·창구 이용을 돕고 금융사기 예방을 안내합니다.',
    workCondition: '월 60시간 이상 · 월 761,040원 수준',
    imagePath: '/src/assets/images/anime_finance_consultant_1795757826616.jpg',
    imageAlt: '따뜻한 동화풍 애니메이션 일러스트: 태블릿을 보여주며 안전한 금융 이용 방법을 설명하는 시니어 컨설턴트',
  },
  {
    id: 'unit-medical-library',
    category: 'capacity',
    categoryLabel: '노인역량활용사업',
    name: '공공의료서포터즈 · 도서관서포터즈',
    ageRequirement: '만 65세 이상 (사업특성 적합자)',
    description: '공공의료기관 안내·행정보조 및 초등학교 도서관 도서 대출·정리 지원',
    detailNote:
      '병원·보건소 내원객 안내 및 수납 기기 이용 보조, 또는 학교 도서관 사서 보조(도서 정리·대출 반납) 업무를 수행합니다.',
    workCondition: '월 60시간 이상 · 월 761,040원 수준',
    imagePath: '/src/assets/images/anime_library_medical_1795757887767.jpg',
    imageAlt: '따뜻한 동화풍 애니메이션 일러스트: 밝은 도서관 서가에 동화책을 정성스럽게 꽂는 어르신 서포터즈',
  },

  // 공동체사업단
  {
    id: 'unit-cafe-byeolmuri',
    category: 'community',
    categoryLabel: '공동체사업단',
    name: "독립기념관 'Cafe 별무리 by The Bake'",
    ageRequirement: '만 60세 이상 (기초연금 무관)',
    description: '독립기념관 내 매장에서 시니어 바리스타로 커피·음료 및 베이커리 판매',
    detailNote:
      '천안 대표 명소인 독립기념관 방문객들에게 시니어 바리스타가 직접 내린 커피와 베이커리를 제공하는 공동체 매장입니다.',
    workCondition: '근로계약 기준 · 월 35만 원 이상',
    imagePath: '/src/assets/images/anime_cafe_byeolmuri_1795757887056.jpg',
    imageAlt: '따뜻한 동화풍 애니메이션 일러스트: 전통 정자가 보이는 카페 창가에서 라떼와 크루아상을 내어주는 바리스타',
  },
  {
    id: 'unit-silver-cafe',
    category: 'community',
    categoryLabel: '공동체사업단',
    name: "실버카페 '남산의 봄' · '버들의 봄'",
    ageRequirement: '만 60세 이상 (기초연금 무관)',
    description: '어르신일자리복지센터 1층(남산의 봄) 및 대한노인회 1층(버들의 봄) 카페 운영',
    detailNote:
      '바리스타 교육을 수료한 어르신들이 원두 로스팅·음료 제조·매장 운영을 주도하며 지역 축제에도 참여하는 대표 카페입니다.',
    workCondition: '근로계약 기준 · 월 35만 원 이상',
    imagePath: '/src/assets/images/anime_silver_cafe_1795757887590.jpg',
    imageAlt: '따뜻한 동화풍 애니메이션 일러스트: 원목 바에서 핸드드립 커피를 정성껏 내리는 시니어 바리스타 부부',
  },
  {
    id: 'unit-camellia',
    category: 'community',
    categoryLabel: '공동체사업단',
    name: '힐링 족욕카페 까멜리아',
    ageRequirement: '만 60세 이상 (기초연금 무관)',
    description: '시니어 족욕카페 매장 관리 및 방문객 대상 족욕 체험 프로그램 운영',
    detailNote:
      '따뜻한 차와 함께 족욕 힐링 체험을 제공하는 이색 시니어 카페로, 매장 청결 관리와 고객 안내를 담당합니다.',
    workCondition: '근로계약 기준 · 월 35만 원 이상',
    imagePath: '/src/assets/images/anime_footbath_camellia_1795757887540.jpg',
    imageAlt: '따뜻한 동화풍 애니메이션 일러스트: 동백꽃이 피어난 아늑한 족욕카페에서 따뜻한 차를 대접하는 모습',
  },
  {
    id: 'unit-gs25',
    category: 'community',
    categoryLabel: '공동체사업단',
    name: 'GS25 시니어동행편의점',
    ageRequirement: '만 60세 이상 (기초연금 무관)',
    description: '편의점 상품 검수·진열, 계산 및 매장 청결·고객 응대 업무 수행',
    detailNote:
      '어르신 친화형 POS 시스템을 갖춘 시니어동행편의점에서 교대 근무로 상품 진열과 계산, 고객 응대를 수행합니다.',
    workCondition: '근로계약 기준 · 월 35만 원 이상',
    imagePath: '/src/assets/images/anime_convenience_store_1795757886763.jpg',
    imageAlt: '따뜻한 동화풍 애니메이션 일러스트: 아기자기한 동네 편의점 계산대에서 환하게 웃는 시니어 근무자',
  },
  {
    id: 'unit-gogi-babsang',
    category: 'community',
    categoryLabel: '공동체사업단',
    name: '고기밥상',
    ageRequirement: '만 60세 이상 (기초연금 무관)',
    description: '천안지역 농축산물을 활용한 한식 식당 조리 보조 및 홀 서비스 운영',
    detailNote:
      '지역의 신선한 농축산물로 정성껏 한식을 만들어 판매하는 외식 사업단으로, 조리 및 홀 서빙 업무를 함께합니다.',
    workCondition: '근로계약 기준 · 월 35만 원 이상',
    imagePath: '/src/assets/images/anime_korean_diner_1795757828903.jpg',
    imageAlt: '따뜻한 동화풍 애니메이션 일러스트: 따끈한 찌개와 반찬 한 상을 정성스레 내어오는 한식당 어르신',
  },
  {
    id: 'unit-walnut-cake',
    category: 'community',
    categoryLabel: '공동체사업단',
    name: '너두나두 호두과자',
    ageRequirement: '만 60세 이상 (기초연금 무관)',
    description: '천안 지역 특산품 호두과자 직접 제조·포장·판매 및 체험 프로그램 운영',
    detailNote:
      '천안의 명물 호두과자를 직접 반죽하고 구워내어 포장·판매하며, 방문객 대상 호두과자 만들기 체험도 운영하는 인기 사업단입니다.',
    workCondition: '근로계약 기준 · 월 35만 원 이상',
    imagePath: '/src/assets/images/anime_walnut_pastry_1795757887582.jpg',
    imageAlt: '따뜻한 동화풍 애니메이션 일러스트: 제빵 모자를 쓰고 노릇노릇한 호두과자를 구워내는 어르신 제과사들',
  },
  {
    id: 'unit-babsang-pizza',
    category: 'community',
    categoryLabel: '공동체사업단',
    name: '밥상피자',
    ageRequirement: '만 60세 이상 (기초연금 무관)',
    description: '신선한 재료로 피자를 직접 제조·판매하는 소규모 외식 사업단 운영',
    detailNote:
      '어르신들이 직접 도우와 토핑을 준비해 구워내는 외식 사업단으로, 위생적인 주방 환경에서 협업 근무를 진행합니다.',
    workCondition: '근로계약 기준 · 월 35만 원 이상',
    imagePath: '/src/assets/images/anime_pizza_kitchen_1795757887356.jpg',
    imageAlt: '따뜻한 동화풍 애니메이션 일러스트: 화덕 앞에서 방금 구워낸 먹음직스러운 피자를 들고 웃는 할아버지 요리사',
  },
  {
    id: 'unit-byeolkkot',
    category: 'community',
    categoryLabel: '공동체사업단',
    name: '별꽃공작소',
    ageRequirement: '만 60세 이상 (기초연금 무관)',
    description: '수공예품 제작·판매 및 지역 주민 대상 공예 체험 프로그램 운영',
    detailNote:
      '압화·천연소품 등 손재주를 활용한 수공예품을 제작·판매하고 지역사회 공예 체험 강좌를 운영하는 공방형 사업단입니다.',
    workCondition: '근로계약 기준 · 월 35만 원 이상',
    imagePath: '/src/assets/images/anime_craft_studio_1795757886676.jpg',
    imageAlt: '따뜻한 동화풍 애니메이션 일러스트: 햇살 드는 공방 테이블에서 압화 책갈피와 자수 소품을 만드는 어르신들',
  },

  // 취업지원
  {
    id: 'unit-employment-placement',
    category: 'employment',
    categoryLabel: '취업지원 (취업알선형)',
    name: '민간기업 취업알선 · 구직자 연계',
    ageRequirement: '만 60세 이상 구직 희망 어르신',
    description: '만 60세 이상 어르신 채용을 희망하는 민간 기업과 구직 어르신 맞춤 일자리 매칭',
    detailNote:
      '경비·미화·시설관리·사무·조리·돌봄 등 어르신 채용 수요가 있는 지역 민간 기업과 구직 희망 어르신을 연결해 드립니다.',
    workCondition: '취업처 근로계약 기준 (최저임금 이상)',
    imagePath: '/src/assets/images/anime_job_placement_1795757886292.jpg',
    imageAlt: '따뜻한 동화풍 애니메이션 일러스트: 밝은 기업 로비에서 채용 담당자와 반갑게 악수하는 어르신',
  },
];

const CATEGORY_TABS: { key: UnitCategory; label: string }[] = [
  { key: 'all', label: '전체 사업단' },
  { key: 'public', label: '노인공익활동' },
  { key: 'capacity', label: '노인역량활용' },
  { key: 'community', label: '공동체사업단' },
  { key: 'employment', label: '취업지원' },
];

const SAVED_UNITS_STORAGE_KEY = 'cheonan-senior-saved-units';

interface BusinessUnitsSectionProps {
  diagnosisSummary: DiagnosisSummary | null;
  matchedOnly: boolean;
  onToggleMatchedOnly: (next: boolean) => void;
  onGoToDiagnosis: () => void;
}

export function BusinessUnitsSection({
  diagnosisSummary,
  matchedOnly,
  onToggleMatchedOnly,
  onGoToDiagnosis,
}: BusinessUnitsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<UnitCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [selectedUnit, setSelectedUnit] = useState<BusinessUnit | null>(null);
  const [copiedSaved, setCopiedSaved] = useState(false);

  const [savedUnitIds, setSavedUnitIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem(SAVED_UNITS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_UNITS_STORAGE_KEY, JSON.stringify(savedUnitIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedUnitIds]);

  useEffect(() => {
    if (!selectedUnit) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedUnit(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedUnit]);

  const eligibilityByCategory = useMemo(() => {
    if (!diagnosisSummary) return null;
    const map: Record<Exclude<UnitCategory, 'all'>, { status: EligibilityLevel; label: string }> = {
      public: { status: 'conditional', label: '확인 필요' },
      capacity: { status: 'conditional', label: '확인 필요' },
      community: { status: 'conditional', label: '확인 필요' },
      employment: { status: 'conditional', label: '확인 필요' },
    };
    for (const p of diagnosisSummary.programResults) {
      map[p.id] = { status: p.status, label: p.statusLabel };
    }
    return map;
  }, [diagnosisSummary]);

  const filteredUnits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BUSINESS_UNITS.filter((unit) => {
      const matchesCategory = activeCategory === 'all' || unit.category === activeCategory;
      const matchesQuery =
        q === '' ||
        unit.name.toLowerCase().includes(q) ||
        unit.description.toLowerCase().includes(q) ||
        unit.categoryLabel.toLowerCase().includes(q);
      const matchesDiagnosis =
        !matchedOnly ||
        !eligibilityByCategory ||
        eligibilityByCategory[unit.category].status !== 'ineligible';
      return matchesCategory && matchesQuery && matchesDiagnosis;
    });
  }, [activeCategory, searchQuery, matchedOnly, eligibilityByCategory]);

  const savedUnits = useMemo(
    () => BUSINESS_UNITS.filter((u) => savedUnitIds.includes(u.id)),
    [savedUnitIds]
  );

  const toggleSaveUnit = (unitId: string) => {
    setSavedUnitIds((prev) =>
      prev.includes(unitId) ? prev.filter((id) => id !== unitId) : [...prev, unitId]
    );
  };

  const handleCopySavedUnits = async () => {
    if (savedUnits.length === 0) return;
    const lines = [
      '[천안시시니어클럽 관심 사업단 메모]',
      ...savedUnits.map((u, idx) => `${idx + 1}. ${u.name} (${u.categoryLabel} · ${u.workCondition})`),
      '',
      '방문 접수처: 충청남도 천안시 동남구 천안천공원3길 27-20 (사직동, 어르신일자리복지센터 2층)',
      '문의 전화: 041-415-2090 / 041-415-2000',
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedSaved(true);
      setTimeout(() => setCopiedSaved(false), 3000);
    } catch {
      setCopiedSaved(false);
    }
  };

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="business-units"
      className="w-full border-t border-stone-200 bg-[#F8F9F7] py-14 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#14532D]">천안시시니어클럽 운영 현황</p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-stone-900 sm:text-3xl">
              현재 운영 중인 사업단 전체 목록
            </h2>
            <p className="mt-2.5 text-base text-stone-600">
              원하시는 사업단 카드를 누르면 상세 활동을 확인할 수 있고, ‘관심 담기’로 방문 상담 시 문의할 사업단을 미리 메모해 두실 수 있습니다.
            </p>
          </div>

          <a
            href="https://www.cascsniorclub.co.kr/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] underline underline-offset-4 hover:text-[#0F3F22] whitespace-nowrap shrink-0"
          >
            <span>사업단별 상세 소개 보기</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Saved Bookmark Summary Bar */}
        {savedUnits.length > 0 && (
          <div className="mt-8 rounded-xl border border-[#14532D]/30 bg-white p-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="flex items-center gap-2 text-sm font-bold text-[#14532D]">
                  <Bookmark className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">
                    내가 담아둔 관심 사업단 ({savedUnits.length}개)
                  </span>
                </p>
                <p className="mt-1.5 text-sm text-stone-700">
                  {savedUnits.map((u) => u.name).join(' · ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handleCopySavedUnits}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#14532D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F3F22] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copiedSaved ? '관심 목록 복사됨' : '상담용 목록 복사'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSavedUnitIds([])}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-xs font-medium text-stone-700 hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>비우기</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Filter Tabs + Diagnosis Filter + Search Toolbar */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="사업단 유형 필터"
              className="flex flex-wrap items-center gap-1 rounded-lg border border-stone-200 bg-white p-1"
            >
              {CATEGORY_TABS.map((tab) => {
                const isActive = activeCategory === tab.key;
                const count =
                  tab.key === 'all'
                    ? BUSINESS_UNITS.length
                    : BUSINESS_UNITS.filter((u) => u.category === tab.key).length;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveCategory(tab.key)}
                    className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                      isActive
                        ? 'bg-[#14532D] text-white'
                        : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
                    }`}
                  >
                    {tab.label} ({count})
                  </button>
                );
              })}
            </div>

            {diagnosisSummary && (
              <button
                type="button"
                onClick={() => onToggleMatchedOnly(!matchedOnly)}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  matchedOnly
                    ? 'border-[#14532D] bg-[#14532D] text-white'
                    : 'border-stone-300 bg-white text-stone-800 hover:border-[#14532D] hover:text-[#14532D]'
                }`}
              >
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>내 진단 결과 맞춤 보기</span>
              </button>
            )}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="사업단명·활동 검색 (예: 카페, 학교)"
              aria-label="사업단 검색"
              className="w-full rounded-lg border border-stone-300 bg-white py-2.5 pl-10 pr-9 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#14532D] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="검색어 지우기"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Business Units Grid */}
        {filteredUnits.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredUnits.map((unit) => {
              const isFailed = Boolean(failedImages[unit.id]);
              const isSaved = savedUnitIds.includes(unit.id);
              const diagMatch = eligibilityByCategory?.[unit.category];

              return (
                <article
                  key={unit.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-xl border border-stone-200 bg-white transition-colors hover:border-stone-400"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedUnit(unit)}
                    className="flex flex-1 flex-col text-left cursor-pointer"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden border-b border-stone-200 bg-stone-100">
                      {!isFailed ? (
                        <img
                          src={unit.imagePath}
                          alt={unit.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() => markImageFailed(unit.id)}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-stone-100 to-stone-200 p-6 text-center">
                          <Briefcase className="h-8 w-8 text-[#14532D]" aria-hidden="true" />
                          <p className="mt-2 text-sm font-semibold text-stone-800">{unit.name}</p>
                        </div>
                      )}
                    </div>

                    <div className="flex-1 p-5 sm:p-6">
                      <p className="text-xs font-medium text-stone-500">
                        <span className="font-semibold text-[#14532D]">{unit.categoryLabel}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{unit.ageRequirement}</span>
                      </p>
                      <h3 className="mt-2 text-lg font-bold text-stone-900 group-hover:text-[#14532D] transition-colors">
                        {unit.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-stone-600">
                        {unit.description}
                      </p>

                      {diagMatch && (
                        <p
                          className={`mt-3 inline-flex items-center gap-1 text-xs font-semibold ${
                            diagMatch.status === 'eligible'
                              ? 'text-[#14532D]'
                              : diagMatch.status === 'conditional'
                                ? 'text-[#9A3412]'
                                : 'text-stone-500'
                          }`}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>내 진단 결과: {diagMatch.label}</span>
                        </p>
                      )}
                    </div>
                  </button>

                  <div className="flex items-center justify-between gap-3 border-t border-stone-200 px-5 py-3.5 sm:px-6">
                    <span className="text-xs font-semibold text-stone-700 tabular-nums truncate">
                      {unit.workCondition}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleSaveUnit(unit.id)}
                      aria-pressed={isSaved}
                      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSaved
                          ? 'border-[#14532D] bg-[#14532D] text-white'
                          : 'border-stone-300 bg-white text-stone-700 hover:border-stone-400 hover:text-stone-900'
                      }`}
                    >
                      <Bookmark className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{isSaved ? '관심 담김' : '관심 담기'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-6 rounded-xl border border-stone-200 bg-white p-10 text-center">
            <p className="text-base font-semibold text-stone-800">
              조건에 맞는 사업단이 없습니다.
            </p>
            <p className="mt-1 text-sm text-stone-500">
              검색어를 지우거나 유형 필터 및 진단 맞춤 보기를 해제해 보세요.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
                onToggleMatchedOnly(false);
              }}
              className="mt-4 rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-800 hover:bg-stone-50 transition-colors cursor-pointer"
            >
              전체 목록 보기
            </button>
          </div>
        )}
      </div>

      {/* Business Unit Detail Modal */}
      {selectedUnit && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="unit-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setSelectedUnit(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-stone-200 bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-stone-200 px-6 py-4">
              <p className="text-xs font-medium text-stone-500">
                <span className="font-semibold text-[#14532D]">{selectedUnit.categoryLabel}</span>
                <span aria-hidden="true"> · </span>
                <span>{selectedUnit.ageRequirement}</span>
              </p>
              <button
                type="button"
                aria-label="창 닫기"
                onClick={() => setSelectedUnit(null)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-stone-500 hover:bg-stone-100 hover:text-stone-900 cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="aspect-[4/3] w-full overflow-hidden border-b border-stone-200 bg-stone-100">
              {!failedImages[selectedUnit.id] ? (
                <img
                  src={selectedUnit.imagePath}
                  alt={selectedUnit.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => markImageFailed(selectedUnit.id)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-stone-100 p-8 text-center">
                  <Briefcase className="h-10 w-10 text-[#14532D]" aria-hidden="true" />
                  <p className="mt-2 text-base font-semibold text-stone-800">
                    {selectedUnit.name}
                  </p>
                </div>
              )}
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <h3
                  id="unit-modal-title"
                  className="font-display text-2xl font-bold text-stone-900"
                >
                  {selectedUnit.name}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-stone-700">
                  {selectedUnit.detailNote}
                </p>
              </div>

              <dl className="grid grid-cols-1 gap-4 border-t border-b border-stone-200 py-4 sm:grid-cols-2 text-sm">
                <div>
                  <dt className="text-xs font-medium text-stone-500">참여 대상</dt>
                  <dd className="mt-1 font-semibold text-stone-900">
                    {selectedUnit.ageRequirement}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-stone-500">근무 조건</dt>
                  <dd className="mt-1 font-semibold text-[#14532D] tabular-nums">
                    {selectedUnit.workCondition}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => toggleSaveUnit(selectedUnit.id)}
                  className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                    savedUnitIds.includes(selectedUnit.id)
                      ? 'border-[#14532D] bg-[#14532D] text-white'
                      : 'border-stone-300 bg-white text-stone-800 hover:bg-stone-50'
                  }`}
                >
                  <Bookmark className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {savedUnitIds.includes(selectedUnit.id)
                      ? '관심 사업단에 담겼습니다'
                      : '관심 사업단에 담기'}
                  </span>
                </button>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedUnit(null);
                      onGoToDiagnosis();
                    }}
                    className="rounded-lg bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-stone-800 transition-colors cursor-pointer"
                  >
                    참여자격 자가진단하기
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedUnit(null)}
                    className="rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm font-medium text-stone-800 hover:bg-stone-50 transition-colors cursor-pointer"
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
