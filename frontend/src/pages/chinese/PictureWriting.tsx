import { useState } from "react";
import { BackButton, PageWrapper } from "@/components/PageWrapper";
import { useWorkbench } from "@/context/WorkbenchContext";
import { pictureWritings } from "@/data/curriculum";
import { toast } from "sonner";

export default function PictureWriting() {
  const { isTaskDone, completeTask } = useWorkbench();
  const done = isTaskDone("pictureWriting");
  const [idx, setIdx] = useState(0);
  const [showSample, setShowSample] = useState(false);
  const [userAnswer, setUserAnswer] = useState("");
  const writing = pictureWritings[idx];

  return (
    <PageWrapper>
      <div className="flex items-center justify-between mb-4">
        <BackButton />
        {done && <span className="bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-sm font-medium">✓ 已完成</span>}
      </div>

      <div className="bg-gradient-to-r from-teal-500 to-cyan-400 rounded-2xl p-5 text-white mb-6">
        <h1 className="text-xl font-bold flex items-center gap-2">✏️ 看图写话练习</h1>
        <p className="text-white/80 text-sm mt-1">一升二年级难度，看图写2-4句话</p>
      </div>

      <div className="bg-card rounded-2xl p-6 shadow-md mb-4">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg font-bold text-primary">{writing.title}</h2>
          <span className="text-sm text-muted-foreground">{idx + 1} / {pictureWritings.length}</span>
        </div>

        {/* 图画描述区（用文字描述图画内容） */}
        <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-6 mb-4 border-2 border-teal-200">
          <div className="text-center mb-3">
            <span className="text-5xl">🖼️</span>
          </div>
          <p className="text-sm text-muted-foreground text-center">图画内容描述</p>
          <p className="text-base mt-2 leading-relaxed">{writing.description}</p>
        </div>

        {/* 提示词 */}
        <div className="mb-4">
          <h3 className="font-bold text-sm mb-2">💡 写作提示</h3>
          <div className="flex flex-wrap gap-2">
            {writing.hints.map((hint, i) => (
              <span key={i} className="bg-accent text-accent-foreground px-3 py-1.5 rounded-full text-sm">{hint}</span>
            ))}
          </div>
        </div>

        {/* 写作区 */}
        <div className="mb-4">
          <h3 className="font-bold text-sm mb-2">📝 我的写话</h3>
          <textarea
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="在这里写2-4句话..."
            className="w-full min-h-[100px] bg-blue-50/30 rounded-xl p-3 text-sm resize-none border border-border focus:border-primary focus:outline-none"
          />
        </div>

        {/* 范文参考 */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-sm">📖 范文参考</h3>
            <button
              onClick={() => setShowSample(!showSample)}
              className="bg-accent text-accent-foreground px-4 py-1.5 rounded-lg text-xs"
            >
              {showSample ? "隐藏范文" : "查看范文"}
            </button>
          </div>
          {showSample && (
            <div className="bg-teal-50/40 rounded-xl p-4">
              <p className="text-sm leading-relaxed">{writing.sampleAnswer}</p>
            </div>
          )}
        </div>

        <div className="flex justify-between">
          <button
            onClick={() => { setIdx(Math.max(0, idx - 1)); setShowSample(false); setUserAnswer(""); }}
            disabled={idx === 0}
            className="bg-accent text-accent-foreground px-4 py-2 rounded-lg text-sm disabled:opacity-30"
          >
            上一题
          </button>
          <button
            onClick={() => { setIdx(Math.min(pictureWritings.length - 1, idx + 1)); setShowSample(false); setUserAnswer(""); }}
            disabled={idx === pictureWritings.length - 1}
            className="bg-accent text-accent-foreground px-4 py-2 rounded-lg text-sm disabled:opacity-30"
          >
            下一题
          </button>
        </div>
      </div>

      <button
        onClick={() => {
          if (!done) {
            completeTask("pictureWriting");
            toast.success("写话完成！光之能量 +5⚡ 你写的故事真精彩！");
          }
        }}
        disabled={done}
        className={`w-full py-3 rounded-xl font-bold text-base transition-all ${
          done ? "bg-green-100 text-green-700" : "bg-primary text-primary-foreground hover:opacity-90 active:scale-95"
        }`}
      >
        {done ? "✓ 今日写话已完成" : "完成写话打卡 +5⚡"}
      </button>
    </PageWrapper>
  );
}
