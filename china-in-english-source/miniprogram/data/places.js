// China in English - shared content source.
// Kept as a plain CommonJS + browser-global module so the mini program and the
// web edition can read exactly the same copy. Run `node scripts/sync-data.js`
// after editing this file to refresh web/data/places.js.
var PLACES = [
  {
    id: 'beijing',
    name: 'Beijing',
    cn: '北京',
    region: 'North China',
    regionCn: '华北',
    tagline: 'Where imperial history meets modern China',
    emoji: '\uD83C\uDFEF',
    color: '#B23A2E',
    hero: 'Forbidden City · Hutongs · Peking Opera',
    intro: [
      'Beijing has been the capital of China for much of the last eight centuries. Its wide central axis runs from the old city gates to the Forbidden City, a vast palace complex where twenty-four emperors once lived.',
      'Step away from the grand avenues and you find hutongs, narrow lanes of grey-brick courtyard homes where neighbours still chat over tea. The city is also home to world-class museums, tech districts and a lively contemporary art scene.'
    ],
    highlights: [
      { title: 'The Forbidden City', desc: 'A 600-year-old imperial palace with nearly 9,000 rooms, now the Palace Museum.' },
      { title: 'The Great Wall at Mutianyu', desc: 'A restored stretch of wall winding over forested hills north of the city.' },
      { title: 'Peking Duck', desc: 'Crisp roasted duck served with thin pancakes, spring onion and sweet bean sauce.' },
      { title: 'Hutong Courtyards', desc: 'Traditional siheyuan homes linked by quiet, tree-lined alleys.' }
    ],
    culture: 'Beijing is the birthplace of Peking Opera, a stylised art of singing, mime and acrobatics where painted faces signal a character\'s personality. The city also keeps the rituals of the imperial calendar alive: temple fairs during Spring Festival, calligraphy in the Liulichang street shops, and the slow, social art of drinking tea in a old-style teahouse.',
    words: [
      { en: 'imperial', cn: '帝国的；皇家的' },
      { en: 'courtyard', cn: '庭院，四合院' },
      { en: 'heritage', cn: '遗产，传承' },
      { en: 'calligraphy', cn: '书法' }
    ],
    fact: 'The Forbidden City was built between 1406 and 1420 by more than a million workers and craftspeople.'
  },
  {
    id: 'xian',
    name: "Xi'an",
    cn: '西安',
    region: 'Northwest China',
    regionCn: '西北',
    tagline: 'The starting point of the ancient Silk Road',
    emoji: '\uD83D\uDDFC',
    color: '#A9662B',
    hero: 'Terracotta Army · City Wall · Muslim Quarter',
    intro: [
      "Xi'an was known as Chang'an when it served as the capital of the Tang dynasty, one of the largest and most cosmopolitan cities in the medieval world. Merchants, monks and envoys arrived here along the Silk Road, bringing religions, spices and new ideas.",
      'Today the Ming-era city wall still rings the centre and you can cycle its full fourteen kilometres. Outside the walls, thousands of life-size terracotta soldiers stand guard over the tomb of China\'s first emperor.'
    ],
    highlights: [
      { title: 'The Terracotta Army', desc: 'Thousands of individually sculpted soldiers buried to protect Emperor Qin Shi Huang.' },
      { title: "Xi'an City Wall", desc: 'A complete fortified wall you can walk or cycle around in an afternoon.' },
      { title: 'The Muslim Quarter', desc: 'Lively streets of Hui cuisine: lamb skewers, biangbiang noodles and persimmon cakes.' },
      { title: 'Big Wild Goose Pagoda', desc: 'A Tang-dynasty Buddhist pagoda built for the monk Xuanzang\'s returned scriptures.' }
    ],
    culture: "Xi'an carries a strong Silk Road legacy. Its Hui community has shaped a distinctive food culture that blends Chinese techniques with Central Asian tastes, while the Shaanxi tradition of shadow puppetry and the booming, haunting sound of the suona horn still accompany local festivals. Tang dynasty poetry and dance are staged nightly in the city's grand theatres.",
    words: [
      { en: 'dynasty', cn: '朝代' },
      { en: 'archaeological', cn: '考古的' },
      { en: 'cosmopolitan', cn: '世界性的，国际化的' },
      { en: 'pagoda', cn: '宝塔' }
    ],
    fact: 'No two terracotta soldiers are known to have exactly the same face; each was given individual features.'
  },
  {
    id: 'chengdu',
    name: 'Chengdu',
    cn: '成都',
    region: 'Southwest China',
    regionCn: '西南',
    tagline: 'The laid-back home of giant pandas',
    emoji: '\uD83D\uDC3C',
    color: '#3F7A55',
    hero: 'Giant Pandas · Hotpot · Teahouse Culture',
    intro: [
      'Chengdu sits on the fertile Sichuan basin, a region so productive that it has been called the "land of abundance" for over two thousand years. Locals are famous for an unhurried approach to life: long mornings in bamboo teahouses, mahjong games in the shade, and evenings around a bubbling hotpot.',
      'It is also the world capital of giant panda conservation. The research bases on the city\'s outskirts let visitors watch pandas eating bamboo and playing, while supporting breeding and habitat programmes.'
    ],
    highlights: [
      { title: 'Giant Panda Base', desc: 'A conservation and research centre where you can see pandas up close.' },
      { title: 'Sichuan Hotpot', desc: 'A fiery shared pot of chilli broth, using the numbing Sichuan peppercorn.' },
      { title: 'Old Teahouses', desc: 'Bamboo chairs, lidded cups and the clatter of mahjong tiles.' },
      { title: 'Leshan Giant Buddha', desc: 'A 71-metre stone Buddha carved into a riverside cliff, a day trip away.' }
    ],
    culture: 'Sichuan opera is famous for face-changing, where performers swap vividly painted masks in a fraction of a second. Chengdu\'s teahouse culture is equally theatrical: a "tea master" pours from a long-spouted copper kettle without spilling a drop. The city\'s food, recognised by UNESCO as a City of Gastronomy, balances heat, fragrance and the distinctive mala numbing spice.',
    words: [
      { en: 'conservation', cn: '保护（自然/物种）' },
      { en: 'gastronomy', cn: '美食学，烹饪文化' },
      { en: 'leisurely', cn: '悠闲的' },
      { en: 'bamboo', cn: '竹子' }
    ],
    fact: 'An adult giant panda can eat 12 to 38 kilograms of bamboo in a single day.'
  },
  {
    id: 'guilin',
    name: 'Guilin',
    cn: '桂林',
    region: 'South China',
    regionCn: '华南',
    tagline: 'Karst peaks reflected in the Li River',
    emoji: '\u26F0',
    color: '#2E7C86',
    hero: 'Li River · Karst Hills · Rice Terraces',
    intro: [
      'Guilin\'s landscape of limestone karst towers rising from green rice fields has inspired Chinese painters and poets for centuries. The most famous view unfolds on a boat trip down the Li River to Yangshuo, where mist softens the peaks and water buffalo graze on the banks.',
      'Further north, the Longji rice terraces climb the hillsides in great curved steps, built by Zhuang and Yao communities over hundreds of years and still farmed today.'
    ],
    highlights: [
      { title: 'Li River Cruise', desc: 'A slow boat journey past limestone peaks, bamboo groves and fishing villages.' },
      { title: 'Longji Rice Terraces', desc: 'Layered fields that turn silver in spring and gold before the harvest.' },
      { title: 'Reed Flute Cave', desc: 'A limestone cavern lit to reveal stalactites and underground chambers.' },
      { title: 'Cormorant Fishing', desc: 'A traditional technique using trained birds, now mostly demonstrated for visitors.' }
    ],
    culture: 'The region is home to Zhuang, Yao, Miao and Dong minorities, each with distinct dress, song and architecture. The Zhuang song festival turns hillsides into open-air antiphonal singing contests, and the Dong people are known for wooden drum towers and bridges built without nails. Guilin rice noodles, served with pickled vegetables and chilli oil, are a breakfast ritual.',
    words: [
      { en: 'limestone', cn: '石灰岩' },
      { en: 'terrace', cn: '梯田' },
      { en: 'mist', cn: '薄雾' },
      { en: 'ethnic minority', cn: '少数民族' }
    ],
    fact: 'The phrase "Guilin\'s scenery is the finest under heaven" comes from a poem written in the Song dynasty.'
  },
  {
    id: 'shanghai',
    name: 'Shanghai',
    cn: '上海',
    region: 'East China',
    regionCn: '华东',
    tagline: 'A century of East-meets-West architecture',
    emoji: '\uD83C\uDF06',
    color: '#3C5A98',
    hero: 'The Bund · Skyline · Shikumen Lanes',
    intro: [
      'Shanghai grew from a fishing town into China\'s most international city during the nineteenth and twentieth centuries. Along the Bund, grand banks and trading houses in neoclassical and Art Deco styles face a skyline of supertall towers across the Huangpu River.',
      'Behind the waterfront, shikumen lane houses mix Chinese courtyards with Western brickwork. Today these lanes hold cafés, galleries and boutiques, while the city hosts film festivals, design weeks and a celebrated restaurant scene.'
    ],
    highlights: [
      { title: 'The Bund', desc: 'A riverside promenade lined with 1920s colonial-era architecture.' },
      { title: 'Yu Garden', desc: 'A Ming-dynasty classical garden of rockeries, ponds and moon gates.' },
      { title: 'Shanghai Museum', desc: 'One of China\'s finest collections of bronzes, ceramics and calligraphy.' },
      { title: 'Xintiandi', desc: 'Restored shikumen lanes turned into a dining and shopping quarter.' }
    ],
    culture: 'Shanghai gave China its modern publishing, cinema and jazz scenes, and produced haipai, a "Shanghai style" that freely blended Chinese and Western tastes. The local dialect, Shanghainese, belongs to the Wu language family. Xiaolongbao, delicate soup dumplings with a folded crown, are the city\'s best-known culinary export.',
    words: [
      { en: 'skyline', cn: '天际线' },
      { en: 'Art Deco', cn: '装饰艺术风格' },
      { en: 'cosmopolitan', cn: '国际化的' },
      { en: 'promenade', cn: '滨江步道' }
    ],
    fact: 'The Bund\'s customs house clock has chimed over the Huangpu River since 1928.'
  },
  {
    id: 'hangzhou',
    name: 'Hangzhou',
    cn: '杭州',
    region: 'East China',
    regionCn: '华东',
    tagline: 'West Lake, tea hills and silk',
    emoji: '\uD83C\uDF3F',
    color: '#4B7C63',
    hero: 'West Lake · Longjing Tea · Silk',
    intro: [
      'Hangzhou is built around West Lake, a body of water shaped by causeways, willows, islands and pagodas that has been a model for classical Chinese garden design for a thousand years. Marco Polo called it one of the finest cities he had seen.',
      'The hills west of the lake produce Longjing, or Dragon Well, green tea, pan-fired by hand each spring. The city was also a historic centre of silk weaving and remains a hub of China\'s digital economy.'
    ],
    highlights: [
      { title: 'West Lake', desc: 'A UNESCO-listed landscape of causeways, temples and lotus ponds.' },
      { title: 'Longjing Tea Village', desc: 'Terraced tea gardens where spring leaves are picked and pan-roasted.' },
      { title: 'Lingyin Temple', desc: 'A major Buddhist temple with carved cliffside figures nearby.' },
      { title: 'China National Silk Museum', desc: 'Exhibits tracing five thousand years of silk craftsmanship.' }
    ],
    culture: 'Hangzhou is tied to the legend of the White Snake, a love story performed in opera and told at the Broken Bridge on West Lake. The Southern Song court made the city a centre of painting and poetry, and its scholars prized the "four treasures of the study": brush, ink, paper and inkstone. Local cuisine is light and seasonal, famous for West Lake vinegar fish and lotus root.',
    words: [
      { en: 'causeway', cn: '堤，长堤' },
      { en: 'pagoda', cn: '宝塔' },
      { en: 'craftsmanship', cn: '工艺，手艺' },
      { en: 'lotus', cn: '莲花' }
    ],
    fact: 'West Lake appears on the back of the Chinese one-yuan banknote.'
  },
  {
    id: 'lijiang',
    name: 'Lijiang',
    cn: '丽江',
    region: 'Southwest China',
    regionCn: '西南',
    tagline: 'Naxi old town beneath snow mountains',
    emoji: '\uD83C\uDFD4',
    color: '#7A5A8C',
    hero: 'Old Town · Naxi Culture · Jade Dragon Snow Mountain',
    intro: [
      'Lijiang lies on a high plateau in northwest Yunnan, framed by the Jade Dragon Snow Mountain. Its old town is a maze of cobbled lanes, wooden houses and fast-flowing canals fed by mountain streams, with no city wall and no rigid grid.',
      'It is the home of the Naxi people, who keep a pictographic writing system and a musical tradition that has survived for centuries. The surrounding valleys were a key link on the ancient Tea Horse Road to Tibet.'
    ],
    highlights: [
      { title: 'Lijiang Old Town', desc: 'A UNESCO World Heritage maze of canals, bridges and timber houses.' },
      { title: 'Jade Dragon Snow Mountain', desc: 'A glacier-capped peak rising nearly 5,600 metres above the valley.' },
      { title: 'Black Dragon Pool', desc: 'A clear pool offering the classic view of the snow mountain.' },
      { title: 'Naxi Dongba Culture', desc: 'Rituals and manuscripts using one of the world\'s last pictographic scripts.' }
    ],
    culture: 'Naxi dongba priests use picture-glyph manuscripts for rituals, and the Naxi orchestra plays Tang and Song dynasty melodies on instruments rarely heard elsewhere. Women traditionally wear a blue blouse with a sheepskin cape said to represent the stars and the moon. The old town\'s water system is managed by a customary rota of canal gates still respected by residents.',
    words: [
      { en: 'plateau', cn: '高原' },
      { en: 'pictographic', cn: '象形的' },
      { en: 'glacier', cn: '冰川' },
      { en: 'canal', cn: '水渠，河道' }
    ],
    fact: 'The Dongba script is often described as the only living pictographic writing system still in ritual use.'
  },
  {
    id: 'dunhuang',
    name: 'Dunhuang',
    cn: '敦煌',
    region: 'Northwest China',
    regionCn: '西北',
    tagline: 'An oasis library on the Silk Road',
    emoji: '\uD83C\uDFDC',
    color: '#B5792E',
    hero: 'Mogao Caves · Desert · Crescent Spring',
    intro: [
      'Dunhuang was the last Chinese oasis before the Silk Road split around the Taklamakan Desert. For a thousand years travellers funded the carving of Buddhist cave temples at Mogao, filling them with painted murals and clay sculptures.',
      'A sealed cave rediscovered in 1900 held tens of thousands of manuscripts in Chinese, Tibetan, Sanskrit and other languages, turning this small desert town into a centre of modern Silk Road scholarship.'
    ],
    highlights: [
      { title: 'Mogao Caves', desc: 'Hundreds of decorated grottoes spanning a millennium of Buddhist art.' },
      { title: 'Mingsha Sand Dunes', desc: 'Singing dunes where the wind makes the sand hum.' },
      { title: 'Crescent Moon Spring', desc: 'A crescent-shaped oasis pool ringed by tall dunes.' },
      { title: 'The Library Cave', desc: 'A hidden chamber of manuscripts that rewrote Silk Road history.' }
    ],
    culture: 'The murals show flying apsaras, musicians with Central Asian instruments, and donors from many peoples, evidence of a remarkably mixed frontier society. Buddhist pilgrims, Sogdian merchants and Chinese garrisons all left traces in the documents. Modern Dunhuang is also a centre for conservation science, where teams work to stabilise fragile wall paintings in the desert climate.',
    words: [
      { en: 'oasis', cn: '绿洲' },
      { en: 'mural', cn: '壁画' },
      { en: 'grotto', cn: '石窟' },
      { en: 'manuscript', cn: '手稿，写本' }
    ],
    fact: 'The Mogao Caves contain about 45,000 square metres of murals and more than 2,000 painted sculptures.'
  },
  {
    id: 'harbin',
    name: 'Harbin',
    cn: '哈尔滨',
    region: 'Northeast China',
    regionCn: '东北',
    tagline: 'Ice sculptures and Russian-flavoured streets',
    emoji: '\u2744',
    color: '#3E7BA6',
    hero: 'Ice Festival · Central Street · Saint Sophia',
    intro: [
      'Harbin grew in the late nineteenth century around the Chinese Eastern Railway, and Russian, Jewish and other communities left it with onion-domed churches, cobbled streets and a taste for dark bread and smoked sausage.',
      'Every winter the city turns the frozen Songhua River into a building site: teams cut huge ice blocks and carve illuminated castles, slides and sculptures for the Harbin Ice and Snow Festival.'
    ],
    highlights: [
      { title: 'Ice and Snow World', desc: 'Full-scale illuminated ice architecture rebuilt every winter.' },
      { title: 'Central Street', desc: 'A pedestrian boulevard of European-style facades and bakeries.' },
      { title: 'Saint Sophia Cathedral', desc: 'A red-brick Byzantine-style church, now an architecture museum.' },
      { title: 'Sun Island', desc: 'A riverside park hosting enormous snow sculpture exhibitions.' }
    ],
    culture: 'Harbin blends northern Chinese and Slavic habits: hearty stews, pickled vegetables for the long winter, and a beloved local ice-cream bar sold on the street in sub-zero weather. The city is also a music capital, with an orchestra tradition and an annual summer concert festival rooted in its early European immigrant community.',
    words: [
      { en: 'sculpture', cn: '雕塑' },
      { en: 'Byzantine', cn: '拜占庭式的' },
      { en: 'pedestrian', cn: '步行的；行人' },
      { en: 'frost', cn: '霜，严寒' }
    ],
    fact: 'Ice blocks for the festival are cut from the Songhua River and can weigh hundreds of kilograms each.'
  },
  {
    id: 'lhasa',
    name: 'Lhasa',
    cn: '拉萨',
    region: 'Southwest China',
    regionCn: '西南',
    tagline: 'High-altitude heart of Tibetan culture in Xizang, China',
    emoji: '\uD83D\uDE4C',
    color: '#8C5A3C',
    hero: 'Potala Palace · Jokhang Temple · Barkhor',
    intro: [
      'Lhasa sits at 3,650 metres on the Tibetan Plateau in the Xizang Autonomous Region of China. For centuries it has been a centre of Tibetan Buddhist learning and pilgrimage, with the white and red walls of the Potala Palace rising above the valley.',
      'Around the Jokhang Temple, the Barkhor circuit is walked clockwise by pilgrims with prayer wheels and prostrations. Clear high-altitude sunlight gives the city its nickname, the "City of Sunshine".'
    ],
    highlights: [
      { title: 'Potala Palace', desc: 'A vast hilltop palace complex and UNESCO World Heritage Site.' },
      { title: 'Jokhang Temple', desc: 'The spiritual centre of the city, founded in the seventh century.' },
      { title: 'Barkhor Street', desc: 'A circular pilgrim route lined with stalls and prayer flags.' },
      { title: 'Norbulingka', desc: 'A summer palace set among gardens and shady trees.' }
    ],
    culture: 'Tibetan culture in Xizang is visible in thangka scroll painting, block-printed scripture, cham masked dance and the offering of butter lamps. Butter tea and tsampa, roasted barley flour, are everyday staples suited to the cold plateau. Monastic debate courtyards, where monks argue doctrine with sharp claps of the hands, remain a living scholarly tradition.',
    words: [
      { en: 'plateau', cn: '高原' },
      { en: 'pilgrimage', cn: '朝圣，朝觐' },
      { en: 'monastery', cn: '寺院' },
      { en: 'altitude', cn: '海拔' }
    ],
    fact: 'The Potala Palace contains more than a thousand rooms and was rebuilt in its present form in the seventeenth century.'
  },
  {
    id: 'guangzhou',
    name: 'Guangzhou',
    cn: '广州',
    region: 'South China',
    regionCn: '华南',
    tagline: 'Cantonese food and a two-thousand-year port',
    emoji: '\uD83E\uDD65',
    color: '#B4553F',
    hero: 'Dim Sum · Canton Tower · Shamian Island',
    intro: [
      'Guangzhou, historically called Canton, has been a maritime trading port for more than two thousand years. It was the main gateway for the old maritime Silk Road and, in the Qing era, the only Chinese port open to Western trade under the Canton System.',
      'The city is the home of Cantonese cuisine and dim sum, and its markets, clan academies and shaded arcades reflect a mercantile culture that has long looked outward across the sea.'
    ],
    highlights: [
      { title: 'Yum Cha and Dim Sum', desc: 'Morning tea with bamboo baskets of dumplings, buns and rice rolls.' },
      { title: 'Chen Clan Academy', desc: 'A Qing-era compound famous for intricate wood, brick and ceramic carvings.' },
      { title: 'Shamian Island', desc: 'A leafy former foreign concession with colonial-era buildings.' },
      { title: 'Canton Fair', desc: 'The huge twice-yearly trade fair that continues the city\'s merchant tradition.' }
    ],
    culture: 'Cantonese opera, with its elaborate costumes and high-pitched singing, is a UNESCO-listed intangible heritage. The city\'s food culture values freshness and precise heat control: steamed fish, slow-cooked soups and wok hei, the "breath of the wok". Guangzhou is also a centre of Lingnan architecture, designed with verandas and courtyards for a humid subtropical climate.',
    words: [
      { en: 'maritime', cn: '海上的，航海的' },
      { en: 'cuisine', cn: '菜系，烹饪' },
      { en: 'concession', cn: '租界' },
      { en: 'intangible heritage', cn: '非物质文化遗产' }
    ],
    fact: 'The phrase "yum cha" literally means "drinking tea" and refers to the whole ritual of a dim sum meal.'
  },
  {
    id: 'suzhou',
    name: 'Suzhou',
    cn: '苏州',
    region: 'East China',
    regionCn: '华东',
    tagline: 'Classical gardens and canals of the Jiangnan',
    emoji: '\uD83C\uDF38',
    color: '#6B7E58',
    hero: 'Gardens · Canals · Kunqu Opera',
    intro: [
      'Suzhou is the classic Jiangnan water town, a city of canals, arched stone bridges and whitewashed houses built beside the Grand Canal. From the Ming dynasty onward, retired scholars commissioned small, intricate gardens here as places for poetry, painting and quiet reflection.',
      'Nine of these gardens are inscribed on the UNESCO World Heritage list. Their design compresses mountains, water, plants and architecture into a few hundred square metres, using framed views and winding paths to make a small space feel endless.'
    ],
    highlights: [
      { title: 'Humble Administrator\'s Garden', desc: 'The largest classical garden, built around ponds and pavilions.' },
      { title: 'Lingering Garden', desc: 'Famous for its rockeries, halls and changing framed views.' },
      { title: 'Pingjiang Road', desc: 'A canal-side historic street of teahouses and old homes.' },
      { title: 'Tiger Hill', desc: 'A leaning Song-dynasty pagoda on a wooded hill outside the city.' }
    ],
    culture: 'Suzhou is the birthplace of Kunqu opera, one of China\'s oldest theatrical forms, known for slow, delicate melodies and stylised gestures. The city is equally famous for silk embroidery, whose double-sided works show a different image from each side, and for the soft, Wu-dialect storytelling of pingtan, sung to the pipa and sanxian.',
    words: [
      { en: 'pavilion', cn: '亭，阁' },
      { en: 'rockery', cn: '假山' },
      { en: 'embroidery', cn: '刺绣' },
      { en: 'canal', cn: '运河，水道' }
    ],
    fact: 'A classical Suzhou garden uses "borrowed scenery", framing a distant pagoda or hill as part of its own view.'
  }
];

