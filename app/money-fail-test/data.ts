export type MoneyFailRiskType =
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
    text: "보통 ‘익절’과 ‘손절’ 비율은 어느 쪽이 더 큰가?",
    choices: [
      { text: "익절폭이 손절폭보다 크다 (예: +10% / -3%)", score: 0 },
      { text: "비슷한 편이다", score: 2 },
      { text: "익절은 작고 손절은 크다 (예: +3% / -15%)", score: 6 },
      { text: "익절은 거의 없고 손실만 크게 누적된다", score: 8 },
    ],
  },
  {
    id: 2,
    text: "매수하기 전에 ‘얼마에 손절할지’ 정해두는가?",
    choices: [
      { text: "거의 항상 가격·% 단위로 정해둔다", score: 0 },
      { text: "큰 비중일 때만 정한다", score: 2 },
      { text: "‘느낌 오면 자르자’ 정도다", score: 5 },
      { text: "정해두지 않는다 — 빠지면 그때 고민한다", score: 7 },
    ],
  },
  {
    id: 3,
    text: "수익이 +5~10% 났을 때 보통 어떻게 하는가?",
    choices: [
      { text: "원래 시나리오대로 분할 익절·홀딩", score: 0 },
      { text: "일부만 정리하고 나머지는 들고 간다", score: 2 },
      { text: "혹시 빠질까봐 바로 전량 익절한다", score: 5 },
      { text: "익절 후 그 자리에서 다른 종목에 다시 들어간다", score: 7 },
    ],
  },
  {
    id: 4,
    text: "손절 라인을 깼을 때 실제 행동은?",
    choices: [
      { text: "거의 항상 그대로 손절한다", score: 0 },
      { text: "한 번 정도는 끌고 가본다", score: 2 },
      { text: "‘조금만 더’ 하다가 결국 더 크게 손절한다", score: 6 },
      { text: "손절 안 하고 물타기로 평단가만 낮춘다", score: 8 },
    ],
  },
  {
    id: 5,
    text: "최근 6개월간 ‘한 종목의 큰 손실’로 누적 수익이 한 번에 꺾인 적이 있는가?",
    choices: [
      { text: "없다", score: 0 },
      { text: "한 번 정도 있다", score: 3 },
      { text: "두세 번 있다", score: 6 },
      { text: "그 패턴이 반복되고 있다", score: 8 },
    ],
  },
  {
    id: 6,
    text: "같은 실수(예: 손절 미루기·뇌동매매)를 얼마나 자주 반복하는가?",
    choices: [
      { text: "거의 반복하지 않는다", score: 0 },
      { text: "가끔 반복한다", score: 2 },
      { text: "비슷한 패턴이 매달 보인다", score: 5 },
      { text: "알면서도 매번 똑같이 한다", score: 8 },
    ],
  },
  {
    id: 7,
    text: "매매 결과를 기록(매매일지)하는가?",
    choices: [
      { text: "매매마다 진입·이유·결과를 기록한다", score: 0 },
      { text: "중요한 매매만 가끔 기록한다", score: 2 },
      { text: "예전엔 했는데 지금은 안 한다", score: 5 },
      { text: "한 번도 제대로 써본 적 없다", score: 7 },
    ],
  },
  {
    id: 8,
    text: "물려 있는 종목을 어떻게 대하는가?",
    choices: [
      { text: "시나리오가 깨졌으면 손실이어도 정리한다", score: 0 },
      { text: "비중을 줄이며 단계적으로 정리한다", score: 2 },
      { text: "본전 오면 팔겠다고 계속 들고 있다", score: 6 },
      { text: "물타기로 평단가 낮추다가 비중이 더 커졌다", score: 8 },
    ],
  },
  {
    id: 9,
    text: "‘이번 매매가 왜 잘됐는지/잘못됐는지’ 설명할 수 있는가?",
    choices: [
      { text: "대부분 원인을 설명할 수 있다", score: 0 },
      { text: "절반 정도는 설명 가능", score: 2 },
      { text: "거의 운으로 느낀다", score: 5 },
      { text: "그냥 시장이 그랬다고 본다", score: 7 },
    ],
  },
  {
    id: 10,
    text: "지금 계좌 전체 누적 수익률은 어떤가?",
    choices: [
      { text: "꾸준히 플러스를 유지하고 있다", score: 0 },
      { text: "장기간 본전 근처에서 왔다 갔다 한다", score: 3 },
      { text: "마이너스가 1년 이상 이어지고 있다", score: 6 },
      { text: "원금의 절반 이상을 잃은 상태다", score: 8 },
    ],
  },
];

