/* 2032memo.com · AI 时代独立出版平台（百书级 + 多作者入驻数据引擎）
 * 扩展说明：新增书籍只需向 SITE_BOOKS 追加条目，新增入驻作者只需向 SITE_AUTHORS 追加条目。
 */

window.SITE_AGE_GROUPS = [
  {
    id: 'primary',
    label: '小学 6–10 岁',
    short: '6–10 岁',
    accent: '#0F766E',
    summary: '不背公式、不堆术语。从毛衣静电、海滩黄沙和屏幕日常词汇出发，帮孩子建立对科技世界的第一层直觉。'
  },
  {
    id: 'middle',
    label: '初中 11–14 岁',
    short: '11–14 岁',
    accent: '#1D4ED8',
    summary: '把物理、数学、代码与互联网串成清晰因果链：看懂芯片如何开关、数据包如何跨洋、软件如何调度世界。'
  },
  {
    id: 'high1',
    label: '高一 15–16 岁+',
    short: '15–16 岁+',
    accent: '#4338CA',
    summary: '直面 AI 大模型原理、量子物理极限与 2032 文明算账，培养独立推演未来十年的系统思维。'
  }
];

window.SITE_AUTHORS = [
  {
    id: 'john-lu',
    name: '约翰·陆谦和',
    enName: 'John Lu Qianhe',
    role: '平台创始作者 · 物理与 AI 科普',
    booksCount: 7,
    bio: '《从沙子到量子》五卷全书与《2032：SpaceX-AI 移交的 Grok 备忘录》作者，主张把最硬核的科学底层写给八岁孩子和八十岁老人。',
    verified: true
  },
  {
    id: 'open-educator',
    name: '首批科学教师 / 工程师席位',
    enName: 'Founding Contributors',
    role: '开放入驻 · 硬件 / 编程 / 数学 / 生命科学',
    booksCount: 0,
    bio: '面向一线工程师、中学理科教师与 AI 时代独立写作者开放。零平台审查卡脖子，支持电子书 + Lulu 全球按需直印。',
    verified: false
  }
];

