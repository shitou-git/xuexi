import { useNavigate } from "react-router-dom";
import { BackButton, PageWrapper } from "@/components/PageWrapper";
import { useWorkbench } from "@/context/WorkbenchContext";

const mathTasks = [
  { id: "oralMath", path: "/math/oral", name: "口算小练习", icon: "➕", desc: "100以内加减法，每日15道", reward: 5 },
  { id: "multiplyDivide", path: "/math/multiply-divide", name: "乘除法练习", icon: "✖️", desc: "表内乘法口诀入门", reward: 5 },
  { id: "wordProblems", path: "/math/word-problems", name: "应用题练习", icon: "📋", desc: "生活化图文应用题", reward: 5 },
];

export default function MathPage() {
  const navigate = useNavigate();
  const { isTaskDone } = useWorkbench();

  return (
    <PageWrapper title="🧮 数学专区">
      <div className="mb-4">
        <BackButton />
      </div>
      <div className="bg-gradient-to-r from-green-500 to-teal-400 rounded-2xl p-5 text-white mb-6">
        <h2 className="text-lg font-bold">光之数学训练场</h2>
        <p className="text-white/80 text-sm mt-1">打败数字小怪兽，成为计算之王！</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mathTasks.map((task) => {
          const done = isTaskDone(task.id as any);
          return (
            <div key={task.id} className={`bg-card rounded-2xl p-4 shadow-md border-2 ${done ? "border-green-400" : "border-transparent"} hover:shadow-lg transition-all`}>
              <div className="flex items-start gap-3 mb-3">
                <div className="bg-gradient-to-br from-green-500 to-teal-400 w-12 h-12 rounded-xl flex items-center justify-center text-2xl">{task.icon}</div>
                <div className="flex-1">
                  <h3 className="font-bold text-sm md:text-base">{task.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{task.desc}</p>
                </div>
                {done && <span className="text-green-500 text-xl">✓</span>}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs bg-accent text-accent-foreground px-2 py-1 rounded-full">奖励 +{task.reward}⚡</span>
                <button onClick={() => navigate(task.path)} className="bg-primary text-primary-foreground px-4 py-1.5 rounded-lg text-sm font-medium hover:opacity-90 active:scale-95">进入练习</button>
              </div>
            </div>
          );
        })}
      </div>
    </PageWrapper>
  );
}
