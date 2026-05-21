import type { Metadata } from "next";
import MoneyFailTestClient from "./MoneyFailTestClient";

export const metadata: Metadata = {
  title: "내가 주식으로 돈 못 버는 이유 테스트 | 돈길",
  description:
    "주식 공부를 하는데도 계좌가 그대로인 이유 — 매수 기준·비중 관리·복기 습관을 3분 만에 무료 진단해보세요.",
  openGraph: {
    title: "내가 주식으로 돈 못 버는 이유 테스트",
    description:
      "주식 공부를 하는데도 계좌가 그대로인 이유 — 3분 만에 무료 진단",
    type: "website",
  },
};

export default function MoneyFailTestPage() {
  return <MoneyFailTestClient />;
}
