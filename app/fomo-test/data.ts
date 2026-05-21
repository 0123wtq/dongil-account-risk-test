export type FomoRiskType =
  | "danger"
  | "warning"
  | "unstable"
  | "caution"
  | "safe";

export type Choice = {
  text: string;
  score: number;
};

export type Question = {
  id: number;
  text: string;
  choices: Choice[];
};

export const questions: Question[] = [
  {
    id: 1,
    text: "어떤 종목/코인이 며칠째 급등 중일 때 나의 첫 반응은?",
    choices: [
      { text: "‘왜 오르는지’부터 찾아본다", score: 0 },
      { text: "관심종목에 넣고 며칠 관찰한다", score: 2 },
      { text: "조정 오면 한 번 사봐야겠다고 마음먹는다", score: 4 },
      { text: "지금이라도 안 타면 손해라 느껴 바로 매수한다", score: 7 },
    ],
  },
  {
    id: 2,
    text: "최근 단기간(1~2주) 50% 이상 오른 종목을 산 경험이 있는가?",
    choices: [
      { text: "거의 없다", score: 0 },
      { text: "1~2번 정도", score: 2 },
      { text: "여러 번 있고, 대부분 물렸다", score: 5 },
      { text: "지금도 들고 있고 본전 회복 중이다", score: 7 },
    ],
  },
  {
    id: 3,
    text: "‘이번엔 진짜 늦기 전에 타야 한다’는 생각이 드는 빈도?",
    choices: [
      { text: "거의 없다", score: 0 },
      { text: "한 달에 한두 번", score: 2 },
      { text: "일주일에 몇 번", score: 5 },
      { text: "거의 매일 그런 종목이 보인다", score: 7 },
    ],
  },
  {
    id: 4,
    text: "내가 매수하는 종목은 보통 어떤 상태인가?",
    choices: [
      { text: "조정·횡보 중인 저평가 구간", score: 0 },
      { text: "장기 우상향 중인 우량주", score: 1 },
      { text: "최근 며칠 급등한 인기 테마주", score: 5 },
      { text: "오늘만 +20% 이상 튄 급등주", score: 7 },
    ],
  },
  {
    id: 5,
    text: "‘남들이 이미 다 벌었다’는 느낌이 들 때 행동은?",
    choices: [
      { text: "이미 끝난 파티라고 보고 패스", score: 0 },
      { text: "다음 기회를 노린다", score: 2 },
      { text: "조금이라도 챙기려고 막차 탑승", score: 5 },
      { text: "비중 크게 실어서 한 방을 노린다", score: 8 },
    ],
  },
  {
    id: 6,
    text: "매수 직후 종목이 -10% 빠지면 보통 어떻게 하는가?",
    choices: [
      { text: "사전에 정한 손절 라인대로 대응", score: 0 },
      { text: "관망하며 시나리오 점검", score: 2 },
      { text: "‘저점이다’ 믿고 추가 매수(물타기)", score: 5 },
      { text: "더 센 종목으로 갈아타 한 방 노린다", score: 7 },
    ],
  },
  {
    id: 7,
    text: "단톡방·유튜브·SNS에서 ‘급등 임박’ 소식을 보면?",
    choices: [
      { text: "출처 확인하고 대부분 무시", score: 0 },
      { text: "참고만 한다", score: 2 },
      { text: "들어가서 같이 사고 싶어진다", score: 5 },
      { text: "보자마자 매수 버튼부터 누른 적이 있다", score: 8 },
    ],
  },
  {
    id: 8,
    text: "매수 전 ‘이 가격이 합리적인가’를 따져보는 편인가?",
    choices: [
      { text: "거의 항상 따져본다", score: 0 },
      { text: "큰 비중일 때만 따져본다", score: 2 },
      { text: "거의 따지지 않고 분위기로 산다", score: 5 },
      { text: "‘느낌’과 차트 모양만 보고 산다", score: 7 },
    ],
  },
  {
    id: 9,
    text: "최근 1개월간 추격매수 후 손실로 끝난 비율은?",
    choices: [
      { text: "거의 없다", score: 0 },
      { text: "30% 이하", score: 2 },
      { text: "절반 정도", score: 5 },
      { text: "대부분 손실로 끝났다", score: 8 },
    ],
  },
  {
    id: 10,
    text: "‘이번 한 번만 더 따라가 보자’는 생각이 드는 빈도?",
    choices: [
      { text: "거의 없다", score: 0 },
      { text: "가끔 든다", score: 2 },
      { text: "거의 매주 든다", score: 5 },
      { text: "지금도 그 종목을 들고 있다", score: 8 },
    ],
  },
];

export const maxScore = questions.reduce(
  (sum, q) => sum + Math.max(...q.choices.map((c) => c.score)),
  0,
);

export type ResultDef = {
  type: FomoRiskType;
  title: string;
  emoji: string;
  percentRange: [number, number];
  headline: string;
  diagnosis: string;
  advice: string[];
  color: string;
};

