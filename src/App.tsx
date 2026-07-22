import { useState, useEffect, useRef } from 'react';
import { 
  Camera, 
  Palette, 
  Landmark, 
  PenTool, 
  Film, 
  Volume2, 
  VolumeX, 
  Mail, 
  Phone, 
  Plus, 
  X, 
  RotateCcw,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Info
} from 'lucide-react';

import { saveImage, deleteImage, loadAllImages } from './lib/db';

// ImageWithFallback: A highly robust component to try loading user-uploaded local files first,
// supporting multiple names (e.g., 'tiger' and '1') and formats (.jpg, .png, .jpeg, .webp, .gif),
// with graceful fallback to the high-quality Unsplash copy if not yet uploaded.
const ImageWithFallback = ({ 
  localNames, 
  fallbackUrl, 
  customUrl,
  alt, 
  className, 
  ...props 
}: { 
  localNames: string[]; 
  fallbackUrl: string; 
  customUrl?: string;
  alt?: string; 
  className?: string; 
  [key: string]: any;
}) => {
  const extensions = ['jpg', 'png', 'jpeg', 'webp', 'gif'];
  
  // Build list of all local paths to try
  const localPaths: string[] = [];
  localNames.forEach(name => {
    extensions.forEach(ext => {
      localPaths.push(`/images/${name}.${ext}`);
    });
  });

  const [pathIndex, setPathIndex] = useState(0);
  const [useFallback, setUseFallback] = useState(false);
  const [src, setSrc] = useState(localPaths[0]);

  useEffect(() => {
    setPathIndex(0);
    setUseFallback(false);
    setSrc(localPaths[0]);
  }, [JSON.stringify(localNames)]);

  const handleError = () => {
    if (pathIndex < localPaths.length - 1) {
      const nextIdx = pathIndex + 1;
      setPathIndex(nextIdx);
      setSrc(localPaths[nextIdx]);
    } else {
      setUseFallback(true);
    }
  };

  // If there is an explicitly uploaded custom URL, prefer it over anything else!
  if (customUrl) {
    return (
      <img
        src={customUrl}
        alt={alt}
        className={className}
        referrerPolicy="no-referrer"
        {...props}
      />
    );
  }

  return (
    <img
      src={useFallback ? fallbackUrl : src}
      onError={handleError}
      alt={alt}
      className={className}
      referrerPolicy="no-referrer"
      {...props}
    />
  );
};

// Define the 16 real photography works with beautiful Unsplash representations matching the user's attachments
const PHOTOGRAPHY_WORKS = [
  {
    id: 'tiger',
    title: '《uka Tiger · 树影》',
    description: '绿意葱茏下的复古霓虹，午后阳光透过树梢洒落在招牌上。',
    url: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=600&q=80',
    location: '天津 · 五大道',
    category: '光影风光'
  },
  {
    id: 'canon',
    title: '《Canon · 移动咖啡屋》',
    description: '复古银色顶棚餐车，绿树荫庇下的露天“Baristar”，充满日常的生活气息。',
    url: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=600&q=80',
    location: '北京 · 三里屯',
    category: '纪实人像'
  },
  {
    id: 'stickers',
    title: '《角落 · 灵感收集》',
    description: '温暖橱柜里的动漫周边，卡片与亚克力立牌，充满治愈感的手作角落。',
    url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=600&q=80',
    location: '书房静物',
    category: '静物叙事'
  },
  {
    id: 'goldfish',
    title: '《秋水 · 游鳞》',
    description: '金黄的秋枫落叶铺满暗红的池水，几尾红色金鱼轻盈滑过树影与波光。',
    url: 'https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=600&q=80',
    location: '公园池塘',
    category: '光影风光'
  },
  {
    id: 'eye',
    title: '《微光 · 凝望》',
    description: '极窄视角的睫毛与瞳孔微距摄影，一道温暖的金黄光斑斜穿而过。',
    url: 'https://images.unsplash.com/photo-1544480542-1e967f67e5e1?auto=format&fit=crop&w=600&q=80',
    location: '棚内摄影',
    category: '情绪人像'
  },
  {
    id: 'shoes',
    title: '《绿地 · 足迹》',
    description: '黑色英伦皮鞋静静站立在茂密的三叶草草坪中，定格微风吹过的瞬间。',
    url: 'https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?auto=format&fit=crop&w=600&q=80',
    location: '校园草坪',
    category: '静物叙事'
  },
  {
    id: 'girl',
    title: '《听风 · 森林女孩》',
    description: '脖子上挂着白色头戴式耳机的短发女孩，回眸与镜头对视，四周充满斑驳的林间光斑。',
    url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80',
    location: '京郊森林',
    category: '纪实人像'
  },
  {
    id: 'building',
    title: '《老街 · 橘色回廊》',
    description: '晴空下宏伟的复古橘红色欧式砖石建筑，经典的古典列柱与廊檐在晨光中苏醒。',
    url: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=600&q=80',
    location: '天津 · 意风区',
    category: '光影风光'
  },
  {
    id: 'street',
    title: '《余晖 · 车流》',
    description: '落日余晖洒在湿润的马路上，银色轿车的反光与城市的摩天大楼虚影交织。',
    url: 'https://images.unsplash.com/photo-1511527661048-7fe73d85e9a4?auto=format&fit=crop&w=600&q=80',
    location: '北京 · 朝阳路',
    category: '城市探索'
  },
  {
    id: 'bridge',
    title: '《晨雾 · 解放桥》',
    description: '冬晨薄雾中的百年解放桥，现代摩天高楼大厦在河对岸如剪影般隐现。',
    url: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=600&q=80',
    location: '天津 · 海河',
    category: '城市探索'
  },
  {
    id: 'skyline',
    title: '《金色天际》',
    description: '玻璃幕墙在夕阳下折射出耀眼的玫瑰金色，冷暖交融的建筑线条美学。',
    url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80',
    location: '金融街',
    category: '城市探索'
  },
  {
    id: 'lake',
    title: '《碧波 · 枫红》',
    description: '清澈见底的幽蓝湖水中倒映着挺拔的树影，岸边堆满了金红色的干枯落叶。',
    url: 'https://images.unsplash.com/photo-1425913397330-cf8af2ff40a1?auto=format&fit=crop&w=600&q=80',
    location: '九寨沟',
    category: '光影风光'
  },
  {
    id: 'suda',
    title: '《苏大 · 暖冬校园》',
    description: '阳光普照在泛黄的草坪上，高大的常绿乔木拱卫着洁白的“I ♥ SUDA”雕塑。',
    url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80',
    location: '苏州大学',
    category: '校园生活'
  },
  {
    id: 'sparkle',
    title: '《波光 · 碎金》',
    description: '午后逆光下的海面，太阳折射出无数颗细碎闪耀的星芒，波浪宛如液体流金。',
    url: 'https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&w=600&q=80',
    location: '北戴河',
    category: '光影风光'
  },
  {
    id: 'cherry',
    title: '《春樱 · 远眺》',
    description: '粉色的春樱花海在身前绽放，远处的现代广播电视塔挺立于晴空薄雾中。',
    url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80',
    location: '北京 · 玉渊潭',
    category: '春之回响'
  },
  {
    id: 'sky',
    title: '《春樱 · 仰望》',
    description: '蔚蓝天幕下粉白樱花交织，微风过处，花瓣似雪飞扬。',
    url: 'https://images.unsplash.com/photo-1522441815192-d9f04eb0615c?auto=format&fit=crop&w=600&q=80',
    location: '玉渊潭公园',
    category: '春之回响'
  }
];

// Define draggable scrapbook elements on the desktop
interface DraggableElement {
  id: string;
  type: 'profile' | 'emoji' | 'card' | 'note' | 'stamp' | 'photo_slot';
  content: string;
  subContent?: string;
  emoji?: string;
  imageUrl?: string;
  initialX: number;
  initialY: number;
  initialRot: number;
  scale?: number;
  label?: string;
}

const DRAGGABLE_ITEMS_DATA: DraggableElement[] = [
  // Polaroid Profile Photo
  {
    id: 'profile',
    type: 'profile',
    content: 'Gefei',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80', // Beautiful headphone girl portrait
    initialX: 42,
    initialY: 34,
    initialRot: -8,
    scale: 1.05
  },
  // Draggable Stickers & Emojis
  {
    id: 'sticker_hat',
    type: 'emoji',
    content: '👒',
    initialX: 52,
    initialY: 12,
    initialRot: -12
  },
  {
    id: 'sticker_teacup',
    type: 'emoji',
    content: '🍵',
    initialX: 46,
    initialY: 54,
    initialRot: 15
  },
  {
    id: 'sticker_camera',
    type: 'emoji',
    content: '📷',
    initialX: 58,
    initialY: 22,
    initialRot: 18
  },
  {
    id: 'sticker_coffee',
    type: 'emoji',
    content: '☕',
    initialX: 53,
    initialY: 62,
    initialRot: -8
  },
  // Personality text card
  {
    id: 'card_user',
    type: 'card',
    content: '捕光捉影，也研究数据背后的逻辑。这里是我的小小灵感剪贴簿。✦ (你可以拖拽任意元素哦)',
    subContent: '@gefei_visual',
    initialX: 16,
    initialY: 41,
    initialRot: 4
  },
  // Personal notes
  {
    id: 'note_1',
    type: 'note',
    content: '📷 新闻学视听传播训练',
    initialX: 25,
    initialY: 10,
    initialRot: 6
  },
  {
    id: 'note_2',
    type: 'note',
    content: '🎨 莫兰迪低饱和度色系',
    initialX: 14,
    initialY: 55,
    initialRot: -5
  },
  {
    id: 'note_3',
    type: 'note',
    content: '☕ 玫瑰红茶与古典旋律',
    initialX: 28,
    initialY: 68,
    initialRot: 7
  },
  {
    id: 'note_4',
    type: 'note',
    content: '🐱 细腻的人文影像记录',
    initialX: 6,
    initialY: 26,
    initialRot: -7
  },
  // Stamps
  {
    id: 'stamp_1',
    type: 'stamp',
    content: 'AI Art',
    subContent: '生图与设计实践',
    initialX: 64,
    initialY: 34,
    initialRot: 6
  },
  {
    id: 'stamp_2',
    type: 'stamp',
    content: 'Visual',
    subContent: '捕捉日常的回响',
    initialX: 56,
    initialY: 47,
    initialRot: -10
  }
];

// Define the 4 custom physical exhibition curation works for Spatial Curation
const CURATION_IMAGES = [
  {
    id: 'curation_1',
    title: '展区实景 · 森林光影空间',
    category: '实体布展',
    location: '中央民族大学 · 艺术长廊',
    description: '独立设计的原木与干花软装展台，使用暖黄色温局部照明，营造出深邃迷人的沉浸式草木光影氛围。',
    url: 'https://images.unsplash.com/photo-1531058020387-3be344559be6?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'curation_2',
    title: '展物细节 · 草木干花静置',
    category: '细节陈列',
    location: '中央民族大学 · 艺术长廊',
    description: '精心挑选高低错落的野生干枯草木与手作花卉，与粗糙质感的原木托盘交相呼应，延伸影像的生命张力。',
    url: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'curation_3',
    title: '展墙实景 · 照片悬挂展陈',
    category: '影像呈现',
    location: '中央民族大学 · 艺术长廊',
    description: '选用手工麻绳与质朴的小木夹，将一幅幅手工裁边、带有温润纹理的摄影原作轻巧悬挂，带来最触手可及的人文温度。',
    url: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'curation_4',
    title: '展区尾声 · 暖光互动手账台',
    category: '观展互动',
    location: '中央民族大学 · 艺术长廊',
    description: '布展动线的终点特别安置了留言手账桌，暖黄色台灯、古朴火漆印章、原纸印章等互动媒介，让观展者的感动在此化为有形笔墨。',
    url: 'https://images.unsplash.com/photo-1452421820245-17cd229f72e7?auto=format&fit=crop&w=1000&q=80'
  }
];

// Define the 2 AI Generated Art works
const AI_ART_IMAGES = [
  {
    id: 'ai_art_1',
    title: '《镜中凡尔赛 · 浮生》',
    category: 'AI 意境生图',
    prompt: 'Lycoco rococo crystal mirror, reflecting dreamscape gardens, hyper-realistic, 8k resolution, cinematic lighting',
    description: '基于 Midjourney 与可灵的洛可可古典幻想美学艺术实践，深度探索AI生图提示词工程与图像局部重绘。',
    url: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'ai_art_2',
    title: '《镜中凡尔赛 · 沉沦》',
    category: 'AI 生成艺术',
    prompt: 'Ornate gold baroque mirror drowning in roses and water ripples, emotional surrealism, masterpiece',
    description: '数字光影折射与镜中异次元的奇幻碰撞，研究AI艺术在特定情境下的氛围渲染和叙事表达。',
    url: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1000&q=80'
  }
];

// Define the 6 magazine design works (Sci-Fi Suspense Movie theme)
const MAGAZINE_IMAGES = [
  {
    id: 'magazine_1',
    title: '《时间回廊》科幻杂志封面',
    category: '概念设计',
    movie: '时间机器 / 时空循环',
    description: '采用极简深邃的深渊蓝色调，表盘与星轨重合，渲染科幻悬疑片中的时间停滞感与无尽循环的宿命论。',
    url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'magazine_2',
    title: '《仿生迷局》电影专栏内页',
    category: '排版布局',
    movie: '银翼杀手 / AI觉醒',
    description: '霓虹冷暖色调对撞，左侧大图展示赛博朋克都市废墟，右侧采用高密度双栏网格排版，探讨仿生人的灵魂边界。',
    url: 'https://images.unsplash.com/photo-1578894381163-e72c17f2d45f?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'magazine_3',
    title: '《深渊凝视》悬疑电影海报专题',
    category: '视觉传达',
    movie: '盗梦空间 / 意识迷宫',
    description: '超现实主义的双重曝光排版，城市建筑呈90度折叠悬挂。搭配暗黑哥特风无衬线字体，展现梦境折叠的心理惊悚。',
    url: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'magazine_4',
    title: '《太空中继站》宇宙孤寂篇章',
    category: '网格排版',
    movie: '星际穿越 / 维度深渊',
    description: '黑白色调为主，巨大的球形空间站横跨双页，大面积留白与精细的小字旁白交织，突显人在无垠宇宙中的渺小与未知。',
    url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'magazine_5',
    title: '《红移辐射》末日惊悚拉页',
    category: '色彩美学',
    movie: '沙丘 / 废土末日',
    description: '采用饱和度极高的黄沙色与铁红色，模拟外星荒漠与巨型机甲，运用大字号标题跨页排版，带来扑面而来的巨物恐惧。',
    url: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'magazine_6',
    title: '《第十三层》虚拟迷宫封底',
    category: '构成主义',
    movie: '黑客帝国 / 虚拟现实',
    description: '绿色字符瀑布与抽象几何线条结合，古典机械排版风格，呈现复古未来主义（Retro-futurism）的数字悬疑感。',
    url: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&w=1000&q=80'
  }
];

