// === 二年级上册生字数据 ===
// 每组8-10个生字，配合听写语音播放使用

export interface DictationChar {
  char: string;
  pinyin: string;
  words: string[]; // 组词
}

export const dictationGroups: DictationChar[][] = [
  // 第一组 - 二上识字1-2课
  [
    { char: "两", pinyin: "liǎng", words: ["两个", "两样"] },
    { char: "宽", pinyin: "kuān", words: ["宽广", "宽大"] },
    { char: "顶", pinyin: "dǐng", words: ["山顶", "头顶"] },
    { char: "肚", pinyin: "dù", words: ["肚子", "肚皮"] },
    { char: "皮", pinyin: "pí", words: ["皮毛", "书皮"] },
    { char: "孩", pinyin: "hái", words: ["孩子", "小孩"] },
    { char: "跳", pinyin: "tiào", words: ["跳高", "跳跃"] },
    { char: "变", pinyin: "biàn", words: ["变化", "变成"] },
  ],
  // 第二组 - 二上课文
  [
    { char: "极", pinyin: "jí", words: ["极小", "极好"] },
    { char: "片", pinyin: "piàn", words: ["一片", "相片"] },
    { char: "傍", pinyin: "bàng", words: ["傍晚", "傍身"] },
    { char: "海", pinyin: "hǎi", words: ["大海", "海边"] },
    { char: "洋", pinyin: "yáng", words: ["海洋", "大洋"] },
    { char: "作", pinyin: "zuò", words: ["作业", "工作"] },
    { char: "给", pinyin: "gěi", words: ["给你", "送给"] },
    { char: "带", pinyin: "dài", words: ["带来", "带领"] },
  ],
  // 第三组
  [
    { char: "如", pinyin: "rú", words: ["如果", "比如"] },
    { char: "脚", pinyin: "jiǎo", words: ["双脚", "脚下"] },
    { char: "更", pinyin: "gèng", words: ["更好", "更加"] },
    { char: "知", pinyin: "zhī", words: ["知识", "知道"] },
    { char: "识", pinyin: "shí", words: ["认识", "识别"] },
    { char: "法", pinyin: "fǎ", words: ["办法", "方法"] },
    { char: "许", pinyin: "xǔ", words: ["许愿", "许多"] },
    { char: "别", pinyin: "bié", words: ["别人", "分别"] },
  ],
  // 第四组
  [
    { char: "园", pinyin: "yuán", words: ["花园", "公园"] },
    { char: "桥", pinyin: "qiáo", words: ["小桥", "过桥"] },
    { char: "群", pinyin: "qún", words: ["一群", "羊群"] },
    { char: "队", pinyin: "duì", words: ["队伍", "排队"] },
    { char: "旗", pinyin: "qí", words: ["国旗", "红旗"] },
    { char: "铜", pinyin: "tóng", words: ["铜号", "铜钱"] },
    { char: "领", pinyin: "lǐng", words: ["带领", "领子"] },
    { char: "巾", pinyin: "jīn", words: ["毛巾", "红领巾"] },
  ],
];

// === 古诗词数据 ===
export interface Poem {
  title: string;
  author: string;
  content: string[];
}

export const poems: Poem[] = [
  {
    title: "梅花",
    author: "宋·王安石",
    content: ["墙角数枝梅，", "凌寒独自开。", "遥知不是雪，", "为有暗香来。"],
  },
  {
    title: "小儿垂钓",
    author: "唐·胡令能",
    content: ["蓬头稚子学垂纶，", "侧坐莓苔草映身。", "路人借问遥招手，", "怕得鱼惊不应人。"],
  },
  {
    title: "登鹳雀楼",
    author: "唐·王之涣",
    content: ["白日依山尽，", "黄河入海流。", "欲穷千里目，", "更上一层楼。"],
  },
  {
    title: "望庐山瀑布",
    author: "唐·李白",
    content: ["日照香炉生紫烟，", "遥看瀑布挂前川。", "飞流直下三千尺，", "疑是银河落九天。"],
  },
  {
    title: "江雪",
    author: "唐·柳宗元",
    content: ["千山鸟飞绝，", "万径人踪灭。", "孤舟蓑笠翁，", "独钓寒江雪。"],
  },
];

// === 课文片段 ===
export interface TextExcerpt {
  title: string;
  content: string;
  words: string[];
}

