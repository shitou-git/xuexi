import { useState } from "react";
import { BackButton, PageWrapper } from "@/components/PageWrapper";
import { useWorkbench } from "@/context/WorkbenchContext";
import { poems, textExcerpts } from "@/data/curriculum";
import { toast } from "sonner";

export default function MorningReading() {
  const { isTaskDone, completeTask } = useWorkbench();
  const done = isTaskDone("morningReading");
  const [tab, setTab] = useState<"poems" | "texts">("poems");
  const [currentIdx, setCurrentIdx] = useState(0);

  const handleRead = (text: string) => {
    if (!("speechSynthesis" in window)) {
      toast.error("你的浏览器不支持语音功能");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "zh-CN";
    utter.rate = 0.8;
    window.speechSynthesis.speak(utter);
  };

  const startFollowRead = () => {
    if (tab === "poems") {
      const poem = poems[currentIdx];
      const text = `${poem.title}，${poem.author}。${poem.content.join("")}`;
      handleRead(text);
    } else {
      const text = textExcerpts[currentIdx].content;
      handleRead(text);
    }
  };

  return (
    <PageWrapper>
      <div className="flex items-center justify-between mb-4">
        <BackButton />
        {done && <span className="bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-sm font-medium">✓ 已完成</span>}
      </div>

      <div className="bg-gradient-to-r from-amber-400 to-orange-400 rounded-2xl p-5 text-white mb-6">
        <h1 className="text-xl font-bold flex items-center gap-2">🌅 每日晨读</h1>
        <p className="text-white/80 text-sm mt-1">建议时长15-20分钟，大声朗读课文和古诗</p>
      </div>

      <div className="flex gap-2 mb-4">
        <button
          onClick={() => { setTab("poems"); setCurrentIdx(0); }}
          className={`px-4 py-2 rounded-xl text-sm font-medium ${tab === "poems" ? "bg-primary text-primary-foreground" : "bg-card"}`}
        >
          古诗词
        </button>
        <button
          onClick={() => { setTab("texts"); setCurrentIdx(0); }}
          className={`px-4 py-2 rounded-xl text-sm font-medium ${tab === "texts" ? "bg-primary text-primary-foreground" : "bg-card"}`}
        >
          课文片段
        </button>
      </div>

      <div className="bg-card rounded-2xl p-6 shadow-md mb-4">
        {tab === "poems" ? (
          <>
            <div className="text-center mb-4">
              <h2 className="text-2xl font-bold text-primary">{poems[currentIdx].title}</h2>
              <p className="text-sm text-muted-foreground mt-1">{poems[currentIdx].author}</p>
            </div>
            <div className="space-y-3 text-center text-lg leading-relaxed py-6 bg-blue-50/50 rounded-xl">
              {poems[currentIdx].content.map((line, i) => (
                <p key={i} className="font-medium">{line}</p>
              ))}
            </div>
            <div className="flex justify-between items-center mt-4">
              <button
                onClick={() => setCurrentIdx(Math.max(0, currentIdx - 1))}
                disabled={currentIdx === 0}
                className="bg-accent text-accent-foreground px-4 py-2 rounded-lg text-sm disabled:opacity-30"
              >
                上一首
              </button>
              <button
                onClick={startFollowRead}
                className="bg-primary text-primary-foreground px-6 py-2 rounded-lg text-sm font-medium light-glow"
              >
                🔊 跟读
              </button>
              <button
                onClick={() => setCurrentIdx(Math.min(poems.length - 1, currentIdx + 1))}
                disabled={currentIdx === poems.length - 1}
                className="bg-accent text-accent-foreground px-4 py-2 rounded-lg text-sm disabled:opacity-30"
              >
                下一首
              </button>
            </div>
          </>
        ) : (
          <>
            <h2 className="text-lg font-bold text-primary mb-3">{textExcerpts[currentIdx].title}</h2>
            <p className="text-base leading-relaxed bg-blue-50/50 rounded-xl p-4">{textExcerpts[currentIdx].content}</p>
            <div className="mt-3">
              <p className="text-sm font-medium mb-2">重点组词：</p>
              <div className="flex flex-wrap gap-2">
                {textExcerpts[currentIdx].words.map((w, i) => (
                  <span key={i} className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm">{w}</span>
                ))}
              </div>
            </div>
            <div className="flex justify-between items-center mt-4">
              <button
                onClick={() => setCurrentIdx(Math.max(0, currentIdx - 1))}
                disabled={currentIdx === 0}
                className="bg-accent text-accent-foreground px-4 py-2 rounded-lg text-sm disabled:opacity-30"
              >
                上一篇
              </button>
              <button
                onClick={startFollowRead}
                className="bg-primary text-primary-foreground px-6 py-2 rounded-lg text-sm font-medium"
              >
                🔊 跟读课文
              </button>
              <button
                onClick={() => setCurrentIdx(Math.min(textExcerpts.length - 1, currentIdx + 1))}
                disabled={currentIdx === textExcerpts.length - 1}
                className="bg-accent text-accent-foreground px-4 py-2 rounded-lg text-sm disabled:opacity-30"
              >
                下一篇
              </button>
            </div>
          </>
        )}
      </div>

      <button
        onClick={() => {
          if (!done) {
            completeTask("morningReading");
            toast.success("晨读完成！收获光之能量 +5⚡ 继续打败懒惰小怪兽！");
          }
        }}
        disabled={done}
        className={`w-full py-3 rounded-xl font-bold text-base transition-all ${
          done ? "bg-green-100 text-green-700" : "bg-primary text-primary-foreground hover:opacity-90 active:scale-95"
        }`}
      >
        {done ? "✓ 今日晨读已完成" : "完成晨读打卡 +5⚡"}
      </button>
    </PageWrapper>
  );
}