// Define complete copywriting articles with full text
const COPYWRITING_ARTICLES = [
  {
    id: 'copy_1',
    title: '东方甄选春季新品公关通稿',
    subtitle: '「用一捧春茶，唤醒味蕾的诗与远方」',
    cat: '公关稿件',
    summary: '独立研究产品卖点及教育受众路径，输出30多篇深度品牌稿件。单篇最高产出3.9w+阅读，助力打消消费者决策顾虑。',
    fullText: [
      {
        section: '引言：春风拂面，茶香自来',
        content: '当第一缕温暖的春光拂过江南的丘陵，漫山遍野的茶树便悄然吐露出新芽。在这个充满生机的季节，东方甄选携手多地优质茶园，精心呈献春季限定新品——「明前龙井·春分寄语」。我们深知，在这个快节奏的时代，一盏茶不仅是味觉的享受，更是一段连接人与自然、寻找内心理想生活的静谧时光。'
      },
      {
        section: '品质匠心：留住转瞬即逝的鲜嫩',
        content: '「明前茶，贵如金。」我们的选品团队深入海拔800米以上的核心产区，严格遵循“一芽一叶”的纯手工采摘标准。在清晨薄雾尚未散尽之时，茶农们指尖飞舞，只为采下那一抹最饱满、最鲜活的春色。随后，通过拥有三十年经验的非遗传承人亲自掌火炒制，历经杀青、揉捻、干燥等十道传统工序，精准锁住活性茶多酚，使每一杯茶汤都澄澈碧绿、兰香悠长。'
      },
      {
        section: '品牌初心：连接大地与餐桌的温度',
        content: '东方甄选不仅是一个精选好物的平台，更是亿万消费者生活灵感的同行者。在这次春季新品的设计中，我们特别加入了“春日寄语”卡片。我们希望通过这一盒有温度的春茶，不仅将大山深处的纯净滋味传递到城市餐桌，更能在这个春天，为你带去一份关于希望、关于新生的美好祝愿。'
      },
      {
        section: '结语：在茶香中，遇见向往的生活',
        content: '浮生半日，偷得片刻闲适。泡上一杯东方甄选明前龙井，看着茶叶在杯中轻盈起舞、缓缓舒展，窗外的春意似乎也随之流淌进心间。无论你身处何方，这杯凝聚了阳光、露水与匠心的春茶，都将温柔地唤醒你的每一个感官，带你共同步入那首关于诗与远方的生活赞歌。'
      }
    ]
  },
  {
    id: 'copy_2',
    title: '「公益星计划」深度专栏人物稿',
    subtitle: '「在大山深处，她为12个孩子建了一座星空图书馆」',
    cat: '新媒体专栏',
    summary: '针对大山深处乡村小学的助学人物进行线上采访与内容重塑，配合原创排版发布，使推文平均打开率环比提升20%。',
    fullText: [
      {
        section: '启程：那条蜿蜒入云的山路',
        content: '贵州毕节的崇山峻岭中，清晨的浓雾常常久久不散。二十五岁的支教老师林悦（化名），每天清晨都要走过一条窄窄的泥泞山路，去往那所只有12个学生、1个土操场的微型乡村小学。这里的大多数孩子是留守儿童，他们的父母远在千里之外的沿海城市，而山里的夜，总是格外的寂静与漫长。'
      },
      {
        section: '契机：书本里的星空，比夜晚更亮',
        content: '“老师，天上的星星为什么会发光？它们也有爸爸妈妈吗？”一次自然课上，八岁的小雨拉着林悦的衣角，好奇地问道。看着孩子们清澈却充满渴望的眼睛，林悦的心底微微一颤。由于资源匮乏，学校里仅有几本破旧的字典和连环画。大山阻挡了孩子们的视线，却无法阻挡他们对漫天繁星与广阔宇宙的无限憧憬。'
      },
      {
        section: '筑梦：一块木板，一千个纯真的梦',
        content: '林悦决定，要给孩子们建一座属于他们的图书馆。没有资金，她就在网络上发起募捐，并亲自执笔撰写一篇篇铺实却滚烫的日记；没有场地，她就和村民一起动手，将一间废弃的杂物间打扫干净，用废旧的原木拼装成精巧的书架。在「公益星计划」爱心网友的帮助下，短短三个月内，1500册全新的图书，跨越千山万水，源源不断地送抵这所山顶上的学校。林悦亲手在屋顶天窗下挂上了一串暖黄色的星光灯。夜晚降临，微弱却坚定的光芒洒在孩子们捧着书本的笑脸上，这里成为了大山深处最耀眼的“星空图书馆”。'
      },
      {
        section: '回响：阅读，是通往世界的微光',
        content: '“现在的孩子，眼神里多了一种光亮，那是自信和对未知世界的探索欲。”林悦在采访中微笑着说。在这个小小的图书馆里，孩子们不仅认识了牛顿、爱因斯坦，更通过绘本看到了海洋、飞船和多元的文明。这不仅仅是一个读书的场所，更是大山孩子们瞭望星空、飞向未来的心灵发射场。林悦和她的星空图书馆，正如同一盏微弱却持久的灯塔，照亮了孩子们通往广阔世界的人生道路。'
      }
    ]
  }
];

