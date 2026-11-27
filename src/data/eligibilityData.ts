export type AgeBracket = '65_plus' | '60_to_64' | 'under_60';
export type ResidencyStatus = 'korean_resident' | 'foreign_eligible' | 'not_eligible';
export type PensionStatus =
  | 'basic_pension'
  | 'occupational_pension'
  | 'no_pension_over_limit'
  | 'not_applicable_or_unknown';
export type LivelihoodStatus = 'none' | 'livelihood_benefit' | 'other_benefit';
export type HealthInsuranceStatus = 'local_or_dependent' | 'workplace_subscriber' | 'voluntary_or_unknown';
export type LongTermCareStatus = 'none' | 'grade_1_to_5' | 'cognitive_support';
export type DuplicateJobStatus = 'no_duplicate' | 'participating_other' | 'planning_to_quit';

export interface DiagnosisAnswers {
  ageBracket?: AgeBracket;
  birthYear?: number;
  birthdayPassed?: boolean;
  calculatedAge?: number;
  residency?: ResidencyStatus;
  pension?: PensionStatus;
  livelihood?: LivelihoodStatus;
  healthInsurance?: HealthInsuranceStatus;
  longTermCare?: LongTermCareStatus;
  duplicateJob?: DuplicateJobStatus;
}

export type EligibilityLevel = 'eligible' | 'conditional' | 'ineligible';

export interface ProgramResult {
  id: 'public' | 'capacity' | 'community' | 'employment';
  name: string;
  legacyName: string;
  status: EligibilityLevel;
  statusLabel: string;
  ageRule: string;
  hoursAndPay: string;
  summaryReason: string;
  actionTip: string;
  examples: string[];
  requiredDocs: string[];
}

export interface DiagnosisSummary {
  overallStatus: 'available' | 'partial_conditional' | 'restricted';
  headline: string;
  subtext: string;
  eligibleCount: number;
  conditionalCount: number;
  programResults: ProgramResult[];
  generalChecklist: string[];
  priorityTip: string;
}

export interface DiagnosisQuestionOption<T extends string = string> {
  value: T;
  label: string;
  description: string;
}

export interface DiagnosisQuestion {
  id: keyof Pick<
    DiagnosisAnswers,
    | 'ageBracket'
    | 'residency'
    | 'pension'
    | 'livelihood'
    | 'healthInsurance'
    | 'longTermCare'
    | 'duplicateJob'
  >;
  stepNumber: string;
  title: string;
  helpText: string;
  options: DiagnosisQuestionOption[];
}

