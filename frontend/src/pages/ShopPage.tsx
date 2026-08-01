import { useState } from "react";
import { BackButton, PageWrapper } from "@/components/PageWrapper";
import { useWorkbench } from "@/context/WorkbenchContext";
import { shopItems, type ShopItem } from "@/data/curriculum";
import { toast } from "sonner";
import { VictoryModal } from "@/components/VictoryModal";

export default function ShopPage() {
  const { totalPoints, redeem, redemptions, streakDays, has7DayBadge, getCheckinDates } = useWorkbench();
  const [showConfirm, setShowConfirm] = useState<ShopItem | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const checkinDates = getCheckinDates();
  // 简单的打卡日历：显示最近30天
  const today = new Date();
  const calendarDays: { date: string; checked: boolean }[] = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().slice(0, 10);
    calendarDays.push({ date: dateStr, checked: checkinDates.includes(dateStr) });
  }

  return (
    <PageWrapper>
      <div className="mb-4">
        <BackButton />
      </div>

      <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-2xl p-5 text-white mb-6">
        <h1 className="text-xl font-bold flex items-center gap-2">🛒 光之积分兑换商店</h1>
        <p className="text-white/80 text-sm mt-1">用光之积分兑换奖励，需要家长协助兑现哦！</p>
      </div>

      {/* 积分和勋章展示 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl p-5 text-white text-center">
          <p className="text-sm opacity-80">⚡ 光之总积分</p>
          <p className="text-4xl font-bold mt-2">{totalPoints}</p>
        </div>
        <div className="bg-gradient-to-br from-orange-400 to-red-400 rounded-2xl p-5 text-white text-center">
          <p className="text-sm opacity-80">🔥 连续打卡</p>
          <p className="text-4xl font-bold mt-2">{streakDays}天</p>
        </div>
        <div className={`rounded-2xl p-5 text-center ${has7DayBadge ? "bg-gradient-to-br from-yellow-400 to-orange-400 text-white" : "bg-muted text-muted-foreground"}`}>
          <p className="text-sm opacity-80">🏅 光之小勇士勋章</p>
          <p className="text-2xl font-bold mt-2">{has7DayBadge ? "已解锁！" : "未解锁"}</p>
          <p className="text-xs mt-1 opacity-70">连续打卡7天解锁</p>
        </div>
      </div>

      {/* 兑换物品 */}
      <h2 className="text-lg font-bold mb-4 flex items-center gap-2">🎁 可兑换奖励</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {shopItems.map((item) => {
          const canAfford = totalPoints >= item.cost;
          return (
            <div key={item.id} className="bg-card rounded-2xl p-5 shadow-md text-center hover:shadow-lg transition-all">
              <div className="text-5xl mb-3">{item.icon}</div>
              <h3 className="font-bold text-base mb-1">{item.name}</h3>
              <p className="text-xs text-muted-foreground mb-3 min-h-[2.5rem]">{item.description}</p>
              <div className="bg-accent/50 rounded-xl py-2 px-3 mb-3">
                <p className="text-lg font-bold text-warning">需要 {item.cost}⚡</p>
              </div>
              <button
                onClick={() => canAfford ? setShowConfirm(item) : toast.error("积分不够，继续努力完成任务！")}
                disabled={!canAfford}
                className={`w-full py-2.5 rounded-xl font-medium text-sm transition-all ${canAfford ? "bg-primary text-primary-foreground hover:opacity-90 active:scale-95" : "bg-muted text-muted-foreground cursor-not-allowed"}`}
              >
                {canAfford ? "兑换" : "积分不足"}
              </button>
            </div>
          );
        })}
      </div>

      {/* 打卡日历 */}
      <h2 className="text-lg font-bold mb-4 flex items-center gap-2">📅 打卡日历</h2>
      <div className="bg-card rounded-2xl p-5 shadow-md mb-6">
        <div className="grid grid-cols-7 md:grid-cols-10 gap-2">
          {calendarDays.map((day, i) => (
            <div
              key={i}
              className={`aspect-square rounded-lg flex items-center justify-center text-xs font-medium ${
                day.checked
                  ? "bg-gradient-to-br from-green-400 to-teal-400 text-white"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {day.checked ? "✓" : ""}
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground mt-3 text-center">最近30天打卡记录（绿色为已打卡）</p>
      </div>

      {/* 兑换记录 */}
      {redemptions.length > 0 && (
        <>
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">📜 兑换记录</h2>
          <div className="bg-card rounded-2xl p-5 shadow-md">
            <div className="space-y-2">
              {redemptions.slice().reverse().map((r) => {
                const item = shopItems.find((i) => i.id === r.itemId);
                return (
                  <div key={r.id} className="flex items-center gap-3 bg-accent/30 rounded-lg p-3">
                    <span className="text-2xl">{item?.icon || "🎁"}</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{item?.name || "未知"}</p>
                      <p className="text-xs text-muted-foreground">{r.date}</p>
                    </div>
                    <span className="text-sm font-bold text-destructive">-{r.cost}⚡</span>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

      {/* 兑换确认弹窗 */}
      {showConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={() => setShowConfirm(null)}>
          <div className="bg-card rounded-3xl p-6 max-w-sm w-full text-center shadow-2xl border-4 border-primary/30" onClick={(e) => e.stopPropagation()}>
            <div className="text-5xl mb-3">{showConfirm.icon}</div>
            <h2 className="text-lg font-bold mb-2">确认兑换？</h2>
            <p className="text-sm text-muted-foreground mb-4">{showConfirm.name}</p>
            <p className="text-2xl font-bold text-warning mb-1">需要 {showConfirm.cost}⚡</p>
            <p className="text-xs text-muted-foreground mb-5">兑换后请找家长兑现奖励</p>
            <div className="flex gap-3">
              <button onClick={() => setShowConfirm(null)} className="flex-1 bg-muted text-muted-foreground py-3 rounded-xl font-medium">取消</button>
              <button onClick={() => { const success = redeem(showConfirm.id, showConfirm.cost); if (success) { setShowConfirm(null); setShowSuccess(true); toast.success("兑换成功！找家长兑现奖励吧！"); } else { toast.error("积分不足！"); } }} className="flex-1 bg-primary text-primary-foreground py-3 rounded-xl font-bold">确认兑换</button>
            </div>
          </div>
        </div>
      )}

      <VictoryModal
        show={showSuccess}
        onClose={() => setShowSuccess(false)}
        title="兑换成功！"
        message="去找家长兑现你的奖励吧！光之战士说话算话！"
        points={0}
      />
    </PageWrapper>
  );
}
