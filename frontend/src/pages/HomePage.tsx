import { useNavigate } from "react-router-dom";
import { useWorkbench, taskDefinitions, type TaskId } from "@/context/WorkbenchContext";
import { useState, useEffect } from "react";
import { VictoryModal } from "@/components/VictoryModal";

const subjectLabels: Record<string, string> = {
  chinese: "语文",
  math: "数学",
  english: "英语",
  game: "益智",
  sport: "运动",
};

const subjectColors: Record<string, string> = {
  chinese: "from-blue-500 to-cyan-400",
  math: "from-green-500 to-teal-400",
  english: "from-purple-500 to-pink-400",
  game: "from-orange-500 to-yellow-400",
  sport: "from-red-500 to-orange-400",
};

export default function HomePage() {
  const navigate = useNavigate();
  const { isTaskDone, completeTask, getTodayProgress, totalPoints, streakDays, has7DayBadge, checkAllDone } = useWorkbench();
  const progress = getTodayProgress();
  const [showVictory, setShowVictory] = useState(false);

  // 检测全部完成弹窗
  useEffect(() => {
    if (checkAllDone()) {
      setShowVictory(true);
    }
  }, [checkAllDone]);

  const taskPathMap: Record<TaskId, string> = {
    morningReading: "/chinese/morning-reading",
    textbookPreview: "/chinese/textbook-preview",
    memorizeContent: "/chinese/memorize",
    dictation: "/chinese/dictation",
    eveningReading: "/chinese/evening-reading",
    pictureWriting: "/chinese/picture-writing",
    readingComprehension: "/chinese/reading-comprehension",
    oralMath: "/math/oral",
    multiplyDivide: "/math/multiply-divide",
    wordProblems: "/math/word-problems",
    english: "/english",
    games: "/games",
    jumpRope: "/sport",
    dailyExercise: "/sport",
  };

  return (
    <div className="min-h-screen ultraman-bg md:pl-64 pt-14 md:pt-0">
      <div className="relative z-10 max-w-5xl mx-auto p-4 md:p-8">
        {/* 头部欢迎 */}
        <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-3xl p-6 md:p-8 text-white shadow-xl mb-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="text-5xl md:text-6xl float-anim">⚔️</div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">光之战士，你好！</h1>
              <p className="text-white/80 text-sm md:text-base mt-1">
                今天也要打败懒惰小怪兽，成为光之英雄！
              </p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 mt-4">
            <div className="bg-white/20 rounded-xl p-3 text-center backdrop-blur-sm">
              <p className="text-xs opacity-80">光之积分</p>
              <p className="text-xl md:text-2xl font-bold">⚡{totalPoints}</p>
            </div>
            <div className="bg-white/20 rounded-xl p-3 text-center backdrop-blur-sm">
              <p className="text-xs opacity-80">今日进度</p>
              <p className="text-xl md:text-2xl font-bold">{progress.done}/{progress.total}</p>
            </div>
            <div className="bg-white/20 rounded-xl p-3 text-center backdrop-blur-sm">
              <p className="text-xs opacity-80">连续打卡</p>
              <p className="text-xl md:text-2xl font-bold">{streakDays}天{has7DayBadge ? "🏅" : ""}</p>
            </div>
          </div>
          {/* 进度条 */}
          <div className="mt-4">
            <div className="flex justify-between text-xs mb-1">
              <span>今日光之任务进度</span>
              <span>{progress.percent}%</span>
            </div>
            <div className="h-3 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all duration-500"
                style={{ width: `${progress.percent}%` }}
              />
            </div>
          </div>
        </div>

        {has7DayBadge && (
          <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-2xl p-4 mb-6 text-center shadow-lg">
            <span className="text-2xl">🏅</span>
            <span className="font-bold text-white ml-2">已解锁【光之小勇士】勋章！连续打卡7天！</span>
          </div>
        )}

        {/* 任务清单 */}
        <h2 className="text-lg md:text-xl font-bold mb-4 flex items-center gap-2">
          <span>📋</span> 今日光之任务清单
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          {taskDefinitions.map((task) => {
            const done = isTaskDone(task.id);
            return (
              <div
                key={task.id}
                className={`bg-card rounded-2xl p-4 shadow-md border-2 transition-all ${
                  done ? "border-green-400 opacity-80" : "border-transparent"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`bg-gradient-to-br ${subjectColors[task.subject]} w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0`}>
                    {task.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs bg-accent text-accent-foreground px-2 py-0.5 rounded-full">
                        {subjectLabels[task.subject]}
                      </span>
                      {done && <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">已完成</span>}
                    </div>
                    <h3 className="font-bold text-sm md:text-base mb-1">{task.name}</h3>
                    <p className="text-xs text-muted-foreground">奖励 +{task.reward}⚡</p>
                  </div>
                </div>
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => navigate(taskPathMap[task.id])}
                    className="flex-1 bg-primary text-primary-foreground py-2 rounded-lg text-sm font-medium hover:opacity-90 active:scale-95 transition-all"
                  >
                    开始挑战
                  </button>
                  <button
                    onClick={() => {
                      if (!done) {
                        completeTask(task.id);
                      }
                    }}
                    disabled={done}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                      done
                        ? "bg-green-100 text-green-700 cursor-not-allowed"
                        : "bg-accent text-accent-foreground hover:opacity-80 active:scale-95"
                    }`}
                  >
                    {done ? "✓ 已打卡" : "完成打卡"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* 鼓励话术 */}
        <div className="mt-6 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-2xl p-4 text-center">
          <p className="text-sm font-medium text-primary">
            💪 光之战士不放弃！每完成一项任务，光之力量就更强大一分！
          </p>
        </div>
      </div>

      <VictoryModal show={showVictory} onClose={() => setShowVictory(false)} />
    </div>
  );
}
