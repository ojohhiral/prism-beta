export interface RippleEffect {
  leader: {
    firstOrderRelief: string;
    latentDebt: string;
  };
  team: {
    agencyImpact: string;
    operationalExhaust: string;
  };
  customer: {
    experienceBleed: string;
    brandPerception: string;
  };
}

export interface PlaybookPrecedent {
  leaderName: string;
  company: string;
  precedent: string;
  bookTitle: string;
  bookAuthor: string;
  principleName: string;
  bookQuote: string;
}

export interface CounterMeasure {
  actionProtocol: string;
  exactScript: string;
  deliveryChannel: string;
}

export interface TangibleOutcomeItem {
  intangibleAnchor: string;
  tangibleManifestation: string;
  measurableSignal: string;
  timeHorizon: string;
  earlyWarning: string;
}

export interface TangibleOutcomes {
  leader: {
    fromFirstOrderRelief: TangibleOutcomeItem;
    fromLatentDebt: TangibleOutcomeItem;
  };
  team: {
    fromAgencyImpact: TangibleOutcomeItem;
    fromOperationalExhaust: TangibleOutcomeItem;
  };
  customer: {
    fromExperienceBleed: TangibleOutcomeItem;
    fromBrandPerception: TangibleOutcomeItem;
  };
}

export interface FounderProfile {
  founderName: string;
  role: string;
  companyName: string;
  category: string;
  subCategory: string;
  businessType: string;
  stage: string;
  employeeCount: string;
  revenueBracket: string;
}

export interface DiagnosisResult {
  decisionSummary: string;
  rippleEffect: RippleEffect;
  tangibleOutcomes?: TangibleOutcomes;
  playbook: PlaybookPrecedent;
  counterMeasure: CounterMeasure;
}

export interface DecisionRecord {
  id: string;
  decision: string;
  diagnosis: DiagnosisResult;
  createdAt: string;
  actionTaken: boolean;
  sourceScenarioId?: string;
}

export interface TestScenario {
  id: string;
  label: string;
  decision: string;
  diagnosis: DiagnosisResult;
}