export default function App() {
  // Navigation & UI States
  const [showNav, setShowNav] = useState(false);
  const [currentFolder, setCurrentFolder] = useState<string | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<typeof PHOTOGRAPHY_WORKS[0] | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<typeof COPYWRITING_ARTICLES[0] | null>(null);
  const [pastedItemsCount, setPastedItemsCount] = useState(0);

  // Custom uploaded images state
  const [customImages, setCustomImages] = useState<Record<string, string>>({});
  const [showImageManager, setShowImageManager] = useState(false);
  const [curationIndex, setCurationIndex] = useState(0);
  const [magazineIndex, setMagazineIndex] = useState(0);

  const handlePrevCuration = () => {
    playClick();
    setCurationIndex((prev) => (prev === 0 ? CURATION_IMAGES.length - 1 : prev - 1));
  };

  const handleNextCuration = () => {
    playClick();
    setCurationIndex((prev) => (prev === CURATION_IMAGES.length - 1 ? 0 : prev + 1));
  };

  const handlePrevMagazine = () => {
    playClick();
    setMagazineIndex((prev) => (prev === 0 ? MAGAZINE_IMAGES.length - 1 : prev - 1));
  };

  const handleNextMagazine = () => {
    playClick();
    setMagazineIndex((prev) => (prev === MAGAZINE_IMAGES.length - 1 ? 0 : prev + 1));
  };

  // Load custom images from IndexedDB on mount
  useEffect(() => {
    const fetchImages = async () => {
      try {
        const images = await loadAllImages();
        if (images) {
          setCustomImages(images);
        }
      } catch (err) {
        console.error('Failed to load custom images:', err);
      }
    };
    fetchImages();
  }, []);

  const handleUploadImage = async (id: string, e: any) => {
    const file = e.target.files?.[0];
    if (!file) return;

    playPaperRustle();
    
    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64Data = event.target?.result as string;
      if (base64Data) {
        setCustomImages(prev => ({
          ...prev,
          [id]: base64Data
        }));
        await saveImage(id, base64Data);
        spawnGoldBurst(window.innerWidth / 2, window.innerHeight / 2);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleResetImage = async (id: string) => {
    playPaperRustle();
    setCustomImages(prev => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
    await deleteImage(id);
  };

  // Typewriter Text States
  const [typedName, setTypedName] = useState('');
  const [typedSub, setTypedSub] = useState('');
  const [typedEn, setTypedEn] = useState('');

  // Audio Synthesizer Refs & States
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [musicTooltip, setMusicTooltip] = useState('点击开启古典鲁特琴背景音乐 ❦');
  const audioCtxRef = useRef<AudioContext | null>(null);
  const delayNodeRef = useRef<DelayNode | null>(null);
  const feedbackGainRef = useRef<GainNode | null>(null);
  const schedulerTimerRef = useRef<any>(null);
  const nextNoteTimeRef = useRef(0.0);
  const currentNoteIndexRef = useRef(0);

  // Particle Effects State
  const [particles, setParticles] = useState<Array<{
    id: string;
    x: number;
    y: number;
    dx: number;
    dy: number;
    size: number;
    isSparkle?: boolean;
    color?: string;
  }>>([]);

  // Draggable Elements State
  const [draggedItems, setDraggedItems] = useState<Record<string, { x: number; y: number; zIndex: number }>>({});
  const [activeDragId, setActiveDragId] = useState<string | null>(null);
  const dragStartPos = useRef({ x: 0, y: 0 });
  const maxZIndexRef = useRef(30);

  // Sound Synth Functions
  const initAudio = () => {
    if (audioCtxRef.current) return;
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    
    const ctx = new AudioContextClass();
    const delay = ctx.createDelay(1.0);
    const feedback = ctx.createGain();

    delay.delayTime.value = 0.45;
    feedback.gain.value = 0.35;

    delay.connect(ctx.destination);
    delay.connect(feedback);
    feedback.connect(delay);

    audioCtxRef.current = ctx;
    delayNodeRef.current = delay;
    feedbackGainRef.current = feedback;
  };

  const playLuteNote = (frequency: number, time: number) => {
    const ctx = audioCtxRef.current;
    if (!ctx || !delayNodeRef.current) return;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc1.type = 'triangle';
    osc2.type = 'sine';

    osc1.frequency.setValueAtTime(frequency, time);
    osc2.frequency.setValueAtTime(frequency * 2, time);

    gainNode.gain.setValueAtTime(0, time);
    gainNode.gain.linearRampToValueAtTime(0.05, time + 0.015);
    gainNode.gain.exponentialRampToValueAtTime(0.001, time + 1.2);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1800, time);
    filter.frequency.exponentialRampToValueAtTime(500, time + 0.4);

    osc1.connect(gainNode);
    osc2.connect(gainNode);
    gainNode.connect(filter);
    filter.connect(delayNodeRef.current);

    osc1.start(time);
    osc1.stop(time + 1.5);
    osc2.start(time);
    osc2.stop(time + 1.5);
  };

  const tempo = 84;
  const noteLength = 60 / tempo / 2; // eighth note
  const C_major = [130.81, 196.00, 261.63, 329.63, 392.00, 329.63];
  const G_major = [98.00, 146.83, 196.00, 246.94, 293.66, 246.94];
  const A_minor = [110.00, 164.81, 220.00, 261.63, 329.63, 261.63];
  const F_major = [87.31, 130.81, 174.61, 220.00, 261.63, 220.00];
  const chordProgression = [C_major, G_major, A_minor, F_major];

  const scheduler = () => {
    const ctx = audioCtxRef.current;
    if (!ctx || !isMusicPlaying) return;

    while (nextNoteTimeRef.current < ctx.currentTime + 0.1) {
      const index = currentNoteIndexRef.current;
      const chordIndex = Math.floor(index / 6) % chordProgression.length;
      const noteInChord = index % 6;
      const freq = chordProgression[chordIndex][noteInChord];

      if (noteInChord === 4 && Math.random() > 0.6) {
        playLuteNote(freq * 1.5, nextNoteTimeRef.current);
      }
      playLuteNote(freq, nextNoteTimeRef.current);

      nextNoteTimeRef.current += noteLength;
      currentNoteIndexRef.current++;
    }
    schedulerTimerRef.current = setTimeout(scheduler, 25);
  };

  const toggleMusic = () => {
    initAudio();
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    if (isMusicPlaying) {
      clearTimeout(schedulerTimerRef.current);
      setIsMusicPlaying(false);
      setMusicTooltip('音乐已暂停 ❦');
    } else {
      setIsMusicPlaying(true);
      nextNoteTimeRef.current = ctx.currentTime + 0.05;
      schedulerTimerRef.current = setTimeout(scheduler, 25);
      setMusicTooltip('古典鲁特琴演奏中... ♫');
    }
    playClick();
  };

  const playClick = () => {
    initAudio();
    const ctx = audioCtxRef.current;
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(950 + Math.random() * 250, ctx.currentTime);

    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 0.005);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.12);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  };

  const playHover = () => {
    const ctx = audioCtxRef.current;
    if (!ctx || ctx.state === 'suspended') return;

    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(2600, ctx.currentTime);

    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.003, ctx.currentTime + 0.001);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.015);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.02);
  };

  const playPaperRustle = () => {
    initAudio();
    const ctx = audioCtxRef.current;
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();

    const bufferSize = ctx.sampleRate * 0.35;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noiseNode = ctx.createBufferSource();
    noiseNode.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 6.0;

    filter.frequency.setValueAtTime(1200, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(2800, ctx.currentTime + 0.1);
    filter.frequency.exponentialRampToValueAtTime(900, ctx.currentTime + 0.35);

    const gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.035, ctx.currentTime + 0.04);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

    noiseNode.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    noiseNode.start();
  };

  // Sparkle burst helper
  const spawnGoldBurst = (clientX: number, clientY: number) => {
    const burstCount = 20;
    const newParticles: typeof particles = [];
    const scrollX = window.scrollX || window.pageXOffset;
    const scrollY = window.scrollY || window.pageYOffset;
    const x = clientX + scrollX;
    const y = clientY + scrollY;

    for (let i = 0; i < burstCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = 60 + Math.random() * 120;
      newParticles.push({
        id: `${Date.now()}-${i}-${Math.random()}`,
        x,
        y,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist,
        size: 3 + Math.random() * 6,
        isSparkle: Math.random() > 0.4
      });
    }

    setParticles(prev => [...prev, ...newParticles]);
    setTimeout(() => {
      setParticles(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)));
    }, 1200);
  };

  // Mouse trail effect
  useEffect(() => {
    let lastTrailTime = 0;
    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      if (now - lastTrailTime < 75) return;
      lastTrailTime = now;

      const pId = `trail-${now}-${Math.random()}`;
      const scrollX = window.scrollX || window.pageXOffset;
      const scrollY = window.scrollY || window.pageYOffset;
      
      const newParticle = {
        id: pId,
        x: e.clientX + scrollX + (Math.random() - 0.5) * 12,
        y: e.clientY + scrollY + (Math.random() - 0.5) * 12,
        dx: (Math.random() - 0.5) * 20,
        dy: Math.random() * 20 + 10,
        size: 2 + Math.random() * 3,
        isSparkle: true
      };

      setParticles(prev => [...prev, newParticle]);
      setTimeout(() => {
        setParticles(prev => prev.filter(p => p.id !== pId));
      }, 800);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Scrolling Topnav visibility
  useEffect(() => {
    const handleScroll = () => {
      const introSection = document.getElementById('intro');
      if (introSection) {
        setShowNav(window.scrollY > introSection.offsetHeight - 120);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Initial Typewriter Animations
  useEffect(() => {
    const nameStr = "张格菲";
    const subStr = "用内容思维做增长的事";
    const enStr = "Art, Story & Endless Curiosity";

    let nameIdx = 0;
    let subIdx = 0;
    let enIdx = 0;

    const timer1 = setInterval(() => {
      if (nameIdx <= nameStr.length) {
        setTypedName(nameStr.slice(0, nameIdx));
        nameIdx++;
      } else {
        clearInterval(timer1);
        const timer2 = setInterval(() => {
          if (subIdx <= subStr.length) {
            setTypedSub(subStr.slice(0, subIdx));
            subIdx++;
          } else {
            clearInterval(timer2);
            const timer3 = setInterval(() => {
              if (enIdx <= enStr.length) {
                setTypedEn(enStr.slice(0, enIdx));
                enIdx++;
              } else {
                clearInterval(timer3);
              }
            }, 60);
          }
        }, 100);
      }
    }, 200);

    return () => {
      clearInterval(timer1);
    };
  }, []);

  // Scrapbook paste-in sequence scheduler
  useEffect(() => {
    const totalItems = DRAGGABLE_ITEMS_DATA.length + 8; // 12 elements + 8 photo slots
    const interval = setInterval(() => {
      setPastedItemsCount(prev => {
        if (prev >= totalItems) {
          clearInterval(interval);
          return prev;
        }
        playPaperRustle();
        return prev + 1;
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  // Drag-and-drop mechanics
  const handleDragStart = (id: string, e: any) => {
    playHover();
    setActiveDragId(id);
    
    const clientX = e.type.startsWith('touch') ? e.touches[0].clientX : e.clientX;
    const clientY = e.type.startsWith('touch') ? e.touches[0].clientY : e.clientY;

    const currentOffset = draggedItems[id] || { x: 0, y: 0, zIndex: 10 };
    dragStartPos.current = {
      x: clientX - currentOffset.x,
      y: clientY - currentOffset.y
    };

    maxZIndexRef.current += 1;
    setDraggedItems(prev => ({
      ...prev,
      [id]: {
        ...currentOffset,
        zIndex: maxZIndexRef.current
      }
    }));
  };

  const handleDragMove = (e: any) => {
    if (!activeDragId) return;
    
    const clientX = e.type.startsWith('touch') ? e.touches[0].clientX : e.clientX;
    const clientY = e.type.startsWith('touch') ? e.touches[0].clientY : e.clientY;

    const x = clientX - dragStartPos.current.x;
    const y = clientY - dragStartPos.current.y;

    setDraggedItems(prev => ({
      ...prev,
      [activeDragId]: {
        ...prev[activeDragId],
        x,
        y
      }
    }));
  };

  const handleDragEnd = () => {
    if (activeDragId) {
      playPaperRustle();
      setActiveDragId(null);
    }
  };

  const resetScrapbook = () => {
    playPaperRustle();
    setDraggedItems({});
  };

  const handleFolderClick = (folderId: string) => {
    playPaperRustle();
    setCurrentFolder(folderId);
  };

  return (
    <div 
      className="min-h-screen relative font-sans overflow-x-hidden selection:bg-[#631B26] selection:text-[#FCF8F0]"
      onMouseMove={handleDragMove}
      onTouchMove={handleDragMove}
      onMouseUp={handleDragEnd}
      onTouchEnd={handleDragEnd}
      style={{
        backgroundColor: 'var(--cream)',
        color: 'var(--ink)'
      }}
    >
      {/* Soft overlay textured paper bg */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.09] z-0" 
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=1200&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Floating Particles and Sparkle burst trail layer */}
      <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
        {particles.map(p => (
          <div
            key={p.id}
            className="absolute select-none pointer-events-none font-serif text-gold-light"
            style={{
              left: p.x,
              top: p.y,
              transform: `translate(${p.dx || 0}px, ${p.dy || 0}px) scale(${p.size / 5})`,
              fontSize: `${p.size * 5}px`,
              opacity: 0,
              color: 'var(--gold)',
              animation: 'sparkleOut 1s ease-out forwards',
              transition: 'transform 1s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            {p.isSparkle ? '✦' : '★'}
          </div>
        ))}
      </div>

      {/* FLOATING TOPNAV (Fades in when scrolled down) */}
      <nav className={`fixed top-5 left-1/2 -translate-x-1/2 w-[min(900px,90vw)] z-50 bg-[#FCF8F0]/90 backdrop-blur-md border border-[#C8A261]/20 rounded-full shadow-lg transition-all duration-500 ${showNav ? 'translate-y-0 opacity-100' : '-translate-y-24 opacity-0 pointer-events-none'}`}>
        <div className="flex items-center justify-between px-6 py-3.5">
          <div className="flex items-center gap-2 font-rococo text-lg font-bold text-[#631B26] tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8A261]"></span>
            GEFEI ZHANG
          </div>
          <div className="hidden md:flex gap-7 font-serif text-sm tracking-widest text-[#2B1D20]/80">
            {['ABOUT', 'EXPERIENCE', 'PROJECTS', 'PORTFOLIO', 'SKILLS', 'CONTACT'].map(item => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="hover:text-[#631B26] transition-colors relative group py-1"
                onClick={playClick}
              >
                {item}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-[#631B26] transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>
          <button 
            onClick={resetScrapbook}
            className="text-xs font-serif bg-[#F5E6E3] hover:bg-[#631B26] hover:text-[#FCF8F0] text-[#631B26] border border-[#631B26]/10 px-3.5 py-1.5 rounded-full flex items-center gap-1 transition-all"
          >
            <RotateCcw className="w-3 h-3" /> 重置桌面
          </button>
        </div>
      </nav>

      {/* ---------- 1. INTRO SCRAPBOOK LANDING PAGE ---------- */}
      <section id="intro" className="relative w-full min-h-[960px] md:min-h-[1100px] flex flex-col justify-between pt-16 pb-12 z-10">
        <div className="max-w-7xl mx-auto w-[90vw] flex flex-col md:flex-row md:items-start justify-between gap-8 relative z-20">
          <div className="text-left max-w-2xl">
            <h1 className="font-serif font-black text-4xl md:text-6xl text-[#430E16] leading-none mb-3">
              张格菲 · Gefei Zhang
            </h1>
            <p className="font-serif text-lg md:text-2xl text-[#9F4A56] italic mb-1.5">
              在日常中捕捉回响 / Capturing the Echoes of Life
            </p>
            <div className="text-xs tracking-widest font-semibold text-[#7A696C]/80 uppercase flex items-center gap-2">
              <span>JOURNALISM @ MUC</span>
              <span className="w-1 h-1 rounded-full bg-[#C8A261]"></span>
              <span>Visual & Narrative Explorer</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <span className="text-xs text-[#7A696C] font-semibold block uppercase">Interactive Canvas</span>
              <span className="text-xs text-[#C8A261] font-bold">试着任意拖动、摆放卡片和贴纸</span>
            </div>
            <button 
              onClick={resetScrapbook}
              className="p-3 bg-white/80 hover:bg-[#631B26] hover:text-white border border-[#C8A261]/20 rounded-full shadow-md transition-all active:scale-95"
              title="复原剪贴簿位置"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* DRAGGABLE COLLAGE CANVAS */}
        <div className="absolute inset-0 w-full h-full z-10 overflow-hidden pointer-events-none">
          {DRAGGABLE_ITEMS_DATA.map((item, index) => {
            const dragOffset = draggedItems[item.id] || { x: 0, y: 0, zIndex: 10 };
            const isPasted = pastedItemsCount > index;

            return (
              <div
                key={item.id}
                className={`absolute pointer-events-auto select-none cursor-grab active:cursor-grabbing transition-shadow ${isPasted ? 'opacity-100 scale-100' : 'opacity-0 scale-50 pointer-events-none'} ${activeDragId === item.id ? 'shadow-2xl z-[999]' : 'shadow-md hover:shadow-xl'}`}
                style={{
                  left: `${item.initialX}%`,
                  top: `${item.initialY}%`,
                  transform: `translate(${dragOffset.x}px, ${dragOffset.y}px) rotate(${item.initialRot}deg) scale(${item.scale || 1})`,
                  zIndex: dragOffset.zIndex,
                  transition: activeDragId === item.id ? 'none' : 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease-out'
                }}
                onMouseDown={(e) => handleDragStart(item.id, e)}
                onTouchStart={(e) => handleDragStart(item.id, e)}
                onClick={(e) => spawnGoldBurst(e.clientX, e.clientY)}
              >
                {/* Render Profile Photo Polaroid */}
                {item.type === 'profile' && (
                  <div className="bg-white p-3 pb-8 rounded-sm w-36 border border-black/5 hover:-rotate-2 transition-all">
                    <div className="aspect-square w-full overflow-hidden border border-black/5 rounded-xs bg-[#F5E6E3]">
                      <ImageWithFallback 
                        localNames={['profile', 'avatar']}
                        fallbackUrl={item.imageUrl || ''} 
                        customUrl={customImages['profile']}
                        alt={item.content} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="font-serif text-sm text-center mt-3 text-[#7A696C] italic select-none">
                      {item.content}
                    </div>
                  </div>
                )}

                {/* Render Emojis Stickers */}
                {item.type === 'emoji' && (
                  <span className="text-6xl drop-shadow-md select-none transform transition-transform hover:scale-110 active:scale-95 block">
                    {item.content}
                  </span>
                )}

                {/* Render Text Card */}
                {item.type === 'card' && (
                  <div className="bg-white/95 backdrop-blur-xs border border-[#C8A261]/20 rounded-2xl p-5 w-64 text-left">
                    <div className="flex items-center gap-2.5 mb-2.5 border-b border-[#FCF8F0] pb-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#E2C2BD] to-[#F3E5AB] text-[#631B26] flex items-center justify-center font-bold text-sm">
                        G
                      </div>
                      <div>
                        <div className="font-bold text-xs text-[#430E16]">Gefei Zhang</div>
                        <div className="text-[10px] text-[#7A696C]">{item.subContent}</div>
                      </div>
                    </div>
                    <p className="text-xs text-[#2B1D20] leading-relaxed select-none">
                      {item.content}
                    </p>
                  </div>
                )}

                {/* Render Paper Note */}
                {item.type === 'note' && (
                  <div className="bg-[#FFFDF4]/95 border border-[#C8A261]/15 rounded-xl p-4 w-48 text-left relative">
                    <div className="absolute right-4 -top-2.5 w-2.5 h-7 bg-[#C8A261]/15 border border-[#C8A261] rounded-full opacity-70"></div>
                    <p className="text-xs text-[#7A696C] font-semibold flex items-center gap-1.5 select-none">
                      {item.content}
                    </p>
                  </div>
                )}

                {/* Render Stamp */}
                {item.type === 'stamp' && (
                  <div className="w-32 h-24 bg-white rounded-2xl flex flex-col items-center justify-center p-2 border border-[#C8A261]/10 shadow-sm relative">
                    <span className="font-serif font-black text-xl text-[#9F4A56] tracking-wider select-none">{item.content}</span>
                    <span className="text-[10px] text-[#7A696C] font-semibold mt-1 select-none text-center">{item.subContent}</span>
                  </div>
                )}
              </div>
            );
          })}

          {/* 8 Drag-and-drop Photo slots mapping directly to user's photography works */}
          {PHOTOGRAPHY_WORKS.slice(0, 8).map((work, idx) => {
            const dragId = `photo_slot_${work.id}`;
            const dragOffset = draggedItems[dragId] || { x: 0, y: 0, zIndex: 10 };
            const isPasted = pastedItemsCount > (DRAGGABLE_ITEMS_DATA.length + idx);

            // Scattered placements for photography slots on the landing desktop
            const initialPlacements = [
              { x: 12, y: 18, rot: -7, landscape: true },
              { x: 74, y: 15, rot: 9, landscape: false },
              { x: 78, y: 44, rot: -11, landscape: true },
              { x: 50, y: 72, rot: 5, landscape: false },
              { x: 73, y: 70, rot: -5, landscape: true },
              { x: 5, y: 74, rot: 12, landscape: false },
              { x: 34, y: 76, rot: -8, landscape: true },
              { x: 3, y: 48, rot: 6, landscape: true }
            ];
            const pos = initialPlacements[idx] || { x: 20, y: 20, rot: 0, landscape: true };

            return (
              <div
                key={dragId}
                className={`absolute pointer-events-auto select-none cursor-grab active:cursor-grabbing transition-shadow ${isPasted ? 'opacity-100 scale-100' : 'opacity-0 scale-50 pointer-events-none'} ${activeDragId === dragId ? 'shadow-2xl z-[999]' : 'shadow-md hover:shadow-lg'}`}
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  transform: `translate(${dragOffset.x}px, ${dragOffset.y}px) rotate(${pos.rot}deg)`,
                  zIndex: dragOffset.zIndex,
                  width: pos.landscape ? '155px' : '110px',
                  transition: activeDragId === dragId ? 'none' : 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease-out'
                }}
                onMouseDown={(e) => handleDragStart(dragId, e)}
                onTouchStart={(e) => handleDragStart(dragId, e)}
                onClick={(e) => spawnGoldBurst(e.clientX, e.clientY)}
              >
                <div className="bg-white p-2.5 pb-7 rounded-sm border border-black/5 hover:scale-[1.03] transition-all">
                  <div 
                    className="overflow-hidden border border-black/5 rounded-xs bg-[#F5E6E3]"
                    style={{ aspectRatio: pos.landscape ? '4/3' : '3/4' }}
                  >
                    <ImageWithFallback 
                      localNames={[work.id, String(PHOTOGRAPHY_WORKS.findIndex(w => w.id === work.id) + 1)]}
                      fallbackUrl={work.url} 
                      customUrl={customImages[work.id]}
                      alt={work.title} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-[10px] text-center mt-2.5 text-[#7A696C]/90 font-serif font-semibold truncate px-1">
                    {work.title}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* BOTTOM ENTER PORTFOLIO BUTTON & SOCIALS */}
        <div className="max-w-xl mx-auto w-full text-center relative z-20 flex flex-col items-center gap-5 mt-auto">
          <a
            href="#hero"
            onClick={(e) => {
              playClick();
              spawnGoldBurst(e.clientX, e.clientY);
            }}
            className="group px-8 py-4 bg-[#631B26] hover:bg-[#430E16] text-[#FCF8F0] font-serif rounded-full text-lg shadow-xl hover:shadow-2xl flex items-center gap-3 transition-all hover:-translate-y-1 active:translate-y-0"
          >
            ENTER PORTFOLIO / 进入作品集
            <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-sm transition-transform group-hover:translate-y-1">
              ↓
            </span>
          </a>
          
          <div className="flex gap-6 font-serif text-xs md:text-sm text-[#7A696C] font-semibold">
            <a href="mailto:z1551zgf@163.com" className="hover:text-[#631B26] transition-colors flex items-center gap-1">
              📧 z1551zgf@163.com
            </a>
            <a href="tel:18202651936" className="hover:text-[#631B26] transition-colors flex items-center gap-1">
              📞 18202651936
            </a>
          </div>
        </div>
      </section>

      {/* Lace Edge Divider */}
      <div className="h-3 w-full opacity-25" style={{
        backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 12' preserveAspectRatio='none'><path d='M0,12 C5,12 5,0 10,0 C15,0 15,12 20,12 Z' fill='%23631B26'/></svg>")`,
        backgroundRepeat: 'repeat-x',
        backgroundSize: '20px 12px'
      }} />

      {/* ---------- 2. HERO PAGE (Pink & Mint Kaleidoscope) ---------- */}
      <header id="hero" className="relative min-h-screen flex items-center justify-center py-24 px-4 overflow-hidden z-10">
        {/* Soft Kaleidoscope radial repeating patterns */}
        <div className="absolute inset-0 z-0 opacity-45 pointer-events-none" style={{
          backgroundImage: `repeating-conic-gradient(from 8deg at 50% 50%, rgba(232,139,158,0.22) 0deg 11deg, rgba(255,244,243,0.52) 11deg 21deg, rgba(161,211,192,0.18) 21deg 31deg, rgba(251,215,222,0.26) 31deg 42deg)`,
          filter: 'blur(1px)'
        }} />

        <div className="max-w-4xl mx-auto text-center flex flex-col items-center relative z-10 w-full">
          <span className="px-4 py-1.5 bg-[#F5E6E3] border border-[#631B26]/10 text-[#631B26] font-serif text-xs font-semibold rounded-full tracking-wider mb-6 shadow-xs">
            JOURNALISM · 视觉与叙事探索者
          </span>

          {/* Centered Kaleidoscope Circular Wreath */}
          <div className="relative w-[min(540px,92vw)] aspect-square flex items-center justify-center mb-8 filter drop-shadow-2xl">
            
            {/* Spinning decorative frame layers */}
            <div className="absolute inset-0 rounded-full border border-[#C8A261]/25 animate-spin" style={{ animationDuration: '45s' }} />
            <div className="absolute inset-[6%] rounded-full border-2 border-dashed border-[#E2C2BD] animate-spin" style={{ animationDuration: '30s', animationDirection: 'reverse' }} />
            <div className="absolute inset-[12%] rounded-full border border-dotted border-[#BFCFC5] animate-spin" style={{ animationDuration: '20s' }} />

            {/* Wreath Main Bezel */}
            <div className="absolute inset-[15%] rounded-full border-4 border-[#C8A261]/40 bg-[#FCF8F0] shadow-inner flex items-center justify-center p-3 animate-[floatFrame_8s_ease-in-out_infinite]">
              
              {/* Spinning background floral pattern */}
              <div 
                className="absolute inset-0 rounded-full opacity-65 mix-blend-multiply animate-spin" 
                style={{
                  animationDuration: '54s',
                  backgroundImage: `repeating-conic-gradient(from 0deg, #f4b3c1 0deg 12deg, #fff2f2 12deg 23deg, #bde1d2 23deg 34deg, #f9d5dc 34deg 45deg)`,
                  backgroundSize: 'cover'
                }}
              />

              {/* Central Glass Core */}
              <div className="absolute inset-[10%] rounded-full bg-[#FCF8F0]/85 backdrop-blur-md border-2 border-double border-[#C8A261] shadow-md flex flex-col justify-center items-center p-6 text-center z-10">
                {/* Typewriter Title */}
                <h1 className="font-serif font-black text-[#9F4A56] text-5xl md:text-6.5xl leading-tight mb-1 tracking-wider drop-shadow-xs">
                  {typedName || '张格菲'}
                </h1>
                
                {/* Typewriter Sub */}
                <p className="font-serif font-bold text-[#631B26] text-lg md:text-xl tracking-widest mt-1 min-h-[1.5rem]">
                  {typedSub}
                </p>

                {/* Flowing English Tagline */}
                <p className="font-rococo text-[#9F4A56] text-xl md:text-2xl tracking-normal mt-3 leading-none opacity-90 min-h-[1.5rem]">
                  {typedEn}
                </p>
              </div>
            </div>

            {/* Small decorative stickers around the wreath */}
            <span className="absolute top-[10%] left-[8%] text-4xl select-none rotate-[-12deg] drop-shadow-md">👒</span>
            <span className="absolute bottom-[10%] right-[6%] text-4xl select-none rotate-[15deg] drop-shadow-md">🍵</span>
            <span className="absolute top-[8%] right-[10%] text-2xl select-none text-[#C8A261]">✦</span>
            <span className="absolute bottom-[12%] left-[10%] text-2xl select-none text-[#C8A261]">✦</span>
          </div>

          {/* Elegant gold hand fan vector design */}
          <div className="w-16 h-8 text-[#C8A261]/40 mb-6 flex flex-col items-center">
            <svg viewBox="0 0 100 50" className="w-full h-full fill-none stroke-current stroke-[1.5]">
              <path d="M 10,45 C 10,45 30,10 50,10 C 70,10 90,45 90,45 Z" />
              <path d="M 50,45 L 10,45 M 50,45 L 20,30 M 50,45 L 35,18 M 50,45 L 50,10 M 50,45 L 65,18 M 50,45 L 80,30 M 50,45 L 90,45" strokeWidth="1" />
              <circle cx="50" cy="45" r="3" className="fill-current" />
            </svg>
          </div>

          <p className="font-serif text-[#631B26] font-semibold text-lg md:text-xl tracking-widest mb-4">
            Art, Story & Endless Curiosity
          </p>

          <p className="text-sm md:text-base text-[#7A696C] max-w-xl leading-relaxed mb-8">
            我习惯用镜头、文字和设计来感知世界。无论是纪实的人文影像，还是充满想象的视觉生成，亦或是一段有温度的故事，都是我与世界对话的方式，不设限地探索每一个灵感。
          </p>

          <div className="flex gap-4">
            <a 
              href="#work" 
              onClick={playClick}
              className="px-7 py-3 bg-[#631B26] hover:bg-[#430E16] text-[#FCF8F0] text-sm font-semibold rounded-full shadow-lg flex items-center gap-2 transition-all active:scale-98"
            >
              作品原作展示 <ChevronRight className="w-4 h-4" />
            </a>
            <a 
              href="#contact" 
              onClick={playClick}
              className="px-7 py-3 bg-[#FCF8F0] hover:bg-[#F5E6E3] border-2 border-[#631B26]/30 text-[#631B26] text-sm font-semibold rounded-full flex items-center gap-2 transition-all active:scale-98"
            >
              与我联系
            </a>
          </div>

          <div className="flex flex-wrap gap-2 justify-center mt-12 max-w-lg">
            {['VISUAL STORYTELLING', 'AESTHETIC EXPLORATION', 'PHOTOGRAPHY / VISUAL', 'AI GENERATED CONTENT', 'CREATIVE CURATION'].map(tag => (
              <span key={tag} className="text-[10px] tracking-wider font-semibold text-[#7A696C] bg-[#7A696C]/6 border border-[#7A696C]/10 px-3 py-1.5 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* ---------- 3. STATS HIGHLIGHTS BAND ---------- */}
      <section className="bg-[#631B26] py-16 relative overflow-hidden z-10">
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=1200&q=80')`,
          backgroundSize: 'cover'
        }} />

        <div className="max-w-6xl mx-auto px-4 text-center relative z-10">
          <h2 className="font-serif font-bold text-2xl md:text-3.5xl text-[#FCF8F0] mb-2 tracking-wide">
            Highlights · 创作足迹与连结
          </h2>
          <p className="font-rococo text-[#F3E5AB] text-lg md:text-2xl mb-12">
            Art, Story & Endless Curiosity
          </p>

          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            {[
              { n: '30+', l: '深度原创叙事' },
              { n: '4w+', l: '单月受众连结' },
              { n: '34', l: '乡村小学连结' },
              { n: '500+', l: '摄影艺术共创' },
              { n: '1500+', l: '摄影展浏览人次' }
            ].map((stat, idx) => (
              <div 
                key={idx} 
                className="w-32 h-32 md:w-36 md:h-36 rounded-full bg-[#FCF8F0] border-4 border-double border-[#C8A261] flex flex-col items-center justify-center shadow-lg transition-transform hover:scale-105"
                style={{ transform: `rotate(${(idx % 2 === 0 ? -3 : 3) + Math.random() * 2}deg)` }}
                onClick={(e) => { playClick(); spawnGoldBurst(e.clientX, e.clientY); }}
              >
                <span className="font-serif font-black text-2xl md:text-3xl text-[#430E16]">{stat.n}</span>
                <span className="text-[10px] md:text-xs text-[#7A696C] font-semibold mt-1 px-2 leading-tight">{stat.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pearl Divider */}
      <div className="flex justify-center gap-1.5 my-16">
        {[1, 2, 3, 4, 5, 6, 7].map(i => (
          <div key={i} className="w-2.5 h-2.5 rounded-full shadow-md" style={{
            background: 'radial-gradient(circle at 3px 3px, #ffffff, #f7d2c4 65%, #cfa8ae)'
          }} />
        ))}
      </div>

      {/* ---------- 4. ABOUT SECTION ---------- */}
      <section id="about" className="py-12 px-4 z-10 relative">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="font-rococo text-4xl text-[#C8A261] font-medium block mb-1">ABOUT ME</span>
            <h2 className="font-serif font-black text-3xl md:text-4.5xl text-[#430E16] inline-block relative after:content-['❦'] after:block after:text-[#C8A261] after:text-lg after:mt-1">
              用镜头观察，用文字记录
            </h2>
            <span className="font-rococo text-[#7A696C] text-xl block mt-2">Art, Story & Endless Curiosity</span>
          </div>

          <div className="grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-7 text-left">
              <h3 className="font-serif font-bold text-xl md:text-2xl text-[#430E16] leading-relaxed mb-6">
                新闻学训练赋予我<span className="text-[#631B26] border-b-2 border-dashed border-[#C8A261] pb-1 font-black">敏锐的感知力</span>，而不断的实践让我学会如何用作品<span className="text-[#631B26] border-b-2 border-dashed border-[#C8A261] pb-1 font-black">传递温度与力量</span>。
              </h3>
              <div className="text-sm md:text-base text-[#7A696C] leading-relaxed space-y-4 mb-8">
                <p>
                  无论是独立策划一场校级摄影展，还是为不同的项目撰写故事，我都试图在跨界中寻找新的可能。设计、影像、文字、策划——它们没有边界。
                </p>
                <p>
                  它们都是我探索世界和表达自我的语言。我不希望被单一的方向定义，在这个作品集里，你将看到我对视觉美学与叙事的持续探索。
                </p>
              </div>

              <div className="flex gap-6 border-t border-[#631B26]/10 pt-6">
                {[
                  { n: '新闻学', l: '跨界探索' },
                  { n: '多元', l: '视觉创作者' },
                  { n: '无界', l: '艺术表达' }
                ].map((item, idx) => (
                  <div key={idx} className="border-l border-[#631B26]/15 pl-5 first:border-l-0 first:pl-0">
                    <span className="font-serif text-xl md:text-2xl font-black text-[#631B26] block">{item.n}</span>
                    <span className="text-[10px] text-[#7A696C] font-bold uppercase tracking-wider block mt-0.5">{item.l}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-5 flex justify-center">
              {/* Polaroid Frame */}
              <div 
                onClick={(e) => spawnGoldBurst(e.clientX, e.clientY)}
                className="bg-white p-4.5 pb-12 rounded-sm w-72 shadow-xl border border-black/5 hover:rotate-0 transition-all duration-300 transform rotate-[3deg] relative"
              >
                <div className="absolute top-[-14px] left-1/2 -translate-x-1/2 -rotate-2 w-24 h-7 bg-[#C8A261]/25 backdrop-blur-xs border-x border-dashed border-[#C8A261]/50"></div>
                <div className="aspect-square w-full overflow-hidden border border-black/5 rounded-xs bg-[#F5E6E3]">
                  <ImageWithFallback 
                    localNames={['profile', 'avatar']}
                    fallbackUrl="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" 
                    customUrl={customImages['profile']}
                    alt="Gefei Portrait" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="font-serif text-base text-center mt-4 text-[#7A696C] italic select-none">
                  Gefei · 创作花絮
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pearl Divider */}
      <div className="flex justify-center gap-1.5 my-16">
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} className="w-2.5 h-2.5 rounded-full shadow-md" style={{
            background: 'radial-gradient(circle at 3px 3px, #ffffff, #f7d2c4 65%, #cfa8ae)'
          }} />
        ))}
      </div>

      {/* ---------- 5. EXPERIENCE (TIMELINE) ---------- */}
      <section id="experience" className="py-12 px-4 z-10 relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="font-rococo text-4xl text-[#C8A261] font-medium block mb-1">EXPERIENCE</span>
            <h2 className="font-serif font-black text-3xl md:text-4.5xl text-[#430E16] inline-block relative after:content-['❦'] after:block after:text-[#C8A261] after:text-lg after:mt-1">
              实习经历
            </h2>
            <span className="font-rococo text-[#7A696C] text-xl block mt-2">Art, Story & Endless Curiosity</span>
          </div>

          <div className="relative border-l-2 border-dashed border-[#C8A261]/50 pl-8 space-y-12 ml-4">
            {[
              {
                date: '2026.02 — 2026.06',
                org: '东方甄选（北京）科技有限公司',
                role: '品牌叙事与内容策划',
                bulletPoints: [
                  '围绕新品上市、产品教育、品牌信任建设等主题独立撰稿，产出 brand 公关稿件 30+ 篇，最高单篇阅读量 3.9w+',
                  '基于用户舆情与评论反馈开展竞品调研，输出品牌溯源与品控相关内容，帮助降低用户决策顾虑',
                  '收集社区用户对服饰品类的核心反馈并同步相关部门，推动服饰线迭代，新增更贴近日常场景的产品系列'
                ]
              },
              {
                date: '2025.09 — 2026.01',
                org: '北京市童年一课助学发展中心',
                role: '内容专栏主理与传播',
                bulletPoints: [
                  '按内容垂类在抖音、小红书、B站等平台筛选并触达 KOL，成功促成 16 位达人深度合作，覆盖 34 所乡村小学',
                  '独立策划并执行「公益星计划」等品牌栏目，完成 8 篇原创推文全周期管理（选题→撰写→秀米/Canva排版），推文打开率提升 20%',
                  '独立搭建标准化写作 SOP（选题框架、叙事结构等），沉淀为品牌部可复用文档库'
                ]
              }
            ].map((exp, idx) => (
              <div key={idx} className="relative group">
                {/* Timeline badge node */}
                <div className="absolute -left-[41px] top-1.5 w-5 h-5 rounded-full bg-[#FCF8F0] border-4 border-[#631B26] shadow-sm z-10 group-hover:scale-110 transition-transform" />
                
                <div className="text-sm font-semibold text-[#631B26] tracking-wider mb-2 font-serif">
                  {exp.date}
                </div>
                
                <div className="bg-[#F5E6E3]/30 border border-[#631B26]/10 p-1.5 rounded-2xl shadow-xs transition-all hover:translate-y-[-2px] hover:shadow-md">
                  <div className="bg-white p-6 rounded-xl border border-[#C8A261]/15">
                    <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
                      <h4 className="font-serif font-bold text-lg md:text-xl text-[#430E16]">{exp.org}</h4>
                      <span className="text-[10px] md:text-xs font-bold text-[#631B26] bg-[#F5E6E3] px-3 py-1 rounded-full border border-[#631B26]/10">
                        {exp.role}
                      </span>
                    </div>

                    <ul className="text-xs md:text-sm text-[#7A696C] space-y-2">
                      {exp.bulletPoints.map((bp, i) => (
                        <li key={i} className="pl-5 relative before:content-['✦'] before:absolute before:left-0 before:text-[#C8A261] before:text-xs before:top-0.5">
                          {bp}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pearl Divider */}
      <div className="flex justify-center gap-1.5 my-16">
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} className="w-2.5 h-2.5 rounded-full shadow-md" style={{
            background: 'radial-gradient(circle at 3px 3px, #ffffff, #f7d2c4 65%, #cfa8ae)'
          }} />
        ))}
      </div>

      {/* ---------- 6. PROJECTS SECTION ---------- */}
      <section id="projects" className="py-12 px-4 z-10 relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="font-rococo text-4xl text-[#C8A261] font-medium block mb-1">PROJECTS</span>
            <h2 className="font-serif font-black text-3xl md:text-4.5xl text-[#430E16] inline-block relative after:content-['❦'] after:block after:text-[#C8A261] after:text-lg after:mt-1">
              项目经历
            </h2>
            <span className="font-rococo text-[#7A696C] text-xl block mt-2">Art, Story & Endless Curiosity</span>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-[#C8A261]/20 shadow-md relative group hover:scale-[1.01] transition-transform rotate-[0.5deg]">
              <div className="absolute right-5 top-5 w-2.5 h-8 bg-[#C8A261]/15 border border-[#C8A261] rounded-full opacity-60"></div>
              <span className="font-serif text-[#C8A261] text-sm font-semibold tracking-widest block mb-2">2025</span>
              <h3 className="font-serif font-black text-lg md:text-xl text-[#430E16] mb-4">
                「与自然共生」摄影展 · 负责人
              </h3>
              <p className="text-xs md:text-sm text-[#7A696C] leading-relaxed">
                中央民族大学校级摄影展，独立主导创意策划与营销全流程。成功吸引 132 名学生投稿，征集 500+ 摄影作品，最终落地线下主题展区，浏览人次达 1500+。
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-[#C8A261]/20 shadow-md relative group hover:scale-[1.01] transition-transform rotate-[-0.5deg]">
              <div className="absolute right-5 top-5 w-2.5 h-8 bg-[#C8A261]/15 border border-[#C8A261] rounded-full opacity-60"></div>
              <span className="font-serif text-[#C8A261] text-sm font-semibold tracking-widest block mb-2">2026.03 — 2026.06</span>
              <h3 className="font-serif font-black text-lg md:text-xl text-[#430E16] mb-4">
                王饱饱 × BUFFX 新锐品牌对比分析
              </h3>
              <p className="text-xs md:text-sm text-[#7A696C] leading-relaxed">
                《市场营销学》课程项目，个人独立完成，已获课程结业证书。拆解两品牌全渠道投放矩阵与用户画像差异，从生命周期视角总结新锐品牌可持续增长的共性挑战。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pearl Divider */}
      <div className="flex justify-center gap-1.5 my-16">
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} className="w-2.5 h-2.5 rounded-full shadow-md" style={{
            background: 'radial-gradient(circle at 3px 3px, #ffffff, #f7d2c4 65%, #cfa8ae)'
          }} />
        ))}
      </div>

      {/* ---------- 7. PORTFOLIO WORK SCRAPBOOK ---------- */}
      <section id="portfolio" className="py-20 px-4 bg-[#E2ECE6] relative z-10">
        {/* Soft elegant patterned overlay inside portfolio */}
        <div className="absolute inset-0 opacity-[0.06] pointer-events-none z-0" style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=1200&q=80')`,
          backgroundSize: 'cover'
        }} />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <span className="font-rococo text-4xl text-[#C8A261] font-medium block mb-1">PORTFOLIO</span>
            <h2 className="font-serif font-black text-3xl md:text-4.5xl text-[#430E16] inline-block relative after:content-['❦'] after:block after:text-[#C8A261] after:text-lg after:mt-1">
              作品展示
            </h2>
            <span className="font-rococo text-[#7A696C] text-xl block mt-2">Art, Story & Endless Curiosity</span>
          </div>

          {/* FOLDERS GRID PANEL */}
          {currentFolder === null ? (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-5">
              {[
                { id: 'photo', icon: '📷', title: 'Photography', name: '摄影原作', desc: '纪实人像 / 光影风光 / 静物叙事', color: 'bg-[#FFF0F2] border-[#E2C2BD]/40' },
                { id: 'design', icon: '🎨', title: 'Design & AI', name: '设计与AI', desc: '主视觉海报 / AI作图 / 长图排版', color: 'bg-[#FFFBF0] border-[#C8A261]/40', tagBow: true },
                { id: 'expo', icon: '🏛️', title: 'Curation', name: '空间策划', desc: '策展搭建 / 校级线下展区', color: 'bg-[#F6F0FC] border-[#E3D1EE]/40' },
                { id: 'copy', icon: '✍️', title: 'Narratives', name: '品牌文案', desc: '东方甄选稿件 / 原创推文', color: 'bg-[#FAFDF6] border-[#4E645A]/20' },
                { id: 'video', icon: '🎬', title: 'Motion Reel', name: '影音后期', desc: '短视频脚本 / 先导概念片剪辑', color: 'bg-[#F0F6F5] border-[#BFCFC5]/40' }
              ].map((folder, idx) => (
                <div
                  key={folder.id}
                  onClick={() => handleFolderClick(folder.id)}
                  className={`relative ${folder.color} border rounded-2xl p-6 pt-9 text-center cursor-pointer shadow-md hover:shadow-xl hover:-translate-y-2 transition-all min-h-[200px] flex flex-col justify-between group`}
                  style={{
                    transform: `rotate(${(idx % 2 === 0 ? -1 : 1) + Math.random() * 0.5}deg)`
                  }}
                >
                  {/* Retro folder tab element */}
                  <div className="absolute top-[-11px] left-4 w-16 h-3 bg-inherit border-x border-t border-inherit rounded-t-lg" />
                  <div className="absolute right-4 top-2.5 w-2 h-6 bg-[#C8A261]/10 border border-[#C8A261]/40 rounded-full opacity-60"></div>
                  
                  {folder.tagBow && (
                    <div className="absolute top-2 right-2 text-xs opacity-45 select-none">🎀</div>
                  )}

                  <div className="text-4xl mb-3 transform group-hover:scale-110 group-hover:-rotate-6 transition-transform select-none">
                    {folder.icon}
                  </div>

                  <div>
                    <span className="font-serif text-xs font-semibold text-[#631B26] uppercase tracking-wider block">
                      {folder.title}
                    </span>
                    <h3 className="font-serif font-black text-[#430E16] text-base my-1">
                      {folder.name}
                    </h3>
                    <p className="text-[10px] text-[#7A696C] leading-normal mt-1">
                      {folder.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* DETAILS VIEW FOR ACTIVE FOLDER */
            <div className="bg-white rounded-3xl p-6 md:p-10 border border-[#C8A261]/25 shadow-2xl relative">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b-2 border-dashed border-[#C8A261]/25 pb-6 mb-8 gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl select-none">
                    {currentFolder === 'photo' && '📷'}
                    {currentFolder === 'design' && '🎨'}
                    {currentFolder === 'expo' && '🏛️'}
                    {currentFolder === 'copy' && '✍️'}
                    {currentFolder === 'video' && '🎬'}
                  </span>
                  <h3 className="font-serif font-black text-2xl text-[#430E16]">
                    {currentFolder === 'photo' && 'PHOTOGRAPHY · 摄影原作'}
                    {currentFolder === 'design' && 'DESIGN & AI · 设计与AI'}
                    {currentFolder === 'expo' && 'CURATION · 空间策划'}
                    {currentFolder === 'copy' && 'NARRATIVES · 品牌文案'}
                    {currentFolder === 'video' && 'MOTION REELS · 影音后期'}
                  </h3>
                </div>
                <button
                  onClick={() => { playPaperRustle(); setCurrentFolder(null); }}
                  className="font-serif text-sm bg-[#F5E6E3] hover:bg-[#631B26] hover:text-[#FCF8F0] text-[#631B26] px-5 py-2 rounded-full border border-[#631B26]/12 transition-all hover:-translate-x-1"
                >
                  ← BACK TO DESKTOP
                </button>
              </div>

              {/* PHOTOGRAPHY FOLDER GALLERY DETAIL (Renders the 16 real photos!) */}
              {currentFolder === 'photo' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                  {PHOTOGRAPHY_WORKS.map((work) => (
                    <div 
                      key={work.id}
                      onClick={() => { playClick(); setSelectedPhoto(work); }}
                      className="bg-white p-3.5 pb-10 rounded-sm border border-black/5 hover:-rotate-1 hover:scale-[1.02] shadow-md hover:shadow-xl transition-all cursor-pointer relative group"
                    >
                      {/* Ribbon Bow on some cards */}
                      {['tiger', 'goldfish', 'girl', 'cherry'].includes(work.id) && (
                        <div className="absolute top-2.5 right-2.5 text-xs opacity-50">🎀</div>
                      )}

                      <div className="aspect-[4/3] overflow-hidden border border-black/5 rounded-xs bg-[#F5E6E3]">
                        <ImageWithFallback 
                          localNames={[work.id, String(PHOTOGRAPHY_WORKS.findIndex(w => w.id === work.id) + 1)]}
                          fallbackUrl={work.url} 
                          customUrl={customImages[work.id]}
                          alt={work.title} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      
                      <div className="mt-4">
                        <span className="text-[9px] tracking-wider font-bold text-[#C8A261] uppercase bg-[#C8A261]/10 px-2.5 py-0.5 rounded-full">
                          {work.category}
                        </span>
                        <h4 className="font-serif font-black text-sm text-[#430E16] mt-2 mb-1">
                          {work.title}
                        </h4>
                        <div className="text-[10px] text-[#7A696C] font-semibold flex items-center gap-1">
                          <span>📍 {work.location}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* DESIGN FOLDER DETAIL */}
              {currentFolder === 'design' && (
                <div className="space-y-10">
                  {/* Title & Magazine introduction */}
                  <div className="bg-[#C8A261]/5 rounded-2xl p-6 border border-[#C8A261]/20 text-left">
                    <span className="text-xs font-bold font-serif tracking-widest text-[#631B26] uppercase block mb-1">
                      MAGAZINE & AI VISUAL · 杂志排版与AI视觉探索
                    </span>
                    <h4 className="font-serif font-black text-[#430E16] text-xl md:text-2xl mb-3">
                      《时空迷局》科幻悬疑电影主题杂志设计 & 衍生艺术
                    </h4>
                    <p className="text-xs md:text-sm text-[#7A696C] leading-relaxed max-w-4xl">
                      此板块展示了独立策划并设计的科幻悬疑电影深度解析杂志《时空迷局》（共6页）。作品旨在通过现代主义非对称网格、强烈冷暖对比度与大色块碰撞，解构极高概念电影中的时空交错。同时结合AI生成艺术与商业分析长图，展现全链路、跨维度的综合排版设计能力。
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* LEFT COLUMN: INTERACTIVE MAGAZINE SLIDER (7 cols) */}
                    <div className="lg:col-span-7 bg-white p-4.5 pb-6 rounded-2xl border border-black/5 shadow-lg relative flex flex-col">
                      <div className="absolute top-4 left-6 z-20 bg-[#631B26] text-[#FCF8F0] font-mono text-[10px] font-bold px-3 py-1 rounded-full shadow-xs tracking-widest uppercase">
                        {MAGAZINE_IMAGES[magazineIndex].category}
                      </div>

                      {/* Main Image Container */}
                      <div className="relative aspect-[3/4] max-w-[440px] mx-auto w-full rounded-xl overflow-hidden bg-[#F5E6E3] border border-black/5 shadow-inner group">
                        <ImageWithFallback 
                          localNames={[MAGAZINE_IMAGES[magazineIndex].id]}
                          fallbackUrl={MAGAZINE_IMAGES[magazineIndex].url} 
                          customUrl={customImages[MAGAZINE_IMAGES[magazineIndex].id]}
                          alt={MAGAZINE_IMAGES[magazineIndex].title}
                          className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                        />

                        {/* Slider arrows overlays */}
                        <button
                          onClick={handlePrevMagazine}
                          className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/40 hover:bg-[#631B26]/90 text-white backdrop-blur-xs transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 hover:scale-105 active:scale-95 z-20 shadow-md flex items-center justify-center"
                          title="上一页"
                        >
                          <svg className="w-5 h-5 stroke-current fill-none stroke-[2.5]" viewBox="0 0 24 24">
                            <path d="M15 19l-7-7 7-7" />
                          </svg>
                        </button>
                        <button
                          onClick={handleNextMagazine}
                          className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/40 hover:bg-[#631B26]/90 text-white backdrop-blur-xs transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 hover:scale-105 active:scale-95 z-20 shadow-md flex items-center justify-center"
                          title="下一页"
                        >
                          <svg className="w-5 h-5 stroke-current fill-none stroke-[2.5]" viewBox="0 0 24 24">
                            <path d="M9 5l7 7-7 7" />
                          </svg>
                        </button>

                        {/* Slide counters */}
                        <div className="absolute bottom-4 right-4 bg-black/50 text-[#FCF8F0] font-mono text-xs px-3 py-1.5 rounded-md backdrop-blur-xs select-none">
                          PAGE {magazineIndex + 1} / {MAGAZINE_IMAGES.length}
                        </div>
                      </div>

                      {/* Navigation Bullet Dots & Interactive Indicators */}
                      <div className="flex justify-center gap-2 mt-4.5 mb-4">
                        {MAGAZINE_IMAGES.map((_, i) => (
                          <button
                            key={i}
                            onClick={() => { playClick(); setMagazineIndex(i); }}
                            className={`h-2.5 rounded-full transition-all duration-300 ${i === magazineIndex ? 'w-8 bg-[#631B26]' : 'w-2.5 bg-[#C8A261]/35 hover:bg-[#631B26]/40'}`}
                            title={`跳转至第 ${i + 1} 页`}
                          />
                        ))}
                      </div>

                      {/* Info & Caption display */}
                      <div className="border-t border-black/5 pt-4 text-left">
                        <div className="flex justify-between items-baseline gap-2 mb-2">
                          <h5 className="font-serif font-black text-base text-[#430E16]">
                            {MAGAZINE_IMAGES[magazineIndex].title}
                          </h5>
                          <span className="font-serif text-[10px] font-bold text-[#C8A261] uppercase tracking-wider bg-[#C8A261]/10 px-2.5 py-0.5 rounded-full shrink-0 max-w-[180px] truncate">
                            🎬 影片专题: {MAGAZINE_IMAGES[magazineIndex].movie}
                          </span>
                        </div>
                        <p className="text-xs md:text-sm text-[#7A696C] leading-relaxed">
                          {MAGAZINE_IMAGES[magazineIndex].description}
                        </p>
                      </div>
                    </div>

                    {/* RIGHT COLUMN: ADDITIONAL METRICS & DETAILS (5 cols) */}
                    <div className="lg:col-span-5 space-y-6 text-left">
                      {/* Interactive slide-controlling card list */}
                      <div className="bg-[#FCF8F0] border border-[#C8A261]/25 p-5 rounded-2xl shadow-sm space-y-3">
                        <h4 className="font-serif font-bold text-xs text-[#7A696C] tracking-widest uppercase mb-1">
                          📖 杂志内页目录 / INDEX
                        </h4>
                        <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                          {MAGAZINE_IMAGES.map((item, idx) => (
                            <button
                              key={item.id}
                              onClick={() => { playClick(); setMagazineIndex(idx); }}
                              className={`w-full text-left p-3 rounded-xl border transition-all flex items-center gap-3.5 ${idx === magazineIndex ? 'bg-[#631B26] border-[#631B26] text-[#FCF8F0]' : 'bg-white border-black/5 hover:border-[#C8A261]/40 text-[#430E16]'}`}
                            >
                              <span className={`w-5.5 h-5.5 rounded-full flex items-center justify-center font-mono text-[10px] font-bold shrink-0 ${idx === magazineIndex ? 'bg-white/20 text-[#FCF8F0]' : 'bg-[#F5E6E3] text-[#631B26]'}`}>
                                0{idx + 1}
                              </span>
                              <div className="min-w-0">
                                <p className="font-serif font-bold text-xs truncate leading-tight">{item.title}</p>
                                <p className={`text-[9px] mt-0.5 truncate ${idx === magazineIndex ? 'text-[#FCF8F0]/85' : 'text-[#7A696C]'}`}>{item.movie}</p>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* AI generated art section with 2 images */}
                      <div className="bg-[#FAFDF6] border border-[#4E645A]/20 p-5 rounded-2xl shadow-sm space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] tracking-wider font-bold text-[#2C4A3E] bg-[#FAFDF6] px-2.5 py-1 rounded-full inline-block border border-[#4E645A]/10">
                            AI 生成艺术 · 概念设计
                          </span>
                          <span className="text-[9px] font-mono font-bold text-[#4E645A]/80">2 幅意境之作</span>
                        </div>
                        <div>
                          <h4 className="font-serif font-black text-[#430E16] text-base">《镜中凡尔赛》AI 意境生图系列</h4>
                          <p className="text-xs text-[#7A696C] mt-1.5 leading-relaxed">
                            基于 Midjourney 与可灵的洛可可古典幻想美学艺术实践，深度探索AI生图提示词工程与图像局部重绘。
                          </p>
                        </div>

                        {/* Grid displaying the 2 AI Art pictures */}
                        <div className="grid grid-cols-2 gap-3.5 pt-1">
                          {AI_ART_IMAGES.map((art) => (
                            <div 
                              key={art.id} 
                              className="group cursor-pointer text-left space-y-2 bg-white/50 hover:bg-white p-2 rounded-xl border border-black/5 hover:border-[#4E645A]/35 transition-all shadow-xs"
                              onClick={() => {
                                playClick();
                                setSelectedPhoto({
                                  id: art.id,
                                  title: art.title,
                                  category: art.category,
                                  location: 'AI 意境生图 · 图像局部重绘',
                                  description: `${art.description}\n\n[提示词 / Prompt]:\n${art.prompt}`,
                                  url: art.url
                                });
                              }}
                            >
                              <div className="aspect-[3/4] rounded-lg overflow-hidden bg-[#F5E6E3] border border-black/5 relative">
                                <ImageWithFallback 
                                  localNames={[art.id]}
                                  fallbackUrl={art.url} 
                                  customUrl={customImages[art.id]}
                                  alt={art.title}
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                  <span className="text-[10px] font-bold text-white bg-black/60 px-2 py-1 rounded-md tracking-wider">点击放大</span>
                                </div>
                              </div>
                              <div className="px-0.5 min-w-0">
                                <p className="font-serif font-bold text-[11px] text-[#430E16] truncate leading-tight">{art.title}</p>
                                <p className="text-[9px] text-[#7A696C] mt-1 truncate">提示词工程实践</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="bg-[#F6F0FC] border border-[#E3D1EE]/30 p-5 rounded-2xl shadow-sm space-y-3">
                        <span className="text-[10px] tracking-wider font-bold text-[#631B26] bg-[#F6F0FC] px-2.5 py-1 rounded-full inline-block">
                          长图排版与商业分析
                        </span>
                        <h4 className="font-serif font-black text-[#430E16] text-base">品牌分析长图排版实践</h4>
                        <p className="text-xs md:text-sm text-[#7A696C] leading-relaxed">
                          王饱饱与BUFFX调研信息图，运用Canva与秀米精细排版，注重学术数据可视化、配色和谐与信息层级美感。
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* CURATION FOLDER DETAIL */}
              {currentFolder === 'expo' && (
                <div className="space-y-10">
                  {/* Title & Exhibition introduction */}
                  <div className="bg-[#631B26]/5 rounded-2xl p-6 border border-[#631B26]/10 text-left">
                    <span className="text-xs font-bold font-serif tracking-widest text-[#C8A261] uppercase block mb-1">
                      PROJECT CURATION · 独立空间策划
                    </span>
                    <h4 className="font-serif font-black text-[#430E16] text-xl md:text-2xl mb-3">
                      《草木之歌》乡村教育与自然共生主题摄影展
                    </h4>
                    <p className="text-xs md:text-sm text-[#7A696C] leading-relaxed max-w-4xl">
                      本展区是由我独立主导、落地于中央民族大学艺术长廊的线下艺术装置展览。展览不仅展示了132名创作者与500余幅优秀原创纪实影像，更通过植物、干花和复古陈列道具的组合，搭建了一个人与自然、教育与生命的通感表达空间。
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* LEFT COLUMN: INTERACTIVE SLIDER (7 cols on large screen) */}
                    <div className="lg:col-span-7 bg-white p-4.5 pb-6 rounded-2xl border border-black/5 shadow-lg relative flex flex-col">
                      <div className="absolute top-4 left-6 z-20 bg-[#631B26] text-[#FCF8F0] font-mono text-[10px] font-bold px-3 py-1 rounded-full shadow-xs tracking-widest uppercase">
                        {CURATION_IMAGES[curationIndex].category}
                      </div>

                      {/* Main Image Container */}
                      <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#F5E6E3] border border-black/5 shadow-inner group">
                        <ImageWithFallback 
                          localNames={[CURATION_IMAGES[curationIndex].id]}
                          fallbackUrl={CURATION_IMAGES[curationIndex].url} 
                          customUrl={customImages[CURATION_IMAGES[curationIndex].id]}
                          alt={CURATION_IMAGES[curationIndex].title}
                          className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                        />

                        {/* Slider arrows overlays */}
                        <button
                          onClick={handlePrevCuration}
                          className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/40 hover:bg-[#631B26]/90 text-white backdrop-blur-xs transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 hover:scale-105 active:scale-95 z-20 shadow-md flex items-center justify-center"
                          title="上一张"
                        >
                          <svg className="w-5 h-5 stroke-current fill-none stroke-[2.5]" viewBox="0 0 24 24">
                            <path d="M15 19l-7-7 7-7" />
                          </svg>
                        </button>
                        <button
                          onClick={handleNextCuration}
                          className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/40 hover:bg-[#631B26]/90 text-white backdrop-blur-xs transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 hover:scale-105 active:scale-95 z-20 shadow-md flex items-center justify-center"
                          title="下一张"
                        >
                          <svg className="w-5 h-5 stroke-current fill-none stroke-[2.5]" viewBox="0 0 24 24">
                            <path d="M9 5l7 7-7 7" />
                          </svg>
                        </button>

                        {/* Slide counters */}
                        <div className="absolute bottom-4 right-4 bg-black/50 text-[#FCF8F0] font-mono text-xs px-3 py-1.5 rounded-md backdrop-blur-xs select-none">
                          {curationIndex + 1} / {CURATION_IMAGES.length}
                        </div>
                      </div>

                      {/* Navigation Bullet Dots & Interactive Indicators */}
                      <div className="flex justify-center gap-2 mt-4.5 mb-4">
                        {CURATION_IMAGES.map((_, i) => (
                          <button
                            key={i}
                            onClick={() => { playClick(); setCurationIndex(i); }}
                            className={`h-2.5 rounded-full transition-all duration-300 ${i === curationIndex ? 'w-8 bg-[#631B26]' : 'w-2.5 bg-[#C8A261]/35 hover:bg-[#631B26]/40'}`}
                            title={`切换至第 ${i + 1} 张`}
                          />
                        ))}
                      </div>

                      {/* Info & Caption display */}
                      <div className="border-t border-black/5 pt-4 text-left">
                        <div className="flex justify-between items-baseline gap-2 mb-2">
                          <h5 className="font-serif font-black text-base text-[#430E16]">
                            {CURATION_IMAGES[curationIndex].title}
                          </h5>
                          <span className="font-serif text-[10px] font-bold text-[#C8A261] uppercase tracking-wider bg-[#C8A261]/10 px-2.5 py-0.5 rounded-full shrink-0">
                            📍 {CURATION_IMAGES[curationIndex].location}
                          </span>
                        </div>
                        <p className="text-xs md:text-sm text-[#7A696C] leading-relaxed">
                          {CURATION_IMAGES[curationIndex].description}
                        </p>
                      </div>
                    </div>

                    {/* RIGHT COLUMN: ADDITIONAL METRICS & DETAILS (5 cols on large screen) */}
                    <div className="lg:col-span-5 space-y-6 text-left">
                      {/* Interactive slide-controlling card list */}
                      <div className="bg-[#FCF8F0] border border-[#C8A261]/25 p-5 rounded-2xl shadow-sm space-y-3">
                        <h4 className="font-serif font-bold text-xs text-[#7A696C] tracking-widest uppercase mb-1">
                          📋 点击列表快速切换 / INDEX
                        </h4>
                        <div className="space-y-2">
                          {CURATION_IMAGES.map((item, idx) => (
                            <button
                              key={item.id}
                              onClick={() => { playClick(); setCurationIndex(idx); }}
                              className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center gap-3.5 ${idx === curationIndex ? 'bg-[#631B26] border-[#631B26] text-[#FCF8F0]' : 'bg-white border-black/5 hover:border-[#C8A261]/40 text-[#430E16]'}`}
                            >
                              <span className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-xs font-bold shrink-0 ${idx === curationIndex ? 'bg-white/20 text-[#FCF8F0]' : 'bg-[#F5E6E3] text-[#631B26]'}`}>
                                0{idx + 1}
                              </span>
                              <div className="min-w-0">
                                <p className="font-serif font-bold text-xs md:text-sm truncate leading-tight">{item.title}</p>
                                <p className={`text-[10px] mt-0.5 truncate ${idx === curationIndex ? 'text-[#FCF8F0]/85' : 'text-[#7A696C]'}`}>{item.category}</p>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Project details Cards */}
                      <div className="bg-[#FAFDF6] border border-[#4E645A]/15 p-5 rounded-2xl shadow-sm space-y-3">
                        <span className="text-[10px] tracking-wider font-bold text-[#631B26] bg-[#FAFDF6] px-2.5 py-1 rounded-full inline-block">
                          媒介赋能 & 数字化衍生
                        </span>
                        <h4 className="font-serif font-black text-[#430E16] text-base">线上互动H5数字微展厅</h4>
                        <p className="text-xs md:text-sm text-[#7A696C] leading-relaxed">
                          为无法亲临现场的异地师生精心设计了轻量级线上互动画展，内置高精度全景缩略画廊与线上寄语板，让真挚心意突破地域限制。
                        </p>
                      </div>

                      <div className="bg-[#F6F0FC] border border-[#E3D1EE]/30 p-5 rounded-2xl shadow-sm space-y-3">
                        <span className="text-[10px] tracking-wider font-bold text-[#631B26] bg-[#F6F0FC] px-2.5 py-1 rounded-full inline-block">
                          团队主导 & 布展闭环
                        </span>
                        <h4 className="font-serif font-black text-[#430E16] text-base">征集、装潢、传播全周期管理</h4>
                        <p className="text-xs md:text-sm text-[#7A696C] leading-relaxed">
                          统筹10人团队完成海报宣发、150余个精装相框采购组装、30米长廊硬装动线规划及展后数据清洗，全过程积累了丰富而卓越的跨界策展实力。
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* COPYWRITING FOLDER DETAIL */}
              {currentFolder === 'copy' && (
                <div className="grid md:grid-cols-2 gap-6">
                  {COPYWRITING_ARTICLES.map((article) => (
                    <div 
                      key={article.id} 
                      className="group cursor-pointer bg-emerald-50/15 border border-[#4E645A]/20 hover:border-[#4E645A]/50 rounded-2xl p-6 text-left transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between"
                      onClick={() => {
                        playClick();
                        setSelectedArticle(article);
                      }}
                    >
                      <div>
                        <div className="flex justify-between items-start mb-3">
                          <span className="text-[10px] tracking-wider font-bold text-[#631B26] bg-[#FAFDF6] px-2.5 py-1 rounded-full inline-block border border-black/5">
                            {article.cat === '公关稿件' ? '公关稿' : '人物报道'} {article.cat}
                          </span>
                          <span className="text-[10px] text-[#7A696C]/70 font-serif italic group-hover:text-[#631B26] transition-colors flex items-center gap-1">
                            点击阅读全文 <span>❦</span>
                          </span>
                        </div>
                        <h4 className="font-serif font-black text-[#430E16] group-hover:text-[#631B26] text-base mb-3 transition-colors leading-snug">
                          {article.title}
                        </h4>
                        <p className="text-xs md:text-sm text-[#7A696C] leading-relaxed mb-4">
                          {article.summary}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-[#4E645A]/10 flex items-center justify-between text-[11px] font-bold">
                        <span className="text-[#631B26] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                          阅读文章全文 <span className="text-xs">→</span>
                        </span>
                        <span className="text-[#7A696C]/60 font-mono font-medium">约 500 字</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* VIDEO FOLDER DETAIL */}
              {currentFolder === 'video' && (
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    { title: '《大山清晨》微纪录片脚本', note: '根据一线助学志愿者的日常，设计精准的分镜脚本和温暖舒缓的旁白文案，打动潜在捐助人。', cat: '分镜脚本' },
                    { title: '《与自然共生》先导概念视频', note: '使用剪映与Premiere进行后期处理与剪辑，精心配置古典乐及胶片质感滤镜，于校内社媒获得累计数千次播放。', cat: '短片后期' }
                  ].map((v, i) => (
                    <div key={i} className="bg-teal-50/15 border border-[#BFCFC5]/40 rounded-2xl p-6 text-left">
                      <span className="text-[10px] tracking-wider font-bold text-[#631B26] bg-[#F0F6F5] px-2.5 py-1 rounded-full inline-block mb-3">
                        {v.cat}
                      </span>
                      <h4 className="font-serif font-black text-[#430E16] text-base mb-3">{v.title}</h4>
                      <p className="text-xs md:text-sm text-[#7A696C] leading-relaxed">{v.note}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Pearl Divider */}
      <div className="flex justify-center gap-1.5 my-16">
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} className="w-2.5 h-2.5 rounded-full shadow-md" style={{
            background: 'radial-gradient(circle at 3px 3px, #ffffff, #f7d2c4 65%, #cfa8ae)'
          }} />
        ))}
      </div>

      {/* ---------- 8. CAPABILITIES & SKILLS ---------- */}
      <section id="skills" className="py-12 px-4 z-10 relative">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="font-rococo text-4xl text-[#C8A261] font-medium block mb-1">CAPABILITIES</span>
            <h2 className="font-serif font-black text-3xl md:text-4.5xl text-[#430E16] inline-block relative after:content-['❦'] after:block after:text-[#C8A261] after:text-lg after:mt-1">
              探索域与技能库
            </h2>
            <span className="font-rococo text-[#7A696C] text-xl block mt-2">Art, Story & Endless Curiosity</span>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: '品牌叙事与视觉表达',
                bullets: [
                  '品牌内容策划与传播全流程：选题策划、内容生产、项目复盘、SOP 沉淀',
                  'STP 用户与市场细分定位及画像提炼',
                  '4P / 4C 营销组合和渠道漏斗分析',
                  'SWOT 竞品分析与精细化运营框架'
                ],
                flowerPath: 'M12 2C12 2 15 7 15 11C15 15 12 22 12 22 M12 22C12 22 9 15 9 11C9 7 12 2 12 2'
              },
              {
                title: '数据分析与洞察',
                bullets: [
                  'Excel（高效使用 VLOOKUP、INDEX/MATCH 函数、数据透视表与趋势拟合）',
                  'SQL 数据查询与基础数据库提取',
                  '新榜、飞瓜、蝉妈妈等专业新媒体社媒数据监控工具分析'
                ],
                flowerPath: 'M12 2C12 2 15 7 15 11C15 15 12 22 12 22 M12 22C12 22 9 15 9 11 M12 11 A3 3 0 1 1 11.99 11'
              },
              {
                title: '视觉工具箱与AI辅助',
                bullets: [
                  '精通 Photoshop, Lightroom, 醒图, Premiere, 剪映, Canva 及秀米排版',
                  '熟练运用 Midjourney, Stable Diffusion, 可灵, 智谱等 AI 视觉辅助生图系统',
                  '精通 ChatGPT, Claude 等大语言模型辅助文案策划与灵感迭代'
                ],
                flowerPath: 'M12 2C12 2 15 7 15 11C15 15 12 22 12 22 M12 22C12 22 9 15 9 11 C12 6 16 8 18 12'
              }
            ].map((skill, idx) => (
              <div 
                key={idx} 
                className="bg-[#FFF8F0] border border-[#C8A261]/20 rounded-3xl p-8 text-left relative shadow-md hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                <h3 className="font-serif font-bold text-[#430E16] text-lg mb-6 pb-2 border-b-2 border-double border-[#C8A261]/25">
                  {skill.title}
                </h3>
                <ul className="text-xs md:text-sm text-[#7A696C] space-y-4">
                  {skill.bullets.map((b, i) => (
                    <li key={i} className="pl-5 relative before:content-['❦'] before:absolute before:left-0 before:text-[#C8A261] before:text-xs">
                      {b}
                    </li>
                  ))}
                </ul>

                {/* Classical decorative vector lineflower at card corner */}
                <svg viewBox="0 0 24 24" className="absolute bottom-4 right-4 w-10 h-10 stroke-[#C8A261]/20 fill-none stroke-[1]">
                  <path d={skill.flowerPath} />
                </svg>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 9. CONTACT & FOOTER ---------- */}
      <footer id="contact" className="bg-[#430E16] text-[#FCF8F0] py-24 px-4 relative overflow-hidden z-10">
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=1200&q=80')`,
          backgroundSize: 'cover'
        }} />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="font-serif font-black text-2.5xl md:text-4.5xl mb-6 tracking-wide text-white">
            欢迎聊聊市场营销 / 产品运营方向的机会
          </h2>
          <p className="text-sm md:text-base text-[#E7C8CD] max-w-2xl mx-auto leading-relaxed mb-12 font-medium">
            中央民族大学（985）新闻学本科在读，可实习 6 个月。期待用内容和数据一起，把用户想要的东西讲清楚。
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16 max-w-lg mx-auto">
            <a 
              href="mailto:z1551zgf@163.com"
              onClick={playClick}
              className="px-6 py-4 bg-transparent hover:bg-white hover:text-[#430E16] border-2 border-white rounded-full text-xs md:text-sm tracking-widest font-bold font-serif transition-all"
            >
              EMAIL · z1551zgf@163.com
            </a>
            <a 
              href="tel:18202651936"
              onClick={playClick}
              className="px-6 py-4 bg-transparent hover:bg-white hover:text-[#430E16] border-2 border-white rounded-full text-xs md:text-sm tracking-widest font-bold font-serif transition-all"
            >
              WECHAT / TEL · 18202651936
            </a>
          </div>

          <div className="border-t border-white/10 pt-8 text-[11px] text-[#AC8A90] uppercase tracking-widest font-semibold flex flex-col md:flex-row justify-between items-center gap-4">
            <div>张格菲 © 2026 · 中央民族大学 · 新闻学</div>
            <div className="flex items-center gap-1 text-[#C8A261] font-bold">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" /> 捕捉日常中的每一次回响
            </div>
          </div>
        </div>
      </footer>

      {/* ---------- WEBAUDIO BACKGROUND MUSIC WIDGET ---------- */}
      <div className="fixed bottom-7 right-7 z-50 flex items-center gap-3">
        <div className="bg-[#631B26] text-[#FCF8F0] font-sans text-[10px] font-bold px-3 py-2 rounded-xl border border-[#C8A261]/40 shadow-md select-none transition-opacity duration-500 opacity-80 hover:opacity-100 max-w-[200px] leading-snug">
          {musicTooltip}
        </div>
        <button
          onClick={toggleMusic}
          onMouseEnter={playHover}
          className={`w-14 h-14 rounded-full border-4 border-double border-[#FCF8F0] shadow-xl flex items-center justify-center transition-all duration-300 active:scale-95 ${isMusicPlaying ? 'bg-[#C8A261] animate-spin' : 'bg-[#631B26]'}`}
          style={{ animationDuration: '12s' }}
        >
          {isMusicPlaying ? (
            <Volume2 className="w-5 h-5 text-[#430E16]" />
          ) : (
            <VolumeX className="w-5 h-5 text-[#FCF8F0]" />
          )}
        </button>
      </div>

      {/* ---------- PHOTO ZOOM LIGHTBOX MODAL ---------- */}
      {selectedPhoto && (
        <div 
          className="fixed inset-0 bg-[#430E16]/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8 z-[99999] overflow-y-auto"
          onClick={() => setSelectedPhoto(null)}
        >
          <div 
            className="bg-[#FCF8F0] max-w-3xl w-full rounded-2xl overflow-hidden shadow-2xl border border-[#C8A261]/20 flex flex-col md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left side zoom image */}
            <div className="md:w-3/5 bg-black flex items-center justify-center aspect-[4/3] md:aspect-auto">
              <ImageWithFallback 
                localNames={[selectedPhoto.id, String(PHOTOGRAPHY_WORKS.findIndex(w => w.id === selectedPhoto.id) + 1)]}
                fallbackUrl={selectedPhoto.url} 
                customUrl={customImages[selectedPhoto.id]}
                alt={selectedPhoto.title} 
                className="w-full h-full object-contain"
              />
            </div>
            
            {/* Right side narrative comment card */}
            <div className="md:w-2/5 p-6 md:p-8 text-left flex flex-col justify-between bg-white relative">
              <button 
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 p-2 text-[#7A696C] hover:text-[#631B26] hover:bg-[#F5E6E3] rounded-full transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              <div>
                <span className="text-[10px] font-bold text-[#631B26] bg-[#F5E6E3] px-3 py-1 rounded-full border border-[#631B26]/10 inline-block mb-4">
                  {selectedPhoto.category}
                </span>
                
                <h3 className="font-serif font-black text-xl text-[#430E16] mb-2 leading-snug">
                  {selectedPhoto.title}
                </h3>
                
                <div className="text-xs text-[#7A696C] font-semibold mb-6 flex items-center gap-1 pb-4 border-b border-[#FCF8F0]">
                  <span>📍 {selectedPhoto.location}</span>
                </div>

                <p className="text-xs md:text-sm text-[#2B1D20]/90 leading-relaxed font-medium">
                  {selectedPhoto.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#FCF8F0] flex justify-between items-center text-[10px] text-[#7A696C]/80 font-bold uppercase tracking-widest">
                <span>Capture date: 2026</span>
                <span className="text-[#C8A261]">Gefei Visuals</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ---------- COPYWRITING ARTICLE DETAIL MODAL ---------- */}
      {selectedArticle && (
        <div 
          className="fixed inset-0 bg-[#430E16]/85 backdrop-blur-md flex items-center justify-center p-4 md:p-8 z-[99999] overflow-y-auto"
          onClick={() => setSelectedArticle(null)}
        >
          <div 
            className="bg-[#FDFBF7] max-w-2xl w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-double border-[#C8A261]/35 flex flex-col relative max-h-[85vh] transition-all duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Elegant Header Panel */}
            <div className="p-6 md:p-8 bg-[#631B26] text-[#FCF8F0] relative border-b-2 border-double border-[#C8A261]/40 flex flex-col items-center text-center">
              <button 
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 p-2 text-[#E7C8CD] hover:text-white hover:bg-white/10 rounded-full transition-all"
                title="关闭"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="text-[10px] tracking-widest font-bold text-[#FCF8F0]/80 bg-[#C8A261]/30 border border-[#C8A261]/40 px-3 py-1 rounded-full inline-block mb-3">
                {selectedArticle.cat} · 精选文章阅读
              </span>

              <h3 className="font-serif font-black text-xl md:text-2xl text-white mb-2 leading-snug">
                {selectedArticle.title}
              </h3>
              
              <p className="font-serif font-medium text-xs md:text-sm text-[#E7C8CD] italic">
                {selectedArticle.subtitle}
              </p>
            </div>

            {/* Article Content Area */}
            <div className="p-6 md:p-10 overflow-y-auto text-left space-y-8 flex-1 selection:bg-[#C8A261]/25">
              {selectedArticle.fullText.map((section, idx) => (
                <div key={idx} className="space-y-3">
                  <h5 className="font-serif font-bold text-[#430E16] text-base border-l-4 border-[#C8A261] pl-3 flex items-center justify-between">
                    <span>{section.section}</span>
                    <span className="font-mono text-[9px] text-[#7A696C]/50">0{idx + 1}</span>
                  </h5>
                  <p className="text-xs md:text-sm text-[#2B1D20]/90 leading-relaxed font-serif text-justify" style={{ textIndent: '2rem' }}>
                    {section.content}
                  </p>
                </div>
              ))}

              <div className="h-px bg-[#C8A261]/20 pt-4" />

              {/* Author signature footer */}
              <div className="flex flex-col items-end text-right space-y-1 pt-4 text-[10px] text-[#7A696C]/80 font-bold tracking-wider font-serif">
                <span>编撰 / 策划人：张格菲</span>
                <span>中央民族大学 新闻学专业</span>
                <span>主页展示 · 原创策划文案作品</span>
              </div>
            </div>

            {/* Elegant footer controls */}
            <div className="p-4 md:px-8 bg-[#FCF8F0] border-t border-[#C8A261]/15 flex items-center justify-between">
              <span className="text-[10px] text-[#7A696C] font-mono">Status: Published Portfolio</span>
              <button
                onClick={() => setSelectedArticle(null)}
                className="px-5 py-1.5 bg-[#631B26] hover:bg-[#430E16] text-white text-xs font-serif font-semibold rounded-lg shadow-sm transition-colors"
              >
                关闭阅读
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---------- FLOATING PHOTO STUDIO BUTTON (Trigger Upload Manager) ---------- */}
      <button
        onClick={() => { playClick(); setShowImageManager(true); }}
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-[#631B26] hover:bg-[#430E16] text-[#FCF8F0] shadow-xl hover:shadow-2xl border border-[#C8A261]/45 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 group pointer-events-auto"
        title="点击直接替换展示页的作品照片！"
      >
        <Camera className="w-5 h-5 group-hover:rotate-12 transition-transform text-[#C8A261]" />
        <span className="text-xs font-serif tracking-widest font-bold pr-1">照片替换中心 / CUSTOM UPLOAD</span>
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C8A261] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C8A261]"></span>
        </span>
      </button>

      {/* ---------- CUSTOM IMAGE MANAGER PANEL (DRAWER) ---------- */}
      {showImageManager && (
        <div className="fixed inset-0 z-[100000] overflow-hidden flex justify-end">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-[#430E16]/60 backdrop-blur-xs transition-opacity duration-300"
            onClick={() => setShowImageManager(false)}
          />

          {/* Drawer Body */}
          <div className="relative w-full max-w-md bg-[#FCF8F0] h-full shadow-2xl border-l border-[#C8A261]/25 flex flex-col z-10 transition-transform duration-300 transform translate-x-0">
            {/* Header */}
            <div className="p-6 border-b border-[#C8A261]/20 bg-[#631B26] text-[#FCF8F0] flex items-center justify-between">
              <div>
                <h3 className="font-serif font-black text-lg flex items-center gap-2">
                  <Camera className="w-5 h-5 text-[#C8A261]" /> 照片替换管家
                </h3>
                <p className="text-[10px] text-[#FCF8F0]/80 font-serif mt-1">
                  在此直接上传你的真实照片，系统将自动替换展示页的所有占位图！
                </p>
              </div>
              <button 
                onClick={() => { playClick(); setShowImageManager(false); }}
                className="p-1.5 hover:bg-white/10 rounded-full text-[#FCF8F0] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* List of items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              <div className="bg-[#F5E6E3]/50 border border-[#631B26]/10 rounded-xl p-4 text-xs text-[#631B26] space-y-1.5">
                <p className="font-semibold">💡 极简操作提示：</p>
                <p>1. 拖拽传不上？没关系！直接在下方找到对应的照片位置并点击“上传新照片”，选择本地图片即可完美替换！</p>
                <p>2. 支持 JPG, PNG, WEBP 等常见格式，图片将安全、保密地存储在你本地浏览器的 IndexedDB 数据库中，下次打开依然存在哦！</p>
              </div>

              {/* Slots List */}
              <div className="space-y-4">
                {/* 1. Profile Slot */}
                <div className="bg-white p-4 rounded-xl border border-[#C8A261]/15 shadow-sm space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-serif font-bold text-sm text-[#430E16]">👤 个人头像 (Profile Avatar)</span>
                    {customImages['profile'] && (
                      <button 
                        onClick={() => handleResetImage('profile')}
                        className="text-[10px] text-[#9F4A56] hover:text-[#631B26] flex items-center gap-0.5"
                      >
                        <RotateCcw className="w-2.5 h-2.5" /> 恢复默认
                      </button>
                    )}
                  </div>
                  <div className="flex gap-4">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-[#F5E6E3] border border-black/5 flex-shrink-0">
                      <ImageWithFallback 
                        localNames={['profile', 'avatar']}
                        fallbackUrl="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" 
                        customUrl={customImages['profile']}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                      <label className="cursor-pointer bg-[#F5E6E3] hover:bg-[#631B26] text-[#631B26] hover:text-white border border-[#631B26]/15 rounded-lg py-1.5 px-3 text-center text-xs font-serif font-semibold transition-all shadow-xs block">
                        上传新头像
                        <input 
                          type="file" 
                          accept="image/*" 
                          className="hidden" 
                          onChange={(e) => handleUploadImage('profile', e)}
                        />
                      </label>
                      <span className="text-[10px] text-[#7A696C] mt-1.5 block text-center">替换剪贴簿、关于我等区域的头像</span>
                    </div>
                  </div>
                </div>

                <div className="h-px bg-[#C8A261]/20 my-4" />

                {/* 2. Photography Works Slots */}
                <h4 className="font-serif font-bold text-xs text-[#7A696C] uppercase tracking-wider">
                  📷 摄影作品列表 ({PHOTOGRAPHY_WORKS.length} 个展位)
                </h4>

                {PHOTOGRAPHY_WORKS.map((work, idx) => (
                  <div key={work.id} className="bg-white p-3.5 rounded-xl border border-black/5 hover:border-[#C8A261]/30 shadow-xs transition-all space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="text-xs">
                        <span className="font-mono text-[10px] text-[#C8A261] font-bold mr-1.5">#{idx + 1}</span>
                        <span className="font-serif font-semibold text-[#2B1D20]">{work.title}</span>
                      </div>
                      {customImages[work.id] && (
                        <button 
                          onClick={() => handleResetImage(work.id)}
                          className="text-[10px] text-[#9F4A56] hover:text-[#631B26] flex items-center gap-0.5"
                        >
                          <RotateCcw className="w-2.5 h-2.5" /> 恢复默认
                        </button>
                      )}
                    </div>

                    <div className="flex gap-4">
                      <div className="w-20 h-16 rounded-lg overflow-hidden bg-[#F5E6E3] border border-black/5 flex-shrink-0">
                        <ImageWithFallback 
                          localNames={[work.id, String(idx + 1)]}
                          fallbackUrl={work.url} 
                          customUrl={customImages[work.id]}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-center">
                        <label className="cursor-pointer bg-[#FCF8F0] hover:bg-[#631B26] text-[#631B26] hover:text-white border border-[#631B26]/10 rounded-lg py-1.5 px-3 text-center text-xs font-serif transition-all block font-semibold">
                          选择图片替换
                          <input 
                            type="file" 
                            accept="image/*" 
                            className="hidden" 
                            onChange={(e) => handleUploadImage(work.id, e)}
                          />
                        </label>
                        <p className="text-[10px] text-[#7A696C] mt-1.5 italic truncate max-w-[200px]">
                          类型：{work.category} / 📍 {work.location}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="h-px bg-[#C8A261]/20 my-5" />

                {/* 3. Curation Works Slots */}
                <h4 className="font-serif font-bold text-xs text-[#7A696C] uppercase tracking-wider">
                  🏛️ 空间策划实体展区图片 (Curation Exhibition Gallery - 4张)
                </h4>

                {CURATION_IMAGES.map((curWork, idx) => (
                  <div key={curWork.id} className="bg-white p-3.5 rounded-xl border border-black/5 hover:border-[#C8A261]/30 shadow-xs transition-all space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="text-xs">
                        <span className="font-mono text-[10px] text-[#C8A261] font-bold mr-1.5">展位 #{idx + 1}</span>
                        <span className="font-serif font-semibold text-[#2B1D20]">{curWork.title}</span>
                      </div>
                      {customImages[curWork.id] && (
                        <button 
                          onClick={() => handleResetImage(curWork.id)}
                          className="text-[10px] text-[#9F4A56] hover:text-[#631B26] flex items-center gap-0.5"
                        >
                          <RotateCcw className="w-2.5 h-2.5" /> 恢复默认
                        </button>
                      )}
                    </div>

                    <div className="flex gap-4">
                      <div className="w-20 h-16 rounded-lg overflow-hidden bg-[#F5E6E3] border border-black/5 flex-shrink-0">
                        <ImageWithFallback 
                          localNames={[curWork.id]}
                          fallbackUrl={curWork.url} 
                          customUrl={customImages[curWork.id]}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-center">
                        <label className="cursor-pointer bg-[#FCF8F0] hover:bg-[#631B26] text-[#631B26] hover:text-white border border-[#631B26]/10 rounded-lg py-1.5 px-3 text-center text-xs font-serif transition-all block font-semibold">
                          选择图片替换
                          <input 
                            type="file" 
                            accept="image/*" 
                            className="hidden" 
                            onChange={(e) => handleUploadImage(curWork.id, e)}
                          />
                        </label>
                        <p className="text-[10px] text-[#7A696C] mt-1.5 italic truncate max-w-[200px]">
                          分类：{curWork.category}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="h-px bg-[#C8A261]/20 my-5" />

                {/* 4. Sci-Fi Mystery Magazine Works Slots */}
                <h4 className="font-serif font-bold text-xs text-[#7A696C] uppercase tracking-wider">
                  📰 《时空迷局》科幻悬疑电影杂志排版图片 (6张)
                </h4>

                {MAGAZINE_IMAGES.map((magWork, idx) => (
                  <div key={magWork.id} className="bg-white p-3.5 rounded-xl border border-black/5 hover:border-[#C8A261]/30 shadow-xs transition-all space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="text-xs">
                        <span className="font-mono text-[10px] text-[#C8A261] font-bold mr-1.5">第 {idx + 1} 页</span>
                        <span className="font-serif font-semibold text-[#2B1D20]">{magWork.title}</span>
                      </div>
                      {customImages[magWork.id] && (
                        <button 
                          onClick={() => handleResetImage(magWork.id)}
                          className="text-[10px] text-[#9F4A56] hover:text-[#631B26] flex items-center gap-0.5"
                        >
                          <RotateCcw className="w-2.5 h-2.5" /> 恢复默认
                        </button>
                      )}
                    </div>

                    <div className="flex gap-4">
                      <div className="w-16 h-24 rounded-lg overflow-hidden bg-[#F5E6E3] border border-black/5 flex-shrink-0">
                        <ImageWithFallback 
                          localNames={[magWork.id]}
                          fallbackUrl={magWork.url} 
                          customUrl={customImages[magWork.id]}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-center">
                        <label className="cursor-pointer bg-[#FCF8F0] hover:bg-[#631B26] text-[#631B26] hover:text-white border border-[#631B26]/10 rounded-lg py-1.5 px-3 text-center text-xs font-serif transition-all block font-semibold">
                          选择图片替换
                          <input 
                            type="file" 
                            accept="image/*" 
                            className="hidden" 
                            onChange={(e) => handleUploadImage(magWork.id, e)}
                          />
                        </label>
                        <p className="text-[10px] text-[#7A696C] mt-1.5 italic truncate max-w-[200px]">
                          专题：{magWork.movie}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="h-px bg-[#C8A261]/20 my-5" />

                {/* 5. AI Generated Art Slots */}
                <h4 className="font-serif font-bold text-xs text-[#7A696C] uppercase tracking-wider">
                  🎨 《镜中凡尔赛》AI 意境生图排版图片 (2张)
                </h4>

                {AI_ART_IMAGES.map((artWork, idx) => (
                  <div key={artWork.id} className="bg-white p-3.5 rounded-xl border border-black/5 hover:border-[#C8A261]/30 shadow-xs transition-all space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="text-xs">
                        <span className="font-mono text-[10px] text-[#C8A261] font-bold mr-1.5">作品 #{idx + 1}</span>
                        <span className="font-serif font-semibold text-[#2B1D20]">{artWork.title}</span>
                      </div>
                      {customImages[artWork.id] && (
                        <button 
                          onClick={() => handleResetImage(artWork.id)}
                          className="text-[10px] text-[#9F4A56] hover:text-[#631B26] flex items-center gap-0.5"
                        >
                          <RotateCcw className="w-2.5 h-2.5" /> 恢复默认
                        </button>
                      )}
                    </div>

                    <div className="flex gap-4">
                      <div className="w-16 h-22 rounded-lg overflow-hidden bg-[#F5E6E3] border border-black/5 flex-shrink-0">
                        <ImageWithFallback 
                          localNames={[artWork.id]}
                          fallbackUrl={artWork.url} 
                          customUrl={customImages[artWork.id]}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-center">
                        <label className="cursor-pointer bg-[#FCF8F0] hover:bg-[#631B26] text-[#631B26] hover:text-white border border-[#631B26]/10 rounded-lg py-1.5 px-3 text-center text-xs font-serif transition-all block font-semibold">
                          选择图片替换
                          <input 
                            type="file" 
                            accept="image/*" 
                            className="hidden" 
                            onChange={(e) => handleUploadImage(artWork.id, e)}
                          />
                        </label>
                        <p className="text-[10px] text-[#7A696C] mt-1.5 italic truncate max-w-[200px]">
                          Prompt: {artWork.prompt}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-[#C8A261]/20 bg-white text-center">
              <button 
                onClick={() => { playClick(); setShowImageManager(false); }}
                className="w-full py-2.5 bg-[#631B26] hover:bg-[#430E16] text-[#FCF8F0] font-serif font-bold text-sm rounded-lg transition-colors shadow-md"
              >
                全部完成并关闭
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
