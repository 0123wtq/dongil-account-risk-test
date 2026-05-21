import type { Metadata } from "next";
import MoneyFailTestClient from "./MoneyFailTestClient";

export const metadata: Metadata = {
  title: "돈 잃는 매매 습관 테스트 | 돈길",
  description:
    "왜 계속 돈을 잃을까? 손절·익절·반복되는 실수 패턴을 3분 만에 무료 진단해보세요.",
  openGraph: {
    title: "돈 잃는 매매 습관 테스트",
    description: "왜 계속 돈을 잃을까? 3분 만에 무료 진단",
    type: "website",
  },
};

export default function MoneyFailTestPage() {
  return <MoneyFailTestClient />;
}
