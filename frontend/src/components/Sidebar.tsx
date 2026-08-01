import { NavLink } from "react-router-dom";
import { useWorkbench } from "@/context/WorkbenchContext";
import { useState } from "react";

const navItems = [
  { path: "/", label: "每日打卡", icon: "📋", short: "打卡" },
  { path: "/chinese", label: "语文专区", icon: "📖", short: "语文" },
  { path: "/math", label: "数学专区", icon: "🧮", short: "数学" },
  { path: "/english", label: "英语专区", icon: "🌍", short: "英语" },
  { path: "/games", label: "益智游戏", icon: "🎮", short: "游戏" },
  { path: "/sport", label: "运动锻炼", icon: "🏃", short: "运动" },
  { path: "/shop", label: "积分商店", icon: "🛒", short: "商店" },
];

export function Sidebar() {
  const { totalPoints, getTodayProgress, streakDays, has7DayBadge } = useWorkbench();
  const progress = getTodayProgress();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* === 桌面端固定侧边栏 === */}
      <aside className="hidden md:flex fixed left-0 top-0 bottom-0 w-64 bg-sidebar flex-col z-50 shadow-xl">
        <div className="p-5 text-center border-b border-sidebar-border">
          <div className="text-5xl mb-2 float-anim">⚔️</div>
          <h1 className="text-white font-bold text-lg leading-tight">
            光之战士
          </h1>
          <p className="text-sidebar-foreground/70 text-xs mt-1">学习工作台</p>
        </div>

        {/* 状态面板 */}
        <div className="px-4 py-3 space-y-2">
          <div className="bg-sidebar-accent rounded-xl p-3">
            <div className="flex items-center gap-2 text-sidebar-accent-foreground">
              <span className="text-xl">⚡</span>
              <span className="text-sm font-medium">光之积分</span>
            </div>
            <p className="text-2xl font-bold text-sidebar-accent-foreground mt-1">
              {totalPoints}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-sidebar-accent/60 rounded-lg p-2 text-center">
              <p className="text-xs text-sidebar-accent-foreground/80">今日进度</p>
              <p className="text-sm font-bold text-sidebar-accent-foreground">
                {progress.done}/{progress.total}
              </p>
            </div>
            <div className="bg-sidebar-accent/60 rounded-lg p-2 text-center">
              <p className="text-xs text-sidebar-accent-foreground/80">连续打卡</p>
              <p className="text-sm font-bold text-sidebar-accent-foreground">
                {streakDays}天 {has7DayBadge && "🏅"}
              </p>
            </div>
          </div>
        </div>

        {/* 进度条 */}
        <div className="px-4 pb-2">
          <div className="h-2 bg-sidebar-accent/40 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-400 to-cyan-300 rounded-full transition-all duration-500"
              style={{ width: `${progress.percent}%` }}
            />
          </div>
          <p className="text-xs text-sidebar-foreground/60 mt-1 text-center">
            今日完成 {progress.percent}%
          </p>
        </div>

        {/* 导航菜单 */}
        <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-1 no-scrollbar">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground light-glow"
                    : "text-sidebar-foreground hover:bg-sidebar-accent"
                }`
              }
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-3 text-center border-t border-sidebar-border">
          <p className="text-xs text-sidebar-foreground/50">
            光之力量，永不熄灭 ✨
          </p>
        </div>
      </aside>

      {/* === 手机端顶栏 === */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-50 bg-sidebar px-4 py-3 flex items-center justify-between shadow-lg">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-white text-2xl"
          aria-label="菜单"
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
        <div className="flex items-center gap-2">
          <span className="text-2xl">⚔️</span>
          <span className="text-white font-bold text-sm">光之战士</span>
        </div>
        <div className="flex items-center gap-1 bg-sidebar-accent px-2 py-1 rounded-lg">
          <span className="text-sm">⚡</span>
          <span className="text-white font-bold text-sm">{totalPoints}</span>
        </div>
      </header>

      {/* === 手机端下拉菜单 === */}
      {mobileOpen && (
        <div className="md:hidden fixed top-14 left-0 right-0 z-40 bg-sidebar shadow-xl">
          <div className="px-3 py-2 space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-sidebar-primary text-sidebar-primary-foreground"
                      : "text-sidebar-foreground hover:bg-sidebar-accent"
                  }`
                }
              >
                <span className="text-xl">{item.icon}</span>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
