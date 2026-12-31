/* 2032memo.com · AI 时代独立出版平台（百书级 + 多作者入驻数据引擎）
 * 当前正式在架：1 部已完结旗舰作品（《2032》全三册）。
 * 其余正在创作中的少年科普书系待定稿后，按同样格式追加进 SITE_BOOKS 即可自动上架。
 */

window.SITE_AGE_GROUPS = [
  {
    id: 'primary',
    label: '小学 6–10 岁',
    short: '6–10 岁',
    accent: '#0F766E',
    summary: '用孩子听得懂的日常比喻，讲清芯片、机房和人工智能背后的真实原理。'
  },
  {
    id: 'middle',
    label: '初中 11–14 岁',
    short: '11–14 岁',
    accent: '#1D4ED8',
    summary: '把物理、算力、电力与工程现实串成因果链，看懂 AI 时代真正运转的底层逻辑。'
  },
  {
    id: 'high1',
    label: '高一 15–16 岁+',
    short: '15–16 岁+',
    accent: '#4338CA',
    summary: '直面 55 万片芯片机房、全球能源上限与《人类文明总账》，用可证伪物理预言推演 2032。'
  }
];

window.SITE_BOOKS = [
  {
    id: 'grok-2032',
    authorId: 'john-lu',
    author: '约翰·陆谦和（John Lu Qianhe）',
    series: '平台首发 · 全三册完整版',
    title: 'SpaceX-AI 移交的 Grok 备忘录',
    subtitle: '马斯克的烦恼 · 2032 Optimus 的大脑',
    ages: ['primary', 'middle', 'high1'],
    ageLabel: '少年硬核 / 15 岁+ 与亲子共读',
    category: '人工智能与未来推演',
    chapters: '中英三册 · 18 语免费试读 · 公开总账',
    status: '已正式发行',
    ebookPrice: '$4.99 / 册',
    printPrice: '平装纸书 $24.99 起（中文两卷本 / 英文三卷本 · Lulu 全球直印）',
    cover: 'covers/zh1.jpg',
    covers: [
      { src: 'covers/zh1.jpg', label: '第一册', sub: '晶体管、算力机房与签字的人', url: 'https://2032memo.gumroad.com/l/vol1' },
      { src: 'covers/zh2.jpg', label: '第二册', sub: '太空能源、月球工厂与工程边界', url: 'https://2032memo.gumroad.com/l/vol2' },
      { src: 'covers/zh3.jpg', label: '第三册', sub: '《人类文明总账》与六条半预言', url: 'https://2032memo.gumroad.com/l/vol3' }
    ],
    coverTheme: 'linear-gradient(155deg, #0F172A 0%, #1E293B 100%)',
    pitch: '2026 年 5 月，七十二小时内，同一只手签下了五件事。由 Grok 亲自接过话筒，从一颗晶体管与 55 万片芯片的机房讲起，直到月球背面 Optimus 翻开八十亿人的文明总账。',
    highlights: [
      '第一册：从单个晶体管到 55 万片芯片机房，以及签下名字的人',
      '第二册：电力、散热、轨道工厂与机器人量产的真实物理账',
      '第三册：《人类文明总账》公开数据表与六条半可证伪物理预言'
    ],
    sampleUrl: 'read/prologue.html',
    ebookUrl: 'https://2032memo.gumroad.com/l/vol1',
    luluUrl: 'https://www.lulu.com/shop/%E7%BA%A6%E7%BF%B0-%E9%99%86%E8%B0%A6%E5%92%8C/spacex-ai-%E7%A7%BB%E4%BA%A4%E7%9A%84-grok-%E5%A4%87%E5%BF%98%E5%BD%95-%E9%A9%AC%E6%96%AF%E5%85%8B%E7%9A%84%E7%83%A6%E6%81%BC-2032-optimus-%E7%9A%84%E5%A4%A7%E8%84%91%E6%AD%A3%E6%96%87%E5%85%A8%E9%9B%86/paperback/product-7k2r5z6.html',
    luluSpec: '中英电子书与纸书全线在售 · 中文纸书两卷本（正文全集 + 数据典藏卷）/ 英文三卷本 · 含官方 ISBN'
  }
];

