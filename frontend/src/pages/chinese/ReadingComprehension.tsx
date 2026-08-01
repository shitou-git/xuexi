import { useState } from "react";
import { BackButton, PageWrapper } from "@/components/PageWrapper";
import { useWorkbench } from "@/context/WorkbenchContext";
import { readingPassages } from "@/data/curriculum";
import { toast } from "sonner";

export default function ReadingComprehension() {
  const { isTaskDone, completeTask } = useWorkbench();
  const done = isTaskDone("readingComprehension");
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState<Record<number, boolean>>({});
  const passage = readingPassages[idx];

  const selectAnswer = (qIdx: number, optionIdx: number) => {
    setAnswers((prev) => ({ ...prev, [qIdx]: optionIdx }));
  };

  const checkAnswer = (qIdx: number) => {
    setShowResults((prev) => ({ ...prev, [qIdx]: true }));
  };

  const correctCount = passage.questions.filter((_, i) => answers[i] === passage.questions[i].answer).length;

  return (
    <PageWrapper>
      <div className="flex items-center justify-between mb-4">
        <BackButton />
        {done && <span className="bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-sm font-medium">✓ 已完成</span>}
      </div>

      <div className="bg-gradient-to-r from-cyan-500 to-blue-400 rounded-2xl p-5 text-white mb-6">
        <h1 className="text-xl font-bold flex items-center gap-2">📝 阅读理解专项</h1>
        <p className="text-white/80 text-sm mt-1">二年级难度短文，选择题练习</p>
      </div>

      <div className="bg-card rounded-2xl p-6 shadow-md mb-4">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg font-bold text-primary">{passage.title}</h2>
          <span className="text-sm text-muted-foreground">{idx + 1} / {readingPassages.length}</span>
        </div>

        {/* 短文 */}
        <div className="bg-cyan-50/30 rounded-xl p-4 mb-4">
          <p className="text-base leading-relaxed">{passage.passage}</p>
        </div>

        {/* 题目 */}
        <div className="space-y-4">
          {passage.questions.map((q, qi) => (
            <div key={qi} className="bg-blue-50/20 rounded-xl p-4">
              <p className="font-bold text-sm mb-3">
                {qi + 1}. {q.question}
              </p>
              <div className="grid grid-cols-2 gap-2 mb-2">
                {q.options.map((opt, oi) => (
                  <button
                    key={oi}
                    onClick={() => !showResults[qi] && selectAnswer(qi, oi)}
                    className={`px-3 py-2 rounded-lg text-sm transition-all ${
                      answers[qi] === oi
                        ? showResults[qi]
                          ? oi === q.answer
                            ? "bg-green-500 text-white"
                            : "bg-red-500 text-white"
                          : "bg-primary text-primary-foreground"
                        : showResults[qi] && oi === q.answer
                        ? "bg-green-500 text-white"
                        : "bg-card border border-border"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {!showResults[qi] && answers[qi] !== undefined && (
                <button
                  onClick={() => checkAnswer(qi)}
                  className="bg-accent text-accent-foreground px-4 py-1.5 rounded-lg text-xs"
                >
                  确认答案
                </button>
              )}
              {showResults[qi] && (
                <div className="bg-amber-50 rounded-lg p-3 mt-2">
                  <p className="text-xs text-muted-foreground">
                    {answers[qi] === q.answer ? "✅ 答对了！" : `❌ 正确答案：${q.options[q.answer]}`}
                  </p>
                  <p className="text-xs mt-1 text-muted-foreground">解析：{q.explanation}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {Object.keys(showResults).length === passage.questions.length && (
          <div className="mt-4 bg-green-50 rounded-xl p-4 text-center">
            <p className="font-bold text-green-700">得分：{correctCount}/{passage.questions.length}</p>
          </div>
        )}

        <div className="flex justify-between mt-4">
          <button onClick={() => { setIdx(Math.max(0, idx - 1)); setAnswers({}); setShowResults({}); }} disabled={idx === 0} className="bg-accent text-accent-foreground px-4 py-2 rounded-lg text-sm disabled:opacity-30">上一篇</button>
          <button onClick={() => { setIdx(Math.min(readingPassages.length - 1, idx + 1)); setAnswers({}); setShowResults({}); }} disabled={idx === readingPassages.length - 1} className="bg-accent text-accent-foreground px-4 py-2 rounded-lg text-sm disabled:opacity-30">下一篇</button>
        </div>
      </div>

      <button
        onClick={() => {
          if (!done) {
            completeTask("readingComprehension");
            toast.success("阅读理解完成！光之能量 +5⚡ 理解力越来越强了！");
          }
        }}
        disabled={done}
        className={`w-full py-3 rounded-xl font-bold text-base transition-all ${
          done ? "bg-green-100 text-green-700" : "bg-primary text-primary-foreground hover:opacity-90 active:scale-95"
        }`}
      >
        {done ? "✓ 今日阅读理解已完成" : "完成阅读理解打卡 +5⚡"}
      </button>
    </PageWrapper>
  );
}
