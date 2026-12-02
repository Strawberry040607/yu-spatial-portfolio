/**
 * ============================================================================
 * 网站 2 配置文件（湛钧皓 · 环艺作品集 · 城市更新与公共空间卷）
 * 版式：横向册页式 PDF 作品集风（双栏中轴个人简历 + 右侧彩色编号书脊）
 * ============================================================================
 */
window.PORTFOLIO_CONFIG = {
  siteTitle: "湛钧皓 · 环境艺术设计作品集（卷二）",
  readerTitle: "湛钧皓 · 环艺作品集（卷二）",
  resumeAccent: "#3e6357",
  resumeAccentSoft: "#eff5f2",

  // Sheet 00 · 个人简历（真实履历信息）
  resume: {
    heading: "个人简历",
    photo: "./assets/avatar.webp",
    photoCaption: "湛钧皓 · 环境设计 / ATB 硕士",
    basicInfo: [
      { k: "姓　　名", v: "湛钧皓" },
      { k: "性 别/龄", v: "女 · 23 岁" },
      { k: "学　　历", v: "本科（香港岭南大学硕士在读）" },
      { k: "电　　话", v: "59516030" },
      { k: "邮　　箱", v: "2794322640@qq.com" }
    ],
    educationList: [
      {
        school: "香港岭南大学",
        major: "ATB 艺术、科技与商业硕士（在读）",
        meta: "跨学科设计思维 · 结合艺术表现、数字技术与商业逻辑"
      },
      {
        school: "重庆工程学院",
        major: "环境设计 · 本科",
        meta: "2022.09 – 2026.06 · GPA 3.04 / 5.0"
      }
    ],
    awardsList: [
      "第十三届全国高校数字艺术设计大赛 全国总决赛二等奖、重庆赛区一等奖（2025.08）",
      "2024–2025 学年校级优秀学生三等奖学金（2025.09）",
      "重庆工程学院优秀学生助理（2025.08）",
      "中国国际大学生创新大赛优秀奖（2024.09）"
    ],
    skills: ["AutoCAD", "SketchUp（草图大师）", "Photoshop", "VS Code", "办公软件套件", "景观实操与文本排版"],
    selfEvaluation: "在校系统学习环境设计专业知识，具备景观项目实操经验，可独立完成方案构思、图纸绘制、文本排版与汇报展示；现就读香港岭南大学 ATB 艺术、科技与商业硕士，具备跨学科思维，做事注重流程与细节，擅长团队协作与项目现场对接。",
    email: "2794322640@qq.com",
    workExperiences: [
      {
        period: "2025.09 – 2025.12",
        title: "重庆市武隆区白马中学校 · 美术教师（学校教育）",
        desc: "根据重庆市武隆区白马中学学段与课程标准完成教学设计方案，面向初中生开展美术教学，针对不同年级学生特点实施差异化授课；定期开展家长会等家校协同活动，及时向家长反馈学生学习进展。"
      },
      {
        period: "2025.06 – 2025.08",
        title: "成都梦象合成设计有限公司 · 内容运营（新媒体）",
        desc: "协助撰写、打磨短视频脚本与海报文案，按时交付符合要求的稿件；跟踪社会热点话题，在头脑风暴中主动输出创新策划方案，承担宣传文案校对、资料整理、竞品文案案例搜集等辅助工作。"
      }
    ],
    projectExperiences: [
      {
        period: "2024.12 – 2025.01",
        title: "城市交通能源消耗与碳排放治理研究 · 独立作者论文发表",
        desc: "调研城市交通能源消耗与碳排放现状，梳理私家车主导出行、高排放车辆运行等核心问题，结合政策目标设计涵盖交通网络优化与高排放车辆管控的改造框架；负责数据采集、预处理与核心建模分析，独立撰写整篇论文发表于《中国生态环境产业与科技》（国际标准刊号 ISSN 2633-772X）。"
      }
    ]
  },

  // 4 个项目（每个项目 2–3 张带右侧编号书脊的横向册页）
  projects: [
    {
      id: "yuyugongxiang",
      navLabel: "01 渝与共享",
      accent: "#47685c",
      accentSoft: "#f0f6f4",
      accentBorder: "#c8dcd4",
      quoteTitle: "“渝与共享”",
      mainTitle: "重庆渝中区黄花园桥头公园景观设计",
      enTitle: "Chongqing and Sharing — Landscape Design of Huanghuayuan Bridgehead Park in Yuzhong District",
      spineTitle: "渝与共享 · 黄花园桥头公园景观设计",
      categoryTag: "山地城市公园 · 无边界共享",
      metrics: [
        { label: "规划总用地面积", value: "13,753.84 ㎡" },
        { label: "建筑面积 / 绿地率", value: "688.72 ㎡ · 64.8%" },
        { label: "场地竖向高差", value: "41.5 m（218.9–260.4m）" },
        { label: "功能节点 / 展板", value: "12 处节点 · 3 张展板" }
      ],
      summary: "立足重庆“三带四屏多廊多点”与“两江四岸、四山六岛”山水人文格局，以“共享、开放、生态、人文”为核心理念，打破传统公园物理边界，将复杂山城桥头高差转化为集全龄运动、生态涵养、文化展示与社区日常于一体的无界公共空间。",
      spread1: {
        leftBlocks: [
          {
            title: "区位交通与山地现状诊断",
            en: "SITE CONTEXT & SWOT",
            text: "场地位于渝中区黄花园大桥南桥头，紧邻轨道交通 2 号线黄花园站（1 号口出站即达）及 6/9 号线与 105、111、121 等多条公交线；3 公里内汇聚财信广场、江北城国金中心、巴蜀中学、协信公馆与双钢路老社区，教育与商业资源密集。但内部地形陡峭、高差超 41 米（218.89m 至 260.38m），现状设施陈旧单一、空间利用率低且高峰期易显局促。"
          },
          {
            title: "元素演变与立体台地策略",
            en: "CONCEPT & ELEVATION STRATEGY",
            text: "从周边桥梁、钢架与工业工具形态中提取六边形几何秩序作为铺装与构筑母题。顺应原始山城地形层层落台，以无障碍垂直电梯衔接上下高差，在低台布置活力运动场地、中台铺展阳光草坪与文化展示广场、高台营造林间休闲亭与观景瞭望台，兼顾学生健身、老人漫步、亲子游乐与游客观景。"
          }
        ],
        rightVisuals: [
          { src: "./assets/gallery/p1-elevation-analysis.webp", title: "场地竖向高差分析图（218.89m–260.38m）", caption: "精准测绘并消化 41.5 米山地高差，以阶梯台地与坡道组织多层级公共活动平台。", type: "diagram" },
          { src: "./assets/gallery/p1-swot.webp", title: "SWOT 综合优势与挑战分析", caption: "结合黄花园轻轨站、巴蜀中学与周边老社区环境系统评估场地优势、劣势、机遇与竞争压力。", type: "diagram" }
        ]
      },
      spread2: {
        title: "彩色总平面布局、12 处功能节点与植物材质系统",
        en: "MASTER PLAN · 12 NODES · PLANTING & MATERIALS",
        nodesTitle: "全园 12 处核心功能节点清单",
        nodes: [
          "乒乓球运动场", "羽毛球场", "篮球场", "无障碍电梯",
          "文化展示区域", "观景瞭望台", "中心阳光草坪", "山顶休息亭",
          "儿童游乐场", "林下休闲区", "四季花境", "公共卫生间"
        ],
        strategyBlocks: [
          {
            title: "功能分区与景观视线控制",
            en: "ZONING & SIGHTLINES",
            text: "全园清晰划分为出入口、运动区、草坪休闲区、瞭望区、休息区与儿童区六大板块，并通过主次景观轴线与散点视线走廊串联江岸桥景与山体绿冠，配合三层剖立面与空间爆炸图清晰表达植被、地形与建筑构筑的竖向层级。"
          },
          {
            title: "巴渝乡土植物与耐候材质选型",
            en: "PLANTING & MATERIAL",
            text: "保留现状天竺桂、黄葛树、美人梅、银杏、三角梅、紫藤、栀子花等原生植被，补充红叶李、金叶女贞、蓝花楹、榕树、香樟、杜鹃与山茶形成四季花林。铺装与构筑采用水磨石、花岗岩、文化石墙砖、水洗混凝土、EPDM 塑胶运动地面、耐候不锈钢、塑胶木地板与 UHPC 超高性能混凝土。"
          }
        ],
        mainDiagram: {
          src: "./assets/gallery/p1-plan.webp",
          title: "彩色总平面图与核心技术指标",
          caption: "清晰呈现 12 处功能分区、三级步道网络及 64.8% 高绿地率生态林荫基底。"
        },
        subDiagram: {
          src: "./assets/gallery/p1-landscape-analysis.webp",
          title: "景观主轴、次环与节点分析图",
          caption: "系统展示主要景观、次要景观、散点与景观主轴的空间节奏串联。"
        }
      },
      spread3: {
        title: "多视角空间渲染效果图与 3 张高清原始展板",
        en: "PERSPECTIVE RENDERINGS & 3 FULL EXHIBITION BOARDS",
        renders: [
          { src: "./assets/gallery/p1-aerial-1.webp", title: "黄花园桥头公园高空全景鸟瞰", caption: "直观展现立体山城林冠线与阶梯式运动场地、中台草坪的有机嵌合。" },
          { src: "./assets/gallery/p1-pavilion.webp", title: "山顶林间折板休闲亭透视", caption: "采用 UHPC 与塑胶木地板打造轻盈通透的现代庇护空间与光影廊架。" },
          { src: "./assets/gallery/p1-night-court.webp", title: "山地阶梯式活力运动场地", caption: "依托原始堡坎高差打造看台与球场复合空间，服务巴蜀学子与社区全天候健身。" },
          { src: "./assets/gallery/p1-playground.webp", title: "全龄儿童无动力活动区", caption: "利用彩色 EPDM 安全地垫与微地形滑梯构建安全有趣的社区亲子游乐场。" }
        ],
        boards: [
          { src: "./assets/boards/p1-board-1.webp", title: "原始高清展板 01 · 上位规划与前期现状调研", caption: "含上位规划、区位交通、周边业态、历史文化、高差分析、植被现状与 SWOT。" },
          { src: "./assets/boards/p1-board-2.webp", title: "原始高清展板 02 · 方案图解、爆炸图与彩平", caption: "含元素演变、植物材质、道路功能视线分析、剖立面、空间爆炸图及完整彩平图。" },
          { src: "./assets/boards/p1-board-3.webp", title: "原始高清展板 03 · 全套空间渲染效果图", caption: "汇集休闲区、双角度鸟瞰、公共卫生间、瞭望台、儿童活动区与运动场地渲染。" }
        ]
      }
    },
    {
      id: "shuanggang",
      navLabel: "02 双钢路微更新",
      accent: "#b35c37",
      accentSoft: "#fbf3ef",
      accentBorder: "#e8cfc3",
      quoteTitle: "“山城记忆”",
      mainTitle: "双钢路老旧小区公共空间微更新景观设计",
      enTitle: "Landscape Design for Micro-Renovation of Public Spaces in the Old Shuanggang Road Community",
      spineTitle: "双钢路老旧小区公共空间微更新景观设计",
      categoryTag: "老旧小区微更新 · 工业文脉",
      metrics: [
        { label: "红线 / 设计面积", value: "97,060 / 9,218.74 ㎡" },
        { label: "绿地面积 / 绿地率", value: "2,876.58 ㎡ · 31.2%" },
        { label: "硬质铺装 / 建筑", value: "4,648.16 / 1,694 ㎡" },
        { label: "微更新节点 / 展板", value: "14 处节点 · 3 张展板" }
      ],
      summary: "设计以工业风折线为视觉骨架，将场地保留的钢铁构件重新诠释为景观节点与艺术小品，唤醒老钢铁院片区深厚的“工业魂”；顺应 45 米山城地形高差设缓折步道实现人车分流，嵌入适老适幼活动区与便民设施，打造“有记忆的乐居社区，有温度的母城样本”。",
      spread1: {
        leftBlocks: [
          {
            title: "社区历史文脉与人群痛点调研",
            en: "COMMUNITY CONTEXT & USERS",
            text: "双钢路小区位于渝中半岛东北部，毗邻打枪坝水厂旧址、钢铁研究院招待所“红楼”与巴蜀中学/幼儿园。小区含 30 栋原重庆钢铁设计研究院老旧住宅，本土居民以中老年退休职工为主，流动租住人口约占 40%，陪读儿童占比达 20%–30%。场地内部高差达 45 米（231.09m–266.2m），现状面临高差陡峭、绿化率偏低、楼下垃圾桶外露、停车挤占人行空间与休憩场地陈旧等真实民生痛点。"
          },
          {
            title: "三大社区愿景与工业折线语言",
            en: "THREE VISIONS & DESIGN LANGUAGE",
            text: "围绕“人文关怀社区、活力健康社区、工业文化社区”三大愿景介入微更新：从桥梁与钢架工具中提炼折线构图，将温暖的锈红橙钢构装置植入高差堡坎与边角空地，既保留爬坡上坎的“山城味”和浓厚市井“烟火气”，又通过局部微改造实现从老旧杂乱到全龄共享客厅的质变。"
          }
        ],
        rightVisuals: [
          { src: "./assets/gallery/p2-before-after.webp", title: "更新前后实景对比组图", caption: "直观对比改造前杂乱灰暗的社区边角与改造后色彩温暖、功能丰富的活力邻里空间。", type: "photo" },
          { src: "./assets/gallery/p2-plan.webp", title: "14 处社区微更新节点彩色总平面", caption: "精细化落位 9,218.74 ㎡ 核心设计界面，串联活动中心、儿童场地与林下休闲客厅。", type: "diagram" }
        ]
      },
      spread2: {
        title: "14 处微更新节点清单、交通视线与材质配置",
        en: "14 MICRO-RENEWAL NODES · CIRCULATION · MATERIALS",
        nodesTitle: "双钢路社区 14 处公共微更新节点",
        nodes: [
          "彩芽林台", "林下对弈", "文脉展台", "景观花境",
          "树下空间", "枫径闲园", "活动广场", "钢铁小品",
          "几何植台", "模块造景", "运动锻炼", "活动中心",
          "双钢宣传", "消防扑救"
        ],
        strategyBlocks: [
          {
            title: "山地分区分片精细化分析",
            en: "SUB-ZONE ANALYSIS",
            text: "针对 45 米高差将社区拆分为三个标高台地（222m 以下、223m 以上、240m 以上），分别深化功能分区、主次交通流线、主要/次要景观节点与景观视线通廊，确保消防扑救通道畅通的同时，让每栋楼下 3 分钟内都能到达一处舒适的口袋客厅。"
          },
          {
            title: "适老适幼材质与四季植物搭配",
            en: "PLANTING & MATERIAL",
            text: "硬质铺装与设施选用温润柚木、花岗岩、石英砖、透水花砖、芝麻灰、防腐木、耐候金属钢、EPDM 儿童防摔地垫与巴渝青石板；植物配置结合红叶李、金叶女贞、枫树、榕树、红花檵木、黄葛树、香樟、银杏、腊梅、麦冬、薰衣草与美人蕉，提升老旧社区生态绿量。"
          }
        ],
        mainDiagram: {
          src: "./assets/gallery/p2-aerial-plaza.webp",
          title: "社区中心活力广场鸟瞰透视",
          caption: "整合橙黄色环形互动装置、彩色地面彩绘、无障碍坡道与树池坐凳，激发邻里交往。"
        },
        subDiagram: {
          src: "./assets/gallery/p2-seating.webp",
          title: "流线微地形花境与林下休憩坐凳",
          caption: "为社区中老年原住民与遛宠居民提供开敞舒适的日常闲逛与歇脚空间。"
        }
      },
      spread3: {
        title: "多视角社区生活场景渲染与 3 张高清展板",
        en: "COMMUNITY SCENES & 3 FULL EXHIBITION BOARDS",
        renders: [
          { src: "./assets/gallery/p2-hero-plaza.webp", title: "工业风钢构观景台与文化展墙", caption: "醒目锈红钢构装置承载双钢历史记忆，化高差挡墙为社区精神地标与观景露台。" },
          { src: "./assets/gallery/p2-steel-deck.webp", title: "双钢记忆钢架艺术小品近景", caption: "将保留的工业折线构件转译为可停留、可打卡的立体叙事空间。" },
          { src: "./assets/gallery/p2-pavilion-play.webp", title: "全龄彩芽滑梯与儿童游乐节点", caption: "利用高差台阶嵌入趣味滑梯、传声筒与柔和防护围栏，解决老小区儿童游乐难题。" },
          { src: "./assets/gallery/p2-terrace.webp", title: "暖色阶梯花池与林荫慢行步道", caption: "层叠暖橙台阶柔化场地坡度，让日常归家步履成为愉悦的风景体验。" }
        ],
        boards: [
          { src: "./assets/boards/p2-board-1.webp", title: "原始高清展板 01 · 漫画实景调研与 45m 高差分析", caption: "含上位规划、区位交通、历史建筑、实景痛点漫画、人群结构、高差与 SWOT 分析。" },
          { src: "./assets/boards/p2-board-2.webp", title: "原始高清展板 02 · 14 节点彩平、前后对比与剖立面", caption: "含彩平图、区域/高差/流线/视线分片分析、前后对比、植物材质及完整剖立面图。" },
          { src: "./assets/boards/p2-board-3.webp", title: "原始高清展板 03 · 20+ 社区生活场景效果图大全", caption: "以生动居民对白串联遛狗、带娃、散步、下棋、闲谈等鲜活的山城市井日常。" }
        ]
      }
    },
    {
      id: "chengshilvzhou",
      navLabel: "03 城市绿洲",
      accent: "#36537a",
      accentSoft: "#f0f4f9",
      accentBorder: "#c4d2e4",
      quoteTitle: "“城市绿洲”",
      mainTitle: "重庆两江新区寨子路立交桥下景观设计",
      enTitle: "Urban Oasis — Landscape Regeneration Under Zhaizilu Overpass, Liangjiang New Area, Chongqing",
      spineTitle: "城市绿洲 · 寨子路立交桥下景观设计",
      categoryTag: "立交桥下灰空间 · 生态缝合",
      metrics: [
        { label: "基地所在位置", value: "重庆两江新区龙兴寨子路" },
        { label: "场地类型", value: "大型立交桥下灰空间" },
        { label: "核心策略维度", value: "生态隔噪 · 慢行缝合 · 活力点亮" },
        { label: "成果深度", value: "四维分析 · 剖立面 · 2 张展板" }
      ],
      summary: "聚焦重庆两江新区龙兴片区寨子路立交桥下典型城市灰空间，直面桥荫光照不足、交通噪音干扰、尾气积聚及人行被立体车流割裂四大难题，以明快暖黄折板廊架与连续耐荫绿带缝合城市肌理，将消极边角地焕新为周边市民共享的“城市绿洲”。",
      spread1: {
        leftBlocks: [
          {
            title: "课题背景与桥下灰空间痛点归纳",
            en: "BACKGROUND & SITE DIAGNOSIS",
            text: "随着两江新区高密度快速开发与立体交通网络成形，高架立交桥下方产生了大量碎片化、闲置化的消极灰空间。现场诊断梳理出三大症结：①生态层面——车流噪音与尾气压力大、桥荫局部光照受限；②交通层面——十字快速路割裂周边社区慢行可达性；③体验层面——缺少色彩引导、照明安全感与可停留的休闲设施。"
          },
          {
            title: "“生态基底 + 活力构筑”双轨更新策略",
            en: "DESIGN FRAMEWORK & STRATEGY",
            text: "确立“生态、生活、生产、文化”融合框架：外围利用多层次乔灌植物缓冲带吸收扬尘并削减交通噪声；内部通过清晰过街斑马线与连续绿道把四个立交象限连成有机整体；以律动明黄色折板廊架在灰暗桥底注入明快视觉焦点，布置交流空间、健身运动、景石展示、文化长廊与休闲座椅。"
          }
        ],
        rightVisuals: [
          { src: "./assets/gallery/p3-hero-render.webp", title: "桥下明黄折板休闲廊架主效果图", caption: "以充满生命力的暖黄色折板构筑点亮桥荫界面，塑造高辨识度社区停留与社交场所。", type: "photo" },
          { src: "./assets/gallery/p3-aerial.webp", title: "立交桥下“城市绿洲”全景鸟瞰图", caption: "在大型十字立体交通节点下方编织连贯完整的生态绿脉与人行慢行系统。", type: "photo" }
        ]
      },
      spread2: null,
      spread3: {
        title: "桥下彩平组织、节点渲染与高清原始展板",
        en: "MASTER PLAN · NODE RENDERINGS & 2 EXHIBITION BOARDS",
        renders: [
          { src: "./assets/gallery/p3-plan.webp", title: "桥下彩色总平面图（Colored Plan）", caption: "统筹四向人行过街系统、慢行环道与四个象限差异化主题绿地布局。" },
          { src: "./assets/gallery/p3-walkway.webp", title: "文化展示与林荫休闲长廊节点透视", caption: "结合曲线花境、景石雕塑、耐荫乔木与舒适步道营造安全惬意的桥下漫游体验。" }
        ],
        boards: [
          { src: "./assets/boards/p3-board-1.webp", title: "原始高清展板 01 · 课题背景、策略框架与鸟瞰", caption: "含课题背景、两江新区区位、人群与问题归纳、设计思路框架、气候分析、植物配置与鸟瞰图。" },
          { src: "./assets/boards/p3-board-2.webp", title: "原始高清展板 02 · 彩平、四维分析与节点渲染", caption: "含彩色总平、节点/视线/流线/功能四维分析、多组剖立面图及全套节点空间渲染展示。" }
        ]
      }
    },
    {
      id: "audrey",
      navLabel: "04 奥黛丽室内",
      accent: "#9d7b54",
      accentSoft: "#faf6f0",
      accentBorder: "#e4d7c5",
      quoteTitle: "“奥黛丽 Audrey”",
      mainTitle: "法式优雅服装品牌办公与展示空间室内设计",
      enTitle: "Audrey — French Elegant Fashion Brand Office & Showroom Interior Design",
      spineTitle: "奥黛丽 Audrey · 服装办公空间室内设计",
      categoryTag: "商业办公室内 · 法式优雅美学",
      metrics: [
        { label: "空间风格定位", value: "现代轻法式优雅" },
        { label: "核心空间功能", value: "前厅展陈 + 设计办公" },
        { label: "特色空间策略", value: "半开放式服装操作间" },
        { label: "图纸完整度", value: "户型 / 流线 / 爆炸 / 渲染" }
      ],
      summary: "围绕倡导自然休闲与舒适优雅的女装品牌“奥黛丽”气质定位，将轻盈克制的法式雕花、弧形拱门、彩绘花窗与柔暖奶油色调融入总部办公与展示空间，在品牌仪式感与高效团队协作之间建立平衡。",
      spread1: {
        leftBlocks: [
          {
            title: "品牌基因转译与法式美学细节",
            en: "BRAND IDENTITY & AESTHETICS",
            text: "奥黛丽是专注于自然休闲设计的现代女装品牌，主要面向追求质感与舒展生活方式的都会女性。室内提取法式风格的柔和奶油色彩与优雅比例，运用对称石膏线框、弧形拱门、经典列柱、柔光水晶吊灯与花卉主题艺术画，并在简洁大面墙体上克制点缀法式雕花线条，呈现高雅而不繁冗的当代法式格调。"
          },
          {
            title: "动静分区与“半开放式”操作间策略",
            en: "FUNCTIONAL ZONING & CIRCULATION",
            text: "结合客户接待、买手选款、服装打版与行政管理等多重人群动线，清晰切分前台展示区、洽谈休息室、服装操作间、试衣间/换衣间、财务室、员工办公区、老板办公室与大会议室。其中前台展示区聚焦品牌文化与接待，休息室服务客户与员工放松交流；服装操作间创新采用“半开放式”空间策略，既让访客直观感受产品诞生的匠心氛围，又避免了生产细节过度暴露。"
          }
        ],
        rightVisuals: [
          { src: "./assets/gallery/p4-reception.webp", title: "法式雕花与花卉背景主前台透视", caption: "对称护墙雕花、拱门镜面展示柜与柔光水晶吊灯塑造典雅从容的品牌入口第一印象。", type: "photo" },
          { src: "./assets/gallery/p4-exploded.webp", title: "全空间轴测爆炸与功能流线拆解图", caption: "立体直观解析顶面灯饰、隔断立面、成衣展陈与平面流线之间的空间咬合关系。", type: "diagram" }
        ]
      },
      spread2: null,
      spread3: {
        title: "多视角室内空间渲染与高清完整展板",
        en: "INTERIOR PERSPECTIVES & FULL EXHIBITION BOARD",
        renders: [
          { src: "./assets/gallery/p4-showroom.webp", title: "女装成衣展示区与彩绘拱窗办公界面", caption: "通过弧形门洞与艺术彩绘窗景自然串联展陈试衣区与明亮开放的设计办公区。" },
          { src: "./assets/gallery/p4-office.webp", title: "法式列柱廊道与软装洽谈空间", caption: "白色轻盈柱廊划分半私密交流界面，柔化商业办公空间的生硬距离感。" },
          { src: "./assets/gallery/p4-meeting.webp", title: "品牌提案与买手选款大会议室", caption: "简洁灰白护墙板搭配大尺幅会议长桌，兼顾美学调性与高效团队协作。" }
        ],
        boards: [
          { src: "./assets/boards/p4-board-1.webp", title: "《奥黛丽 Audrey》服装办公室内高清全幅展板", caption: "完整呈现前厅主视角、功能/流线/户型改造图、立面彩平、元素与品牌分析、爆炸图及多视角渲染。" }
        ]
      }
    }
  ],

  footerCopy: "© 2026 湛钧皓 · 环境艺术设计作品集（卷二 · 城市更新与公共空间） · 点击任意图纸可放大至 2.8× 细看"
};