export const DIAGNOSIS_QUESTIONS: DiagnosisQuestion[] = [
  {
    id: 'ageBracket',
    stepNumber: '01',
    title: '신청하시는 분의 현재 만 나이는 어떻게 되시나요?',
    helpText:
      '노인일자리 사업은 신청일 기준 만 나이를 기준으로 참여 유형이 결정됩니다. 아래 출생연도 계산기를 사용하시면 자동으로 선택됩니다.',
    options: [
      {
        value: '65_plus',
        label: '만 65세 이상',
        description: '노인공익활동·노인역량활용·공동체사업단·취업지원 등 4대 유형 모두 검토 대상입니다.',
      },
      {
        value: '60_to_64',
        label: '만 60세 ~ 64세',
        description: '공동체사업단(시장형)과 취업지원(취업알선·시니어인턴십) 및 일부 특화 일자리에 참여 가능합니다.',
      },
      {
        value: 'under_60',
        label: '만 59세 이하',
        description: '노인일자리 사업 기본 연령 기준(만 60세 이상)에 아직 해당하지 않습니다.',
      },
    ],
  },
  {
    id: 'residency',
    stepNumber: '02',
    title: '현재 대한민국 거주 및 주민등록 상태는 어떠신가요?',
    helpText:
      '노인일자리 사업은 주민등록지 관할 지자체(시·군·구)를 중심으로 운영되며, 외국인도 일정 체류자격 요건을 갖추면 신청할 수 있습니다.',
    options: [
      {
        value: 'korean_resident',
        label: '대한민국 거주 내국인 (주민등록 보유)',
        description: '신청 지역에 주민등록이 되어 있는 대한민국 국민입니다.',
      },
      {
        value: 'foreign_eligible',
        label: '국내 거주 외국인 (영주권·결혼이민 등)',
        description: 'F-5(영주) 또는 F-6(결혼이민) 등 합법적 체류자격과 외국인등록이 되어 있습니다.',
      },
      {
        value: 'not_eligible',
        label: '해외 장기 체류 중 또는 거주요건 미충족',
        description: '국내 주민등록이 말소되었거나 단기 체류 상태입니다.',
      },
    ],
  },
  {
    id: 'pension',
    stepNumber: '03',
    title: '기초연금 또는 직역연금 수급 여부를 선택해 주세요.',
    helpText:
      '만 65세 이상이 참여하는 노인공익활동사업은 원칙적으로 기초연금 수급자를 대상으로 합니다. 미수급자라도 다른 3개 유형은 신청할 수 있습니다.',
    options: [
      {
        value: 'basic_pension',
        label: '기초연금을 받고 있습니다',
        description: '만 65세 이상 기초연금 수급자로 등록되어 있습니다.',
      },
      {
        value: 'occupational_pension',
        label: '직역연금(공무원·사학·군인·우체국) 수급자입니다',
        description: '기초연금 제외 대상인 직역연금(또는 배우자 직역연금)을 수령 중입니다.',
      },
      {
        value: 'no_pension_over_limit',
        label: '기초연금을 받지 않습니다 (소득·재산 기준 초과 등)',
        description: '기초연금 비수급자이지만 일반 노인일자리 참여를 희망합니다.',
      },
      {
        value: 'not_applicable_or_unknown',
        label: '만 65세 미만이거나 수급 여부를 잘 모릅니다',
        description: '아직 만 65세가 되지 않았거나 추후 주민센터에서 확인이 필요합니다.',
      },
    ],
  },
  {
    id: 'livelihood',
    stepNumber: '04',
    title: '국민기초생활보장 급여 수급 현황에 해당하시나요?',
    helpText:
      '생계급여 수급자는 소득 보전 중복을 막기 위해 공익활동 및 역량활용 사업에서 원칙적으로 제외됩니다. 반면 의료·주거·교육급여 수급자는 참여 가능합니다.',
    options: [
      {
        value: 'none',
        label: '기초생활수급 대상이 아닙니다 (일반)',
        description: '국민기초생활보장 급여를 수급하고 있지 않습니다.',
      },
      {
        value: 'other_benefit',
        label: '의료·주거·교육급여 수급자입니다 (생계급여 제외)',
        description: '생계급여는 받지 않고, 의료·주거·교육급여 중 하나 이상을 수급 중입니다.',
      },
      {
        value: 'livelihood_benefit',
        label: '생계급여 수급자입니다',
        description: '국민기초생활보장 생계급여를 현재 수령하고 있습니다.',
      },
    ],
  },
  {
    id: 'healthInsurance',
    stepNumber: '05',
    title: '현재 국민건강보험 가입 자격은 무엇인가요?',
    helpText:
      '국민건강보험 직장가입자는 이미 정규 근로 소득이 있는 것으로 간주되어 노인공익활동 및 노인역량활용 사업에서 제외됩니다(단, 취업지원은 예외 가능).',
    options: [
      {
        value: 'local_or_dependent',
        label: '지역가입자 또는 가족의 피부양자입니다',
        description: '현재 상시 근로 중인 직장가입자가 아닙니다.',
      },
      {
        value: 'workplace_subscriber',
        label: '건강보험 직장가입자입니다 (현재 근로 중)',
        description: '회사·기관 등에 소속되어 직장건강보험이 적용되고 있습니다.',
      },
      {
        value: 'voluntary_or_unknown',
        label: '임의계속가입자이거나 잘 모르겠습니다',
        description: '퇴직 후 임의계속가입 상태이거나 정확한 자격 조회가 필요합니다.',
      },
    ],
  },
  {
    id: 'longTermCare',
    stepNumber: '06',
    title: '노인장기요양보험 등급 판정을 받으신 적이 있나요?',
    helpText:
      '장기요양보험 등급(1~5등급, 인지지원등급) 판정자는 안전한 활동 수행을 위해 원칙적으로 참여가 제한됩니다. 등급 신청 중이거나 미판정인 경우는 신청 가능합니다.',
    options: [
      {
        value: 'none',
        label: '등급 없음 (일상생활 및 활동 가능)',
        description: '장기요양보험 등급 판정을 받지 않았습니다.',
      },
      {
        value: 'cognitive_support',
        label: '인지지원등급 판정을 받았습니다',
        description: '경증 치매 등으로 인지지원등급 판정을 받았습니다.',
      },
      {
        value: 'grade_1_to_5',
        label: '장기요양 1~5등급 판정을 받았습니다',
        description: '장기요양 1등급~5등급 수급자로 판정되어 있습니다.',
      },
    ],
  },
  {
    id: 'duplicateJob',
    stepNumber: '07',
    title: '현재 정부·지자체 일자리 사업에 참여 중이신가요?',
    helpText:
      '정부부처 및 지방자치단체가 추진하는 재정지원 일자리 사업에 2개 이상 중복 참여하는 것은 제한됩니다(취업지원 유형 일부 제외).',
    options: [
      {
        value: 'no_duplicate',
        label: '참여 중인 정부·지자체 일자리가 없습니다',
        description: '현재 다른 재정지원 일자리 사업에 참여하고 있지 않습니다.',
      },
      {
        value: 'planning_to_quit',
        label: '참여 중이나, 새 일자리 시작 전 종료·퇴직 예정입니다',
        description: '선발 및 근로 개시일 이전에 기존 사업 참여가 종료될 예정입니다.',
      },
      {
        value: 'participating_other',
        label: '현재 다른 정부·지자체 일자리에 계속 참여 중입니다',
        description: '공공근로, 자활근로 등 타 재정지원 일자리와 병행할 계획입니다.',
      },
    ],
  },
];

