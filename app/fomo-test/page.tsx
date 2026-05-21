import type { Metadata } from "next";
import FomoTestClient from "./FomoTestClient";

export const metadata: Metadata = {
  title: "고점 추격매수 위험도 테스트 | 돈길",
  description:
    "급등주·테마주에 휩쓸려 매수하고 있나요? 추격매수 위험도를 3분 만에 무료 진단해보세요.",
  openGraph: {
    title: "고점 추격매수 위험도 테스트",
    description:
      "급등주·테마주에 휩쓸려 매수하고 있나요? 3분 만에 무료 진단",
    type: "website",
  },
};

export default function FomoTestPage() {
  return <FomoTestClient />;
}
