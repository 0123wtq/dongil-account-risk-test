export type RiskType = "danger" | "warning" | "unstable" | "caution" | "safe";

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
    text: "현재 내 투자 자산 중 한 종목/코인의 비중은?",
    choices: [
      { text: "30% 이하로 잘 분산되어 있다", score: 0 },
      { text: "30~50% 정도", score: 2 },
      { text: "50~80%", score: 4 },
      { text: "80% 이상, 거의 몰빵이다", score: 6 },
    ],
  },
  {
    id: 2,
    text: "투자에 사용 중인 돈의 출처는?",
    choices: [
      { text: "여윳돈 (없어도 생활에 지장 없음)", score: 0 },
      { text: "월급 일부", score: 2 },
      { text: "모아둔 비상금까지 다 들어감", score: 4 },
      { text: "신용대출/마이너스통장/카드론 포함", score: 7 },
    ],
  },
  {
    id: 3,
    text: "최근 3개월간 매매 빈도는?",
    choices: [
      { text: "거의 안 한다 (장기 보유)", score: 0 },
      { text: "주 1~2회", score: 2 },
      { text: "거의 매일 매매", score: 4 },
      { text: "하루에도 수십 번 (단타/스캘핑)", score: 6 },
    ],
  },
  {
    id: 4,
    text: "내가 투자한 종목/코인을 한 줄로 설명할 수 있는가?",
    choices: [
      { text: "사업 모델·수익구조까지 설명 가능", score: 0 },
      { text: "대충은 안다", score: 2 },
      { text: "이름과 차트 정도만 안다", score: 4 },
      { text: "누가 좋다고 해서 샀다", score: 6 },
    ],
  },
  {
    id: 5,
    text: "손실이 -20% 났을 때 나의 반응은?",
    choices: [
      { text: "계획대로 분할 매수 또는 손절", score: 0 },
      { text: "일단 지켜본다", score: 2 },
      { text: "본전 회복하려고 더 산다 (물타기)", score: 5 },
      { text: "다른 종목으로 옮겨 한방을 노린다", score: 6 },
    ],
  },
  {
    id: 6,
    text: "레버리지·선물·신용·옵션 사용 여부?",
    choices: [
      { text: "전혀 안 쓴다", score: 0 },
      { text: "2배 이내로만 쓴다", score: 3 },
      { text: "3~10배 사이를 자주 쓴다", score: 6 },
      { text: "10배 이상, 풀시드 베팅도 한다", score: 9 },
    ],
  },
  {
    id: 7,
    text: "투자 정보는 주로 어디서 얻는가?",
    choices: [
      { text: "공시·재무제표·1차 자료", score: 0 },
      { text: "전문 매체·책·리서치 보고서", score: 1 },
      { text: "유튜브·블로그", score: 4 },
      { text: "단톡방·리딩방·익명 커뮤니티 픽", score: 6 },
    ],
  },
  {
    id: 8,
    text: "월 생활비 대비 현재 비상금(현금성 자산)은?",
    choices: [
      { text: "6개월치 이상", score: 0 },
      { text: "3~6개월치", score: 2 },
      { text: "1~3개월치", score: 4 },
      { text: "1개월치 미만 또는 없음", score: 6 },
    ],
  },
  {
    id: 9,
    text: "최근 한 달 동안 잠을 설칠 정도로 시세를 확인한 적이 있는가?",
    choices: [
      { text: "전혀 없다", score: 0 },
      { text: "1~2번 있다", score: 2 },
      { text: "거의 매주 있다", score: 4 },
      { text: "매일 새벽까지 차트를 본다", score: 6 },
    ],
  },
  {
    id: 10,
    text: "지금 모든 투자 자산이 0이 된다면 내 삶은?",
    choices: [
      { text: "아프지만 회복 가능, 생활 유지", score: 0 },
      { text: "한동안 힘들지만 버틸 수는 있다", score: 2 },
      { text: "빚이 남고 생활이 무너진다", score: 6 },
      { text: "가족·인간관계까지 위태로워진다", score: 8 },
    ],
  },
];

export const maxScore = questions.reduce(
  (sum, q) => sum + Math.max(...q.choices.map((c) => c.score)),
  0,
);