export function evaluateEligibility(answers: DiagnosisAnswers): DiagnosisSummary {
  const age = answers.ageBracket ?? '65_plus';
  const residency = answers.residency ?? 'korean_resident';
  const pension = answers.pension ?? 'basic_pension';
  const livelihood = answers.livelihood ?? 'none';
  const health = answers.healthInsurance ?? 'local_or_dependent';
  const ltc = answers.longTermCare ?? 'none';
  const dup = answers.duplicateJob ?? 'no_duplicate';

  const makeIneligibleAll = (reason: string, tip: string): DiagnosisSummary => {
    const programs: ProgramResult[] = [
      {
        id: 'public',
        name: '노인공익활동사업',
        legacyName: '구 공익활동형',
        status: 'ineligible',
        statusLabel: '참여 제한',
        ageRule: '만 65세 이상 기초연금 수급자',
        hoursAndPay: '월 30시간 이상 · 월 29만원',
        summaryReason: reason,
        actionTip: tip,
        examples: ['노노케어', '취약계층 지원', '공공시설 봉사'],
        requiredDocs: ['신분증', '주민등록등본'],
      },
      {
        id: 'capacity',
        name: '노인역량활용사업',
        legacyName: '구 사회서비스형',
        status: 'ineligible',
        statusLabel: '참여 제한',
        ageRule: '만 65세 이상 (일부 유형 만 60세 이상)',
        hoursAndPay: '월 60시간 이상 · 월 63.4만~76만원 수준',
        summaryReason: reason,
        actionTip: tip,
        examples: ['보육·돌봄시설 지원', '복지·행정 업무보조', '디지털 안내'],
        requiredDocs: ['신분증', '관련 경력·자격증(해당 시)'],
      },
      {
        id: 'community',
        name: '공동체사업단',
        legacyName: '구 시장형사업단',
        status: 'ineligible',
        statusLabel: '참여 제한',
        ageRule: '만 60세 이상 사업특성 적합자',
        hoursAndPay: '근로계약에 따라 상이 (수익 배분 포함)',
        summaryReason: reason,
        actionTip: tip,
        examples: ['실버카페', '도시락·반찬 제조', '실버택배'],
        requiredDocs: ['신분증', '주민등록등본'],
      },
      {
        id: 'employment',
        name: '취업지원 (취업알선·인턴십)',
        legacyName: '구 취업알선형',
        status: 'ineligible',
        statusLabel: '참여 제한',
        ageRule: '만 60세 이상 구직 희망자',
        hoursAndPay: '취업처 근로계약 기준 (최저임금 이상)',
        summaryReason: reason,
        actionTip: tip,
        examples: ['경비·시설관리', '사무·매장 관리', '요양·돌봄 연계'],
        requiredDocs: ['신분증', '이력서(기관 상담 시 작성 가능)'],
      },
    ];
    return {
      overallStatus: 'restricted',
      headline: '현재 입력하신 조건으로는 노인일자리 참여가 어렵습니다',
      subtext: reason,
      eligibleCount: 0,
      conditionalCount: 0,
      programResults: programs,
      generalChecklist: ['거주지 행정복지센터 또는 고용센터에서 중장년·일반 취업지원 제도를 확인해 보세요.'],
      priorityTip: tip,
    };
  };

  // Hard global gates
  if (age === 'under_60') {
    return makeIneligibleAll(
      '노인일자리 및 사회활동 지원사업은 사업 참여일 기준 만 60세 이상부터 신청 가능합니다.',
      '만 60세 미만인 경우 고용노동부 국민취업지원제도, 지자체 공공근로 또는 50+센터 중장년 일자리 사업을 이용해 보세요.'
    );
  }

  if (residency === 'not_eligible') {
    return makeIneligibleAll(
      '대한민국 내 주민등록(또는 적법한 외국인 체류·등록 자격)을 갖춘 거주자만 참여할 수 있습니다.',
      '주소지 주민등록 재등록 또는 체류자격 확인 후 관할 읍·면·동 행정복지센터에 문의해 주세요.'
    );
  }

  if (ltc === 'grade_1_to_5') {
    return makeIneligibleAll(
      '노인장기요양보험 1~5등급 판정자는 안전상 이유로 노인일자리 사업 참여 제외 대상에 해당합니다.',
      '장기요양 등급 유효기간이 만료되었거나 등급 외 판정으로 변경된 경우 확인서 제출 후 신청할 수 있습니다.'
    );
  }

  // Evaluate each of the 4 tracks individually
  const results: ProgramResult[] = [];

  // 1. 노인공익활동사업 (Public Activity)
  {
    let status: EligibilityLevel = 'eligible';
    let summaryReason = '만 65세 이상 기초연금 수급자 및 공통 참여 요건을 모두 충족합니다.';
    let actionTip = '주소지 관할 시니어클럽, 노인복지관 또는 읍·면·동 행정복지센터에 우선 신청해 보세요.';

    if (age === '60_to_64') {
      status = 'ineligible';
      summaryReason = '노인공익활동사업은 만 65세 이상부터 참여 가능합니다.';
      actionTip = '만 60~64세는 공동체사업단이나 취업지원 유형을 우선 신청하실 수 있습니다.';
    } else if (livelihood === 'livelihood_benefit') {
      status = 'ineligible';
      summaryReason = '국민기초생활보장 생계급여 수급자는 노인공익활동사업 참여 제외 대상입니다.';
      actionTip = '생계급여 수급자는 자활근로 또는 취업지원 연계 시 수급액 변동 여부를 주민센터와 상담해 주세요.';
    } else if (health === 'workplace_subscriber') {
      status = 'ineligible';
      summaryReason = '국민건강보험 직장가입자는 노인공익활동사업 참여가 제한됩니다.';
      actionTip = '현재 직장을 퇴직하시고 지역가입자·피부양자로 전환되신 후 신청하실 수 있습니다.';
    } else if (dup === 'participating_other') {
      status = 'ineligible';
      summaryReason = '타 정부·지자체 재정지원 일자리 사업과 중복 참여할 수 없습니다.';
      actionTip = '기존 일자리 사업 참여가 종료된 이후에 신청하셔야 합니다.';
    } else if (ltc === 'cognitive_support') {
      status = 'conditional';
      summaryReason = '인지지원등급 판정자는 원칙적으로 제외되나, 전문의의 활동 가능 소견서 제출 등 예외 인정 여부를 확인해야 합니다.';
      actionTip = '참여 희망 수행기관에 인지지원등급 예외 인정 가능 여부를 사전 문의해 주세요.';
    } else if (pension === 'occupational_pension') {
      status = 'conditional';
      summaryReason = '직역연금 수급자는 원칙적 제외 대상이나, 배우자 포함 가구 소득인정액 기준을 충족하는 등 지침상 예외 조건에 해당할 경우 대기자 선발 등으로 참여 가능성이 있습니다.';
      actionTip = '모집 기관에 직역연금 수급자 예외 선발(소득인정액 기준) 적용 여부를 확인하시고, 노인역량활용·공동체사업단도 함께 검토하세요.';
    } else if (pension === 'no_pension_over_limit') {
      status = 'ineligible';
      summaryReason = '노인공익활동사업은 기초연금 수급자(또는 직역연금 예외 대상)를 원칙으로 합니다.';
      actionTip = '기초연금 수급 여부와 무관하게 신청할 수 있는 노인역량활용사업과 공동체사업단을 추천드립니다.';
    } else if (
      pension === 'not_applicable_or_unknown' ||
      health === 'voluntary_or_unknown' ||
      dup === 'planning_to_quit'
    ) {
      status = 'conditional';
      const checks: string[] = [];
      if (pension === 'not_applicable_or_unknown') checks.push('기초연금 수급 여부');
      if (health === 'voluntary_or_unknown') checks.push('건강보험 자격득실(직장가입 여부)');
      if (dup === 'planning_to_quit') checks.push('활동 개시 전 기존 일자리 종료 여부');
      summaryReason = `${checks.join(', ')} 확인이 완료되면 최종 참여 여부가 확정됩니다.`;
      actionTip = '주민센터 또는 국민건강보험공단(1577-1000)에서 해당 자격을 먼저 확인해 주세요.';
    } else if (residency === 'foreign_eligible') {
      status = 'conditional';
      summaryReason = '영주권(F-5)·결혼이민(F-6) 등 체류자격 및 기초연금 수급 요건 증빙 시 참여 가능합니다.';
      actionTip = '외국인등록증 및 기초연금 수급 확인 서류를 지참해 수행기관에 방문해 주세요.';
    }

    results.push({
      id: 'public',
      name: '노인공익활동사업',
      legacyName: '구 공익활동형',
      status,
      statusLabel:
        status === 'eligible' ? '참여 가능' : status === 'conditional' ? '조건 확인 필요' : '참여 제한',
      ageRule: '만 65세 이상 기초연금 수급자',
      hoursAndPay: '월 30시간 이상 (일 3시간 이내) · 월 29만원',
      summaryReason,
      actionTip,
      examples: ['노노케어(독거노인 안부 확인)', '스쿨존 교통안전 지원', '공공시설 환경정비·봉사'],
      requiredDocs: ['신분증', '주민등록등본', '기초연금 수급확인서(또는 통장사본)'],
    });
  }

  // 2. 노인역량활용사업 (Capacity / Social Service)
  {
    let status: EligibilityLevel = 'eligible';
    let summaryReason = '기초연금 수급 여부와 무관하게 만 65세 이상 참여 요건을 충족합니다.';
    let actionTip = '관련 직무 경력이나 자격증이 있으시다면 선발 시 우대될 수 있으니 함께 준비하세요.';

    if (age === '60_to_64') {
      status = 'conditional';
      summaryReason = '원칙은 만 65세 이상이나, 일부 특화 세부사업(취약계층 돌봄·안전 등 지침 지정 유형)은 만 60세 이상도 참여할 수 있습니다.';
      actionTip = '거주지 시니어클럽이나 노인복지관 공고문에서 "만 60세 이상 가능" 표시가 있는 사업단을 확인해 보세요.';
    } else if (livelihood === 'livelihood_benefit') {
      status = 'ineligible';
      summaryReason = '국민기초생활보장 생계급여 수급자는 노인역량활용사업 참여 제외 대상입니다.';
      actionTip = '생계급여 수급자의 경우 공동체사업단 또는 취업지원(민간취업) 상담을 권장합니다.';
    } else if (health === 'workplace_subscriber') {
      status = 'ineligible';
      summaryReason = '국민건강보험 직장가입자는 노인역량활용사업에 참여할 수 없습니다.';
      actionTip = '퇴직 후 직장가입자 자격이 상실된 상태에서 신청하실 수 있습니다.';
    } else if (dup === 'participating_other') {
      status = 'ineligible';
      summaryReason = '타 재정지원 일자리 사업과 중복 참여가 불가합니다.';
      actionTip = '기존 참여 사업이 종료된 후 신청하실 수 있습니다.';
    } else if (ltc === 'cognitive_support') {
      status = 'conditional';
      summaryReason = '인지지원등급 판정자는 원칙적으로 제외되며, 수행기관별 예외 인정 여부를 확인해야 합니다.';
      actionTip = '활동 가능 여부 및 예외 적용을 관할 수행기관에 문의해 주세요.';
    } else if (health === 'voluntary_or_unknown' || dup === 'planning_to_quit' || residency === 'foreign_eligible') {
      status = 'conditional';
      const checks: string[] = [];
      if (health === 'voluntary_or_unknown') checks.push('건강보험 직장가입 여부');
      if (dup === 'planning_to_quit') checks.push('기존 일자리 종료 시점');
      if (residency === 'foreign_eligible') checks.push('체류자격 증빙');
      summaryReason = `기초연금 수급 여부와 관계없이 신청 가능하며, ${checks.join(', ')} 확인 후 확정됩니다.`;
      actionTip = '신청서 접수 시 담당 기관에 해당 사항을 안내해 주세요.';
    }

    results.push({
      id: 'capacity',
      name: '노인역량활용사업',
      legacyName: '구 사회서비스형',
      status,
      statusLabel:
        status === 'eligible' ? '참여 가능' : status === 'conditional' ? '조건 확인 필요' : '참여 제한',
      ageRule: '만 65세 이상 (일부 특화유형 만 60세 이상)',
      hoursAndPay: '월 60시간 이상 · 월 63만4천원 ~ 76만원 수준(주휴수당 포함 시)',
      summaryReason,
      actionTip,
      examples: ['아동·장애인·어르신 돌봄시설 지원', '금융·모바일 디지털 안내', '복지시설·공공기관 행정 보조'],
      requiredDocs: ['신분증', '주민등록등본', '자격증 또는 경력증명서(보유 시)'],
    });
  }

  // 3. 공동체사업단 (Community Business / Market-type)
  {
    let status: EligibilityLevel = 'eligible';
    let summaryReason = '만 60세 이상이며 기초연금 수급 여부와 관계없이 참여 가능합니다.';
    let actionTip = '실버카페, 식품제조, 배송 등 관심 있는 사업단의 근로시간과 보수 조건을 확인해 신청하세요.';

    if (dup === 'participating_other') {
      status = 'ineligible';
      summaryReason = '타 정부·지자체 재정지원 일자리 사업과 중복 참여할 수 없습니다.';
      actionTip = '기존 일자리 종료 후 신청하실 수 있습니다.';
    } else if (livelihood === 'livelihood_benefit') {
      status = 'conditional';
      summaryReason = '공동체사업단은 근로소득이 발생하므로 생계급여 수급자는 소득인정액 변동으로 수급 자격이 조정·중지될 수 있어 사전 상담이 필요합니다.';
      actionTip = '신청 전 주소지 읍·면·동 주민센터 복지담당자와 소득 공제·수급 변동을 꼭 상담하세요.';
    } else if (health === 'workplace_subscriber') {
      status = 'conditional';
      summaryReason = '원칙적으로 타 사업장 직장가입자는 제외되나, 공동체사업단 참여를 위해 기존 직장 퇴직 예정이거나 단시간 근로 예외 확인이 필요합니다.';
      actionTip = '수행기관에 현재 근로 형태 및 퇴직 예정일을 말씀하시고 접수 가능 여부를 확인하세요.';
    } else if (ltc === 'cognitive_support') {
      status = 'conditional';
      summaryReason = '인지지원등급 판정자는 안전 문제로 제한될 수 있으므로 수행기관의 직무 적합성 심사가 필요합니다.';
      actionTip = '가벼운 작업 위주의 사업단 참여 가능 여부를 기관과 상담해 보세요.';
    } else if (dup === 'planning_to_quit' || residency === 'foreign_eligible' || health === 'voluntary_or_unknown') {
      status = 'conditional';
      summaryReason = '연령 기준(만 60세 이상)을 충족하며, 세부 자격 서류 확인 후 참여가 가능합니다.';
      actionTip = '관할 시니어클럽 또는 수행기관의 사업단별 모집 요강을 확인해 주세요.';
    }

    results.push({
      id: 'community',
      name: '공동체사업단',
      legacyName: '구 시장형사업단',
      status,
      statusLabel:
        status === 'eligible' ? '참여 가능' : status === 'conditional' ? '조건 확인 필요' : '참여 제한',
      ageRule: '만 60세 이상 사업특성 적합자',
      hoursAndPay: '근로계약 기준 (인건비 지원 + 사업 수익 배분)',
      summaryReason,
      actionTip,
      examples: ['실버카페 바리스타', '도시락·반찬·참기름 제조', '아파트 실버택배·세차'],
      requiredDocs: ['신분증', '주민등록등본', '보건증(식품 취급 사업단 시)'],
    });
  }

  // 4. 취업지원 (Employment Placement / Senior Internship)
  {
    let status: EligibilityLevel = 'eligible';
    let summaryReason = '만 60세 이상 구직을 희망하시는 모든 어르신이 기초연금·건강보험 가입 여부와 무관하게 연계 상담을 받으실 수 있습니다.';
    let actionTip = '시니어인턴십 참여 기업이나 민간 일자리 알선 창구(노인일자리 여기, 시니어클럽)에 구직 등록을 해보세요.';

    if (livelihood === 'livelihood_benefit') {
      status = 'conditional';
      summaryReason = '민간 취업 연계 자체는 가능하나, 취업 후 발생하는 근로소득으로 인해 생계급여 수급액이 감액되거나 탈락할 수 있습니다.';
      actionTip = '취업 전 읍·면·동 주민센터에서 근로소득 공제율 및 탈수급 유예제도를 확인하시는 것이 좋습니다.';
    } else if (ltc === 'cognitive_support') {
      status = 'conditional';
      summaryReason = '취업처의 직무 수행이 가능한 건강 상태인지 상담을 통해 확인이 필요합니다.';
      actionTip = '수행기관 취업상담사에게 건강 상태와 희망 직종을 말씀해 주세요.';
    } else if (health === 'workplace_subscriber') {
      status = 'conditional';
      summaryReason = '현재 직장가입자이시더라도 이직 또는 추가 단시간 민간 취업을 희망하시면 구직 상담 및 알선을 받으실 수 있습니다(일부 인턴십은 미취업자 우대).';
      actionTip = '시니어인턴십 등 국고지원 연계사업은 신청 시점 미취업 여부가 중요할 수 있으니 상담 시 확인하세요.';
    }

    results.push({
      id: 'employment',
      name: '취업지원 (취업알선·인턴십)',
      legacyName: '구 취업알선형',
      status,
      statusLabel:
        status === 'eligible' ? '참여 가능' : status === 'conditional' ? '조건 확인 필요' : '참여 제한',
      ageRule: '만 60세 이상 구직 희망자',
      hoursAndPay: '취업처 근로계약 기준 (최저임금 이상 · 4대보험)',
      summaryReason,
      actionTip,
      examples: ['아파트·빌딩 경비 및 미화', '마트·물류·사무 보조', '요양·돌봄·운전 연계'],
      requiredDocs: ['신분증', '이력서(기관 방문 시 작성 지원)', '관련 자격증(해당 시)'],
    });
  }

  const eligibleCount = results.filter((r) => r.status === 'eligible').length;
  const conditionalCount = results.filter((r) => r.status === 'conditional').length;

  let overallStatus: DiagnosisSummary['overallStatus'] = 'available';
  let headline = `총 ${eligibleCount}개 유형의 노인일자리 참여가 가능합니다`;
  let subtext =
    '입력하신 조건을 기준으로 바로 신청하실 수 있는 사업과 추가 확인이 필요한 사업을 구분해 드립니다.';

  if (eligibleCount === 0 && conditionalCount > 0) {
    overallStatus = 'partial_conditional';
    headline = `조건 확인 시 참여 가능한 유형이 ${conditionalCount}가지 있습니다`;
    subtext =
      '일부 확인 사항(수급 변동, 퇴직 예정, 예외 기준 등)을 관할 기관과 확인하시면 참여하실 수 있습니다.';
  } else if (eligibleCount === 0 && conditionalCount === 0) {
    overallStatus = 'restricted';
    headline = '현재 조건에서는 참여가 제한되는 유형이 많습니다';
    subtext = '참여 제한 사유를 확인하시고, 조건 변동 후 다시 진단해 보세요.';
  } else if (conditionalCount > 0) {
    subtext = `바로 신청 가능한 ${eligibleCount}개 유형 외에, 조건 확인 후 참여 가능한 ${conditionalCount}개 유형이 함께 안내되었습니다.`;
  }

  const generalChecklist = [
    '신분증 (주민등록증 또는 운전면허증)',
    '주민등록등본 (최근 3개월 이내 발급, 기관 행정정보 공동이용 동의 시 생략 가능)',
  ];
  if (age === '65_plus' && pension === 'basic_pension') {
    generalChecklist.push('기초연금 수급 여부 확인 (전산 자동 조회 또는 수급자 확인서)');
  }
  if (livelihood === 'other_benefit') {
    generalChecklist.push('기초생활수급자 증명서 (생계급여 미수급 확인용)');
  }
  if (residency === 'foreign_eligible') {
    generalChecklist.push('외국인등록증 및 체류자격(F-5, F-6 등) 확인 서류');
  }

  const priorityTip =
    '실제 선발은 신청자격 충족자 중 소득 수준, 세대 구성(독거·노인부부 세대 등), 활동 역량 평가(선발 기준표)를 합산하여 고득점자 순으로 이루어집니다.';

  return {
    overallStatus,
    headline,
    subtext,
    eligibleCount,
    conditionalCount,
    programResults: results,
    generalChecklist,
    priorityTip,
  };
}

