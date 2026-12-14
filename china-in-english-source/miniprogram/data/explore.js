// China in English - exploration map + offline word/culture glossary.
// This is a "journey map": an abstract node-and-route board drawn with WXML/WXSS.
// It is NOT a geographic map: no base map, no borders, no coordinates and no
// location service are used. Node positions are layout percentages only.
// Shared by the mini program and the web edition via scripts/sync-data.js.

var BOARD = 694; // rpx, the square board side (750rpx design width minus page padding)

var POINTS = [
  { id: 'harbin', x: 70, y: 10 },
  { id: 'beijing', x: 44, y: 22 },
  { id: 'dunhuang', x: 14, y: 30 },
  { id: 'suzhou', x: 88, y: 32 },
  { id: 'xian', x: 34, y: 44 },
  { id: 'shanghai', x: 72, y: 52 },
  { id: 'lhasa', x: 10, y: 62 },
  { id: 'chengdu', x: 42, y: 64 },
  { id: 'hangzhou', x: 88, y: 70 },
  { id: 'lijiang', x: 24, y: 82 },
  { id: 'guilin', x: 46, y: 86 },
  { id: 'guangzhou', x: 68, y: 88 }
];

var LINKS = [
  ['harbin', 'beijing'],
  ['beijing', 'xian'],
  ['xian', 'dunhuang'],
  ['dunhuang', 'lhasa'],
  ['lhasa', 'lijiang'],
  ['lijiang', 'chengdu'],
  ['chengdu', 'xian'],
  ['chengdu', 'guilin'],
  ['guilin', 'guangzhou'],
  ['guangzhou', 'hangzhou'],
  ['hangzhou', 'suzhou'],
  ['suzhou', 'shanghai'],
  ['shanghai', 'beijing'],
  ['shanghai', 'hangzhou']
];

// Faint decorative words only. No region outlines or boundaries are drawn.
var ZONES = [
  { label: 'NORTH', x: 48, y: 5 },
  { label: 'SILK ROAD', x: 6, y: 46 },
  { label: 'JIANGNAN', x: 80, y: 24 },
  { label: 'HIGHLAND', x: 4, y: 76 },
  { label: 'SOUTH', x: 56, y: 95 }
];

function buildRoutes() {
  var pointIndex = {};
  POINTS.forEach(function (p) { pointIndex[p.id] = p; });
  return LINKS.map(function (pair, i) {
    var a = pointIndex[pair[0]];
    var b = pointIndex[pair[1]];
    var dx = b.x - a.x;
    var dy = b.y - a.y;
    return {
      id: 'route-' + i,
      x: a.x,
      y: a.y,
      length: Math.round(Math.sqrt(dx * dx + dy * dy) / 100 * BOARD),
      angle: Math.round(Math.atan2(dy, dx) * 18000 / Math.PI) / 100
    };
  });
}

var MAP = {
  board: BOARD,
  points: POINTS,
  routes: buildRoutes(),
  zones: ZONES,
  hint: 'A journey map, not a geographic one. Tap a city to begin.'
};