export type ResultDef = {
  type: RiskType;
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
    title: "안전 운전형 계좌",
    emoji: "🟢",
    percentRange: [0, 19],
    headline: "지금 계좌, 꽤 잘 굴리고 계세요.",
    diagnosis:
      "리스크 관리가 몸에 배어 있는 편입니다. 분산, 여윳돈 투자, 손실 대응까지 큰 그림이 잡혀 있어요. 지금 페이스를 유지하면서 자산 규모를 천천히 키우는 게 정답에 가깝습니다.",
    advice: [
      "지금처럼 분산과 비상금 비중을 유지하기",
      "수익률보다 자산 총액·저축률에 집중하기",
      "1년에 1~2번 포트폴리오 점검하기",
    ],
    color: "#22c55e",
  },
  {
    type: "caution",
    title: "주의 신호 계좌",
    emoji: "🟡",
    percentRange: [20, 39],
    headline: "큰 문제는 없지만, 작은 균열이 보여요.",
    diagnosis:
      "전체적으로는 나쁘지 않지만, 한두 가지 습관이 계좌 안정성을 갉아먹고 있을 수 있습니다. 지금 잡으면 쉽게 고쳐지지만, 방치하면 다음 하락장에서 손실이 크게 벌어질 수 있어요.",
    advice: [
      "비중이 높은 종목 하나를 정해 비중 조절하기",
      "매매 빈도를 절반으로 줄여보기",
      "투자 일지·기록을 시작해보기",
    ],
    color: "#eab308",
  },
  {
    type: "unstable",
    title: "흔들리는 계좌",
    emoji: "🟠",
    percentRange: [40, 59],
    headline: "지금 시장이 한 번만 출렁여도 크게 흔들립니다.",
    diagnosis:
      "수익을 낼 때는 짜릿하지만, 빠질 때는 감당이 안 되는 구조에 가깝습니다. 정보·자금·비중·심리 중 두 가지 이상에서 약점이 보입니다. 손실 한 번이 자산 곡선을 완전히 바꿔놓을 수 있는 구간이에요.",
    advice: [
      "투자금 중 ‘없어도 되는 돈’ 비중부터 다시 계산하기",
      "한 종목 비중 30~40% 이하로 줄이기",
      "리딩방·단톡방 정보 의존도 낮추기",
    ],
    color: "#f97316",
  },
  {
    type: "warning",
    title: "경고등 켜진 계좌",
    emoji: "🔴",
    percentRange: [60, 79],
    headline: "이미 빨간불입니다. 지금이 마지막 점검 타이밍이에요.",
    diagnosis:
      "레버리지·몰빵·빚투·잦은 손절매수 중 여러 개가 겹쳐 있는 상태일 가능성이 높습니다. 시장이 받쳐줄 땐 괜찮아 보여도, 한 번 크게 빠지면 회복이 굉장히 오래 걸리는 구조입니다.",
    advice: [
      "레버리지/신용/대출 자금 비중부터 줄이기",
      "‘본전 회복’이 아니라 ‘리스크 축소’를 목표로 잡기",
      "혼자 판단하지 말고 객관적인 시선을 한 번 빌리기",
    ],
    color: "#ef4444",
  },
  {
    type: "danger",
    title: "터지기 직전 계좌",
    emoji: "🚨",
    percentRange: [80, 100],
    headline: "솔직히 말할게요. 지금 굉장히 위험합니다.",
    diagnosis:
      "빚·레버리지·몰빵·심리 흔들림이 한꺼번에 작동하고 있을 가능성이 큽니다. 이 상태에서는 ‘한 방’을 노릴수록 회복 불가능한 손실로 가까워집니다. 수익보다 ‘살아남는 것’이 먼저인 구간입니다.",
    advice: [
      "오늘 당장 신규 진입·추가 매수 멈추기",
      "레버리지·신용 포지션부터 단계적으로 줄이기",
      "혼자 끌어안지 말고, 같은 고민을 나누는 사람들과 연결되기",
    ],
    color: "#dc2626",
  },
];

export function calcResult(totalScore: number): {
  result: ResultDef;
  percent: number;
} {
  const percent = Math.min(
    100,
    Math.round((totalScore / maxScore) * 100),
  );
  const result =
    results.find(
      (r) => percent >= r.percentRange[0] && percent <= r.percentRange[1],
    ) ?? results[0];
  return { result, percent };
}

export const KAKAO_OPEN_CHAT_URL = "https://open.kakao.com/o/ga8p3LKf";
export const TOONATION_URL = "https://toon.at/donate/dongil";
export const SERVICE_NAME = "내 계좌 위험도 테스트";
