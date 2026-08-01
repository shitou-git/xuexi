import { useNavigate } from "react-router-dom";
import { BackButton, PageWrapper } from "@/components/PageWrapper";
import { useWorkbench } from "@/context/WorkbenchContext";

const chineseTasks = [
  { id: "morningReading", path: "/chinese/morning-reading", name: "每日晨读", icon: "🌅", desc: "古诗词 + 课文 + 组词，跟读模式", reward: 5 },
  { id: "textbookPreview", path: "/chinese/textbook-preview", name: "预习二上语文课本和同步字帖", icon: "📖", desc: "生字笔顺讲解，同步字帖练字", reward: 5 },
  { id: "memorizeContent", path: "/chinese/memorize", name: "二年级上册必背课本内容", icon: "🏆", desc: "日积月累，背诵闯关模式", reward: 5 },
  { id: "dictation", path: "/chinese/dictation", name: "听写二年级上册生字", icon: "🔊", desc: "语音播放生字，支持重复听", reward: 5 },
  { id: "eveningReading", path: "/chinese/evening-reading", name: "晚上晚读半小时", icon: "🌙", desc: "30分钟计时阅读", reward: 5 },
  { id: "pictureWriting", path: "/chinese/picture-writing", name: "看图写话练习", icon: "✏️", desc: "看图写话，附带范文参考", reward: 5 },
  { id: "readingComprehension", path: "/chinese/reading-comprehension", name: "阅读理解专项", icon: "📝", desc: "短文阅读，选择题练习", reward: 5 },
];

export default function ChinesePage() {
  const navigate = useNavigate();
  const { isTaskDone } = useWorkbench();

  return (
    <PageWrapper title="📖 语文专区">
      <div className="mb-4">
        <BackButton />
      </div>
      <div className="bg-gradient-to-r from-blue-500 to-cyan-400 rounded-2xl p-5 text-white mb-6">
        <h2 className="text-lg font-bold">光之语文训练场</h2>
        <p className="text-white/80 text-sm mt-1">二年级上册预习，打好语文基础，打败懒惰小怪兽！</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {chineseTasks.map((task) => {
          const done = isTaskDone(task.id as any);
          return (
            <div
              key={task.id}
              className={`bg-card rounded-2xl p-4 shadow-md border-2 ${done ? "border-green-400" : "border-transparent"} hover:shadow-lg transition-all`}
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="bg-gradient-to-br from-blue-500 to-cyan-400 w-12 h-12 rounded-xl flex items-center justify-center text-2xl">
                  {task.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-sm md:text-base">{task.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{task.desc}</p>
                </div>
                {done && <span className="text-green-500 text-xl">✓</span>}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs bg-accent text-accent-foreground px-2 py-1 rounded-full">奖励 +{task.reward}⚡</span>
                <button
                  onClick={() => navigate(task.path)}
                  className="bg-primary text-primary-foreground px-4 py-1.5 rounded-lg text-sm font-medium hover:opacity-90 active:scale-95 transition-all"
                >
                  进入练习
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </PageWrapper>
  );
}
