import { useState } from "react";
import { BackButton, PageWrapper } from "@/components/PageWrapper";
import { useWorkbench } from "@/context/WorkbenchContext";
import { wordProblems } from "@/data/curriculum";
import { toast } from "sonner";

export default function WordProblems() {
  const { isTaskDone, completeTask } = useWorkbench();
  const done = isTaskDone("wordProblems");
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState("");
  const [checked, setChecked] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const problem = wordProblems[idx];

  const check = () => {
    setChecked(true);
    if (parseInt(input) === problem.answer) {
      setCorrectCount((c) => c + 1);
      toast.success("答对了！");
    } else {
      toast.error(`答案是 ${problem.answer}`);
    }
  };

  const next = () => {
    if (idx < wordProblems.length - 1) {
      setIdx(idx + 1);
      setInput("");
      setChecked(false);
      setShowHint(false);
    }
  };

  return (
    <PageWrapper>
      <div className="flex items-center justify-between mb-4">
        <BackButton />
        {done && <span className="bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-sm font-medium">✓ 已完成</span>}
      </div>

      <div className="bg-gradient-to-r from-teal-500 to-green-400 rounded-2xl p-5 text-white mb-6">
        <h1 className="text-xl font-bold flex items-center gap-2">📋 应用题练习</h1>
        <p className="text-white/80 text-sm mt-1">二年级上册生活化应用题</p>
      </div>

      <div className="bg-card rounded-2xl p-6 shadow-md mb-4">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-muted-foreground">第 {idx + 1} / {wordProblems.length} 题</span>
          <span className="text-sm text-muted-foreground">正确：{correctCount}</span>
        </div>

        <div className="bg-teal-50/30 rounded-2xl p-5 mb-4">
          <p className="text-base leading-relaxed">{problem.question}</p>
        </div>

        <div className="flex gap-2 mb-4">
          <input type="number" value={input} onChange={(e) => setInput(e.target.value)} disabled={checked} className="flex-1 bg-blue-50/30 rounded-xl px-4 py-3 text-lg text-center border border-border focus:border-primary focus:outline-none" placeholder="输入答案" />
          {!checked ? <button onClick={check} disabled={!input} className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium disabled:opacity-30">确认</button> : <button onClick={next} disabled={idx >= wordProblems.length - 1} className="bg-accent text-accent-foreground px-6 py-3 rounded-xl font-medium disabled:opacity-30">{idx >= wordProblems.length - 1 ? "完成" : "下一题"}</button>}
        </div>

        {!checked && (
          <button onClick={() => setShowHint(!showHint)} className="text-xs text-muted-foreground underline">
            {showHint ? "隐藏提示" : "需要提示吗？"}
          </button>
        )}
        {showHint && <p className="text-sm text-amber-600 mt-2 bg-amber-50 rounded-lg p-2">{problem.hint}</p>}

        {checked && <div className={`rounded-xl p-3 text-center ${parseInt(input) === problem.answer ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>{parseInt(input) === problem.answer ? "✅ 答对了！" : `❌ 正确答案：${problem.answer}`}</div>}
      </div>

      <button onClick={() => { if (!done) { completeTask("wordProblems"); toast.success("应用题完成！光之能量 +5⚡ 解决问题能力越来越强！"); } }} disabled={done} className={`w-full py-3 rounded-xl font-bold text-base transition-all ${done ? "bg-green-100 text-green-700" : "bg-primary text-primary-foreground hover:opacity-90 active:scale-95"}`}>
        {done ? "✓ 今日应用题已完成" : "完成应用题打卡 +5⚡"}
      </button>
    </PageWrapper>
  );
}
