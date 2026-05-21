"use client";

import { useMemo, useState } from "react";
import {
  KAKAO_OPEN_CHAT_URL,
  SERVICE_NAME,
  TOONATION_URL,
  calcResult,
  questions,
} from "./data";

type Stage = "intro" | "quiz" | "result";

export default function MoneyFailTestClient() {
  const [stage, setStage] = useState<Stage>("intro");
  const [answers, setAnswers] = useState<number[]>([]);

  const currentIndex = answers.length;
  const currentQuestion = questions[currentIndex];

  const totalScore = useMemo(
    () => answers.reduce((sum, score) => sum + score, 0),
    [answers],
  );

  function start() {
    setAnswers([]);
    setStage("quiz");
  }

  function selectChoice(score: number) {
    const next = [...answers, score];
    setAnswers(next);
    if (next.length >= questions.length) {
      setStage("result");
    }
  }

  function goBack() {
    if (answers.length === 0) {
      setStage("intro");
      return;
    }
    setAnswers(answers.slice(0, -1));
  }

  function restart() {
    setAnswers([]);
    setStage("intro");
  }

  return (
    <main className="flex-1 flex flex-col w-full max-w-[480px] mx-auto px-5 py-8 sm:py-12 min-h-screen">
      {stage === "intro" && <Intro onStart={start} />}
      {stage === "quiz" && currentQuestion && (
        <Quiz
          step={currentIndex + 1}
          total={questions.length}
          question={currentQuestion.text}
          choices={currentQuestion.choices.map((c) => ({
            text: c.text,
            score: c.score,
          }))}
          onSelect={selectChoice}
          onBack={goBack}
        />
      )}
      {stage === "result" && (
        <Result totalScore={totalScore} onRestart={restart} />
      )}
      <Footer />
    </main>
  );
}

function Intro({ onStart }: { onStart: () => void }) {
  return (
    <section className="flex-1 flex flex-col items-center justify-center text-center gap-8 py-10">
      <div className="flex flex-col items-center gap-3">
        <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-xs text-white/70 tracking-wide">
          돈길 · 무료 자가진단
        </span>
        <h1 className="text-[28px] sm:text-[32px] font-bold leading-tight">
          {SERVICE_NAME}
        </h1>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-2xl sm:text-3xl font-extrabold leading-snug">
          주식 공부를 하는데도
          <br />
          <span className="text-[#ff4d4d]">계좌가 그대로인 이유</span>
        </p>
        <p className="text-white/70 text-[15px] leading-relaxed">
          종목을 몰라서가 아닐 수 있습니다.
          <br />
          진짜 문제는 매수 기준, 비중 관리, 복기 습관에 있을 수 있습니다.
        </p>
      </div>

      <div className="w-full flex flex-col gap-3 mt-2">
        <button
          onClick={onStart}
          className="w-full rounded-2xl bg-[#ffe600] text-[#1a1a1a] font-bold py-4 text-lg shadow-lg active:scale-[0.98] transition"
        >
          내 매매 습관 진단하기
        </button>
        <p className="text-white/40 text-xs">
          개인정보 입력 없음 · 결과는 본인만 확인
        </p>
      </div>

      <ul className="w-full grid grid-cols-3 gap-2 mt-4 text-xs text-white/60">
        <li className="rounded-xl bg-white/5 py-3 text-center">10개 질문</li>
        <li className="rounded-xl bg-white/5 py-3 text-center">5단계 결과</li>
        <li className="rounded-xl bg-white/5 py-3 text-center">완전 무료</li>
      </ul>
    </section>
  );
}

type QuizProps = {
  step: number;
  total: number;
  question: string;
  choices: { text: string; score: number }[];
  onSelect: (score: number) => void;
  onBack: () => void;
};