// Offline glossary. "tag" separates plain vocabulary from culture notes,
// so a double-tap can explain either a word or the culture behind it.
var GLOSSARY = [
  { en: 'imperial', cn: '帝国的；皇家的', note: '与皇帝、朝廷相关。北京中轴线与紫禁城就是 imperial 城市规划的代表。', tag: 'VOCAB', topic: '北京 · 皇家' },
  { en: 'courtyard', cn: '庭院，四合院', note: '四合院 siheyuan 以四面房屋围合庭院，体现传统家族聚居与长幼秩序。', tag: 'CULTURE', topic: '北京 · 民居' },
  { en: 'heritage', cn: '遗产，传承', note: '既指文物古迹，也指非物质文化遗产（intangible heritage），如戏曲、手工艺。', tag: 'VOCAB', topic: '通用' },
  { en: 'calligraphy', cn: '书法', note: '以毛笔书写汉字，讲究笔势与气韵，是传统文人修养的核心之一。', tag: 'CULTURE', topic: '北京 · 文人传统' },
  { en: 'dynasty', cn: '朝代', note: '中国历史常以朝代划分：唐 Tang、宋 Song、明 Ming、清 Qing。', tag: 'CULTURE', topic: '历史' },
  { en: 'archaeological', cn: '考古的', note: '来自 archaeology 考古学；兵马俑是 20 世纪最重要的考古发现之一。', tag: 'VOCAB', topic: '西安 · 考古' },
  { en: 'cosmopolitan', cn: '世界性的，国际化的', note: '形容汇聚各地人群与文化的城市；唐代长安与今日上海都常被这样描述。', tag: 'VOCAB', topic: '通用' },
  { en: 'pagoda', cn: '宝塔', note: '源自印度的多层塔式建筑，传入中国后与楼阁结合，用于供奉佛经、舍利。', tag: 'CULTURE', topic: '佛教建筑' },
  { en: 'conservation', cn: '（自然/物种）保护', note: '成都的大熊猫繁育研究基地兼顾迁地保护、繁育与栖息地研究。', tag: 'VOCAB', topic: '成都 · 大熊猫' },
  { en: 'gastronomy', cn: '美食学，烹饪文化', note: '成都获联合国教科文组织「世界美食之都」称号，川菜讲究麻辣鲜香。', tag: 'VOCAB', topic: '成都 · 饮食' },
  { en: 'leisurely', cn: '悠闲的', note: '成都茶馆里竹椅、盖碗茶与麻将，是「慢生活」最典型的画面。', tag: 'VOCAB', topic: '成都 · 生活' },
  { en: 'bamboo', cn: '竹子', note: '既是熊猫主食，也是川西茶馆竹椅、竹编与长嘴壶文化的材料。', tag: 'CULTURE', topic: '西南' },
  { en: 'limestone', cn: '石灰岩', note: '桂林喀斯特峰林由可溶性石灰岩经长期溶蚀形成。', tag: 'VOCAB', topic: '桂林 · 地貌' },
  { en: 'terrace', cn: '梯田', note: '龙脊梯田由壮族、瑶族历经数百年开垦，随季节呈现银色水面或金色稻浪。', tag: 'CULTURE', topic: '桂林 · 梯田' },
  { en: 'mist', cn: '薄雾', note: '漓江晨雾让峰林层次变柔，是中国山水画「留白」意境的现实来源。', tag: 'VOCAB', topic: '桂林 · 山水' },
  { en: 'ethnic', cn: '民族的，族群的', note: 'ethnic minority 指少数民族；桂北地区聚居壮、瑶、苗、侗等民族。', tag: 'VOCAB', topic: '桂林 · 民族' },
  { en: 'minority', cn: '少数群体；少数民族', note: '常与 ethnic 连用；各民族在服饰、歌圩、吊脚楼与鼓楼建筑上各有传统。', tag: 'CULTURE', topic: '西南民族' },
  { en: 'skyline', cn: '天际线', note: '上海外滩与陆家嘴摩天楼群共同构成中国最知名的城市天际线。', tag: 'VOCAB', topic: '上海' },
  { en: 'art', cn: '艺术；装饰艺术（Art Deco）', note: 'Art Deco 是 20 世纪 20—30 年代的几何装饰风格，外滩建筑群大量采用。', tag: 'CULTURE', topic: '上海 · 建筑' },
  { en: 'deco', cn: '装饰艺术风格（Art Deco 的一部分）', note: 'Art Deco 强调用几何线条、对称与奢华材料，和平饭店等外滩建筑是代表。', tag: 'CULTURE', topic: '上海 · 建筑' },
  { en: 'promenade', cn: '滨水步道，散步大道', note: '外滩滨江步道 the Bund promenade 是观赏万国建筑与浦东夜景的经典路线。', tag: 'VOCAB', topic: '上海 · 外滩' },
  { en: 'causeway', cn: '堤，长堤', note: '杭州西湖苏堤、白堤由疏浚湖泥堆筑，春日桃柳相间。', tag: 'CULTURE', topic: '杭州 · 西湖' },
  { en: 'craftsmanship', cn: '手艺，工艺', note: '杭州龙井茶炒制、丝绸织造都依赖代代相传的手上功夫。', tag: 'VOCAB', topic: '杭州 · 工艺' },
  { en: 'lotus', cn: '莲花，荷花', note: '西湖夏日荷花是古典诗词常见意象，象征出淤泥而不染。', tag: 'CULTURE', topic: '杭州 · 意象' },
  { en: 'plateau', cn: '高原', note: '丽江与拉萨都位于高海拔高原，藏地文化、日照与节庆都受其影响。', tag: 'VOCAB', topic: '西部高原' },
  { en: 'pictographic', cn: '象形的', note: '纳西族东巴文是世上少见的仍在使用的象形文字，用于东巴经与祭祀。', tag: 'CULTURE', topic: '丽江 · 东巴文' },
  { en: 'glacier', cn: '冰川', note: '玉龙雪山的高山冰川与垂直气候带塑造了丽江的自然景观。', tag: 'VOCAB', topic: '丽江 · 雪山' },
  { en: 'canal', cn: '运河，水道', note: '苏州依大运河而兴，平江路一带仍保留「水陆平行、河街相邻」的格局。', tag: 'CULTURE', topic: '苏州 · 水城' },
  { en: 'oasis', cn: '绿洲', note: '敦煌是丝路沙漠绿洲，商队在此补给，也留下莫高窟的供养与壁画。', tag: 'CULTURE', topic: '敦煌 · 丝路' },
  { en: 'mural', cn: '壁画', note: '莫高窟壁画以佛教故事、飞天与供养人像著称，跨越十个朝代。', tag: 'CULTURE', topic: '敦煌 · 石窟' },
  { en: 'grotto', cn: '石窟，洞穴', note: 'grotto 指开凿于崖壁的窟室；莫高窟现存数百个有壁画彩塑的洞窟。', tag: 'VOCAB', topic: '敦煌 · 石窟' },
  { en: 'manuscript', cn: '手稿，写本', note: '藏经洞出土大量写本与文书，是研究丝路语言、宗教与贸易的一手材料。', tag: 'VOCAB', topic: '敦煌 · 藏经洞' },
  { en: 'sculpture', cn: '雕塑，雕刻', note: '哈尔滨冰雪大世界的冰雕与雪塑把 sculpture 变成季节性的城市节庆。', tag: 'VOCAB', topic: '哈尔滨 · 冰雪' },
  { en: 'byzantine', cn: '拜占庭式的', note: '哈尔滨圣索菲亚教堂的洋葱顶与砖砌穹顶带有拜占庭与俄式建筑影响。', tag: 'CULTURE', topic: '哈尔滨 · 建筑' },
  { en: 'pedestrian', cn: '步行的；步行街', note: '中央大街是步行街，面包石路面与欧式立面源于中东铁路时期。', tag: 'VOCAB', topic: '哈尔滨 · 街道' },
  { en: 'frost', cn: '霜，严寒', note: '松花江冬季封冻，低温与霜冻是冰雪节得以举办的自然条件。', tag: 'VOCAB', topic: '哈尔滨 · 气候' },
  { en: 'pilgrimage', cn: '朝圣，朝觐', note: '拉萨是藏传佛教朝圣中心，磕长头与转经是常见的朝圣仪式。', tag: 'CULTURE', topic: '拉萨 · 信仰' },
  { en: 'monastery', cn: '寺院，修道院', note: '哲蚌寺、色拉寺等格鲁派寺院兼具宗教、教育与社区功能。', tag: 'CULTURE', topic: '拉萨 · 寺院' },
  { en: 'altitude', cn: '海拔，高度', note: '拉萨海拔约 3650 米，高原环境影响建筑、饮食与旅行节奏。', tag: 'VOCAB', topic: '拉萨 · 高原' },
  { en: 'maritime', cn: '海上的，航海的', note: '广州是海上丝绸之路的重要港口，清代「一口通商」使其长期面向海洋贸易。', tag: 'VOCAB', topic: '广州 · 海贸' },
  { en: 'cuisine', cn: '菜系，烹饪', note: '粤菜重食材本味与火候，点心 dim sum 与「饮茶」构成独特饮食文化。', tag: 'CULTURE', topic: '广州 · 粤菜' },
  { en: 'concession', cn: '租界', note: '沙面岛曾是广州的租界区，留下成片近代欧式建筑与林荫街道。', tag: 'VOCAB', topic: '广州 · 近代史' },
  { en: 'intangible', cn: '无形的；非物质的', note: 'intangible heritage 指非遗：粤剧、昆曲等表演与技艺，而非建筑实体。', tag: 'VOCAB', topic: '通用' },
  { en: 'pavilion', cn: '亭，阁', note: '苏州园林中的亭、榭、廊既是休憩处，也是「框景」的观看点。', tag: 'CULTURE', topic: '苏州 · 园林' },
  { en: 'rockery', cn: '假山', note: '以湖石、黄石堆叠模拟山峦，是古典园林「咫尺山林」的核心手法。', tag: 'CULTURE', topic: '苏州 · 园林' },
  { en: 'embroidery', cn: '刺绣', note: '苏绣以双面绣闻名，正反两面可呈现不同图案。', tag: 'CULTURE', topic: '苏州 · 工艺' },
  { en: 'hutong', cn: '胡同', note: '北京灰砖四合院之间的窄巷，构成老城的邻里生活肌理。', tag: 'CULTURE', topic: '北京 · 街巷' },
  { en: 'siheyuan', cn: '四合院', note: '四面房屋围合一个院子的传统住宅，讲究坐北朝南与长幼有序。', tag: 'CULTURE', topic: '北京 · 民居' },
  { en: 'opera', cn: '戏曲，歌剧', note: '京剧 Peking Opera、昆曲 Kunqu、粤剧 Cantonese opera 都是中国戏曲剧种。', tag: 'CULTURE', topic: '戏曲' },
  { en: 'acrobatics', cn: '杂技，武打身段', note: '京剧融合唱、念、做、打，翻跌与武打身段是「打」的部分。', tag: 'VOCAB', topic: '北京 · 京剧' },
  { en: 'stylised', cn: '程式化的，风格化的', note: '戏曲脸谱与身段高度程式化：颜色与图案直接暗示人物性格。', tag: 'VOCAB', topic: '戏曲' },
  { en: 'temple', cn: '寺庙，庙宇', note: '春节庙会 temple fair 是围绕寺观形成的集市与民俗表演。', tag: 'CULTURE', topic: '民俗' },
  { en: 'teahouse', cn: '茶馆', note: '成都与北京的茶馆都是社交空间：喝茶、听戏、闲谈、看长嘴壶掺茶。', tag: 'CULTURE', topic: '茶馆' },
  { en: 'mahjong', cn: '麻将', note: '竹骨牌类游戏，在川渝茶馆与街巷生活中极常见。', tag: 'CULTURE', topic: '市井生活' },
  { en: 'hotpot', cn: '火锅', note: '川渝火锅以花椒带来「麻」、辣椒带来「辣」，讲究共食与热闹。', tag: 'CULTURE', topic: '成都 · 饮食' },
  { en: 'peppercorn', cn: '花椒（粒）', note: 'Sichuan peppercorn 带来 numbing 的麻木感，与 chilli 的辣共同构成 mala。', tag: 'VOCAB', topic: '川菜' },
  { en: 'numbing', cn: '发麻的', note: '「麻」是川菜独特味型，与「辣」不同，来自花椒中的羟基山椒素。', tag: 'VOCAB', topic: '川菜' },
  { en: 'mala', cn: '麻辣', note: '「麻」+「辣」的复合味型，是川菜最有辨识度的风味标签。', tag: 'CULTURE', topic: '川菜' },
  { en: 'karst', cn: '喀斯特（岩溶地貌）', note: '石灰岩被水溶蚀后形成峰林、溶洞与地下河，桂林是典型代表。', tag: 'VOCAB', topic: '桂林 · 地貌' },
  { en: 'cormorant', cn: '鸬鹚', note: '漓江渔民曾训练鸬鹚捕鱼，如今多作为传统技艺展示。', tag: 'CULTURE', topic: '桂林 · 渔俗' },
  { en: 'stalactite', cn: '钟乳石', note: '溶洞顶部由滴水沉积形成的石柱，芦笛岩以彩色灯光展示这类构造。', tag: 'VOCAB', topic: '桂林 · 溶洞' },
  { en: 'antiphonal', cn: '对唱的，应答式的', note: '壮族歌圩以山坡上对唱（一问一答）著称，农历三月三尤为热闹。', tag: 'VOCAB', topic: '广西 · 歌圩' },
  { en: 'zhuang', cn: '壮族', note: '中国人口最多的少数民族之一，以歌圩、铜鼓与干栏式民居闻名。', tag: 'CULTURE', topic: '广西 · 民族' },
  { en: 'yao', cn: '瑶族', note: '龙脊梯田的开垦者之一，服饰与长鼓舞、盘王节传统鲜明。', tag: 'CULTURE', topic: '广西 · 民族' },
  { en: 'dong', cn: '侗族', note: '以不用一钉一铆的鼓楼、风雨桥与多声部大歌著称。', tag: 'CULTURE', topic: '西南 · 民族' },
  { en: 'un', cn: '（前缀）联合国相关', note: 'UNESCO 是联合国教科文组织，负责世界遗产与非遗名录。', tag: 'VOCAB', topic: '通用' },
  { en: 'unesco', cn: '联合国教科文组织', note: '其世界遗产名录收录苏州古典园林、莫高窟、布达拉宫等中国遗产。', tag: 'CULTURE', topic: '世界遗产' },
  { en: 'silk', cn: '丝，丝绸', note: 'Silk Road 丝绸之路因丝绸贸易得名，也是宗教、技术与艺术交流通道。', tag: 'CULTURE', topic: '丝路' },
  { en: 'road', cn: '路，道路', note: '与 Silk 连用时指丝绸之路；注意不要按字面理解为一条具体的路。', tag: 'VOCAB', topic: '丝路' },
  { en: 'terracotta', cn: '陶土，兵马俑（陶制）', note: 'terracotta army 指秦始皇陵陶制军阵，士兵面部各不相同。', tag: 'CULTURE', topic: '西安 · 兵马俑' },
  { en: 'army', cn: '军队，军阵', note: 'Terracotta Army 是陪葬的陶俑军阵，象征对始皇帝的护卫。', tag: 'VOCAB', topic: '西安 · 兵马俑' },
  { en: 'fortified', cn: '设防的，有城墙的', note: '西安明城墙是完整的防御体系，可骑行环游约十四公里。', tag: 'VOCAB', topic: '西安 · 城墙' },
  { en: 'envoy', cn: '使节，使者', note: '唐代长安聚集沿丝路而来的商旅、僧侣与各国使节。', tag: 'VOCAB', topic: '西安 · 唐长安' },
  { en: 'scripture', cn: '经卷，佛经', note: '大雁塔为玄奘取经归来后存放、翻译佛经而建。', tag: 'CULTURE', topic: '西安 · 佛教' },
  { en: 'shadow', cn: '影子；皮影（shadow puppetry）', note: '陕西皮影戏以灯光投影牛皮偶人，配合唱腔与锣鼓演故事。', tag: 'CULTURE', topic: '陕西 · 皮影' },
  { en: 'puppetry', cn: '偶戏，木偶/皮影表演', note: 'shadow puppetry 皮影戏是中国最古老的民间戏剧形式之一。', tag: 'VOCAB', topic: '陕西 · 皮影' },
  { en: 'suona', cn: '唢呐', note: '双簧气鸣乐器，音色高亢，常用于陕北节庆、婚丧与社火。', tag: 'CULTURE', topic: '陕西 · 民乐' },
  { en: 'dim', cn: '点心（dim sum 的一部分）', note: 'dim sum 为粤语「点心」，指蒸笼小份茶食，与饮茶仪式绑定。', tag: 'CULTURE', topic: '广州 · 饮食' },
  { en: 'sum', cn: '（dim sum 中的 sum）', note: 'dim sum 音译自粤语「点心」，此处 sum 并非英文「总和」。', tag: 'VOCAB', topic: '广州 · 饮食' },
  { en: 'cha', cn: '茶（yum cha 中的 cha）', note: 'yum cha 即粤语「饮茶」，指边喝茶边吃点心的整套社交仪式。', tag: 'CULTURE', topic: '广州 · 饮食' },
  { en: 'yum', cn: '饮（yum cha 中的 yum）', note: 'yum cha 字面是「喝茶」，实际包含点心、闲谈与家庭聚会。', tag: 'CULTURE', topic: '广州 · 饮食' },
  { en: 'wok', cn: '镬，炒锅', note: 'wok hei 即「镬气」，指猛火快炒带来的焦香，是粤菜讲究的火候。', tag: 'CULTURE', topic: '广州 · 粤菜' },
  { en: 'hei', cn: '气（wok hei 中的 hei）', note: '粤语「镬气」，形容高温快炒瞬间产生的香气与风味。', tag: 'CULTURE', topic: '广州 · 粤菜' },
  { en: 'lingnan', cn: '岭南', note: '指五岭以南的华南地区，建筑重视骑楼、天井与通风防潮。', tag: 'CULTURE', topic: '广州 · 建筑' },
  { en: 'veranda', cn: '外廊，阳台', note: '岭南与沙面建筑常见外廊，用于遮阳避雨、适应湿热气候。', tag: 'VOCAB', topic: '广州 · 建筑' },
  { en: 'mercantile', cn: '商业的，重商的', note: '广州两千余年港口贸易塑造了行会、商号与外向型的城市性格。', tag: 'VOCAB', topic: '广州 · 商贸' },
  { en: 'arcade', cn: '骑楼；拱廊', note: '岭南骑楼把人行道纳入建筑底层，方便行人避雨与商铺经营。', tag: 'CULTURE', topic: '广州 · 骑楼' },
  { en: 'bund', cn: '外滩', note: '上海外滩 the Bund 指黄浦江西岸的近代银行、洋行建筑群。', tag: 'CULTURE', topic: '上海 · 外滩' },
  { en: 'shikumen', cn: '石库门', note: '上海里弄住宅，以石料门框与天井结合中西居住格局。', tag: 'CULTURE', topic: '上海 · 民居' },
  { en: 'kunqu', cn: '昆曲', note: '发源于苏州的中国最古老剧种之一，唱腔婉转、身段细腻，列入非遗。', tag: 'CULTURE', topic: '苏州 · 戏曲' },
  { en: 'pingtan', cn: '评弹', note: '苏州弹词与评话的合称，用吴语说唱，琵琶、三弦伴奏。', tag: 'CULTURE', topic: '苏州 · 曲艺' },
  { en: 'pipa', cn: '琵琶', note: '四弦拨弹乐器，常用于评弹伴奏与古典乐曲。', tag: 'CULTURE', topic: '民乐' },
  { en: 'jiangnan', cn: '江南', note: '长江下游以太湖、运河为中心的水乡文化区，园林、丝绸与文人传统浓厚。', tag: 'CULTURE', topic: '苏州/杭州' },
  { en: 'garden', cn: '园林，庭院', note: '苏州古典园林以「借景」「框景」在小空间里营造山水意境。', tag: 'CULTURE', topic: '苏州 · 园林' },
  { en: 'rock', cn: '岩石；假山石（rockery 词根）', note: '园林常用太湖石，以「瘦、皱、漏、透」为审美标准。', tag: 'VOCAB', topic: '苏州 · 园林' },
  { en: 'embroid', cn: '绣（embroidery 词根）', note: 'embroidery 刺绣；苏绣、湘绣、蜀绣、粤绣并称四大名绣。', tag: 'VOCAB', topic: '工艺' },
  { en: 'potala', cn: '布达拉宫', note: '拉萨红山上的宫堡建筑群，兼具宗教、政治与城堡功能。', tag: 'CULTURE', topic: '拉萨' },
  { en: 'pilgrim', cn: '朝圣者', note: 'pilgrimage 的行为主体；拉萨八廓街常见转经与磕长头的朝圣者。', tag: 'VOCAB', topic: '拉萨 · 信仰' },
  { en: 'dongba', cn: '东巴（纳西族祭司/文字）', note: '东巴文是纳西族使用的象形文字，东巴经记录神话、仪式与历法。', tag: 'CULTURE', topic: '丽江 · 纳西' },
  { en: 'naxi', cn: '纳西族', note: '丽江主要世居民族，以东巴文化、古城水系与三坊一照壁民居著称。', tag: 'CULTURE', topic: '丽江 · 民族' },
  { en: 'jade', cn: '玉；玉龙（雪山）', note: 'Jade Dragon Snow Mountain 玉龙雪山是纳西族神山，终年积雪。', tag: 'CULTURE', topic: '丽江 · 雪山' },
  { en: 'longjing', cn: '龙井（茶）', note: '杭州西湖周边的绿茶，以扁平叶片、豆香与明前采摘著称。', tag: 'CULTURE', topic: '杭州 · 茶' },
  { en: 'west', cn: '西；西湖（West Lake）', note: 'West Lake 西湖是中国古典园林与诗词意象的集中载体。', tag: 'VOCAB', topic: '杭州 · 西湖' },
  { en: 'lake', cn: '湖', note: '与 West 组成 West Lake 西湖；苏堤、白堤把湖面分成不同景域。', tag: 'VOCAB', topic: '杭州 · 西湖' },
  { en: 'ice', cn: '冰；冰雪（节）', note: '哈尔滨冰雪节以松花江取冰雕刻大型冰建筑，冬季夜间点灯。', tag: 'CULTURE', topic: '哈尔滨 · 冰雪节' },
  { en: 'snow', cn: '雪', note: 'Ice and Snow Festival 是哈尔滨冬季核心节庆，含冰灯、雪雕与冰上活动。', tag: 'VOCAB', topic: '哈尔滨 · 冰雪节' },
  { en: 'moga', cn: '莫高（窟）', note: 'Mogao Caves 莫高窟位于敦煌鸣沙山东麓，现存大量壁画与彩塑。', tag: 'CULTURE', topic: '敦煌 · 石窟' },
  { en: 'cave', cn: '洞窟', note: '莫高窟的洞窟兼具礼拜、禅修与供养功能，形制随朝代演变。', tag: 'VOCAB', topic: '敦煌 · 石窟' },
  { en: 'flying', cn: '飞；飞天（flying apsaras）', note: '敦煌壁画中的飞天以飘带与姿态表现凌空飞舞的天人。', tag: 'CULTURE', topic: '敦煌 · 壁画' },
  { en: 'intricate', cn: '精细繁复的', note: '陈家祠的木雕、砖雕、陶塑以层层镂刻的 intricate 工艺闻名。', tag: 'VOCAB', topic: '广州 · 工艺' },
  { en: 'elaborate', cn: '精心制作、华丽的', note: '粤剧戏服与头饰 elaborate，用刺绣与珠翠区分角色身份。', tag: 'VOCAB', topic: '戏曲' },
  { en: 'fertile', cn: '肥沃的', note: '四川盆地因都江堰灌溉被称为「天府之国」，物产丰足。', tag: 'VOCAB', topic: '成都 · 盆地' },
  { en: 'ritual', cn: '仪式，礼俗', note: '饮茶、庙会、祭祖与节庆饮食都是 repeated social rituals 社会礼俗。', tag: 'CULTURE', topic: '民俗' },
  { en: 'ceremonial', cn: '礼仪性的', note: '紫禁城中轴线与殿宇布置服务于 imperial ceremonial 皇家礼制。', tag: 'VOCAB', topic: '北京 · 礼制' },
  { en: 'carving', cn: '雕刻，雕花', note: '陈家祠的木雕、砖雕与灰塑讲述戏文与吉祥图案。', tag: 'VOCAB', topic: '广州 · 工艺' },
  { en: 'subtropical', cn: '亚热带的', note: '岭南湿热多雨，促成骑楼、天井、外廊等通风防潮做法。', tag: 'VOCAB', topic: '华南 · 气候' },
  { en: 'merchant', cn: '商人', note: '广交会延续广州的 merchant tradition 商贸传统，每年春秋两届。', tag: 'VOCAB', topic: '广州 · 商贸' },
  { en: 'garrison', cn: '驻军，卫所', note: 'fortified 城墙内常设 garrison 与城门、瓮城构成防御系统。', tag: 'VOCAB', topic: '西安 · 城墙' },
  { en: 'breed', cn: '繁育（breeding）', note: 'breeding programmes 指大熊猫人工繁育与野化培训计划。', tag: 'VOCAB', topic: '成都 · 大熊猫' },
  { en: 'habitat', cn: '栖息地', note: 'habitat programmes 关注大熊猫栖息地恢复与走廊带连通。', tag: 'VOCAB', topic: '成都 · 保护' },
  { en: 'framed', cn: '框景的（framed views）', note: '园林用门洞、窗棂「框」出远处山石花木，形成一幅活的画。', tag: 'VOCAB', topic: '苏州 · 园林' },
  { en: 'winding', cn: '曲折蜿蜒的', note: 'winding paths 让小园林产生「步移景异」的游览节奏。', tag: 'VOCAB', topic: '苏州 · 园林' },
  { en: 'porcelain', cn: '瓷器', note: '景德镇瓷器经运河与海贸流通，是外销商品中的重要一类。', tag: 'CULTURE', topic: '工艺' },
  { en: 'green', cn: '绿的；绿茶（green tea）', note: 'green tea 指不发酵茶，龙井是其中最著名的代表。', tag: 'VOCAB', topic: '杭州 · 茶' },
  { en: 'tea', cn: '茶', note: '茶既是饮品也是社交仪式：成都盖碗茶、广州饮茶、杭州龙井各有体系。', tag: 'CULTURE', topic: '茶文化' },
  { en: 'face', cn: '脸；脸谱/变脸（face-changing）', note: '川剧变脸在瞬间更换脸谱，是川剧最具辨识度的绝活。', tag: 'CULTURE', topic: '成都 · 川剧' },
  { en: 'changing', cn: '变化的（face-changing）', note: 'face-changing 变脸靠手法与机关快速换脸谱，用来表现情绪骤变。', tag: 'VOCAB', topic: '成都 · 川剧' },
  { en: 'festival', cn: '节庆', note: '春节庙会、壮族歌圩、哈尔滨冰雪节都是地方节庆的典型。', tag: 'CULTURE', topic: '民俗' },
  { en: 'lantern', cn: '灯笼', note: '元宵灯会与冰灯都以灯造景，节庆夜间游赏的重要元素。', tag: 'CULTURE', topic: '民俗' },
  { en: 'noodle', cn: '面条', note: '桂林米粉、biangbiang 面、苏式汤面体现各地主食与调味差异。', tag: 'CULTURE', topic: '饮食' },
  { en: 'duck', cn: '鸭；烤鸭（Peking Duck）', note: 'Peking Duck 挂炉烤鸭，以薄饼、葱丝、甜面酱卷食。', tag: 'CULTURE', topic: '北京 · 饮食' },
  { en: 'forbidden', cn: '禁（Forbidden City 的一部分）', note: 'Forbidden City 紫禁城，明清皇宫，因常人不得擅入而得名。', tag: 'CULTURE', topic: '北京 · 紫禁城' },
  { en: 'city', cn: '城；紫禁城（Forbidden City）', note: '与 Forbidden 连用专指紫禁城，也称故宫、Palace Museum。', tag: 'VOCAB', topic: '北京 · 紫禁城' },
  { en: 'great', cn: '伟大（Great Wall 的一部分）', note: 'Great Wall 长城是历代修筑的防御体系，慕田峪段保存良好。', tag: 'VOCAB', topic: '北京 · 长城' },
  { en: 'wall', cn: '墙；长城（Great Wall）', note: '也指西安城墙 the City Wall，可骑行环游一圈。', tag: 'VOCAB', topic: '历史建筑' }
];

