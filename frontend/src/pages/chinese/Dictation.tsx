import { useState, useRef, useEffect } from "react";
import { BackButton, PageWrapper } from "@/components/PageWrapper";
import { useWorkbench } from "@/context/WorkbenchContext";
import { dictationGroups } from "@/data/curriculum";
import { toast } from "sonner";

export default function Dictation() {
  const { isTaskDone, completeTask } = useWorkbench();
  const done = isTaskDone("dictation");
  const [groupIdx, setGroupIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentCharIdx, setCurrentCharIdx] = useState(-1); // -1 = 未开始
  const [showAnswers, setShowAnswers] = useState(false);
  const timerRef = useRef<number | null>(null);

  const group = dictationGroups[groupIdx];

  const speak = (text: string, opts?: { rate?: number; onend?: () => void }) => {
    if (!("speechSynthesis" in window)) {
      toast.error("你的浏览器不支持语音功能");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "zh-CN";
    utter.rate = opts?.rate || 0.75;
    if (opts?.onend) utter.onend = opts.onend;
    window.speechSynthesis.speak(utter);
  };

  const startDictation = () => {
    setIsPlaying(true);
    setShowAnswers(false);
    setCurrentCharIdx(0);
    playChar(0);
  };

  const playChar = (idx: number) => {
    if (idx >= group.length) {
      setIsPlaying(false);
      setCurrentCharIdx(-1);
      toast.success("听写结束！请对照答案检查哦！");
      return;
    }
    setCurrentCharIdx(idx);
    const charItem = group[idx];
    const hintText = `${charItem.pinyin}，${charItem.char}，${charItem.words[0]}的${charItem.char}`;
    speak(hintText, {
      onend: () => {
        // 报完一个字后等待5秒（书写停顿时间）
        timerRef.current = window.setTimeout(() => {
          playChar(idx + 1);
        }, 5000);
      },
    });
  };

  const replayCurrent = () => {
    if (currentCharIdx >= 0 && currentCharIdx < group.length) {
      const charItem = group[currentCharIdx];
      speak(`${charItem.pinyin}，${charItem.char}，${charItem.words[0]}的${charItem.char}`);
    }
  };

  const stopDictation = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    setCurrentCharIdx(-1);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      window.speechSynthesis.cancel();
    };
  }, []);

  const changeGroup = (newIdx: number) => {
    stopDictation();
    setGroupIdx(newIdx);
    setShowAnswers(false);
  };

  return (
    <PageWrapper>
      <div className="flex items-center justify-between mb-4">
        <BackButton />
        {done && <span className="bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-sm font-medium">✓ 已完成</span>}
      </div>

      <div className="bg-gradient-to-r from-red-500 to-orange-400 rounded-2xl p-5 text-white mb-6">
        <h1 className="text-xl font-bold flex items-center gap-2">🔊 听写二年级上册生字</h1>
        <p className="text-white/80 text-sm mt-1">语音播放生字，报字后留出书写时间，支持重复播放</p>
      </div>

      {/* 组选择 */}
      <div className="flex flex-wrap gap-2 mb-4">
        {dictationGroups.map((_, i) => (
          <button
            key={i}
            onClick={() => changeGroup(i)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              groupIdx === i ? "bg-primary text-primary-foreground" : "bg-card"
            }`}
          >
            第{i + 1}组
          </button>
        ))}
      </div>

      <div className="bg-card rounded-2xl p-6 shadow-md mb-4">
        {/* 当前播放状态 */}
        <div className="text-center mb-6">
          {isPlaying ? (
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 border-2 border-red-200">
              <p className="text-sm text-muted-foreground mb-2">正在播放第 {currentCharIdx + 1} 个生字...</p>
              <p className="text-6xl font-bold text-red-500 my-3">{currentCharIdx >= 0 ? group[currentCharIdx].pinyin : ""}</p>
              <p className="text-sm text-muted-foreground">请仔细听，然后在纸上写下来</p>
              <div className="flex justify-center gap-3 mt-4">
                <button
                  onClick={replayCurrent}
                  className="bg-primary text-primary-foreground px-6 py-2 rounded-xl text-sm font-medium light-glow"
                >
                  🔊 重新播放当前字
                </button>
                <button
                  onClick={stopDictation}
                  className="bg-destructive text-destructive-foreground px-4 py-2 rounded-xl text-sm font-medium"
                >
                  停止
                </button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">报字后留5秒书写时间，然后自动播下一个</p>
            </div>
          ) : (
            <div className="py-8">
              <div className="text-6xl mb-3 float-anim">👂</div>
              <p className="text-muted-foreground mb-4">准备好了吗？点击开始，认真听写！</p>
              <button
                onClick={startDictation}
                className="bg-primary text-primary-foreground px-8 py-3 rounded-xl text-base font-bold light-glow active:scale-95 transition-all"
              >
                🎤 开始听写
              </button>
            </div>
          )}
        </div>

        {/* 答案显示 */}
        <div className="border-t pt-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-sm">📝 生字参考答案</h3>
            <button
              onClick={() => setShowAnswers(!showAnswers)}
              className="bg-accent text-accent-foreground px-4 py-1.5 rounded-lg text-xs"
            >
              {showAnswers ? "隐藏答案" : "查看答案"}
            </button>
          </div>
          {showAnswers ? (
            <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
              {group.map((item, i) => (
                <div key={i} className="text-center bg-blue-50/50 rounded-lg p-2">
                  <p className="text-2xl font-bold text-primary">{item.char}</p>
                  <p className="text-xs text-muted-foreground">{item.pinyin}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground text-center py-4">听写完成后点击"查看答案"核对</p>
          )}
        </div>
      </div>

      <button
        onClick={() => {
          if (!done) {
            completeTask("dictation");
            toast.success("听写完成！光之能量 +5⚡ 字字都是光之印记！");
          }
        }}
        disabled={done}
        className={`w-full py-3 rounded-xl font-bold text-base transition-all ${
          done ? "bg-green-100 text-green-700" : "bg-primary text-primary-foreground hover:opacity-90 active:scale-95"
        }`}
      >
        {done ? "✓ 今日听写已完成" : "完成听写打卡 +5⚡"}
      </button>
    </PageWrapper>
  );
}