window.SITE_BOOKS = [
  {
    id: 'vol1-switch',
    authorId: 'john-lu',
    author: '约翰·陆谦和',
    series: '从沙子到量子 · 卷一',
    title: '沉默的开关',
    subtitle: '电晶体管与比特',
    ages: ['primary', 'middle'],
    ageLabel: '8–14 岁',
    category: '硬件与物理',
    chapters: '序章 + 16 章',
    status: '新书首发',
    ebookPrice: '$4.99',
    printPrice: '$16.90',
    coverTheme: 'linear-gradient(155deg, #0D3B36 0%, #0F766E 62%, #134E4A 100%)',
    spineColor: '#0F766E',
    spineStep: '卷一 · 身体',
    pitch: '从冬天夜里脱毛衣炸开的一点蓝火开始，把一捧海滩黄沙变成 150 亿只石头开关。',
    highlights: ['电子的真面目', '沙子的七十二变', '光刻机与 3 纳米边界', '为什么机器放弃了十根手指'],
    sampleUrl: '#prologue-reader',
    ebookUrl: '',
    luluUrl: '',
    luluSpec: '平装 6×9 英寸 · Lulu 全球按需直印'
  },
  {
    id: 'vol2-code',
    authorId: 'john-lu',
    author: '约翰·陆谦和',
    series: '从沙子到量子 · 卷二',
    title: '教石头说人话',
    subtitle: '软件、代码与操作系统',
    ages: ['primary', 'middle'],
    ageLabel: '9–15 岁',
    category: '代码与逻辑',
    chapters: '16 章',
    status: '编辑推荐',
    ebookPrice: '$4.99',
    printPrice: '$16.90',
    coverTheme: 'linear-gradient(155deg, #0C3A4D 0%, #0E7490 60%, #155E75 100%)',
    spineColor: '#0E7490',
    spineStep: '卷二 · 语言',
    pitch: '从 1947 年那只烤焦的飞蛾，到装下十亿张订单的巨型图书馆，看人类如何驯服沉默的硬件。',
    highlights: ['穿孔卡片上的织布机', '1947 年那只烤焦的飞蛾', '大堂的微笑，后厨的刀', '当人不再亲手敲分号'],
    sampleUrl: '#prologue-reader',
    ebookUrl: '',
    luluUrl: '',
    luluSpec: '平装 6×9 英寸 · Lulu 全球按需直印'
  },
  {
    id: 'vol3-fiber',
    authorId: 'john-lu',
    author: '约翰·陆谦和',
    series: '从沙子到量子 · 卷三',
    title: '海底的光丝',
    subtitle: '网络、协议与服务器',
    ages: ['middle', 'high1'],
    ageLabel: '11–16 岁',
    category: '网络与架构',
    chapters: '16 章',
    status: '全稿完成',
    ebookPrice: '$4.99',
    printPrice: '$17.90',
    coverTheme: 'linear-gradient(155deg, #102A63 0%, #1D4ED8 62%, #1E3A8A 100%)',
    spineColor: '#1D4ED8',
    spineStep: '卷三 · 神经',
    pitch: '把一封信撕成一千块寄出去，穿过太平洋底一根头发丝粗细的玻璃线，零点一秒送达地球另一端。',
    highlights: ['把信撕成一千块寄出去', '全人类的巨型电话黄页', '握手三次才肯说话的礼貌鬼', '太平洋底那根头发丝'],
    sampleUrl: '#prologue-reader',
    ebookUrl: '',
    luluUrl: '',
    luluSpec: '平装 6×9 英寸 · Lulu 全球按需直印'
  },
  {
    id: 'vol4-ai',
    authorId: 'john-lu',
    author: '约翰·陆谦和',
    series: '从沙子到量子 · 卷四',
    title: '硅里的回声',
    subtitle: 'AI 与大模型',
    ages: ['middle', 'high1'],
    ageLabel: '12–16 岁+',
    category: '人工智能',
    chapters: '15 章',
    status: '热门主打',
    ebookPrice: '$4.99',
    printPrice: '$17.90',
    coverTheme: 'linear-gradient(155deg, #1E1B4B 0%, #4338CA 60%, #312E81 100%)',
    spineColor: '#4338CA',
    spineStep: '卷四 · 思维',
    pitch: '画游戏显卡的人怎么统治了世界？只靠猜下一个字，机器究竟如何猜出了惊人的智慧与幻觉？',
    highlights: ['画游戏显卡的人怎么统治了世界', '把词切成乐高小块', '只靠猜下一个字怎么猜出了智慧', '让模型学会打草稿'],
    sampleUrl: '#prologue-reader',
    ebookUrl: '',
    luluUrl: '',
    luluSpec: '平装 6×9 英寸 · Lulu 全球按需直印'
  },
  {
    id: 'vol5-quantum',
    authorId: 'john-lu',
    author: '约翰·陆谦和',
    series: '从沙子到量子 · 卷五',
    title: '幽灵的骰子',
    subtitle: '量子世界与宇宙底层代码',
    ages: ['high1'],
    ageLabel: '14–16 岁+',
    category: '量子物理',
    chapters: '17 章 + 尾声',
    status: '全稿完成',
    ebookPrice: '$4.99',
    printPrice: '$18.90',
    coverTheme: 'linear-gradient(155deg, #2E1065 0%, #5B21B6 60%, #4C1D95 100%)',
    spineColor: '#5B21B6',
    spineStep: '卷五 · 边界',
    pitch: '从河滩沙粒走到宇宙底层代码：替大自然算清一颗药丸、无法被偷听的密信，以及平行宇宙之问。',
    highlights: ['银行金库大门的倒计时', '替大自然算清一颗药丸', '无法被偷听的绝对密信', '从河滩沙粒到宇宙底层代码'],
    sampleUrl: '#prologue-reader',
    ebookUrl: '',
    luluUrl: '',
    luluSpec: '平装 / 精装 · Lulu 全球按需直印'
  },
  {
    id: 'screen-words',
    authorId: 'john-lu',
    author: '约翰·陆谦和',
    series: '双语启蒙伴读',
    title: '屏幕单词',
    subtitle: '中英双语常用指南',
    ages: ['primary', 'middle'],
    ageLabel: '6–13 岁',
    category: '双语启蒙',
    chapters: '高频词全解',
    status: '亲子共读',
    ebookPrice: '$3.99',
    printPrice: '$14.90',
    coverTheme: 'linear-gradient(155deg, #064E3B 0%, #047857 60%, #065F46 100%)',
    spineColor: '#047857',
    spineStep: '启蒙 · 双语',
    pitch: '把孩子每天在手机、电脑、游戏和 AI 界面里看到的英文按钮，变成真正听得懂、用得上的活词汇。',
    highlights: ['从真实屏幕场景记单词', '每个词讲清背后逻辑', '适合小学生与家长亲子共读'],
    sampleUrl: 'books.html#screen-words',
    ebookUrl: '',
    luluUrl: '',
    luluSpec: '彩色图文便携本 · Lulu 按需直印'
  },
  {
    id: 'grok-2032',
    authorId: 'john-lu',
    author: '约翰·陆谦和',
    series: '2032 文明算账旗舰三册',
    title: 'SpaceX-AI 移交的 Grok 备忘录',
    subtitle: '马斯克的烦恼 · 2032 Optimus 的大脑',
    ages: ['high1'],
    ageLabel: '15 岁+ · 高一及成人',
    category: '未来推演与总账',
    chapters: '中英三册 · 18 语试读',
    status: '已正式发行',
    ebookPrice: '$4.99 起',
    printPrice: 'Lulu 直印筹备',
    cover: 'covers/zh1.jpg',
    coverTheme: 'linear-gradient(155deg, #0F172A 0%, #1E293B 100%)',
    spineColor: '#111318',
    spineStep: '旗舰 · 2032',
    pitch: '由 Grok 亲自接过话筒，从一颗晶体管与 55 万片芯片的机房讲起，直到月球背面 Optimus 翻开八十亿人的文明总账。',
    highlights: ['第一册：晶体管、算力机房与签字的人', '第二册：太空能源、月球工厂与现实边界', '第三册：《人类文明总账》与六条半预言'],
    sampleUrl: 'read/prologue.html',
    ebookUrl: 'https://2032memo.gumroad.com/l/vol1',
    luluUrl: '',
    luluSpec: '中英三册电子书已上线 · 支持 18 语试读'
  }
];