function Quiz({ step, total, question, choices, onSelect, onBack }: QuizProps) {
  const progress = (step / total) * 100;
  return (
    <section className="flex-1 flex flex-col gap-8 py-4">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-xs text-white/60">
          <button
            onClick={onBack}
            className="px-2 py-1 -ml-2 rounded hover:bg-white/5 active:bg-white/10"
            aria-label="이전"
          >
            ← 이전
          </button>
          <span>
            {step} / {total}
          </span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full bg-[#ffe600] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <h2 className="text-xl sm:text-2xl font-bold leading-snug">{question}</h2>

      <div className="flex flex-col gap-3">
        {choices.map((choice, i) => (
          <button
            key={i}
            onClick={() => onSelect(choice.score)}
            className="w-full text-left rounded-2xl bg-white/5 hover:bg-white/10 active:bg-white/15 border border-white/10 px-4 py-4 text-base leading-relaxed transition"
          >
            <span className="text-white/40 text-sm mr-2">
              {String.fromCharCode(65 + i)}.
            </span>
            {choice.text}
          </button>
        ))}
      </div>
    </section>
  );
}

function Result({
  totalScore,
  onRestart,
}: {
  totalScore: number;
  onRestart: () => void;
}) {
  const { result, percent } = calcResult(totalScore);

  async function share() {
    const shareText = `내가 주식으로 돈 못 버는 이유: ${percent}% (${result.title})\n나도 진단해보기 👉`;
    const shareUrl =
      typeof window !== "undefined" ? window.location.href : "";
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: SERVICE_NAME,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // 사용자가 공유 취소 — fallback으로 클립보드 복사 시도
      }
    }
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
        alert("결과 링크가 복사되었어요!");
      } catch {
        alert("공유에 실패했어요. 주소창의 URL을 복사해주세요.");
      }
    }
  }

  return (
    <section className="flex-1 flex flex-col gap-6 py-4">
      <div className="flex flex-col items-center text-center gap-3">
        <span className="text-sm text-white/60">진단 결과</span>
        <div
          className="text-[64px] leading-none font-extrabold"
          style={{ color: result.color }}
        >
          {percent}%
        </div>
        <div className="text-white/70 text-sm">내가 주식으로 돈 못 버는 정도</div>
        <div className="mt-2 flex items-center gap-2 text-2xl font-bold">
          <span>{result.emoji}</span>
          <span>{result.title}</span>
        </div>
      </div>

      <div
        className="rounded-2xl p-5 border"
        style={{
          backgroundColor: `${result.color}1a`,
          borderColor: `${result.color}55`,
        }}
      >
        <p className="text-lg font-bold leading-snug">{result.headline}</p>
        <p className="mt-3 text-sm text-white/80 leading-relaxed">
          {result.diagnosis}
        </p>
      </div>

      <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
        <p className="text-sm font-bold text-white/80 mb-3">
          이런 행동부터 시작해보세요
        </p>
        <ul className="flex flex-col gap-2">
          {result.advice.map((tip, i) => (
            <li key={i} className="flex gap-2 text-sm leading-relaxed">
              <span className="text-[#ffe600] shrink-0">✓</span>
              <span className="text-white/85">{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl bg-white/[0.07] border border-white/15 p-5 flex flex-col gap-3">
        <span className="inline-flex self-start items-center px-2.5 py-1 rounded-full bg-[#e6c34a]/15 border border-[#e6c34a]/40 text-[11px] font-semibold text-[#f3d27a] tracking-wide">
          무료 분석이 도움됐다면
        </span>
        <p className="text-[15px] font-bold text-white/90 leading-snug">
          돈길이 매일 무료로 장을 봐주는 이유
        </p>
        <p className="text-[13px] text-white/70 leading-relaxed">
          잃는 습관 그대로 두면 시드가 어떻게 깎이는지 너무 많이 봤습니다.
        </p>
        <p className="text-[13px] text-white/70 leading-relaxed">
          도움이 됐다면 커피 한 잔으로 응원해주세요.
          <br />이 응원이 더 많은 무료 장 분석으로 돌아갑니다.
        </p>
        <a
          href={TOONATION_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 w-full rounded-xl bg-[#fffaf0] hover:bg-white border-2 border-[#e6c34a] text-[#1a1a1a] font-bold py-4 text-center text-base shadow-[0_4px_14px_-4px_rgba(230,195,74,0.45)] hover:shadow-[0_6px_18px_-4px_rgba(230,195,74,0.6)] active:scale-[0.98] transition"
        >
          ☕ 돈길 커피 한 잔 보내기
        </a>
      </div>

      <div className="rounded-2xl bg-[#fee500] text-[#1a1a1a] p-5 flex flex-col gap-3">
        <p className="text-xs font-bold text-[#1a1a1a]/70">
          무료방에서 매일 장 흐름 같이 보기
        </p>
        <p className="text-base font-bold leading-snug">
          돈길 무료 카카오톡방에서
          <br />
          같이 잃는 습관 끊어내봐요
        </p>
        <p className="text-sm text-[#1a1a1a]/80 leading-relaxed">
          같은 실수는 혼자 두면 거의 반드시 다음 달에도 똑같이 반복됩니다. 같은
          고민을 하는 사람들과 연결되어 보세요. 무료, 광고 없음.
        </p>
        <a
          href={KAKAO_OPEN_CHAT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full rounded-xl bg-[#1a1a1a] text-[#fee500] font-bold py-4 text-center text-base shadow-lg active:scale-[0.98] transition"
        >
          돈길 무료 카톡방 입장하기
        </a>
      </div>

      <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 flex flex-col gap-3">
        <p className="text-[12px] text-white/55 leading-relaxed">
          돈길진 유튜브에서 매일 장 흐름과 투자 습관을 같이 점검하세요.
        </p>
        <a
          href="https://www.youtube.com/@%EB%8F%88%EC%9D%98%EA%B8%B8%EB%AA%A9MoneyRoad"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full rounded-xl bg-[#ff0000] hover:bg-[#e60000] text-white font-bold py-3.5 text-center text-[15px] shadow-md active:scale-[0.98] transition inline-flex items-center justify-center gap-2"
        >
          <span aria-hidden className="text-lg leading-none">▶</span>
          유튜브 ‘돈길진’ 구독하기
        </a>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={share}
          className="rounded-xl bg-white/10 border border-white/15 py-3 font-semibold text-sm active:bg-white/15"
        >
          결과 공유하기
        </button>
        <button
          onClick={onRestart}
          className="rounded-xl bg-white/5 border border-white/10 py-3 font-semibold text-sm active:bg-white/15"
        >
          다시 진단하기
        </button>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mt-10 pt-6 border-t border-white/10 text-center text-[11px] text-white/40 leading-relaxed">
      <p>
        본 콘텐츠는 투자 조언이 아니라 자기진단용 콘텐츠입니다.
        <br />
        투자 판단과 그 책임은 본인에게 있습니다.
      </p>
      <p className="mt-2">© 돈길 · {SERVICE_NAME}</p>
    </footer>
  );
}