export const maxScore = questions.reduce(
  (sum, q) => sum + Math.max(...q.choices.map((c) => c.score)),
  0,
);

export type ResultDef = {
  type: MoneyFailRiskType;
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
    title: "손실 통제형",
    emoji: "🟢",
    percentRange: [0, 19],
    headline: "지금 매매, ‘잃는 구조’에서 멀리 떨어져 있어요.",
    diagnosis:
      "손절 라인이 있고, 익절은 시나리오대로 끌고 가는 편입니다. 한두 번의 손실이 누적 수익을 한꺼번에 날려버리지 않는 구조라, 시간이 지날수록 자산 곡선이 우상향할 가능성이 높습니다.",
    advice: [
      "지금의 손절·익절 규칙을 매매일지로 문서화하기",
      "월 단위로 손익비(평균 익절 / 평균 손절) 점검하기",
      "잘된 매매보다 ‘잘 손절한 매매’를 따로 정리해두기",
    ],
    color: "#22c55e",
  },
  {
    type: "caution",
    title: "수익 누수 신호",
    emoji: "🟡",
    percentRange: [20, 39],
    headline: "큰 손실은 없지만, 수익이 새고 있어요.",
    diagnosis:
      "원칙이 어느 정도 잡혀 있지만, 익절을 너무 빨리 끊거나 손절을 한두 번씩 미루는 패턴이 보입니다. 지금은 손실이 크지 않더라도, 누적되면 ‘열심히 매매하는데 통장은 그대로’인 상태가 길어질 수 있어요.",
    advice: [
      "한 번이라도 ‘손절을 미룬 매매’부터 패턴 분석하기",
      "익절 절반은 무조건 끌고 가는 분할 익절 규칙 만들기",
      "손익비 1:2 이상이 되는 매매만 골라 진입하기",
    ],
    color: "#eab308",
  },
  {
    type: "unstable",
    title: "손실 누적형",
    emoji: "🟠",
    percentRange: [40, 59],
    headline: "벌 땐 조금, 잃을 땐 크게 — 전형적인 누수 구조예요.",
    diagnosis:
      "익절은 작게, 손절은 크게 가져가는 비대칭이 자리잡았을 가능성이 높습니다. 매매 횟수가 늘어날수록 잘된 매매가 크게 무너진 한두 매매에 묻혀버립니다. ‘열심히 했는데 왜 마이너스지?’가 반복되는 구간이에요.",
    advice: [
      "당분간 매매 횟수를 절반으로 줄이기",
      "‘손절 라인 안 정한 매매는 진입 금지’ 규칙 도입",
      "최근 손실 매매 5건만 골라 공통 원인 찾기",
    ],
    color: "#f97316",
  },
  {
    type: "warning",
    title: "매번 잃는 패턴 고착",
    emoji: "🔴",
    percentRange: [60, 79],
    headline: "지금 패턴, 시간이 지날수록 계좌가 작아지는 구조예요.",
    diagnosis:
      "손절 미루기·물타기·뇌동매매가 동시에 작동하고 있을 가능성이 큽니다. 한 번 크게 물리고, 그걸 다른 종목에서 만회하려다 또 물리는 흐름이 반복되며 시드가 점점 깎이는 상태예요. 같은 실수의 반복이 가장 큰 손실 원인입니다.",
    advice: [
      "당분간 신규 매수 전면 중단하고 보유 종목부터 정리",
      "물려 있는 종목은 시나리오 기준으로 손실이어도 단계적 청산",
      "매매일지 ‘손실 매매’ 칸부터 일주일 채워보기",
    ],
    color: "#ef4444",
  },
  {
    type: "danger",
    title: "돈 잃는 머신",
    emoji: "🚨",
    percentRange: [80, 100],
    headline: "솔직히 말할게요. 지금 매매할수록 돈이 줄어드는 구조입니다.",
    diagnosis:
      "손절 부재 + 물타기 + 반복되는 같은 실수 + 큰 손실로 누적 수익 붕괴까지 — 돈을 잃는 데 필요한 패턴이 거의 다 모여 있는 상태일 수 있습니다. 이 상태에서는 ‘다음 매매 한 번’이 회복이 아니라 추가 손실로 이어질 확률이 훨씬 높습니다. ‘버는 법’보다 ‘잃지 않는 법’이 먼저인 구간이에요.",
    advice: [
      "오늘부터 1~2주 매매 자체를 멈추고 패턴 끊어내기",
      "현재 손실 종목을 ‘본전’ 기준이 아니라 ‘시나리오’ 기준으로 재평가",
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
export const SERVICE_NAME = "내가 주식으로 돈 못 버는 이유 테스트";