window.SITE_AI_TOPICS = [
  {
    id: 'sand-to-chip',
    question: '海滩上的一捧沙子，凭什么能变成手机芯片？',
    bookId: 'vol1-switch',
    chapterRef: '《沉默的开关》第 4–6 章',
    answers: {
      primary: '沙子里藏着一种叫「硅」的石头颗粒。科学家先把它烧得比水晶还纯，再在上面刻出比头发丝细一万倍的微型水闸——电流一开一关，手机就开始算账和放动画片了。',
      middle: '石英砂（二氧化硅）提纯成 99.9999999% 的单晶硅后，通过「掺杂」控制导电性，再用光刻机在指甲盖大小的面积上刻出上百亿个晶体管开关，靠通电与断电表达 0 和 1。',
      high1: '本质是利用半导体能带结构与 PN 结实现电场可控的电子开关，在 3nm 工艺下已逼近量子隧穿与热力学耗散极限——芯片不是越密越好，而是每一步都在缴「热力学税」。'
    }
  },
  {
    id: 'zero-one',
    question: '为什么电脑只认 0 和 1，不肯像人一样用十根手指？',
    bookId: 'vol1-switch',
    chapterRef: '《沉默的开关》第 8–9 章',
    answers: {
      primary: '因为对电灯开关来说，分辨「亮」和「灭」永远不会出错；如果让它分辨十种不同的亮度，电压稍微一抖，3 就会看成 4，算账就全乱套了。',
      middle: '电路中存在噪声和电压漂移。用高电平（1）和低电平（0）两态表示信息，抗干扰裕度最大，且能直接对应布尔代数的「真」与「假」，用与非门搭出一切运算。',
      high1: '二进制是物理抗噪成本与逻辑完备性的最优平衡点：逻辑门只需区分两个稳定态即可构造图灵完备电路，香农信息论也证明任何离散符号都可无损编码为比特流。'
    }
  },
  {
    id: 'undersea-cable',
    question: '我发一条消息给大洋彼岸的朋友，它真的是坐卫星过去的吗？',
    bookId: 'vol3-fiber',
    chapterRef: '《海底的光丝》第 33–37 章',
    answers: {
      primary: '绝大多数时候不是坐卫星，而是变成一闪一闪的激光，钻进铺在几千米深太平洋海底、像头发丝一样细的玻璃管里，一眨眼就游到了地球另一头。',
      middle: '全球 98% 以上的跨洲数据走海底光缆而非卫星。你的消息会先被拆成上千个数据包，贴上 IP 门牌号，经 TCP 三次握手确认不丢包后，以全反射光脉冲跨洋传输。',
      high1: '光缆通信受限于光纤折射率（约 20 万 km/s）与路由跳数，单向跨太平洋物理延迟底线约 60–80ms；卫星仅补盲，真正撑起全球互联网吞吐量的是海底波分复用光网络。'
    }
  },
  {
    id: 'ai-thinking',
    question: 'AI 只是在猜下一个字，怎么就猜出了「聪明」？',
    bookId: 'vol4-ai',
    chapterRef: '《硅里的回声》第 52–58 章',
    answers: {
      primary: '就像你读过一万本故事书，听到「从前有座山」，脑子里立刻会蹦出「山里有座庙」。AI 把全人类的书都读了一遍，把词拆成乐高小块，学会了把最靠谱的下一块拼上去。',
      middle: '大模型先把文字切成 Token，通过 Transformer 的「注意力机制」同时盯住上下文里最相关的词，在数千亿参数的高维空间里压缩了人类语言的统计与逻辑规律。',
      high1: '当参数规模与训练语料跨过临界点，下一个 Token 的条件概率预测会逼迫模型内部形成世界模型与推理回路；再叠加强化学习「打草稿（思维链）」，推理能力才真正涌现。'
    }
  },
  {
    id: 'quantum-dice',
    question: '量子计算机真的能一瞬间破解所有银行密码吗？',
    bookId: 'vol5-quantum',
    chapterRef: '《幽灵的骰子》第 75–77 章',
    answers: {
      primary: '普通电脑走迷宫一次只能试一条路，量子电脑像会分身术一样同时试很多条路。不过它非常娇气，稍微有点震动就会「分身失效」，科学家还在给它造更稳的保护罩。',
      middle: '依靠量子叠加与纠缠，Shor 算法在理论上能快速分解大质数从而威胁现有的 RSA 加密；但目前量子比特退相干严重，离百万级容错量子比特还有相当距离，抗量子密码也已就位。',
      high1: '量子加速并非对所有问题都成立，仅对具备特定代数结构的问题（如周期查找、量子化学模拟）呈指数级优势；现实瓶颈在于量子纠错开销（往往需数百至上千物理比特编码一个逻辑比特）。'
    }
  },
  {
    id: 'year-2032',
    question: '2032 年的世界，普通人最值得提前看懂什么？',
    bookId: 'grok-2032',
    chapterRef: '《2032：Grok 备忘录》与总账',
    answers: {
      primary: '机器人和 AI 会接管很多重复枯燥的体力活，所以孩子最宝贵的本领不是死记硬背，而是敢提问、会拆解原理、知道东西背后是怎么运转的。',
      middle: '当算力、能源与机器人成本一起下降，世界的稀缺品会从「执行力」转向「提出真问题与辨别真假的能力」。读懂芯片、网络、AI 与能源账，就能看懂未来十年的变化。',
      high1: '《2032》把未来十年拆成可核验的物理算账：全球算力瓦特上限、机器人量产曲线与《人类文明总账》。与其听情绪口号，不如用六条半可证伪物理预言亲自跟踪现实。'
    }
  }
];
