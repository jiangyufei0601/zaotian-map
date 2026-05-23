const MAPS = {
  world: "./assets/maps/world-overview.png",
  xianshi: "./assets/maps/xianshi.png",
  menghai: "./assets/maps/menghai.png",
  mingtu: "./assets/maps/mingtu.png",
  jiulvhai: "./assets/maps/jiulvhai.png",
  wuming: "./assets/maps/wuming.png",
  xingqu: "./assets/maps/xingqu.png",
};

const unifiedDomainChildren = [
  {
    name: "界系",
    children: ["核心界域", "附属界域", "周边小界", "废界", "秘界"],
  },
  {
    name: "界域",
    children: ["星球型界域", "大陆型界域", "洞天型界域", "巨城型界域", "古战场型界域", "梦境半实界域", "旧天道残片界域"],
  },
  {
    name: "洲陆 / 海境 / 天区",
    children: ["大陆", "海洋", "山海", "云天", "地渊", "荒原", "禁区"],
  },
  {
    name: "国家 / 大势力辖区",
    children: ["王朝", "帝国", "宗门联盟", "妖庭", "冥国", "机械城邦", "梦城", "神庭辖区"],
  },
  {
    name: "地方行政",
    children: ["州", "道", "郡", "府", "领", "边镇"],
  },
  {
    name: "城市 / 据点",
    children: ["都城", "郡城", "边城", "商港", "宗门山门", "军镇", "冥门城", "梦井城"],
  },
  {
    name: "基层单位",
    children: ["镇", "村", "坊", "家族领地", "祖庙", "商铺", "驿站", "梦井", "冥门", "旧名碑"],
  },
];

