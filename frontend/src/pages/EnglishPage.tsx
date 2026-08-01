import { useState } from "react";
import { BackButton, PageWrapper } from "@/components/PageWrapper";
import { useWorkbench } from "@/context/WorkbenchContext";
import { englishSentences } from "@/data/curriculum";
import { toast } from "sonner";

export default function EnglishPage() {
  const { isTaskDone, completeTask } = useWorkbench();
  const done = isTaskDone("english");
  const [idx, setIdx] = useState(0);
  const [watchTime, setWatchTime] = useState(0); // 动画观看分钟
  const [listenTime, setListenTime] = useState(0); // 听读分钟
  const sentence = englishSentences[idx];

  const speak = (text: string) => {
    if (!("speechSynthesis" in window)) {
      toast.error("你的浏览器不支持语音功能");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = 0.7;
    window.speechSynthesis.speak(utter);
  };

  return (
    <PageWrapper>
      <div className="flex items-center justify-between mb-4">
        <BackButton />
        {done && <span className="bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-sm font-medium">✓ 已完成</span>}
      </div>

      <div className="bg-gradient-to-r from-purple-500 to-pink-400 rounded-2xl p-5 text-white mb-6">
        <h1 className="text-xl font-bold flex items-center gap-2">🌍 英语每日任务</h1>
        <p className="text-white/80 text-sm mt-1">观看英文动画半小时，英语听读累计1小时以上</p>
      </div>

      {/* 每日目标 */}
      <div className="bg-card rounded-2xl p-5 shadow-md mb-4">
        <h2 className="font-bold text-sm mb-3">📌 今日目标</h2>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm">观看英文动画片</span>
              <span className="text-sm text-muted-foreground">{watchTime}/30分钟</span>
            </div>
            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-purple-400 transition-all" style={{ width: `${Math.min(100, (watchTime / 30) * 100)}%` }} />
            </div>
            <div className="flex gap-2 mt-2">
              <button onClick={() => setWatchTime(Math.min(30, watchTime + 5))} className="bg-purple-100 text-purple-700 px-3 py-1 rounded-lg text-xs">+5分钟</button>
              <button onClick={() => setWatchTime(Math.min(30, watchTime + 10))} className="bg-purple-100 text-purple-700 px-3 py-1 rounded-lg text-xs">+10分钟</button>
            </div>
          </div>
          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm">英语听读</span>
              <span className="text-sm text-muted-foreground">{listenTime}/60分钟</span>
            </div>
            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-pink-400 transition-all" style={{ width: `${Math.min(100, (listenTime / 60) * 100)}%` }} />
            </div>
            <div className="flex gap-2 mt-2">
              <button onClick={() => setListenTime(Math.min(60, listenTime + 10))} className="bg-pink-100 text-pink-700 px-3 py-1 rounded-lg text-xs">+10分钟</button>
              <button onClick={() => setListenTime(Math.min(60, listenTime + 20))} className="bg-pink-100 text-pink-700 px-3 py-1 rounded-lg text-xs">+20分钟</button>
            </div>
          </div>
        </div>
      </div>

      {/* 短句跟读 */}
      <div className="bg-card rounded-2xl p-6 shadow-md mb-4">
        <h2 className="font-bold text-sm mb-3">🗣️ 短句跟读</h2>
        <div className="bg-purple-50/30 rounded-2xl p-5 text-center mb-4">
          <p className="text-2xl font-bold text-primary">{sentence.english}</p>
          <p className="text-base text-muted-foreground mt-2">{sentence.chinese}</p>
        </div>
        <div className="flex justify-between items-center">
          <button onClick={() => setIdx(Math.max(0, idx - 1))} disabled={idx === 0} className="bg-accent text-accent-foreground px-4 py-2 rounded-lg text-sm disabled:opacity-30">上一句</button>
          <button onClick={() => speak(sentence.english)} className="bg-primary text-primary-foreground px-8 py-2.5 rounded-xl font-medium light-glow">
            🔊 跟读
          </button>
          <button onClick={() => setIdx(Math.min(englishSentences.length - 1, idx + 1))} disabled={idx === englishSentences.length - 1} className="bg-accent text-accent-foreground px-4 py-2 rounded-lg text-sm disabled:opacity-30">下一句</button>
        </div>
        <p className="text-xs text-muted-foreground text-center mt-2">{idx + 1} / {englishSentences.length}</p>
      </div>

      <button onClick={() => { if (!done) { completeTask("english"); toast.success("英语任务完成！光之能量 +6⚡ 英语说得越来越棒！"); } }} disabled={done} className={`w-full py-3 rounded-xl font-bold text-base transition-all ${done ? "bg-green-100 text-green-700" : "bg-primary text-primary-foreground hover:opacity-90 active:scale-95"}`}>
        {done ? "✓ 今日英语已完成" : "完成英语打卡 +6⚡"}
      </button>
    </PageWrapper>
  );
}
