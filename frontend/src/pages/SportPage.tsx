import { useState } from "react";
import { BackButton, PageWrapper } from "@/components/PageWrapper";
import { useWorkbench } from "@/context/WorkbenchContext";
import { toast } from "sonner";

export default function SportPage() {
  const { isTaskDone, completeTask } = useWorkbench();
  const jumpDone = isTaskDone("jumpRope");
  const exerciseDone = isTaskDone("dailyExercise");
  const [ropeCount, setRopeCount] = useState(0);

  return (
    <PageWrapper>
      <div className="flex items-center justify-between mb-4">
        <BackButton />
      </div>

      <div className="bg-gradient-to-r from-red-500 to-orange-400 rounded-2xl p-5 text-white mb-6">
        <h1 className="text-xl font-bold flex items-center gap-2">🏃 运动锻炼专区</h1>
        <p className="text-white/80 text-sm mt-1">打败懒惰小怪兽，运动让你更强壮！</p>
      </div>

      {/* 跳绳打卡 */}
      <div className="bg-card rounded-2xl p-6 shadow-md mb-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-gradient-to-br from-red-500 to-orange-400 w-12 h-12 rounded-xl flex items-center justify-center text-2xl">🤸</div>
          <div className="flex-1">
            <h3 className="font-bold text-base">跳绳打卡任务</h3>
            <p className="text-xs text-muted-foreground">目标跳绳500个以上，完成打卡 +6⚡</p>
          </div>
          {jumpDone && <span className="text-green-500 text-2xl">✓</span>}
        </div>

        <div className="text-center py-6 bg-red-50/30 rounded-2xl mb-4">
          <p className="text-5xl font-bold text-red-500">{ropeCount}</p>
          <p className="text-sm text-muted-foreground mt-1">已跳 / 500个</p>
          <div className="h-3 bg-muted rounded-full overflow-hidden mt-3 max-w-xs mx-auto">
            <div className="h-full bg-gradient-to-r from-red-500 to-orange-400 transition-all" style={{ width: `${Math.min(100, (ropeCount / 500) * 100)}%` }} />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 justify-center mb-4">
          <button onClick={() => setRopeCount(Math.max(0, ropeCount - 50))} className="bg-accent text-accent-foreground px-4 py-2 rounded-lg text-sm">-50</button>
          <button onClick={() => setRopeCount(ropeCount + 50)} className="bg-accent text-accent-foreground px-4 py-2 rounded-lg text-sm">+50</button>
          <button onClick={() => setRopeCount(ropeCount + 100)} className="bg-accent text-accent-foreground px-4 py-2 rounded-lg text-sm">+100</button>
          <button onClick={() => setRopeCount(500)} className="bg-accent text-accent-foreground px-4 py-2 rounded-lg text-sm">达标</button>
          <button onClick={() => setRopeCount(0)} className="bg-muted text-muted-foreground px-4 py-2 rounded-lg text-sm">重置</button>
        </div>

        <button onClick={() => { if (!jumpDone && ropeCount >= 500) { completeTask("jumpRope"); toast.success("跳绳达标！光之能量 +6⚡ 你像奥特曼一样灵活！"); } else if (!jumpDone) { toast.error("还差一点，继续跳到500个以上！"); } }} disabled={jumpDone || ropeCount < 500} className={`w-full py-3 rounded-xl font-bold text-base transition-all ${jumpDone ? "bg-green-100 text-green-700" : "bg-primary text-primary-foreground hover:opacity-90 active:scale-95 disabled:opacity-30"}`}>
          {jumpDone ? "✓ 今日跳绳已完成" : "完成跳绳打卡 +6⚡"}
        </button>
      </div>

      {/* 每日运动打卡 */}
      <div className="bg-card rounded-2xl p-6 shadow-md mb-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-gradient-to-br from-orange-500 to-red-400 w-12 h-12 rounded-xl flex items-center justify-center text-2xl">🏃</div>
          <div className="flex-1">
            <h3 className="font-bold text-base">每日运动总目标</h3>
            <p className="text-xs text-muted-foreground">每天运动1小时以上，完成打卡 +6⚡</p>
          </div>
          {exerciseDone && <span className="text-green-500 text-2xl">✓</span>}
        </div>

        <div className="bg-orange-50/30 rounded-2xl p-5 text-center mb-4">
          <div className="text-5xl mb-2 float-anim">💪</div>
          <p className="text-sm text-muted-foreground">坚持每天运动1小时，让身体更强壮！</p>
          <p className="text-xs text-muted-foreground mt-2">跳绳、跑步、踢球、做操都算运动哦！</p>
        </div>

        <button onClick={() => { if (!exerciseDone) { completeTask("dailyExercise"); toast.success("运动达标！光之能量 +6⚡ 你是最强壮的光之战士！"); } }} disabled={exerciseDone} className={`w-full py-3 rounded-xl font-bold text-base transition-all ${exerciseDone ? "bg-green-100 text-green-700" : "bg-primary text-primary-foreground hover:opacity-90 active:scale-95"}`}>
          {exerciseDone ? "✓ 今日运动已完成" : "完成运动打卡 +6⚡"}
        </button>
      </div>
    </PageWrapper>
  );
}