var REGIONS = [
  { key: 'All', label: 'All Places' },
  { key: 'North China', label: 'North China' },
  { key: 'Northeast China', label: 'Northeast China' },
  { key: 'East China', label: 'East China' },
  { key: 'South China', label: 'South China' },
  { key: 'Northwest China', label: 'Northwest China' },
  { key: 'Southwest China', label: 'Southwest China' }
];

var QUIZ = [
  { q: 'Which city is home to the Terracotta Army?', options: ["Xi'an", 'Suzhou', 'Harbin', 'Guilin'], answer: 0, place: 'xian' },
  { q: 'The Potala Palace stands in which city?', options: ['Chengdu', 'Lhasa', 'Dunhuang', 'Hangzhou'], answer: 1, place: 'lhasa' },
  { q: 'Which place is famous for its Ice and Snow Festival?', options: ['Guangzhou', 'Lijiang', 'Harbin', 'Shanghai'], answer: 2, place: 'harbin' },
  { q: 'Longjing, or Dragon Well, is a famous ______ from Hangzhou.', options: ['silk', 'green tea', 'opera', 'porcelain'], answer: 1, place: 'hangzhou' },
  { q: 'Mogao Caves and their murals are found near which desert oasis?', options: ['Dunhuang', 'Guilin', 'Chengdu', 'Beijing'], answer: 0, place: 'dunhuang' },
  { q: '"Yum cha" and dim sum belong to the food culture of ______.', options: ["Xi'an", 'Guangzhou', 'Lhasa', 'Harbin'], answer: 1, place: 'guangzhou' },
  { q: 'Which city is known for classical gardens and Kunqu opera?', options: ['Suzhou', 'Shanghai', 'Lijiang', 'Dunhuang'], answer: 0, place: 'suzhou' },
  { q: 'Face-changing is a famous act in the opera of ______.', options: ['Sichuan / Chengdu', 'Shandong', 'Beijing', 'Zhejiang'], answer: 0, place: 'chengdu' },
  { q: 'The Li River cruise with karst peaks starts from which city?', options: ['Guilin', 'Hangzhou', 'Shanghai', "Xi'an"], answer: 0, place: 'guilin' },
  { q: 'The Forbidden City and hutongs are highlights of ______.', options: ['Beijing', 'Guangzhou', 'Suzhou', 'Lijiang'], answer: 0, place: 'beijing' }
];

var PAYLOAD = { places: PLACES, regions: REGIONS, quiz: QUIZ };

if (typeof module !== 'undefined' && module.exports) {
  module.exports = PAYLOAD;
}
