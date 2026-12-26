// 教育经历：首页「项目」下面的卡片，按时间从新到旧排。
// 每张卡两行：第一行中文（学校 · 专业学位 · 时间），第二行英文（字小一点）。
// image 可选：鼠标移到卡片上时，照片作为卡片背景从下往上滚进来，移开后继续往上滚走。
// 卡片是 16:9，照片也用 16:9（现在是 1600×900 webp），整张照片正好铺满卡片。
// 照片放到 public/images/education/，src 不要以 / 开头；照片比例不是 16:9 时，position 调露出的位置。
//
// 点卡片进入详情页 education/<slug>.html（slug 只用小写字母、数字和连字符）：
//   最上面是 image 那张照片（caption 是照片下面一行小字说明），下面是学校、学位、时间；
//   courses 是课程，按方向分组，组和课程都按重要程度从前往后排；
//   details 是可选的几段文字，一段一个字符串；
//   photos 是照片墙，写法和项目的 gallery 一样（caption 是图下说明，half: true 的两张并排）；
//   href / linkLabel 是页面底部的链接按钮，比如学校或项目官网。

import type { ProjectImage } from './projects';

export interface Education {
  slug: string;
  school: string;
  degree: string;
  schoolEn: string;
  degreeEn: string;
  start: string;
  end: string;
  image?: {
    src: string;
    alt: string;
    caption?: string;
    position?: string;
  };
  courses?: { group: string; items: string[] }[];
  details?: string[];
  photosTitle?: string;
  photos?: ProjectImage[];
  href?: string;
  linkLabel?: string;
}

export const education: Education[] = [
  {
    slug: 'columbia',
    school: '哥伦比亚大学',
    degree: '应用统计硕士',
    schoolEn: 'Columbia University',
    degreeEn: 'Master of Science, Applied Statistics',
    start: '2025.09',
    end: '2026.12',
    image: {
      src: 'images/education/columbia.webp',
      alt: '哥伦比亚大学图书馆前的 Alma Mater 雕像',
      caption: 'Alma Mater 雕像，身后是 Low Memorial Library，哥大的标志性建筑',
      position: 'center 20%',
    },
    photosTitle: '校园',
    photos: [
      {
        src: 'images/education/columbia-butler.webp',
        width: 1500,
        height: 1125,
        alt: '夜里灯火通明的 Butler 图书馆，前面是草坪，台阶上坐着学生',
        caption: '夜里的 Butler Library，从 Low Library 的台阶望过去，中间是南草坪',
        half: true,
      },
      {
        src: 'images/education/columbia-law.webp',
        width: 1050,
        height: 1400,
        alt: '法学院大楼门口上方的青铜雕塑，骑手与飞马缠在一起',
        caption: '法学院 Jerome Greene Hall 门口的雕塑《Bellerophon Taming Pegasus》',
        half: true,
      },
    ],
    courses: [
      {
        group: '概率与统计',
        items: ['高等概率论', '回归分析', '多元统计分析（PCA、因子分析、判别分析）'],
      },
      {
        group: '机器学习与 AI',
        items: ['机器学习与深度学习', '自然语言处理', 'Embedding 与向量表示', 'Coding Agent 工作流'],
      },
      {
        group: '数据库',
        items: ['数据库设计与搭建', 'SQL 查询', '索引与查询优化'],
      },
    ],
  },
  {
    slug: 'uc-davis',
    school: '加州大学戴维斯分校',
    degree: '统计数据科学本科',
    schoolEn: 'University of California, Davis',
    degreeEn: 'Bachelor of Science, Statistical Data Science',
    start: '2022.08',
    end: '2025.06',
    image: {
      src: 'images/education/davis.webp',
      alt: '蓝天下印着 UC Davis 的水塔',
      caption: '印着 UC Davis 的水塔，校园地标，远处挂着白天的月亮',
    },
    photosTitle: '校园',
    photos: [
      {
        src: 'images/education/davis-bookhead.webp',
        width: 1500,
        height: 1000,
        alt: '夜里的蛋头雕塑：一颗光头趴在一本打开的大书上',
        caption: 'Bookhead：Robert Arneson 的蛋头雕塑之一，脸埋在书里，就在 Shields 图书馆旁边',
        half: true,
      },
      {
        src: 'images/education/davis-memorial-union.webp',
        width: 678,
        height: 452,
        alt: 'Memorial Union 大楼正门，门前地面上有校徽图案',
        caption: 'Memorial Union（MU），学生活动中心，门前地面上嵌着校徽',
        half: true,
      },
      {
        src: 'images/education/davis-milk-frog.webp',
        width: 1500,
        height: 1125,
        alt: 'MU 大厅里，印着 University of California Davis 的木墙旁立着一个黄色的奶龙立牌',
        caption: '奶龙@UCDavis: MU大厅中的奶龙立牌',
      },
    ],
    courses: [
      {
        group: '统计与建模',
        items: [
          '数理统计',
          '回归分析与方差分析',
          '应用时间序列分析',
          '统计学习（机器学习基础）',
          '多元数据分析',
        ],
      },
      {
        group: '数学基础',
        items: ['线性代数与应用线性代数', '数值分析'],
      },
      {
        group: '编程与计算',
        items: ['统计数据科学与高级统计计算', '数据结构与算法', '数据科学实践'],
      },
    ],
  },
];
