import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";

// === 任务ID定义 ===
export type TaskId =
  | "morningReading"
  | "textbookPreview"
  | "memorizeContent"
  | "dictation"
  | "eveningReading"
  | "pictureWriting"
  | "readingComprehension"
  | "oralMath"
  | "multiplyDivide"
  | "wordProblems"
  | "english"
  | "games"
  | "jumpRope"
  | "dailyExercise";

export interface TaskDefinition {
  id: TaskId;
  name: string;
  subject: "chinese" | "math" | "english" | "game" | "sport";
  reward: number;
  icon: string;
}

export const taskDefinitions: TaskDefinition[] = [
  { id: "morningReading", name: "每日晨读", subject: "chinese", reward: 5, icon: "🌅" },
  { id: "textbookPreview", name: "预习二上语文课本和同步字帖", subject: "chinese", reward: 5, icon: "📖" },
  { id: "memorizeContent", name: "二年级上册必背课本内容", subject: "chinese", reward: 5, icon: "🏆" },
  { id: "dictation", name: "听写二年级上册生字", subject: "chinese", reward: 5, icon: "🔊" },
  { id: "eveningReading", name: "晚上晚读半小时", subject: "chinese", reward: 5, icon: "🌙" },
  { id: "pictureWriting", name: "看图写话练习", subject: "chinese", reward: 5, icon: "✏️" },
  { id: "readingComprehension", name: "阅读理解专项", subject: "chinese", reward: 5, icon: "📝" },
  { id: "oralMath", name: "口算小练习", subject: "math", reward: 5, icon: "➕" },
  { id: "multiplyDivide", name: "乘除法练习", subject: "math", reward: 5, icon: "✖️" },
  { id: "wordProblems", name: "应用题练习", subject: "math", reward: 5, icon: "📋" },
  { id: "english", name: "英语每日任务", subject: "english", reward: 6, icon: "🌍" },
  { id: "games", name: "益智小游戏", subject: "game", reward: 3, icon: "🎮" },
  { id: "jumpRope", name: "跳绳打卡", subject: "sport", reward: 6, icon: "🤸" },
  { id: "dailyExercise", name: "每日运动1小时", subject: "sport", reward: 6, icon: "🏃" },
];

export interface CheckinRecord {
  date: string; // YYYY-MM-DD
  tasksCompleted: TaskId[];
  allDone: boolean;
}

export interface ShopRedemption {
  id: string;
  itemId: string;
  date: string;
  cost: number;
}

interface WorkbenchContextType {
  totalPoints: number;
  todayTasks: TaskId[];
  checkinHistory: CheckinRecord[];
  streakDays: number;
  has7DayBadge: boolean;
  todayDate: string;
  redemptions: ShopRedemption[];
  isTaskDone: (taskId: TaskId) => boolean;
  completeTask: (taskId: TaskId) => boolean;
  getTodayProgress: () => { done: number; total: number; percent: number };
  checkAllDone: () => boolean;
  redeem: (itemId: string, cost: number) => boolean;
  getCheckinDates: () => string[];
}

const WorkbenchContext = createContext<WorkbenchContextType | null>(null);

const STORAGE_KEY = "ultraman_workbench_v1";

interface StoredData {
  totalPoints: number;
  checkinHistory: CheckinRecord[];
  redemptions: ShopRedemption[];
  lastResetDate: string;
}

function getTodayString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function loadData(): StoredData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const data = JSON.parse(raw) as StoredData;
      return data;
    }
  } catch {
    // ignore
  }
  return {
    totalPoints: 0,
    checkinHistory: [],
    redemptions: [],
    lastResetDate: getTodayString(),
  };
}

function saveData(data: StoredData) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore
  }
}