var DICT = (function () {
  var index = {};
  GLOSSARY.forEach(function (entry) { index[entry.en.toLowerCase()] = entry; });
  return index;
})();

function normalize(word) {
  return String(word || '')
    .toLowerCase()
    .replace(/^[^a-z0-9]+/, '')
    .replace(/[^a-z0-9]+$/, '')
    .replace(/('|’)s$/, '');
}

function lookup(word) {
  var key = normalize(word);
  if (!key) return null;
  if (DICT[key]) return DICT[key];
  var candidates = [];
  if (/ies$/.test(key)) candidates.push(key.slice(0, -3) + 'y');
  if (/es$/.test(key)) candidates.push(key.slice(0, -2), key.slice(0, -1));
  if (/s$/.test(key)) candidates.push(key.slice(0, -1));
  if (/ed$/.test(key)) candidates.push(key.slice(0, -2), key.slice(0, -1));
  if (/ing$/.test(key)) candidates.push(key.slice(0, -3), key.slice(0, -3) + 'e');
  if (/ly$/.test(key)) candidates.push(key.slice(0, -2));
  if (key.length > 4 && key[key.length - 1] === key[key.length - 2]) candidates.push(key.slice(0, -1));
  for (var i = 0; i < candidates.length; i++) {
    if (DICT[candidates[i]]) return DICT[candidates[i]];
  }
  return null;
}

// Splits an English paragraph into individually tappable word tokens.
// Whitespace is kept inside the token so WXML <text> can render it flow-style.
function tokenize(text, prefix) {
  var parts = String(text || '').match(/\S+\s*/g) || [];
  return parts.map(function (raw, index) {
    var word = normalize(raw);
    var entry = lookup(word);
    return {
      t: raw,
      w: word,
      known: !!entry,
      k: (prefix || 't') + '-' + index
    };
  });
}

var EXPLORE = {
  MAP: MAP,
  GLOSSARY: GLOSSARY,
  lookup: lookup,
  tokenize: tokenize,
  normalize: normalize
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = EXPLORE;
}