export const textExcerpts: TextExcerpt[] = [
  {
    title: "小蝌蚪找妈妈（节选）",
    content: "池塘里有一群小蝌蚪，大大的脑袋，黑灰色的身子，甩着长长的尾巴，快活地游来游去。",
    words: ["池塘", "脑袋", "身子", "尾巴", "快活"],
  },
  {
    title: "我是什么（节选）",
    content: "我会变。太阳一晒，我就变成汽。升到天空，我又变成无数极小的点儿，连成一片，在空中飘浮。",
    words: ["变成", "太阳", "天空", "飘浮", "极小"],
  },
  {
    title: "植物妈妈有办法（节选）",
    content: "孩子如果已经长大，就得告别妈妈，四海为家。牛马有脚，鸟有翅膀，植物要旅行靠的啥办法？",
    words: ["告别", "四海为家", "翅膀", "旅行", "办法"],
  },
];

// === 必背内容（日积月累） ===
export interface MemorizeContent {
  category: string;
  title: string;
  lines: string[];
}

export const memorizeContents: MemorizeContent[] = [
  {
    category: "日积月累",
    title: "古诗二首",
    lines: ["梅花（王安石）", "小儿垂钓（胡令能）"],
  },
  {
    category: "日积月累",
    title: "成语",
    lines: ["管中窥豹", "一叶障目", "坐井观天", "画蛇添足", "亡羊补牢", "南辕北辙"],
  },
  {
    category: "日积月累",
    title: "名言警句",
    lines: ["有志者事竟成。", "志当存高远。", "有志不在年高。"],
  },
  {
    category: "要求背诵",
    title: "植物妈妈有办法（全文）",
    lines: [
      "孩子如果已经长大，就得告别妈妈，四海为家。",
      "牛马有脚，鸟有翅膀，植物要旅行靠的啥办法？",
      "蒲公英妈妈准备了降落伞，把它送给自己的娃娃。",
      "只要有风轻轻吹过，孩子们就乘着风纷纷出发。",
      "苍耳妈妈有个好办法，她给孩子穿上带刺的铠甲。",
      "只要挂住动物的皮毛，孩子们就能去田野、山洼。",
      "豌豆妈妈更有办法，她让豆荚晒在太阳底下。",
      "啪的一声，豆荚炸开，孩子们就蹦着跳着离开妈妈。",
    ],
  },
];

// === 笔顺数据（生字笔画顺序） ===
export interface StrokeOrder {
  char: string;
  pinyin: string;
  strokes: string[]; // 笔顺描述
  words: string[];
}

export const strokeOrders: StrokeOrder[] = [
  {
    char: "两",
    pinyin: "liǎng",
    strokes: ["横", "竖", "横折", "竖", "横", "横", "横"],
    words: ["两个", "两样"],
  },
  {
    char: "宽",
    pinyin: "kuān",
    strokes: ["点", "点", "横", "竖", "竖", "横", "竖", "竖", "横折", "横"],
    words: ["宽广", "宽大"],
  },
  {
    char: "顶",
    pinyin: "dǐng",
    strokes: ["横", "竖钩", "撇", "横", "撇", "点", "竖", "横折"],
    words: ["山顶", "头顶"],
  },
  {
    char: "跳",
    pinyin: "tiào",
    strokes: ["竖", "横折", "横", "竖", "横", "竖", "提", "撇", "点", "横", "竖弯钩", "撇", "竖弯钩"],
    words: ["跳高", "跳跃"],
  },
  {
    char: "孩",
    pinyin: "hái",
    strokes: ["横撇", "竖钩", "提", "点", "横", "撇折", "撇", "竖弯钩", "撇", "点"],
    words: ["孩子", "小孩"],
  },
  {
    char: "海",
    pinyin: "hǎi",
    strokes: ["点", "点", "提", "撇", "横竖", "横折", "横", "竖", "横折", "横"],
    words: ["大海", "海边"],
  },
  {
    char: "桥",
    pinyin: "qiáo",
    strokes: ["横", "竖", "撇", "点", "撇", "横", "撇", "捺", "撇", "竖"],
    words: ["小桥", "过桥"],
  },
  {
    char: "园",
    pinyin: "yuán",
    strokes: ["竖", "横折", "横", "横", "撇", "竖弯", "横", "横折", "横"],
    words: ["花园", "公园"],
  },
];

// === 阅读理解短文 ===
export interface ReadingPassage {
  title: string;
  passage: string;
  questions: {
    question: string;
    options: string[];
    answer: number;
    explanation: string;
  }[];
}

