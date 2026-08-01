import { useState } from "react";
import { BackButton, PageWrapper } from "@/components/PageWrapper";
import { useWorkbench } from "@/context/WorkbenchContext";
import { strokeOrders } from "@/data/curriculum";
import { toast } from "sonner";

export default function TextbookPreview() {
  const { isTaskDone, completeTask } = useWorkbench();
  const done = isTaskDone("textbookPreview");
  const [idx, setIdx] = useState(0);
  const [showStrokes, setShowStrokes] = useState(false);
  const char = strokeOrders[idx];

  return (
    <PageWrapper>
      <div className="flex items-center justify-between mb-4">
        <BackButton />
        {done && <span className="bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-sm font-medium">✓ 已完成</span>}
      </div>

      <div className="bg-gradient-to-r from-indigo-500 to-blue-400 rounded-2xl p-5 text-white mb-6">
        <h1 className="text-xl font-bold flex items-center gap-2">📖 预习二上语文课本和同步字帖</h1>
        <p className="text-white/80 text-sm mt-1">学习生字笔画顺序，同步练字</p>
      </div>

      <div className="bg-card rounded-2xl p-6 shadow-md mb-4">
        <div className="text-center mb-4">
          <div className="inline-block bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 mb-3 border-4 border-primary/20">
            <p className="text-8xl font-bold text-primary leading-none">{char.char}</p>
            <p className="text-lg text-muted-foreground mt-2">{char.pinyin}</p>
          </div>
        </div>

        <div className="mb-4">
          <h3 className="font-bold text-sm mb-2 flex items-center gap-2">
            <span>✏️</span> 笔画顺序
            <button
              onClick={() => setShowStrokes(!showStrokes)}
              className="ml-auto bg-accent text-accent-foreground px-3 py-1 rounded-lg text-xs"
            >
              {showStrokes ? "隐藏笔顺" : "查看笔顺"}
            </button>
          </h3>
          {showStrokes && (
            <div className="bg-blue-50/50 rounded-xl p-4">
              <div className="flex flex-wrap gap-2">
                {char.strokes.map((_stroke, i) => (
                  <span
                    key={i}
                    className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                  >
                    {i + 1}
                  </span>
                ))}
              </div>
              <p className="text-sm mt-2 text-muted-foreground">
                笔顺：{char.strokes.join(" → ")}
              </p>
            </div>
          )}
        </div>

        <div className="mb-4">
          <h3 className="font-bold text-sm mb-2">📝 组词</h3>
          <div className="flex flex-wrap gap-2">
            {char.words.map((w, i) => (
              <span key={i} className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm">{w}</span>
            ))}
          </div>
        </div>

        {/* 字帖练习区 */}
        <div className="mb-4">
          <h3 className="font-bold text-sm mb-2">🖌️ 字帖练习</h3>
          <div className="grid grid-cols-4 gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="aspect-square border-2 border-dashed border-primary/30 rounded-xl flex items-center justify-center bg-blue-50/30"
              >
                <span className="text-5xl text-primary/20">{char.char}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-2 text-center">在田字格中练习书写，注意笔顺！</p>
        </div>

        <div className="flex justify-between items-center">
          <button
            onClick={() => { setIdx(Math.max(0, idx - 1)); setShowStrokes(false); }}
            disabled={idx === 0}
            className="bg-accent text-accent-foreground px-4 py-2 rounded-lg text-sm disabled:opacity-30"
          >
            上一个
          </button>
          <span className="text-sm text-muted-foreground">{idx + 1} / {strokeOrders.length}</span>
          <button
            onClick={() => { setIdx(Math.min(strokeOrders.length - 1, idx + 1)); setShowStrokes(false); }}
            disabled={idx === strokeOrders.length - 1}
            className="bg-accent text-accent-foreground px-4 py-2 rounded-lg text-sm disabled:opacity-30"
          >
            下一个
          </button>
        </div>
      </div>

      <button
        onClick={() => {
          if (!done) {
            completeTask("textbookPreview");
            toast.success("字帖练习完成！光之力量 +5⚡ 笔顺掌握越来越熟练了！");
          }
        }}
        disabled={done}
        className={`w-full py-3 rounded-xl font-bold text-base transition-all ${
          done ? "bg-green-100 text-green-700" : "bg-primary text-primary-foreground hover:opacity-90 active:scale-95"
        }`}
      >
        {done ? "✓ 今日字帖已完成" : "完成字帖打卡 +5⚡"}
      </button>
    </PageWrapper>
  );
}
