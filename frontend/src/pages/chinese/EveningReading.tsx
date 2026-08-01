import { useState, useEffect, useRef } from "react";
import { BackButton, PageWrapper } from "@/components/PageWrapper";
import { useWorkbench } from "@/context/WorkbenchContext";
import { eveningReadings } from "@/data/curriculum";
import { toast } from "sonner";

export default function EveningReading() {
  const { isTaskDone, completeTask } = useWorkbench();
  const done = isTaskDone("eveningReading");
  const [idx, setIdx] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<number | null>(null);
  const reading = eveningReadings[idx];

  const TARGET = 30 * 60; // 30分钟

  useEffect(() => {
    if (running) {
      intervalRef.current = window.setInterval(() => {
        setSeconds((s) => {
          if (s + 1 >= TARGET) {
            setRunning(false);
            toast.success("30分钟阅读完成！你是最棒的光之阅读者！");
            return TARGET;
          }
          return s + 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  const progress = Math.min(100, (seconds / TARGET) * 100);

  return (
    <PageWrapper>
      <div className="flex items-center justify-between mb-4">
        <BackButton />
        {done && <span className="bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-sm font-medium">✓ 已完成</span>}
      </div>

      <div className="bg-gradient-to-r from-indigo-600 to-purple-500 rounded-2xl p-5 text-white mb-6">
        <h1 className="text-xl font-bold flex items-center gap-2">🌙 晚上晚读半小时</h1>
        <p className="text-white/80 text-sm mt-1">计时30分钟，认真阅读二年级短文</p>
      </div>

      {/* 计时器 */}
      <div className="bg-card rounded-2xl p-6 shadow-md mb-4 text-center">
        <div className="text-5xl font-bold text-primary mb-2">{formatTime(seconds)}</div>
        <div className="h-3 bg-muted rounded-full overflow-hidden mb-4">
          <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-400 transition-all" style={{ width: `${progress}%` }} />
        </div>
        <p className="text-sm text-muted-foreground mb-4">目标：30:00</p>
        <div className="flex gap-3 justify-center">
          {!running ? (
            <button
              onClick={() => setRunning(true)}
              className="bg-primary text-primary-foreground px-8 py-2.5 rounded-xl font-medium active:scale-95"
            >
              {seconds === 0 ? "开始阅读" : "继续阅读"}
            </button>
          ) : (
            <button
              onClick={() => setRunning(false)}
              className="bg-destructive text-destructive-foreground px-8 py-2.5 rounded-xl font-medium"
            >
              暂停
            </button>
          )}
          <button
            onClick={() => { setSeconds(0); setRunning(false); }}
            className="bg-accent text-accent-foreground px-6 py-2.5 rounded-xl font-medium"
          >
            重置
          </button>
        </div>
      </div>

      {/* 阅读文本 */}
      <div className="bg-card rounded-2xl p-6 shadow-md mb-4">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg font-bold text-primary">{reading.title}</h2>
          <span className="text-sm text-muted-foreground">{idx + 1} / {eveningReadings.length}</span>
        </div>
        <p className="text-base leading-relaxed bg-indigo-50/30 rounded-xl p-4">{reading.content}</p>
        <div className="flex justify-between mt-4">
          <button onClick={() => setIdx(Math.max(0, idx - 1))} disabled={idx === 0} className="bg-accent text-accent-foreground px-4 py-2 rounded-lg text-sm disabled:opacity-30">上一篇</button>
          <button onClick={() => setIdx(Math.min(eveningReadings.length - 1, idx + 1))} disabled={idx === eveningReadings.length - 1} className="bg-accent text-accent-foreground px-4 py-2 rounded-lg text-sm disabled:opacity-30">下一篇</button>
        </div>
      </div>

      <button
        onClick={() => {
          if (!done) {
            completeTask("eveningReading");
            toast.success("晚读完成！光之能量 +5⚡ 书中自有光之力量！");
          }
        }}
        disabled={done}
        className={`w-full py-3 rounded-xl font-bold text-base transition-all ${
          done ? "bg-green-100 text-green-700" : "bg-primary text-primary-foreground hover:opacity-90 active:scale-95"
        }`}
      >
        {done ? "✓ 今日晚读已完成" : "完成晚读打卡 +5⚡"}
      </button>
    </PageWrapper>
  );
}