export interface ProgramReferenceItem {
  id: 'public' | 'capacity' | 'community' | 'employment';
  name: string;
  legacyName: string;
  ageCategory: '65' | '60';
  targetAudience: string;
  monthlyHours: string;
  estimatedPay: string;
  duration: string;
  mainActivities: string;
}

export const PROGRAM_REFERENCES: ProgramReferenceItem[] = [
  {
    id: 'public',
    name: '노인공익활동사업',
    legacyName: '공익활동형',
    ageCategory: '65',
    targetAudience: '만 65세 이상 기초연금 수급자 (직역연금 예외 일부)',
    monthlyHours: '월 30시간 이상 (1일 3시간 이내)',
    estimatedPay: '월 29만원',
    duration: '연 11개월 내외',
    mainActivities: '노노케어, 취약계층 안부 확인, 스쿨존 안전 지도, 공공시설 봉사',
  },
  {
    id: 'capacity',
    name: '노인역량활용사업',
    legacyName: '사회서비스형',
    ageCategory: '65',
    targetAudience: '만 65세 이상 사업특성 적합자 (일부 유형 만 60세 이상)',
    monthlyHours: '월 60시간 이상',
    estimatedPay: '월 63만4천원 ~ 76만원 수준(주휴수당 포함 시)',
    duration: '연 10개월 내외',
    mainActivities: '돌봄·보육시설 업무지원, 복지기관 행정 보조, 금융·스마트기기 안내',
  },
  {
    id: 'community',
    name: '공동체사업단',
    legacyName: '시장형사업단',
    ageCategory: '60',
    targetAudience: '만 60세 이상 사업특성 적합자 (기초연금 무관)',
    monthlyHours: '근로계약에 따라 상이',
    estimatedPay: '근로시간 비례 급여 + 사업 수익 배분',
    duration: '연중 계속 또는 계약기간',
    mainActivities: '실버카페 운영, 도시락·반찬 제조 및 판매, 실버택배·세차',
  },
  {
    id: 'employment',
    name: '취업지원 (취업알선·인턴십)',
    legacyName: '취업알선형',
    ageCategory: '60',
    targetAudience: '만 60세 이상 민간기업 취업 희망자',
    monthlyHours: '취업처 근로조건에 따름',
    estimatedPay: '최저임금 이상 (근로계약 기준)',
    duration: '취업처 계약에 따름',
    mainActivities: '경비·시설관리, 사무·매장 판매, 돌봄·요양보호, 운송·조리 연계',
  },
];

