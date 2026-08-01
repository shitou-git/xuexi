import { useState } from "react";
import { BackButton, PageWrapper } from "@/components/PageWrapper";
import { useWorkbench } from "@/context/WorkbenchContext";
import { toast } from "sonner";

function genProblem() {
  // 100以内加减法
  const isAdd = Math.random() > 0.5;
  let a: number, b: number, answer: number;
  if (isAdd) {
    a = Math.floor(Math.random() * 50) + 10;
    b = Math.floor(Math.random() * (99 - a)) + 1;
    answer = a + b;
  } else {
    a = Math.floor(Math.random() * 80) + 20;
    b = Math.floor(Math.random() * a) + 1;
    answer = a - b;
  }
  return { question: `${a} ${isAdd ? "+" : "-"} ${b} = ?`, answer, userAnswer: "" };
}

export default function OralMath() {
  const { isTaskDone, completeTask } = useWorkbench();
  const done = isTaskDone("oralMath");
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState("");
  const [checked, setChecked] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  // 使用一个更简单的方式
  const allProblems = useState(() => Array.from({ length: 15 }, () => genProblem()))[0];

  const check = () => {
    setChecked(true);
    if (parseInt(input) === allProblems[idx].answer) {
      setCorrectCount((c) => c + 1);
      toast.success("答对了！真棒！");
    } else {
      toast.error(`答案是 ${allProblems[idx].answer}`);
    }
  };

  const next = () => {
    if (idx < 14) {
      setIdx(idx + 1);
      setInput("");
      setChecked(false);
    }
  };

  return (
    <PageWrapper>
      <div className="flex items-center justify-between mb-4">
        <BackButton />
        {done && <span className="bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-sm font-medium">✓ 已完成</span>}
      </div>

      <div className="bg-gradient-to-r from-green-500 to-teal-400 rounded-2xl p-5 text-white mb-6">
        <h1 className="text-xl font-bold flex items-center gap-2">➕ 口算小练习</h1>
        <p className="text-white/80 text-sm mt-1">100以内加减法，共15道题</p>
      </div>

      <div className="bg-card rounded-2xl p-6 shadow-md mb-4">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-muted-foreground">第 {idx + 1} / 15 题</span>
          <span className="text-sm text-muted-foreground">正确：{correctCount}</span>
        </div>

        <div className="text-center py-8 bg-green-50/30 rounded-2xl mb-4">
          <p className="text-4xl font-bold text-primary">{allProblems[idx].question}</p>
        </div>

        <div className="flex gap-2 mb-4">
          <input
            type="number"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={checked}
            className="flex-1 bg-blue-50/30 rounded-xl px-4 py-3 text-lg text-center border border-border focus:border-primary focus:outline-none"
            placeholder="输入答案"
          />
          {!checked ? (
            <button onClick={check} disabled={!input} className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium disabled:opacity-30">确认</button>
          ) : (
            <button onClick={next} disabled={idx >= 14} className="bg-accent text-accent-foreground px-6 py-3 rounded-xl font-medium disabled:opacity-30">{idx >= 14 ? "完成" : "下一题"}</button>
          )}
        </div>

        {checked && (
          <div className={`rounded-xl p-3 text-center ${parseInt(input) === allProblems[idx].answer ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
            {parseInt(input) === allProblems[idx].answer ? "✅ 答对了！" : `❌ 正确答案：${allProblems[idx].answer}`}
          </div>
        )}

        {idx >= 14 && checked && (
          <div className="mt-4 bg-green-50 rounded-xl p-4 text-center">
            <p className="font-bold text-green-700">全部完成！正确率：{correctCount}/15</p>
          </div>
        )}
      </div>

      <button
        onClick={() => {
          if (!done) {
            completeTask("oralMath");
            toast.success("口算练习完成！光之能量 +5⚡ 计算速度越来越快！");
          }
        }}
        disabled={done}
        className={`w-full py-3 rounded-xl font-bold text-base transition-all ${
          done ? "bg-green-100 text-green-700" : "bg-primary text-primary-foreground hover:opacity-90 active:scale-95"
        }`}
      >
        {done ? "✓ 今日口算已完成" : "完成口算打卡 +5⚡"}
      </button>
    </PageWrapper>
  );
}