export const results: ResultDef[] = [
  {
    type: "safe",
    title: "냉정한 관망형",
    emoji: "🟢",
    percentRange: [0, 19],
    headline: "지금 매매 습관, 추격매수와는 거리가 멀어요.",
    diagnosis:
      "급등 종목 앞에서도 침착함을 잃지 않는 편입니다. ‘남들 다 버는데 나만 못 번다’는 조급함보다 ‘내 기준에 맞는가’를 먼저 따집니다. 시장이 흔들려도 큰 흠집이 잘 나지 않는 매매 자세입니다.",
    advice: [
      "지금의 ‘안 사는 힘’을 매매 원칙으로 문서화하기",
      "관심 종목 진입 기준(가격·이벤트)을 미리 정해두기",
      "수익 종목 추격보다 누적 수익률 추적에 집중하기",
    ],
    color: "#22c55e",
  },
  {
    type: "caution",
    title: "FOMO 초기 신호",
    emoji: "🟡",
    percentRange: [20, 39],
    headline: "큰 문제는 없지만, 가끔 ‘조급함’이 끼어들고 있어요.",
    diagnosis:
      "대부분은 합리적으로 판단하지만, 가끔 급등 종목 앞에서 마음이 흔들립니다. 지금은 손실이 작아도, 추격매수 빈도가 더 늘면 한두 번의 큰 손실로 누적 수익률이 꺾일 수 있는 구간입니다.",
    advice: [
      "‘급등 후 며칠 관찰’ 규칙 만들기 (예: 최소 3일)",
      "한 종목 추격매수 비중 상한선 정하기 (예: 5%)",
      "추격매수 후 결과를 기록해 패턴 분석하기",
    ],
    color: "#eab308",
  },
  {
    type: "unstable",
    title: "흔들리는 추격매수형",
    emoji: "🟠",
    percentRange: [40, 59],
    headline: "‘이번 한 번만’이 반복되고 있어요.",
    diagnosis:
      "급등 종목 앞에서 ‘지금 안 사면 손해’라는 감정이 자주 작동합니다. 매수 후 빠르면 익절, 늦으면 물림이 반복되며 평균 매수가가 점점 위로 올라가는 패턴이 보일 수 있어요. 시장이 한 번만 크게 출렁여도 손실 폭이 평소보다 커집니다.",
    advice: [
      "장중 ‘급등 종목 즉시 매수’ 금지 규칙 만들기",
      "추격매수 시 손절 라인을 매수 전 미리 정해두기",
      "매수 직전 5분만 멈추는 ‘쿨다운’ 습관 들이기",
    ],
    color: "#f97316",
  },
  {
    type: "warning",
    title: "경고등 켜진 추격매수",
    emoji: "🔴",
    percentRange: [60, 79],
    headline: "지금 패턴, 계좌가 망가지는 전형적인 모양이에요.",
    diagnosis:
      "급등주·테마주에 빠르게 올라타고, 빠지면 물타고, 다시 다른 종목으로 갈아타는 흐름이 반복되고 있을 가능성이 큽니다. 수익은 짧고 손실은 길어지는 구조라, 시간이 갈수록 본전 회복은 점점 더 어려워집니다.",
    advice: [
      "당분간 신규 추격매수 전면 중단하기",
      "현재 들고 있는 추격매수 종목 비중부터 정리하기",
      "‘남들 다 번다’는 정보 채널과 거리 두기",
    ],
    color: "#ef4444",
  },
  {
    type: "danger",
    title: "고점 추격 중독 위험",
    emoji: "🚨",
    percentRange: [80, 100],
    headline: "솔직히 말할게요. 지금은 매매가 아니라 베팅에 가깝습니다.",
    diagnosis:
      "급등 → 추격매수 → 물림 → 더 센 종목으로 갈아타기가 일상이 된 상태일 수 있습니다. 이 흐름은 한 번의 큰 하락에서 계좌의 절반 이상을 한꺼번에 잃게 만들 가능성이 높습니다. 수익보다 ‘이번 한 번을 멈추는 것’이 더 중요한 구간입니다.",
    advice: [
      "오늘 당장 신규 매수 멈추고 포지션부터 점검하기",
      "1~2주간 매매 자체를 쉬며 패턴 끊어내기",
      "혼자 끌어안지 말고, 같은 고민을 나누는 사람들과 연결되기",
    ],
    color: "#dc2626",
  },
];

export function calcResult(totalScore: number): {
  result: ResultDef;
  percent: number;
} {
  const percent = Math.min(100, Math.round((totalScore / maxScore) * 100));
  const result =
    results.find(
      (r) => percent >= r.percentRange[0] && percent <= r.percentRange[1],
    ) ?? results[0];
  return { result, percent };
}

export const KAKAO_OPEN_CHAT_URL = "https://open.kakao.com/o/ga8p3LKf";
export const TOONATION_URL = "https://toon.at/donate/dongil";
export const SERVICE_NAME = "고점 추격매수 위험도 테스트";