export const readingPassages: ReadingPassage[] = [
  {
    title: "小刺猬",
    passage: "小刺猬全身长满了刺。遇到危险的时候，它就缩成一团，像一个带刺的小球。敌人来了，也碰不到它的肉。小刺猬白天睡觉，晚上出来找东西吃。它喜欢吃果子和小虫子。冬天到了，小刺猬要冬眠，它早早就找好了洞，准备睡一个长长的觉。",
    questions: [
      {
        question: "小刺猬遇到危险时会怎样？",
        options: ["跑得很快", "缩成一团像个球", "用刺扎敌人", "钻进洞里"],
        answer: 1,
        explanation: "短文说'遇到危险的时候，它就缩成一团，像一个带刺的小球'，所以选缩成一团。",
      },
      {
        question: "小刺猬什么时候出来找东西吃？",
        options: ["白天", "晚上", "早上", "中午"],
        answer: 1,
        explanation: "短文说'小刺猬白天睡觉，晚上出来找东西吃'，所以选晚上。",
      },
      {
        question: "小刺猬冬天要做什么？",
        options: ["找果子", "冬眠", "搬家", "玩耍"],
        answer: 1,
        explanation: "短文说'冬天到了，小刺猬要冬眠'，所以选冬眠。",
      },
    ],
  },
  {
    title: "秋天的颜色",
    passage: "秋天来了，小草变黄了，树叶也变黄了。一阵风吹来，树叶飘落下来，像一只只黄色的蝴蝶在飞舞。果园里，苹果红了，梨子黄了。田野里，稻子成熟了，金灿灿的，像铺了一地金子。秋天真美呀！",
    questions: [
      {
        question: "秋天树叶飘落像什么？",
        options: ["小鸟", "蝴蝶", "蜜蜂", "蜻蜓"],
        answer: 1,
        explanation: "短文说'树叶飘落下来，像一只只黄色的蝴蝶在飞舞'。",
      },
      {
        question: "田野里的稻子是什么颜色的？",
        options: ["绿色", "红色", "金黄色", "白色"],
        answer: 2,
        explanation: "短文说'稻子成熟了，金灿灿的'，金灿灿就是金黄色。",
      },
      {
        question: "苹果是什么颜色的？",
        options: ["红色", "黄色", "绿色", "蓝色"],
        answer: 0,
        explanation: "短文说'苹果红了'，所以选红色。",
      },
    ],
  },
];

// === 看图写话 ===
export interface PictureWriting {
  title: string;
  description: string; // 图画描述
  hints: string[]; // 提示词
  sampleAnswer: string; // 范文参考
}

export const pictureWritings: PictureWriting[] = [
  {
    title: "春天来了",
    description: "春天来了，小草从地里钻出来了，树上长出了新叶，小鸟在枝头唱歌，小朋友们到公园里放风筝。",
    hints: ["什么时候？", "在哪里？", "看到了什么？", "小朋友在做什么？"],
    sampleAnswer: "春天来了，公园里的草绿了，树上也长出了新叶子。小鸟在枝头快乐地唱歌。几个小朋友来到公园放风筝，他们玩得真开心啊！",
  },
  {
    title: "帮妈妈做事",
    description: "小红放学回家，看到妈妈在做饭。小红放下书包，走进厨房帮妈妈洗菜。妈妈笑着说小红长大了。",
    hints: ["谁？什么时间？", "在做什么？", "小红做了什么？", "结果怎样？"],
    sampleAnswer: "放学后，小红回到家，看到妈妈正在厨房做饭。小红赶紧放下书包，帮妈妈洗菜。妈妈笑着说：'小红真懂事，长大了！'小红听了心里美滋滋的。",
  },
  {
    title: "下雨了",
    description: "放学的时候下起了大雨。小明没有带伞。老师把自己的伞给了小明，小明感谢老师。",
    hints: ["什么时候？", "发生了什么？", "谁帮助了谁？", "结果怎样？"],
    sampleAnswer: "放学的时候，天上突然下起了大雨。小明没有带伞，急得直跺脚。老师看见了，把自己的伞递给小明说：'快回家吧！'小明感动地说：'谢谢老师！'",
  },
];

// === 晚读文本 ===
export interface EveningReading {
  title: string;
  content: string;
}

export const eveningReadings: EveningReading[] = [
  {
    title: "小蚂蚁搬家",
    content: "小蚂蚁们排着长长的队伍，扛着食物往前走。它们不怕累，一个跟着一个，整整齐齐。原来，天要下雨了，小蚂蚁要把家搬到高处去。小小的蚂蚁都知道提前准备，我们也要向它们学习呀！",
  },
  {
    title: "月亮船",
    content: "天黑了，月亮出来了。弯弯的月亮像一只小船，在天上慢慢地飘。星星们围在月亮旁边，一闪一闪地发光。小星星说：'月亮姐姐，你的船要去哪里？'月亮笑着说：'我要去看看小朋友们是不是都睡了。'",
  },
  {
    title: "勇敢的小溪",
    content: "一条小溪从山上流下来，它要去大海。路上遇到了大石头，小溪不怕，绕过石头继续流。遇到了大坑，小溪填满它再往前流。小溪跑呀跑，终于看到了大海。大海说：'你真勇敢，欢迎你来！'",
  },
];