export const EXCLUSION_CRITERIA = [
  {
    number: '01',
    title: '국민기초생활보장 생계급여 수급자',
    detail:
      '생계급여 수급자는 노인공익활동 및 노인역량활용사업 참여에서 제외됩니다. 단, 생계급여가 아닌 의료·주거·교육급여 수급자는 모든 유형에 신청할 수 있습니다.',
  },
  {
    number: '02',
    title: '국민건강보험 직장가입자',
    detail:
      '현재 다른 직장에서 근로하며 건강보험 직장가입자 자격을 유지 중인 경우 공익활동·역량활용 사업 참여가 제한됩니다. (단, 취업지원 유형 및 퇴직 예정자는 예외 확인 가능)',
  },
  {
    number: '03',
    title: '노인장기요양보험 등급 판정자',
    detail:
      '장기요양 1~5등급 판정자는 안전한 활동 수행을 위해 참여가 제한됩니다. 인지지원등급의 경우 수행기관 및 지자체 기준에 따라 활동 가능 진단 시 예외 검토가 가능합니다.',
  },
  {
    number: '04',
    title: '타 정부·지자체 일자리 중복 참여자',
    detail:
      '중앙부처나 지자체가 추진하는 재정지원 일자리 사업(공공근로 등)에 2개 이상 동시에 참여하는 것은 불가합니다. 기존 사업 종료 후 신청해야 합니다.',
  },
  {
    number: '05',
    title: '전년도 부정수급 및 중도포기 제재 대상자',
    detail:
      '허위 서류 제출이나 부정한 방법으로 참여 이력이 확인된 경우, 지침에 따라 일정 기간 재참여가 제한될 수 있습니다.',
  },
];