const tree = {
  id: "zaotian",
  name: "造天万界",
  type: "总图",
  image: MAPS.world,
  description: "最高层总图。仅以 Word 主骨架中的六大区域作为正式可点击节点。",
  hotspots: [
    { target: "xianshi", x: 51, y: 46 },
    { target: "menghai", x: 23.5, y: 23.5 },
    { target: "mingtu", x: 43.5, y: 82 },
    { target: "jiulvhai", x: 82, y: 25 },
    { target: "wuming", x: 14, y: 61 },
    { target: "xingqu", x: 79, y: 72.5 },
  ],
  children: [
    {
      id: "xianshi",
      name: "现世万界",
      type: "大界层",
      image: MAPS.xianshi,
      description: "中央偏东的最大现实世界群，展开后进入四个界层分区。",
      hotspots: [
        { target: "zhongyang", x: 47.5, y: 46 },
        { target: "bianhuang", x: 20.5, y: 64 },
        { target: "jixie", x: 76, y: 65 },
        { target: "jiushen", x: 74, y: 26.5 },
      ],
      children: [
        {
          id: "zhongyang",
          name: "中央界层",
          type: "界层分区",
          coords: { x: 47.5, y: 46 },
          children: [
            { id: "renzu", name: "人族域群", type: "域群", coords: { x: 55, y: 44 }, children: ["王朝大域", "宗门大域", "商贸大域", "边防大域", "祭祀大域", "流亡大域"] },
            { id: "yaohuang", name: "妖荒域群", type: "域群", coords: { x: 25, y: 39 }, children: ["山海大域", "古林大域", "血脉大域", "万兽大域", "月巢大域", "狩猎大域"] },
            { id: "shangmao-yuqun", name: "商贸域群", type: "域群", coords: { x: 61.5, y: 73 }, children: ["万港大域", "商路大域", "契约大域", "铸币大域", "债海大域", "黑市大域"] },
            { id: "hunju", name: "混居域群", type: "域群", coords: { x: 43, y: 58.5 }, children: ["万族城邦大域", "边贸大域", "中立大域", "战后重建大域", "多法并行大域"] },
          ],
        },
        {
          id: "bianhuang",
          name: "边荒界层",
          type: "界层分区",
          coords: { x: 20.5, y: 64 },
          children: [
            { id: "bianhuang-yuqun", name: "边荒域群", type: "域群", coords: { x: 70, y: 45 }, children: ["流亡大域", "战乱大域", "废界大域", "开拓大域", "荒城大域", "断路大域"] },
            { id: "wuzhu", name: "无主域群", type: "域群", coords: { x: 40, y: 55 }, children: ["失控大域", "漂流大域", "碎界大域", "禁行大域", "盗猎大域"] },
            { id: "xingqu-bianyuan", name: "星躯边缘域群", type: "域群", coords: { x: 51.5, y: 81.5 }, children: ["星兽掠过大域", "星躯残骸大域", "界潮震荡大域", "沉眠边缘大域", "巨兽阴影大域"] },
          ],
        },
        {
          id: "jixie",
          name: "机械界层",
          type: "界层分区",
          coords: { x: 76, y: 65 },
          children: [
            { id: "jixie-yuqun", name: "机械域群", type: "域群", coords: { x: 56.5, y: 33.5 }, children: ["机械圣域", "协议大域", "零误差大域", "资源调度大域", "逻辑防线大域", "中枢计算大域"] },
            { id: "gaizao", name: "改造域群", type: "域群", coords: { x: 31, y: 65.5 }, children: ["半机械大域", "协议殖民大域", "器官替换大域", "记忆上传大域", "生命优化大域"] },
            { id: "shikong-jixie", name: "失控机械域群", type: "域群", coords: { x: 72, y: 73.5 }, children: ["断网大域", "叛机大域", "错误繁殖大域", "旧程序大域", "黑箱大域"] },
          ],
        },
        {
          id: "jiushen",
          name: "旧神界层",
          type: "界层分区",
          coords: { x: 74, y: 26.5 },
          children: [
            { id: "shenting-canyu", name: "神庭残域群", type: "域群", coords: { x: 50, y: 26.5 }, children: ["旧神大域", "神庙大域", "天罚大域", "封神大域", "复天大域", "神谕大域"] },
            { id: "jiuming-xianshi", name: "旧名域群", type: "域群", coords: { x: 26, y: 60 }, children: ["旧名碑大域", "正名战场大域", "禁名大域", "改名大域", "神名争夺大域"] },
            { id: "tianhen", name: "天痕域群", type: "域群", coords: { x: 75, y: 61 }, children: ["天痕大域", "旧律污染大域", "天罚残响大域", "裂空大域", "封印破碎大域"] },
          ],
        },
      ],
    },
    {
      id: "menghai",
      name: "梦海",
      type: "大界层",
      image: MAPS.menghai,
      description: "西北梦境海洋，展开后进入梦潮界层。",
      hotspots: [{ target: "mengchao", x: 50, y: 50 }],
      children: [
        {
          id: "mengchao",
          name: "梦潮界层",
          type: "界层分区",
          coords: { x: 50, y: 50 },
          children: [
            { id: "menghai-yuqun", name: "梦海域群", type: "域群", coords: { x: 50, y: 43.5 }, children: ["梦潮大域", "白城大域", "噩梦大域", "浅梦大域", "深梦大域", "失眠大域"] },
            { id: "yihan", name: "遗憾域群", type: "域群", coords: { x: 25, y: 70 }, children: ["旧梦大域", "回忆大域", "重逢大域", "未竟大域", "悔愿大域"] },
            { id: "gushi", name: "故事域群", type: "域群", coords: { x: 73.5, y: 31 }, children: ["传说大域", "愿望大域", "谣言大域", "英雄梦大域", "伪史梦大域"] },
          ],
        },
      ],
    },
    {
      id: "mingtu",
      name: "冥土",
      type: "大界层",
      image: MAPS.mingtu,
      description: "南部偏西的亡者大地，展开后进入冥河界层。",
      hotspots: [{ target: "minghe", x: 50, y: 50 }],
      children: [
        {
          id: "minghe",
          name: "冥河界层",
          type: "界层分区",
          coords: { x: 50, y: 50 },
          children: [
            { id: "mingguo", name: "冥国域群", type: "域群", coords: { x: 53.5, y: 45.5 }, children: ["冥河大域", "九都大域", "亡国大域", "冥律大域", "轮葬大域", "阴税大域"] },
            { id: "zuling", name: "祖灵域群", type: "域群", coords: { x: 26.5, y: 33.5 }, children: ["祖庙大域", "氏族冥域", "家谱大域", "宗祠大域", "先祖议庭大域"] },
            { id: "zhanhun", name: "战魂域群", type: "域群", coords: { x: 70, y: 73.5 }, children: ["古战场大域", "英灵大域", "败军大域", "殉国大域", "无碑军魂大域"] },
          ],
        },
      ],
    },
    {
      id: "jiulvhai",
      name: "旧律海",
      type: "大界层",
      image: MAPS.jiulvhai,
      description: "东北旧规则之海，展开后进入旧律界层。",
      hotspots: [{ target: "jiulv", x: 50, y: 50 }],
      children: [
        {
          id: "jiulv",
          name: "旧律界层",
          type: "界层分区",
          coords: { x: 50, y: 50 },
          children: [
            { id: "jiulv-yuqun", name: "旧律域群", type: "域群", coords: { x: 49, y: 44 }, children: ["裂天原大域", "天痕大域", "旧封印大域", "旧命令大域", "旧审判大域", "旧秩序沉积大域"] },
            { id: "jiushen-yuqun", name: "旧神域群", type: "域群", coords: { x: 77, y: 35 }, children: ["神庭旧域", "旧神沉眠域", "失职神域", "旧祭祀域", "神权回收域"] },
            { id: "jiuming-jiulv", name: "旧名域群", type: "域群", coords: { x: 24, y: 66.5 }, children: ["旧名碑域", "禁名大域", "定妖大域", "定神大域", "定死大域"] },
          ],
        },
      ],
    },
    {
      id: "wuming",
      name: "无名荒原",
      type: "大界层",
      image: MAPS.wuming,
      description: "西部至西南的苍白空白荒原，展开后进入无名界层。",
      hotspots: [{ target: "wuming-jieceng", x: 50, y: 50 }],
      children: [
        {
          id: "wuming-jieceng",
          name: "无名界层",
          type: "界层分区",
          coords: { x: 50, y: 50 },
          children: [
            { id: "wuming-wuran", name: "无名污染域群", type: "域群", coords: { x: 56.5, y: 47.5 }, children: ["失名大域", "无碑大域", "被遗忘大域", "空称大域", "无籍大域", "无史大域"] },
            { id: "qiming", name: "弃名域群", type: "域群", coords: { x: 25.5, y: 34 }, children: ["弃族大域", "断史大域", "逃名大域", "无姓大域", "自弃神名大域"] },
            { id: "shenfen-bengta", name: "身份崩塌域群", type: "域群", coords: { x: 67, y: 76 }, children: ["身份崩塌大域", "王权失效大域", "神名失效大域", "血脉失效大域", "记忆断裂大域"] },
          ],
        },
      ],
    },
    {
      id: "xingqu",
      name: "星躯眠海",
      type: "大界层",
      image: MAPS.xingqu,
      description: "东南、远东与南部外围的巨型生命星海，展开后进入星躯迁徙界层。",
      hotspots: [{ target: "xingqu-qianxi", x: 50, y: 50 }],
      children: [
        {
          id: "xingqu-qianxi",
          name: "星躯迁徙界层",
          type: "界层分区",
          coords: { x: 50, y: 50 },
          children: [
            { id: "xingqu-yuqun", name: "星躯域群", type: "域群", coords: { x: 48.5, y: 34 }, children: ["星躯迁徙大域", "星躯眠海大域", "星躯繁殖大域", "星躯换壳大域", "星躯苏醒大域"] },
            { id: "jieshou", name: "界兽域群", type: "域群", coords: { x: 27, y: 68 }, children: ["界鲸大域", "负界者大域", "吞界兽大域", "驮星兽大域", "星巢大域"] },
            { id: "xinghai", name: "星骸域群", type: "域群", coords: { x: 75.5, y: 70 }, children: ["恒骨大域", "星云残骸大域", "死星躯大域", "碎界骨海大域", "古兽遗蜕大域"] },
          ],
        },
      ],
    },
  ],
};

function slugify(value) {
  return value
    .replace(/\s+/g, "-")
    .replace(/[\/]+/g, "-")
    .replace(/[^\p{Letter}\p{Number}-]+/gu, "")
    .toLowerCase();
}

function normalizeChildren(node, parentId = null, depth = 0) {
  node.parentId = parentId;
  node.depth = depth;
  node.children = (node.children || []).map((child, index) => {
    if (typeof child === "string") {
      child = { id: `${node.id}-${slugify(child)}-${index}`, name: child, type: node.type === "域群" ? "大域" : "节点" };
    }
    if (child.type === "大域" && !child.children) {
      child.children = unifiedDomainChildren.map((group, groupIndex) => ({
        id: `${child.id}-${slugify(group.name)}-${groupIndex}`,
        name: group.name,
        type: "大域以下",
        children: group.children.map((name, itemIndex) => ({
          id: `${child.id}-${slugify(group.name)}-${slugify(name)}-${itemIndex}`,
          name,
          type: "细分单位",
        })),
      }));
    }
    return normalizeChildren(child, node.id, depth + 1);
  });
  return node;
}

export const worldMap = normalizeChildren(tree);