// === 应用题 ===
export interface WordProblem {
  question: string;
  answer: number;
  hint: string;
}

export const wordProblems: WordProblem[] = [
  {
    question: "小明有25颗糖，小红比小明多10颗，小红有多少颗糖？",
    answer: 35,
    hint: "用加法：25 + 10 = ?",
  },
  {
    question: "教室里有45本书，借走了20本，还剩多少本？",
    answer: 25,
    hint: "用减法：45 - 20 = ?",
  },
  {
    question: "每盒有6支铅笔，3盒一共有多少支铅笔？",
    answer: 18,
    hint: "用乘法：6 × 3 = ?",
  },
  {
    question: "妈妈买了24个鸡蛋，每盘放6个，需要几个盘子？",
    answer: 4,
    hint: "用除法：24 ÷ 6 = ?",
  },
  {
    question: "树上原来有38只鸟，飞走了15只，又飞来了12只，现在树上有多少只鸟？",
    answer: 35,
    hint: "先减后加：38 - 15 + 12 = ?",
  },
  {
    question: "小红每天写8个大字，5天一共写多少个大字？",
    answer: 40,
    hint: "用乘法：8 × 5 = ?",
  },
];

// === 乘法口诀 ===
export interface MultiplicationItem {
  expression: string;
  answer: number;
}

export const multiplicationTables: MultiplicationItem[] = [
  { expression: "2 × 3", answer: 6 },
  { expression: "2 × 5", answer: 10 },
  { expression: "3 × 4", answer: 12 },
  { expression: "3 × 6", answer: 18 },
  { expression: "4 × 2", answer: 8 },
  { expression: "4 × 5", answer: 20 },
  { expression: "5 × 3", answer: 15 },
  { expression: "5 × 6", answer: 30 },
  { expression: "6 × 2", answer: 12 },
  { expression: "6 × 4", answer: 24 },
  { expression: "2 × 4", answer: 8 },
  { expression: "3 × 3", answer: 9 },
];

// === 英语跟读短句 ===
export interface EnglishSentence {
  english: string;
  chinese: string;
}

export const englishSentences: EnglishSentence[] = [
  { english: "Good morning!", chinese: "早上好！" },
  { english: "How are you?", chinese: "你好吗？" },
  { english: "I am fine, thank you.", chinese: "我很好，谢谢你。" },
  { english: "What is your name?", chinese: "你叫什么名字？" },
  { english: "My name is Tom.", chinese: "我的名字叫汤姆。" },
  { english: "Nice to meet you.", chinese: "很高兴见到你。" },
  { english: "I like apples.", chinese: "我喜欢苹果。" },
  { english: "Can you help me?", chinese: "你能帮我吗？" },
  { english: "Let us play together.", chinese: "我们一起玩吧。" },
  { english: "I love my family.", chinese: "我爱我的家人。" },
];

// === 商店兑换物品 ===
export interface ShopItem {
  id: string;
  name: string;
  icon: string;
  cost: number;
  category: "snack" | "toy" | "anime";
  description: string;
}

export const shopItems: ShopItem[] = [
  { id: "snack1", name: "小零食一份", icon: "🍪", cost: 25, category: "snack", description: "妈妈陪你选一份喜欢的小零食！" },
  { id: "toy1", name: "小玩具一件", icon: "🪀", cost: 60, category: "toy", description: "可以挑一个奥特曼小玩具哦！" },
  { id: "anime1", name: "动画片30分钟", icon: "📺", cost: 35, category: "anime", description: "看30分钟喜欢的动画片！" },
];

// === 益智小游戏数据 ===
export interface FindDifference {
  title: string;
  pairs: { left: string; right: string; differences: number }[];
}

export const logicPuzzles: { question: string; options: string[]; answer: number }[] = [
  {
    question: "找出不同类的一个：苹果、香蕉、胡萝卜、橘子",
    options: ["苹果", "香蕉", "胡萝卜", "橘子"],
    answer: 2,
  },
  {
    question: "找出不同类的一个：猫、狗、鱼、老虎",
    options: ["猫", "狗", "鱼", "老虎"],
    answer: 2,
  },
  {
    question: "找出不同类的一个：铅笔、橡皮、书包、苹果",
    options: ["铅笔", "橡皮", "书包", "苹果"],
    answer: 3,
  },
  {
    question: "1, 3, 5, 7, ?, 接下来是什么数？",
    options: ["8", "9", "10", "11"],
    answer: 1,
  },
  {
    question: "2, 4, 6, 8, ?, 接下来是什么数？",
    options: ["9", "10", "11", "12"],
    answer: 1,
  },
];
