import { useState } from "react";
import { BackButton, PageWrapper } from "@/components/PageWrapper";
import { useWorkbench } from "@/context/WorkbenchContext";
import { multiplicationTables } from "@/data/curriculum";
import { toast } from "sonner";

export default function MultiplyDivide() {
  const { isTaskDone, completeTask } = useWorkbench();
  const done = isTaskDone("multiplyDivide");
  const [mode, setMode] = useState<"recite" | "practice">("recite");
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState("");
  const [checked, setChecked] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const items = multiplicationTables;

  const check = () => {
    setChecked(true);
    if (parseInt(input) === items[idx].answer) {
      setCorrectCount((c) => c + 1);
      toast.success("答对了！");
    } else {
      toast.error(`答案是 ${items[idx].answer}`);
    }
  };

  const next = () => {
    if (idx < items.length - 1) {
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

      <div className="bg-gradient-to-r from-emerald-500 to-green-400 rounded-2xl p-5 text-white mb-6">
        <h1 className="text-xl font-bold flex items-center gap-2">✖️ 乘除法练习</h1>
        <p className="text-white/80 text-sm mt-1">表内乘法口诀入门，口诀背诵+做题练习</p>
      </div>

      <div className="flex gap-2 mb-4">
        <button onClick={() => setMode("recite")} className={`px-4 py-2 rounded-xl text-sm font-medium ${mode === "recite" ? "bg-primary text-primary-foreground" : "bg-card"}`}>口诀背诵</button>
        <button onClick={() => setMode("practice")} className={`px-4 py-2 rounded-xl text-sm font-medium ${mode === "practice" ? "bg-primary text-primary-foreground" : "bg-card"}`}>做题练习</button>
      </div>

      {mode === "recite" ? (
        <div className="bg-card rounded-2xl p-6 shadow-md mb-4">
          <h2 className="font-bold text-sm mb-4">📜 乘法口诀表</h2>
          <div className="space-y-2">
            {[
              { row: "2的口诀", items: ["二二得四", "二三得六", "二四得八", "二五一十", "二六十二"] },
              { row: "3的口诀", items: ["三三得九", "三四十二", "三五十五", "三六十八"] },
              { row: "4的口诀", items: ["四四十六", "四五二十", "四六二十四"] },
              { row: "5的口诀", items: ["五一得一十", "五五二十五", "五六三十"] },
              { row: "6的口诀", items: ["六六三十六"] },
            ].map((row, i) => (
              <div key={i}>
                <p className="font-bold text-xs text-primary mb-1">{row.row}</p>
                <div className="flex flex-wrap gap-2">
                  {row.items.map((item, j) => (
                    <span key={j} className="bg-emerald-50/50 px-3 py-1 rounded-full text-xs">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-card rounded-2xl p-6 shadow-md mb-4">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm text-muted-foreground">第 {idx + 1} / {items.length} 题</span>
            <span className="text-sm text-muted-foreground">正确：{correctCount}</span>
          </div>
          <div className="text-center py-8 bg-emerald-50/30 rounded-2xl mb-4">
            <p className="text-4xl font-bold text-primary">{items[idx].expression} = ?</p>
          </div>
          <div className="flex gap-2 mb-4">
            <input type="number" value={input} onChange={(e) => setInput(e.target.value)} disabled={checked} className="flex-1 bg-blue-50/30 rounded-xl px-4 py-3 text-lg text-center border border-border focus:border-primary focus:outline-none" placeholder="输入答案" />
            {!checked ? <button onClick={check} disabled={!input} className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium disabled:opacity-30">确认</button> : <button onClick={next} disabled={idx >= items.length - 1} className="bg-accent text-accent-foreground px-6 py-3 rounded-xl font-medium disabled:opacity-30">{idx >= items.length - 1 ? "完成" : "下一题"}</button>}
          </div>
          {checked && <div className={`rounded-xl p-3 text-center ${parseInt(input) === items[idx].answer ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>{parseInt(input) === items[idx].answer ? "✅ 答对了！" : `❌ 正确答案：${items[idx].answer}`}</div>}
        </div>
      )}

      <button onClick={() => { if (!done) { completeTask("multiplyDivide"); toast.success("乘除法练习完成！光之能量 +5⚡ 口诀越来越熟练！"); } }} disabled={done} className={`w-full py-3 rounded-xl font-bold text-base transition-all ${done ? "bg-green-100 text-green-700" : "bg-primary text-primary-foreground hover:opacity-90 active:scale-95"}`}>
        {done ? "✓ 今日乘除法已完成" : "完成乘除法打卡 +5⚡"}
      </button>
    </PageWrapper>
  );
}