export function WorkbenchProvider({ children }: { children: ReactNode }) {
  const [stored, setStored] = useState<StoredData>(loadData);
  const today = getTodayString();

  // 每日零点重置：检查 lastResetDate
  useEffect(() => {
    if (stored.lastResetDate !== today) {
      // 新的一天，重置今日任务状态（不清零总积分和历史）
      setStored((prev) => {
        const updated = { ...prev, lastResetDate: today };
        saveData(updated);
        return updated;
      });
    }
  }, [today, stored.lastResetDate]);

  // 保存到 localStorage
  useEffect(() => {
    saveData(stored);
  }, [stored]);

  // 计算今日记录
  const todayRecord = stored.checkinHistory.find((r) => r.date === today);
  const todayTasks: TaskId[] = todayRecord?.tasksCompleted || [];

  // 计算连续打卡天数
  const calculateStreak = useCallback((): number => {
    const history = stored.checkinHistory.filter((r) => r.allDone);
    if (history.length === 0) return 0;
    // 按日期排序
    const sorted = [...history].sort((a, b) => a.date.localeCompare(b.date));
    let streak = 0;
    let checkDate = new Date(today);
    // 从今天往回数连续打卡天数
    for (let i = sorted.length - 1; i >= 0; i--) {
      const recordDate = sorted[i].date;
      const checkStr = checkDate.toISOString().slice(0, 10);
      if (recordDate === checkStr) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else if (recordDate < checkStr) {
        // 跳过的日期没有打卡，中断
        break;
      }
    }
    return streak;
  }, [stored.checkinHistory, today]);

  const streakDays = calculateStreak();
  const has7DayBadge = streakDays >= 7;

  const isTaskDone = useCallback(
    (taskId: TaskId): boolean => {
      return todayTasks.includes(taskId);
    },
    [todayTasks]
  );

  const completeTask = useCallback(
    (taskId: TaskId): boolean => {
      if (todayTasks.includes(taskId)) return false; // 已完成

      const taskDef = taskDefinitions.find((t) => t.id === taskId);
      if (!taskDef) return false;

      const newStored: StoredData = { ...stored };
      // 找到或创建今日记录
      let todayRec = newStored.checkinHistory.find((r) => r.date === today);
      if (!todayRec) {
        todayRec = { date: today, tasksCompleted: [], allDone: false };
        newStored.checkinHistory.push(todayRec);
      }
      todayRec.tasksCompleted = [...todayRec.tasksCompleted, taskId];

      // 检查是否全部完成
      if (todayRec.tasksCompleted.length >= taskDefinitions.length) {
        todayRec.allDone = true;
        // 额外奖励15积分（只加一次）
        if (!todayRec.allDone) {
          newStored.totalPoints += 15;
        }
      }

      // 加积分
      newStored.totalPoints += taskDef.reward;
      setStored(newStored);
      return true;
    },
    [stored, today, todayTasks]
  );

  const getTodayProgress = useCallback(() => {
    const done = todayTasks.length;
    const total = taskDefinitions.length;
    const percent = total > 0 ? Math.round((done / total) * 100) : 0;
    return { done, total, percent };
  }, [todayTasks]);

  const checkAllDone = useCallback((): boolean => {
    return todayTasks.length >= taskDefinitions.length;
  }, [todayTasks]);

  const redeem = useCallback(
    (itemId: string, cost: number): boolean => {
      if (stored.totalPoints < cost) return false;
      const newStored: StoredData = { ...stored };
      newStored.totalPoints -= cost;
      newStored.redemptions.push({
        id: `${Date.now()}`,
        itemId,
        date: today,
        cost,
      });
      setStored(newStored);
      return true;
    },
    [stored, today]
  );

  const getCheckinDates = useCallback((): string[] => {
    return stored.checkinHistory.filter((r) => r.tasksCompleted.length > 0).map((r) => r.date);
  }, [stored.checkinHistory]);

  const value: WorkbenchContextType = {
    totalPoints: stored.totalPoints,
    todayTasks,
    checkinHistory: stored.checkinHistory,
    streakDays,
    has7DayBadge,
    todayDate: today,
    redemptions: stored.redemptions,
    isTaskDone,
    completeTask,
    getTodayProgress,
    checkAllDone,
    redeem,
    getCheckinDates,
  };

  return <WorkbenchContext.Provider value={value}>{children}</WorkbenchContext.Provider>;
}

export function useWorkbench() {
  const ctx = useContext(WorkbenchContext);
  if (!ctx) throw new Error("useWorkbench must be used within WorkbenchProvider");
  return ctx;
}