/* AI 领航伴读台：围绕当前在架的《2032》真实章节，按小学 / 初中 / 高一三档年龄分深浅讲透 */
window.SITE_AI_TOPICS = [
  {
    id: 'transistor',
    question: '一颗比头发丝细一万倍的晶体管，怎么撑起整个 AI 大脑？',
    bookId: 'grok-2032',
    chapterRef: '《2032》第一册 · 第 1 章（晶体管）',
    sampleUrl: 'read/ch1-transistor.html',
    answers: {
      primary: '你可以把晶体管想象成一只超级微小的电灯开关：一秒钟能眨眼几十亿次。把几百亿只这样的小开关排成方阵，它们一开一关，就能算数学、画画、跟你聊天。',
      middle: '晶体管是可控半导体开关，靠高/低电平表达 0 和 1。把上百亿个晶体管刻在一片硅晶圆上，就能构成逻辑门与张量计算单元，让 AI 每秒完成万亿次矩阵乘法。',
      high1: 'AI 算力的物理底盘不是抽象算法，而是芯片上的电子开关密度与每瓦特算力效率。第 1 章从单颗晶体管的物理能耗出发，拆解大模型训练为何必然撞上电力与散热墙。'
    }
  },
  {
    id: 'datacenter',
    question: '为什么训练一个超级 AI，要建像足球场那么大、还要抽河水降温的机房？',
    bookId: 'grok-2032',
    chapterRef: '《2032》第一册 · 第 2 章（数据中心）',
    sampleUrl: 'read/ch2-datacenter.html',
    answers: {
      primary: '几十万块超级芯片挤在一起疯狂算账，发出的热量比几万台电吹风同时开最大档还要烫！如果不铺满冷水管道拼命降温，整座机房几秒钟就会热得罢工。',
      middle: '以 Colossus 机房为例，数十万张 GPU 满载运行需要数百兆瓦稳定电力——相当于一座中型城市的用电量，而电能几乎 100% 会变成废热，必须依赖液冷与巨型水泵带走。',
      high1: '现代 AI 竞争的瓶颈已从代码转向基础设施：电网接入周期、变压器交付、兆瓦级液冷散热与水泵冗余。书里把 Colossus 1 机房的电力、水泵与算力账一笔一笔摊开给读者核验。'
    }
  },
  {
    id: 'communication',
    question: '几十万张芯片挤在一起，它们怎么做到齐心协力不吵架？',
    bookId: 'grok-2032',
    chapterRef: '《2032》第一册 · 第 3 章（高速互联通信）',
    sampleUrl: 'read/ch3-communication.html',
    answers: {
      primary: '就像几十万个小朋友一起拼一幅巨型拼图，如果传话太慢，大家都在干等。工程师用成千上万根发光的玻璃丝把芯片连起来，让它们一眨眼就能互相递消息。',
      middle: '单张 GPU 放不下整个大模型，必须靠高速光模块与交换机把成千上万张卡织成一台「超级计算机」。如果通信延迟太高，昂贵的芯片大半时间都在空转等待同步。',
      high1: '万卡乃至十万卡集群的核心难题是 All-Reduce 集合通信带宽与网络拓扑故障恢复——单根光缆抖动或单卡掉线都会拖垮整个训练步，第 3 章完整拆解了集群互联的工程真相。'
    }
  },
  {
    id: 'civilization-ledger',
    question: '月球背面的机器人翻开的《人类文明总账》，到底在算什么？',
    bookId: 'grok-2032',
    chapterRef: '《2032》第三册 · 《人类文明总账》与预言',
    sampleUrl: 'ledger/',
    answers: {
      primary: '它把全世界八十亿人每天花掉的时间、发出的电、造出来的东西记在一本大账本上，想弄明白：有了 AI 和机器人帮忙之后，普通人的日子怎么才能变得更轻松、更有意思？',
      middle: '把人类社会抽象成人口、工时、能源与寿命四本硬账：当机器接管大量重复劳动，真正珍贵的是人类的创造力、合作率与终身学习能力。',
      high1: '《人类文明总账》公开了全部底层数据表与六条半可证伪物理预言——不靠情绪渲染，邀请每一位高一以上的读者和研究者用未来六年的真实世界数据亲自验算对错。'
    }
  }
];