export const APPLICATION_STEPS = [
  {
    step: '01',
    title: '모집 일정 및 사업단 확인',
    description:
      '매년 11월 말~12월경 다음 연도 정기 모집이 진행되며, 연중 수시·대기자 모집도 운영됩니다. 거주하시는 시·군·구의 공고문을 확인하세요.',
  },
  {
    step: '02',
    title: '방문 또는 온라인 접수 선택',
    description:
      '방문 접수는 주소지 관할 시니어클럽, 노인복지관, 대한노인회 지회, 읍·면·동 행정복지센터에서 가능하며, 온라인은 복지로 또는 노인일자리 여기에서 신청합니다.',
  },
  {
    step: '03',
    title: '자격 확인 및 선발 심사',
    description:
      '행복e음(사회보장정보시스템)을 통해 기초연금, 생계급여, 건강보험, 장기요양 등급 등을 전산 검증한 후 선발 기준표(소득·연령·세대구성 등)로 심사합니다.',
  },
  {
    step: '04',
    title: '최종 선정 안내 및 활동 시작',
    description:
      '선정 결과는 접수 기관에서 문자 또는 유선으로 개별 안내드리며, 안전교육과 직무교육 이수 후 약정서(또는 근로계약서)를 작성하고 활동을 시작합니다.',
  },
];

