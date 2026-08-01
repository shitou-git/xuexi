import { motion, AnimatePresence } from "framer-motion";

export function VictoryModal({
  show,
  onClose,
  title = "光之任务全部完成！",
  message = "你是真正的光之战士！收获光之能量！继续打败懒惰小怪兽！",
  points = 15,
}: {
  show: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
  points?: number;
}) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-card rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl border-4 border-primary/30"
            initial={{ scale: 0.5, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.5, y: 50 }}
            transition={{ type: "spring", duration: 0.6 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-7xl mb-4 victory-anim inline-block">🏆</div>
            <h2 className="text-xl font-bold text-primary mb-2">{title}</h2>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{message}</p>
            <div className="bg-accent/50 rounded-2xl py-3 px-4 mb-5">
              <p className="text-xs text-muted-foreground">额外奖励</p>
              <p className="text-2xl font-bold text-warning">+{points} ⚡</p>
            </div>
            <button
              onClick={onClose}
              className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-bold text-base hover:opacity-90 active:scale-95 transition-all"
            >
              继续光之冒险！
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
