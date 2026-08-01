import { useState } from "react";
import { BackButton, PageWrapper } from "@/components/PageWrapper";
import { useWorkbench } from "@/context/WorkbenchContext";
import { logicPuzzles } from "@/data/curriculum";
import { toast } from "sonner";

// 汉字找不同 — 在一组汉字中找出不同的
const charGroups = [
  { chars: ["日", "日", "日", "日", "目"], diff: 4 },
  { chars: ["大", "大", "太", "大", "大"], diff: 2 },
  { chars: ["人", "入", "人", "人", "人"], diff: 1 },
  { chars: ["口", "口", "口", "回", "口"], diff: 3 },
];

export default function GamesPage() {
  const { isTaskDone, completeTask } = useWorkbench();
  const done = isTaskDone("games");
  const [game, setGame] = useState<"findDiff" | "logic" | "numberPuzzle">("findDiff");
  const [findDiffIdx, setFindDiffIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [findDiffResult, setFindDiffResult] = useState<"correct" | "wrong" | null>(null);

  const [logicIdx, setLogicIdx] = useState(0);
  const [logicAnswer, setLogicAnswer] = useState<number | null>(null);
  const [logicResult, setLogicResult] = useState<"correct" | "wrong" | null>(null);

  const [numA, setNumA] = useState(0);
  const [numB, setNumB] = useState(0);
  const [numInput, setNumInput] = useState("");
  const [numResult, setNumResult] = useState<"correct" | "wrong" | null>(null);

  const genNumberPuzzle = () => {
    setNumA(Math.floor(Math.random() * 50) + 10);
    setNumB(Math.floor(Math.random() * 50) + 10);
    setNumInput("");
    setNumResult(null);
  };

  return (
    <PageWrapper>
      <div className="flex items-center justify-between mb-4">
        <BackButton />
        {done && <span className="bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-sm font-medium">✓ 已完成</span>}
      </div>

      <div className="bg-gradient-to-r from-orange-500 to-yellow-400 rounded-2xl p-5 text-white mb-6">
        <h1 className="text-xl font-bold flex items-center gap-2">🎮 益智小游戏专区</h1>
        <p className="text-white/80 text-sm mt-1">学习间隙放松闯关，通关获得光之积分</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <button onClick={() => setGame("findDiff")} className={`px-4 py-2 rounded-xl text-sm font-medium ${game === "findDiff" ? "bg-primary text-primary-foreground" : "bg-card"}`}>🔍 找不同</button>
        <button onClick={() => setGame("logic")} className={`px-4 py-2 rounded-xl text-sm font-medium ${game === "logic" ? "bg-primary text-primary-foreground" : "bg-card"}`}>🧩 逻辑推理</button>
        <button onClick={() => { setGame("numberPuzzle"); genNumberPuzzle(); }} className={`px-4 py-2 rounded-xl text-sm font-medium ${game === "numberPuzzle" ? "bg-primary text-primary-foreground" : "bg-card"}`}>🔢 数字解谜</button>
      </div>

      {game === "findDiff" && (
        <div className="bg-card rounded-2xl p-6 shadow-md mb-4">
          <h2 className="font-bold text-sm mb-3">🔍 汉字找不同</h2>
          <p className="text-sm text-muted-foreground mb-4">找出和其他字不一样的那一个！</p>
          <div className="flex justify-center gap-3 mb-4">
            {charGroups[findDiffIdx].chars.map((ch, i) => (
              <button
                key={i}
                onClick={() => {
                  if (findDiffResult) return;
                  setSelectedIdx(i);
                  if (i === charGroups[findDiffIdx].diff) {
                    setFindDiffResult("correct");
                    toast.success("找对了！观察力真好！");
                  } else {
                    setFindDiffResult("wrong");
                    toast.error("不对哦，再看看！");
                  }
                }}
                className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl font-bold transition-all ${
                  selectedIdx === i
                    ? findDiffResult === "correct"
                      ? "bg-green-500 text-white"
                      : "bg-red-500 text-white"
                    : "bg-orange-50/50 hover:bg-orange-50"
                }`}
              >
                {ch}
              </button>
            ))}
          </div>
          {findDiffResult && (
            <div className="text-center">
              <button
                onClick={() => {
                  setFindDiffIdx((findDiffIdx + 1) % charGroups.length);
                  setSelectedIdx(null);
                  setFindDiffResult(null);
                }}
                className="bg-primary text-primary-foreground px-6 py-2 rounded-xl text-sm font-medium"
              >
                下一关
              </button>
            </div>
          )}
        </div>
      )}

      {game === "logic" && (
        <div className="bg-card rounded-2xl p-6 shadow-md mb-4">
          <h2 className="font-bold text-sm mb-3">🧩 逻辑推理</h2>
          <p className="text-base mb-4">{logicPuzzles[logicIdx].question}</p>
          <div className="grid grid-cols-2 gap-2 mb-4">
            {logicPuzzles[logicIdx].options.map((opt, oi) => (
              <button
                key={oi}
                onClick={() => {
                  if (logicResult) return;
                  setLogicAnswer(oi);
                  if (oi === logicPuzzles[logicIdx].answer) {
                    setLogicResult("correct");
                    toast.success("推理正确！");
                  } else {
                    setLogicResult("wrong");
                    toast.error("再想想！");
                  }
                }}
                className={`px-4 py-2 rounded-lg text-sm transition-all ${
                  logicAnswer === oi
                    ? logicResult === "correct"
                      ? "bg-green-500 text-white"
                      : "bg-red-500 text-white"
                    : "bg-orange-50/50 hover:bg-orange-50"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
          {logicResult && (
            <div className="text-center">
              <button
                onClick={() => {
                  setLogicIdx((logicIdx + 1) % logicPuzzles.length);
                  setLogicAnswer(null);
                  setLogicResult(null);
                }}
                className="bg-primary text-primary-foreground px-6 py-2 rounded-xl text-sm font-medium"
              >
                下一关
              </button>
            </div>
          )}
        </div>
      )}

      {game === "numberPuzzle" && (
        <div className="bg-card rounded-2xl p-6 shadow-md mb-4">
          <h2 className="font-bold text-sm mb-3">🔢 数字解谜</h2>
          <p className="text-sm text-muted-foreground mb-4">算一算两个数的和是多少？</p>
          <div className="text-center py-6 bg-orange-50/30 rounded-2xl mb-4">
            <p className="text-4xl font-bold text-primary">{numA} + {numB} = ?</p>
          </div>
          <div className="flex gap-2 mb-4">
            <input type="number" value={numInput} onChange={(e) => setNumInput(e.target.value)} disabled={numResult !== null} className="flex-1 bg-blue-50/30 rounded-xl px-4 py-3 text-lg text-center border border-border focus:border-primary focus:outline-none" placeholder="输入答案" />
            {numResult === null ? (
              <button onClick={() => { if (parseInt(numInput) === numA + numB) { setNumResult("correct"); toast.success("算对了！"); } else { setNumResult("wrong"); toast.error(`答案是 ${numA + numB}`); } }} disabled={!numInput} className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium disabled:opacity-30">确认</button>
            ) : (
              <button onClick={genNumberPuzzle} className="bg-accent text-accent-foreground px-6 py-3 rounded-xl font-medium">下一题</button>
            )}
          </div>
          {numResult && <div className={`rounded-xl p-3 text-center ${numResult === "correct" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>{numResult === "correct" ? "✅ 答对了！" : `❌ 正确答案：${numA + numB}`}</div>}
        </div>
      )}

      <button onClick={() => { if (!done) { completeTask("games"); toast.success("益智游戏通关！光之能量 +3⚡ 智力大爆发！"); } }} disabled={done} className={`w-full py-3 rounded-xl font-bold text-base transition-all ${done ? "bg-green-100 text-green-700" : "bg-primary text-primary-foreground hover:opacity-90 active:scale-95"}`}>
        {done ? "✓ 今日游戏已完成" : "完成游戏打卡 +3⚡"}
      </button>
    </PageWrapper>
  );
}