export const FAQ_ITEMS = [
  {
    question: '기초연금을 받지 않는 만 65세 이상도 노인일자리에 참여할 수 있나요?',
    answer:
      '네, 참여할 수 있습니다. 기초연금 미수급자라도 노인역량활용사업(구 사회서비스형), 공동체사업단(구 시장형), 취업지원 유형에는 기초연금 수급 여부와 관계없이 신청 가능합니다.',
  },
  {
    question: '의료급여나 주거급여를 받고 있는데 신청이 안 되나요?',
    answer:
      '신청 가능합니다. 참여가 제한되는 대상은 국민기초생활보장 급여 중 "생계급여" 수급자이며, 의료·주거·교육급여 수급자는 노인공익활동사업을 포함한 모든 유형에 신청할 수 있습니다.',
  },
  {
    question: '부부가 동시에 노인일자리에 참여할 수 있나요?',
    answer:
      '네, 부부 각각 개별 자격 요건을 충족한다면 두 분 모두 신청하실 수 있습니다. 다만 일부 지자체나 수행기관의 동시 선발 기준에 따라 배점이나 우선순위에서 차이가 있을 수 있습니다.',
  },
  {
    question: '주민등록상 주소지가 아닌 다른 지역의 노인일자리에 지원할 수 있나요?',
    answer:
      '노인공익활동과 노인역량활용사업은 원칙적으로 주민등록상 거주지 관할 시·군·구 내에서만 신청할 수 있습니다. 공동체사업단이나 취업지원(민간 취업)은 지자체 및 기관에 따라 타 지역 지원이 허용되기도 합니다.',
  },
];
