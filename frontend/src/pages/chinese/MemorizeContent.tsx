import { useState } from "react";
import { BackButton, PageWrapper } from "@/components/PageWrapper";
import { useWorkbench } from "@/context/WorkbenchContext";
import { memorizeContents } from "@/data/curriculum";
import { toast } from "sonner";

export default function MemorizeContent() {
  const { isTaskDone, completeTask } = useWorkbench();
  const done = isTaskDone("memorizeContent");
  const [idx, setIdx] = useState(0);
  const [revealedLines, setRevealedLines] = useState<Set<number>>(new Set());
  const content = memorizeContents[idx];

  const toggleLine = (i: number) => {
    setRevealedLines((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  const nextContent = () => {
    setIdx(Math.min(memorizeContents.length - 1, idx + 1));
    setRevealedLines(new Set());
  };

  const prevContent = () => {
    setIdx(Math.max(0, idx - 1));
    setRevealedLines(new Set());
  };

  return (
    <PageWrapper>
      <div className="flex items-center justify-between mb-4">
        <BackButton />
        {done && <span className="bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-sm font-medium">✓ 已完成</span>}
      </div>

      <div className="bg-gradient-to-r from-purple-500 to-indigo-400 rounded-2xl p-5 text-white mb-6">
        <h1 className="text-xl font-bold flex items-center gap-2">🏆 二年级上册必背课本内容</h1>
        <p className="text-white/80 text-sm mt-1">背诵闯关模式，分段展示内容，口头背诵完成打卡</p>
      </div>

      <div className="bg-card rounded-2xl p-6 shadow-md mb-4">
        <div className="flex items-center justify-between mb-3">
          <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs">{content.category}</span>
          <span className="text-sm text-muted-foreground">{idx + 1} / {memorizeContents.length}</span>
        </div>
        <h2 className="text-lg font-bold text-primary mb-4">{content.title}</h2>

        <div className="space-y-2">
          {content.lines.map((line, i) => (
            <div
              key={i}
              onClick={() => toggleLine(i)}
              className="cursor-pointer bg-blue-50/40 hover:bg-blue-50/60 rounded-xl p-3 transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="bg-primary text-primary-foreground w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0">
                  {i + 1}
                </span>
                <span className={`flex-1 text-sm leading-relaxed ${revealedLines.has(i) ? "" : "text-muted-foreground/40"}`}>
                  {revealedLines.has(i) ? line : "点击查看内容（先自己背一背）"}
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="text-xs text-muted-foreground mt-4 text-center">
          💡 先不看答案，自己口头背诵一遍，然后点击查看对不对！
        </p>

        <div className="flex justify-between items-center mt-4">
          <button onClick={prevContent} disabled={idx === 0} className="bg-accent text-accent-foreground px-4 py-2 rounded-lg text-sm disabled:opacity-30">
            上一关
          </button>
          <button onClick={nextContent} disabled={idx === memorizeContents.length - 1} className="bg-accent text-accent-foreground px-4 py-2 rounded-lg text-sm disabled:opacity-30">
            下一关
          </button>
        </div>
      </div>

      <button
        onClick={() => {
          if (!done) {
            completeTask("memorizeContent");
            toast.success("背诵闯关完成！光之记忆 +5⚡ 你的记忆力像奥特曼一样强大！");
          }
        }}
        disabled={done}
        className={`w-full py-3 rounded-xl font-bold text-base transition-all ${
          done ? "bg-green-100 text-green-700" : "bg-primary text-primary-foreground hover:opacity-90 active:scale-95"
        }`}
      >
        {done ? "✓ 今日背诵已完成" : "完成背诵打卡 +5⚡"}
      </button>
    </PageWrapper>
  );
}
