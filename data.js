// CS:GO -> CS2 历次图池变动与 Major 数据集
// 时间跨度：2013-01-01 至 2026-12-22（截至 PGL 新加坡 Major 2026 后）

window.CS_MAP_DATA = (() => {
  const TIMELINE_START = '2013-01-01';
  const TIMELINE_END = '2026-12-22';
  const AXIS_END = '2026-12-31';
  const FIRST_MAJOR_DATE = '2013-11-28';
  const ACTIVE_DUTY_START = '2014-07-01';
  const CS2_RELEASE_DATE = '2023-09-27';

  // 11 张历史上曾进入 Major / Active Duty 服役池的地图
  // 图标采用 24x16 矩形徽章 SVG，贴近 HLTV 选手国旗位置与比例
  const MAPS = [
    {
      id: 'mirage',
      name: 'Mirage',
      cnName: '荒漠迷城',
      file: 'de_mirage',
      currentlyActive: true,
      debutActive: '2013-11-28',
      accent: '#c88c4b',
      iconSvg: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="16" rx="1.5" fill="#d9a15b"/><rect y="10.5" width="24" height="5.5" fill="#8f5327"/><path d="M5 10.5V7.5C5 5.4 6.8 4 9 4s4 1.4 4 3.5v3H5Z" fill="#f5dfb9"/><path d="M7.5 10.5V8.1c0-.9.7-1.6 1.5-1.6s1.5.7 1.5 1.6v2.4h-3Z" fill="#5e3216"/><rect x="15" y="5" width="4.5" height="5.5" fill="#c07736"/><polygon points="15,5 17.25,2.6 19.5,5" fill="#f5dfb9"/></svg>`,
      blurb: '从 2013 年首届 Major 一直打到今天，一天冷板凳都没坐过。社区隔三差五就喊着让 V 社把米垃圾换下去大改，结果别的图来来回回换了十几轮，它照样稳稳排在里头。',
      segments: [
        {
          start: '2013-06-06',
          end: '2013-11-28',
          status: 'reserve',
          label: '初登 CS:GO 常规池',
          note: 'V 社把社区老图 de_cpl_strike 重做成官方版 Mirage 放进游戏，很快成了比赛常客。'
        },
        {
          start: '2013-11-28',
          end: '2026-12-22',
          status: 'active',
          label: '全勤现役图池',
          note: '从 2013 年首届五图 Major 一直打到 2026 年 Premier 第五赛季，25 届 Major 一届没落。'
        }
      ]
    },
    {
      id: 'inferno',
      name: 'Inferno',
      cnName: '炼狱小镇',
      file: 'de_inferno',
      currentlyActive: true,
      debutActive: '2013-11-28',
      accent: '#c25934',
      iconSvg: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="16" rx="1.5" fill="#c95b36"/><rect y="11" width="24" height="5" fill="#6b3420"/><rect x="8" y="3.5" width="8" height="7.5" fill="#f2d6b3"/><polygon points="7,4 12,1.2 17,4" fill="#8f2d18"/><rect x="10.5" y="6.5" width="3" height="4.5" rx="1.5" fill="#4f2213"/><rect x="3" y="6.5" width="4" height="4.5" fill="#e5b98a"/><rect x="17" y="6.5" width="4" height="4.5" fill="#e5b98a"/></svg>`,
      blurb: '只在 2016 年离开过九个多月去大修香蕉道。老版小镇香蕉道窄得像独木桥，两颗燃烧弹能把进攻方堵死半局；改宽之后回池，到了 CS2 又把整张图的意大利小镇建筑翻新了一遍。',
      segments: [
        {
          start: '2013-01-01',
          end: '2013-11-28',
          status: 'reserve',
          label: 'CS:GO 早期常规池',
          note: 'CS:GO 发售自带的老牌图，Major 开打之前就已经是各大杯赛标配。'
        },
        {
          start: '2013-11-28',
          end: '2016-04-21',
          status: 'active',
          label: '现役服役图池（老版）',
          note: '打完前八届 Major，老版香蕉道石柱和车位给老玩家留了一堆记忆。'
        },
        {
          start: '2016-04-21',
          end: '2017-02-03',
          status: 'reserve',
          label: '后备池重做期间',
          note: '给重做归来的核子危机让位。2016 年 10 月上线新版小镇，拓宽了香蕉道并清掉不少视野死角。'
        },
        {
          start: '2017-02-03',
          end: '2026-12-22',
          status: 'active',
          label: '现役服役图池（新版 / CS2）',
          note: '顶掉沙二回归。2023 年 CS2 又彻底翻新了建筑模型，至今稳居主力图池。'
        }
      ]
    },
    {
      id: 'nuke',
      name: 'Nuke',
      cnName: '核子危机',
      file: 'de_nuke',
      currentlyActive: true,
      debutActive: '2013-11-28',
      accent: '#d9a426',
      iconSvg: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="16" rx="1.5" fill="#2c3e50"/><rect x="1.5" y="1.5" width="21" height="13" rx="1" fill="#e5b82e"/><circle cx="12" cy="8" r="1.6" fill="#222831"/><path d="M12 8L9.2 3.3A5.5 5.5 0 0 1 14.8 3.3Z" fill="#222831"/><path d="M12 8L17.4 8A5.5 5.5 0 0 1 14.7 12.7Z" fill="#222831"/><path d="M12 8L9.3 12.7A5.5 5.5 0 0 1 6.6 8Z" fill="#222831"/><circle cx="12" cy="8" r="2.2" fill="#e5b82e"/><circle cx="12" cy="8" r="1.2" fill="#222831"/></svg>`,
      blurb: '早年核子 CT 优势大得夸张，T 方半场拿两三分照样能翻盘。2015 年被换下去大改了一年多，回池初期大家还是爱首 ban，直到后来 Astralis 在这张图上打出 31 连胜，大伙才开始认真练起来。',
      segments: [
        {
          start: '2013-01-01',
          end: '2013-11-28',
          status: 'reserve',
          label: 'CS:GO 早期常规池',
          note: 'CS:GO 首发地图，延续了早年经典上下层双包点结构。'
        },
        {
          start: '2013-11-28',
          end: '2015-03-31',
          status: 'active',
          label: '现役服役图池（老版）',
          note: '打完前五届 Major，因为外场和铁板攻防实在太偏 CT，被 V 社拉去大改。'
        },
        {
          start: '2015-03-31',
          end: '2016-04-21',
          status: 'reserve',
          label: '后备池重做期间',
          note: '被列车停放站换下。2016 年 2 月野火大行动端出了全翻新的现代核电站版核子。'
        },
        {
          start: '2016-04-21',
          end: '2026-12-22',
          status: 'active',
          label: '现役服役图池（新版 / CS2）',
          note: '顶替炼狱小镇回归，后来多次微调外场管道和三楼走廊，一直打到 CS2 至今。'
        }
      ]
    },
    {
      id: 'dust2',
      name: 'Dust II',
      cnName: '炙热沙城 II',
      file: 'de_dust2',
      currentlyActive: true,
      debutActive: '2013-11-28',
      accent: '#d6b26f',
      iconSvg: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="16" rx="1.5" fill="#e5c88c"/><rect y="10" width="24" height="6" fill="#b78947"/><circle cx="18" cy="4.8" r="2.3" fill="#fff2cc"/><path d="M2 10l4.5-4 4 3 4.5-3.5L22 10Z" fill="#c99a54"/><rect x="9.5" y="10" width="5" height="6" fill="#6f4c24"/></svg>`,
      blurb: '哪怕没玩过 CS 的人也多半见过这张图。它在服役池里进进出出三趟：2017 年下去翻新过一次，2022 年给阿努比斯让过一年半，2024 年 4 月又被 V 社挑中，成了 CS2 第一次换图请回来的老熟人。',
      segments: [
        {
          start: '2013-01-01',
          end: '2013-11-28',
          status: 'reserve',
          label: 'CS:GO 早期常规池',
          note: '从游戏发售起就是官匹里最常排到的图，秒匹基本靠它。'
        },
        {
          start: '2013-11-28',
          end: '2017-02-03',
          status: 'active',
          label: '现役服役图池（第一段）',
          note: '打完前十届 Major，直到亚特兰大 Major 结束才第一次被请出主力池。'
        },
        {
          start: '2017-02-03',
          end: '2018-04-20',
          status: 'reserve',
          label: '后备池重做期间',
          note: '给新版小镇腾出名额。2017 年 10 月上线高清重做版，整体构图保留得相当克制。'
        },
        {
          start: '2018-04-20',
          end: '2022-11-18',
          status: 'active',
          label: '现役服役图池（第二段）',
          note: '顶替古堡回归。2021 年秋 V 社把匪家直架中门的缝封上了，彻底改掉了开局对狙习惯。'
        },
        {
          start: '2022-11-18',
          end: '2024-04-25',
          status: 'reserve',
          label: '后备常规竞技池',
          note: '里约 Major 刚收官就被阿努比斯换掉，CS2 发售头半年也只留在常规竞技里。'
        },
        {
          start: '2024-04-25',
          end: '2026-12-22',
          status: 'active',
          label: '现役服役图池（第三段）',
          note: '哥本哈根 Major 后顶替死亡游乐园重返服役池，A 小的跳箱位置也在同年稍微调顺手了。'
        }
      ]
    },
    {
      id: 'ancient',
      name: 'Ancient',
      cnName: '远古遗迹',
      file: 'de_ancient',
      currentlyActive: true,
      debutActive: '2021-05-03',
      accent: '#3d7d57',
      iconSvg: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="16" rx="1.5" fill="#2f5e41"/><polygon points="4,13.5 9,5.5 15,5.5 20,13.5" fill="#8b9683"/><rect x="7" y="9.5" width="10" height="2" fill="#6f7a68"/><rect x="9.5" y="4" width="5" height="2" fill="#a2ad99"/><rect x="10.8" y="10.5" width="2.4" height="3" fill="#21382a"/><circle cx="18.5" cy="4" r="1.8" fill="#5aa86e"/></svg>`,
      blurb: '最初带点老图 Aztec 的影子，刚顶掉列车进池时帧数掉得厉害，加上满地绿草跟干员皮肤撞色，当时骂声一片。后来改亮了小黑屋、调顺了甜甜圈，反而成了职业队最爱拼中路道具的图。',
      segments: [
        {
          start: '2020-12-03',
          end: '2021-05-03',
          status: 'other',
          label: '狂牙大行动试水',
          note: '2020 年底随狂牙大行动登场，先在常规池和训练赛里跑了五个月。'
        },
        {
          start: '2021-05-03',
          end: '2026-12-22',
          status: 'active',
          label: '现役服役图池',
          note: '换下列车进服役池，从斯德哥尔摩 Major 一路稳坐主力到 2026 年底，没下来过。'
        }
      ]
    },
    {
      id: 'anubis',
      name: 'Anubis',
      cnName: '阿努比斯',
      file: 'de_anubis',
      currentlyActive: true,
      debutActive: '2022-11-18',
      accent: '#2c8c99',
      iconSvg: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="16" rx="1.5" fill="#d9b26f"/><rect y="10.5" width="24" height="5.5" fill="#2b8796"/><polygon points="5,10.5 9,4.5 13,10.5" fill="#b88442"/><polygon points="11.5,10.5 16,3.5 20.5,10.5" fill="#c79552"/><rect x="4" y="12.2" width="16" height="1.2" rx="0.6" fill="#67c0ce"/></svg>`,
      blurb: '少见的从社区图被 V 社直接买断转正的例子。2021 年甚至从游戏里下架过一年多，2022 年十周年返场后直接顶掉沙二进服役池；2025 年下放了半年，2026 年初又把列车换下去回来上班。',
      segments: [
        {
          start: '2020-03-31',
          end: '2021-05-03',
          status: 'reserve',
          label: '社区图初入常规池',
          note: '2020 年春进训练赛和官匹竞技，一年后在 2021 年 5 月更新中被移出游戏。'
        },
        {
          start: '2022-08-16',
          end: '2022-11-18',
          status: 'reserve',
          label: 'CS:GO 十周年回归常规池',
          note: '2022 年 8 月返场官匹，三个月后被 V 社买下版权，直接提拔进服役池。'
        },
        {
          start: '2022-11-18',
          end: '2025-07-15',
          status: 'active',
          label: '现役服役图池（第一段）',
          note: '顶掉沙二上阵，连续打了巴黎、哥本哈根、上海和奥斯汀四届 Major，进攻方优势明显。'
        },
        {
          start: '2025-07-15',
          end: '2026-01-21',
          status: 'reserve',
          label: '后备常规竞技池',
          note: 'Premier 第三赛季给死亡游乐园腾地方，在后备池歇了整整半年。'
        },
        {
          start: '2026-01-21',
          end: '2026-12-22',
          status: 'active',
          label: '现役服役图池（第二段）',
          note: 'Premier 第四赛季顶掉列车重新进池，顺带调了水下和黑屋几处细节。'
        }
      ]
    },
    {
      id: 'cache',
      name: 'Cache',
      cnName: '死城之谜',
      file: 'de_cache',
      currentlyActive: true,
      debutActive: '2014-07-01',
      accent: '#5d8a55',
      iconSvg: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="16" rx="1.5" fill="#6b7a6c"/><rect x="2" y="2" width="20" height="12" rx="1" fill="#4f5d50"/><rect x="4" y="4" width="6" height="8" fill="#8ea386"/><rect x="12" y="4" width="8" height="3.5" fill="#a8b8a0"/><rect x="12" y="8.5" width="8" height="3.5" fill="#d9a441"/><line x1="12" y1="8.5" x2="20" y2="12" stroke="#2c332d" stroke-width="1.3"/></svg>`,
      blurb: 'FMPONE 和 Volcano 做出来的社区名图，s1mple 在 B 点天降双盲狙就是这儿打出来的。2019 年退池后大家等了好几年，直到 2026 年 4 月 Source 2 版进 CS2，7 月终于时隔七年多回到服役池。',
      segments: [
        {
          start: '2013-09-19',
          end: '2014-07-01',
          status: 'other',
          label: '英勇 / 凤凰大行动',
          note: '连续两期大行动里人气最高的社区图，玩家呼声大到 V 社直接把它编进了正式池。'
        },
        {
          start: '2014-07-01',
          end: '2019-03-28',
          status: 'active',
          label: '现役服役图池（第一段）',
          note: '2014 年七图服役池确立时的元老成员，干净利落的对枪图，打了整整十二届 Major。'
        },
        {
          start: '2019-03-28',
          end: '2023-09-27',
          status: 'reserve',
          label: '后备常规池 / 绿城重制',
          note: '被殒命大厦换下去后，同年秋天上线了长满青苔的绿色重制版，但直到 CS:GO 落幕都没能回池。'
        },
        {
          start: '2026-04-28',
          end: '2026-07-08',
          status: 'reserve',
          label: 'CS2 常规竞技池回归',
          note: 'FMPONE 磨了好几年的 Source 2 新版终于进了 CS2 官匹，先在常规模式跑了两个多月。'
        },
        {
          start: '2026-07-08',
          end: '2026-12-22',
          status: 'active',
          label: '现役服役图池（第二段）',
          note: 'Premier 第五赛季顶掉死亡游乐园重返现役池，年底的 PGL 新加坡 Major 上，职业队时隔七年多又打上了这张图。'
        }
      ]
    },
    {
      id: 'overpass',
      name: 'Overpass',
      cnName: '死亡游乐园',
      file: 'de_overpass',
      currentlyActive: false,
      debutActive: '2014-07-01',
      accent: '#4a7c59',
      iconSvg: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="16" rx="1.5" fill="#63879c"/><rect y="9.5" width="24" height="6.5" fill="#466b4c"/><path d="M1 8.5Q12 4 23 8.5" stroke="#e4e7ea" stroke-width="2.2" fill="none"/><rect x="5" y="7.5" width="2" height="5" fill="#cfd6dc"/><rect x="17" y="7.5" width="2" height="5" fill="#cfd6dc"/><rect x="10.5" y="10.5" width="3" height="5.5" fill="#2c3e50"/></svg>`,
      blurb: 'V 社早年原创新图里站得最稳的一张，从 2014 年 7 月一直待到 2024 年 4 月将近十年。CS2 刚换引擎时专门花大力气重做了水下和公园，结果没多久就被请去歇了一年，2025 年回来打了一年，2026 年夏天又给死城之谜让位。',
      segments: [
        {
          start: '2013-12-18',
          end: '2014-07-01',
          status: 'reserve',
          label: '冬季攻势初版上线',
          note: '和古堡同一天放进游戏，早半年的地图结构和后来大家熟知的样子差了不少。'
        },
        {
          start: '2014-07-01',
          end: '2024-04-25',
          status: 'active',
          label: '现役服役图池（第一段）',
          note: '连续服役接近十年，olofboost 踩人名场面和 CS2 那波大翻新全都在这期间。'
        },
        {
          start: '2024-04-25',
          end: '2025-07-15',
          status: 'reserve',
          label: '后备常规竞技池',
          note: '成了 CS2 第一次换图里被换下的那张，让位给沙二后在常规池待了一年多。'
        },
        {
          start: '2025-07-15',
          end: '2026-07-08',
          status: 'active',
          label: '现役服役图池（第二段）',
          note: 'Premier 第三赛季顶替阿努比斯回来打了一整年，经历了布达佩斯和科隆两届 Major。'
        },
        {
          start: '2026-07-08',
          end: '2026-12-22',
          status: 'reserve',
          label: '后备常规竞技池',
          note: 'Premier 第五赛季给重回服役池的死城之谜让位，目前留在常规竞技里。'
        }
      ]
    },
    {
      id: 'train',
      name: 'Train',
      cnName: '列车停放站',
      file: 'de_train',
      currentlyActive: false,
      debutActive: '2013-11-28',
      accent: '#9c3d3d',
      iconSvg: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="16" rx="1.5" fill="#475563"/><rect x="3" y="4" width="18" height="7" rx="1.2" fill="#b3403c"/><rect x="5" y="5.5" width="4" height="2.5" fill="#dce4eb"/><rect x="10" y="5.5" width="4" height="2.5" fill="#dce4eb"/><rect x="15" y="5.5" width="4" height="2.5" fill="#dce4eb"/><line x1="2" y1="13" x2="22" y2="13" stroke="#9aa5b1" stroke-width="1.5"/><circle cx="7" cy="11.8" r="1.2" fill="#222"/><circle cx="17" cy="11.8" r="1.2" fill="#222"/></svg>`,
      blurb: 'CS:GO 时代绿通和内外场打法很吃配合，2015 到 2021 这六年是很多老牌强队的拿手图。CS2 雨夜重做版把经典结构砍改了不少，2025 年初顶掉大厦进池，只打了一年又被阿努比斯换了下去。',
      segments: [
        {
          start: '2013-01-01',
          end: '2013-11-28',
          status: 'reserve',
          label: 'CS:GO 早期常规池',
          note: '早年沿袭 1.6 思路的老版列车，车厢底下还能钻人。'
        },
        {
          start: '2013-11-28',
          end: '2014-07-01',
          status: 'active',
          label: '早期 5 图 Major 池',
          note: '打完前两届 Major，七图服役池正式确立时因为过于偏 CT 被先请出去重做。'
        },
        {
          start: '2014-07-01',
          end: '2015-03-31',
          status: 'reserve',
          label: '后备池重做期间',
          note: '2014 年 12 月推出彻底翻新的车厢布局和绿通，几个月后正式回池。'
        },
        {
          start: '2015-03-31',
          end: '2021-05-03',
          status: 'active',
          label: '现役服役图池（第二段）',
          note: '顶替核子回归，一待就是六年多，是不少强队的看家图。'
        },
        {
          start: '2021-05-03',
          end: '2023-09-27',
          status: 'reserve',
          label: '后备常规竞技池',
          note: '让位给远古遗迹后留在 CS:GO 后备池，直到 CS2 换代暂时下线重做。'
        },
        {
          start: '2024-11-13',
          end: '2025-01-28',
          status: 'reserve',
          label: 'CS2 雨夜版进常规池',
          note: 'Source 2 雨夜重制版上线常规竞技，改掉了老版绿通高台和部分车厢。'
        },
        {
          start: '2025-01-28',
          end: '2026-01-21',
          status: 'active',
          label: '现役服役图池（第三段）',
          note: 'Premier 第二赛季顶掉殒命大厦进现役，打了奥斯汀和布达佩斯两届 Major 后又被换出。'
        },
        {
          start: '2026-01-21',
          end: '2026-12-22',
          status: 'reserve',
          label: '后备常规竞技池',
          note: 'Premier 第四赛季让位给阿努比斯，目前在常规竞技池中待命。'
        }
      ]
    },
    {
      id: 'vertigo',
      name: 'Vertigo',
      cnName: '殒命大厦',
      file: 'de_vertigo',
      currentlyActive: false,
      debutActive: '2019-03-28',
      accent: '#4a6fa5',
      iconSvg: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="16" rx="1.5" fill="#8cb4d6"/><rect x="4" y="6" width="16" height="10" fill="#52606d"/><rect x="6" y="8" width="12" height="1.5" fill="#cbd2d9"/><rect x="6" y="11" width="12" height="1.5" fill="#cbd2d9"/><line x1="16" y1="6" x2="16" y2="2" stroke="#e5a928" stroke-width="1.6"/><line x1="11" y1="2.5" x2="21" y2="2.5" stroke="#e5a928" stroke-width="1.4"/></svg>`,
      blurb: '2017 年曾经因为没人玩被直接删出客户端，谁也没想到两年后大改完突然顶掉死城之谜进了服役池。挨了快六年“只打 A 坡”的吐槽，直到 2025 年初才终于给列车让出位置。',
      segments: [
        {
          start: '2013-01-01',
          end: '2017-11-13',
          status: 'reserve',
          label: '早期冷门后备池',
          note: '老版大厦楼梯绕来绕去，官匹排的人寥寥无几，九头蛇大行动结束后被移出游戏。'
        },
        {
          start: '2019-01-24',
          end: '2019-03-28',
          status: 'other',
          label: '重做回炉（搭档 / 常规试水）',
          note: '2019 年 1 月先在搭档模式试水，3 月 19 日进常规竞技，没过十天就官宣进服役池。'
        },
        {
          start: '2019-03-28',
          end: '2025-01-28',
          status: 'active',
          label: '现役服役图池',
          note: '顶替死城之谜进池，一打就是将近六年，期间 A 坡、中路和大厅前前后后改了无数遍。'
        },
        {
          start: '2025-01-28',
          end: '2026-12-22',
          status: 'reserve',
          label: '后备常规竞技池',
          note: 'Premier 第二赛季被新版列车替换，退回常规竞技池。'
        }
      ]
    },
    {
      id: 'cobblestone',
      name: 'Cobblestone',
      cnName: '古堡激战',
      file: 'de_cbble',
      currentlyActive: false,
      debutActive: '2014-07-01',
      accent: '#7a7582',
      iconSvg: `<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="16" rx="1.5" fill="#707b87"/><path d="M3 16V6h3v2h2V6h3v2h2V6h3v2h2V6h3v10Z" fill="#b4bcc4"/><rect x="9.5" y="10.5" width="5" height="5.5" rx="2.5" fill="#3a424a"/><rect y="14" width="24" height="2" fill="#e6eef5"/></svg>`,
      blurb: '一提古堡大家先想到的就是龙狙纪念包和 B 点跳台肉搏。2018 年退池后同年万圣节那波改动把 A 点砍得面目全非，后来连普通 5v5 都下架了；2026 年 11 月 V 社总算把雪景重制版放回了 CS2 常规匹配。',
      segments: [
        {
          start: '2013-12-18',
          end: '2014-07-01',
          status: 'reserve',
          label: '冬季攻势初版上线',
          note: '和死亡游乐园一起推出，初版地图大得离谱，转点要跑半天。'
        },
        {
          start: '2014-07-01',
          end: '2018-04-20',
          status: 'active',
          label: '现役服役图池',
          note: '打了整整十届 Major，留下一堆跳台名场面，也让古堡纪念包一路涨成天价。'
        },
        {
          start: '2018-04-20',
          end: '2019-03-19',
          status: 'reserve',
          label: '后备池 / 万圣节大改',
          note: '让位给新版沙二。2018 年 10 月万圣节直接封掉半个 A 点和匪家高台，玩家骂声不断。'
        },
        {
          start: '2019-03-19',
          end: '2023-09-27',
          status: 'other',
          label: '移出 5v5，仅留搭档 / 休闲',
          note: '2019 年春正式从 5v5 竞技池下架，CS:GO 后半程只能在搭档和休闲模式见到它。'
        },
        {
          start: '2026-11-17',
          end: '2026-12-22',
          status: 'reserve',
          label: 'CS2 雪景版回归常规池',
          note: '缺席 CS2 三年多后，2026 年 11 月以雪景翻新版回归官匹竞技、搭档和休闲，暂未进服役池。'
        }
      ]
    }
  ];

  // 历次正式图池变动与关键节点（按时间顺序）
  const CHANGES = [
    {
      id: 'chg-2013-11',
      date: '2013-11-28',
      era: 'CS:GO',
      type: 'milestone',
      title: '首届 Major 开打，确立早年 5 图比赛池',
      added: ['dust2', 'inferno', 'mirage', 'nuke', 'train'],
      removed: [],
      poolSize: 5,
      context: 'DreamHack Winter 2013 / EMS One Katowice 2014',
      hltvUrl: 'https://www.hltv.org/news/11717/dreamhack-winter-viewers-guide',
      hltvTitle: "DreamHack Winter viewer's guide",
      note: '当时游戏里还没分出“服役”和“后备”两个池子，前两届 Major 直接沿用了 1.6 和起源留下的五张老图：沙二、小镇、米垃圾、核子和列车。'
    },
    {
      id: 'chg-2014-07',
      date: '2014-07-01',
      era: 'CS:GO',
      type: 'swap',
      title: '突围大行动确立 7 图服役池',
      added: ['cache', 'cobblestone', 'overpass'],
      removed: ['train'],
      poolSize: 7,
      context: 'ESL One Cologne 2014 起全面启用 7 图 BP',
      hltvUrl: 'https://www.hltv.org/news/12727/cz-nerf-new-operation-in-update',
      hltvTitle: 'CZ nerf, new operation in update',
      note: 'Active Duty（服役图池）这个概念就是这天定下来的。呼声很高的社区图死城之谜转正，加上 V 社自家新做的古堡和死亡游乐园，图池从 5 张扩到 7 张，列车被先请出去重做。'
    },
    {
      id: 'chg-2015-03',
      date: '2015-03-31',
      era: 'CS:GO',
      type: 'swap',
      title: '新版列车回池，老核子下放重做',
      added: ['train'],
      removed: ['nuke'],
      poolSize: 7,
      context: 'ESL One Cologne 2015 首次在 Major 启用新版列车',
      hltvUrl: 'https://www.hltv.org/news/14538/valve-set-to-replace-nuke-with-train',
      hltvTitle: 'Valve set to replace nuke with train',
      note: '老版核子外场和铁板实在太偏 CT，打起来经常一边倒。刚大改完绿通和包点的列车正好接班，从这回开始形成“换下去一张大改，改完再顶掉下一张”的轮换节奏。'
    },
    {
      id: 'chg-2016-04',
      date: '2016-04-21',
      era: 'CS:GO',
      type: 'swap',
      title: '新版核子回池，炼狱小镇暂别大修',
      added: ['nuke'],
      removed: ['inferno'],
      poolSize: 7,
      context: 'ESL One Cologne 2016 启用新版核子',
      hltvUrl: 'https://www.hltv.org/news/17622/new-update-adds-nuke-to-active-duty',
      hltvTitle: 'New update adds Nuke to Active Duty',
      note: '野火大行动端出的新核子跑了俩月就进了服役池，轮到炼狱小镇下去修那个窄得让人头疼的老香蕉道。那一年多没有小镇的 Major，不少观众都觉得少了点加时翻盘的味。'
    },
    {
      id: 'chg-2017-02',
      date: '2017-02-03',
      era: 'CS:GO',
      type: 'swap',
      title: '新版小镇回归，沙二首次移出服役池',
      added: ['inferno'],
      removed: ['dust2'],
      poolSize: 7,
      context: 'PGL Major Kraków 2017 起启用新版小镇',
      hltvUrl: 'https://www.hltv.org/news/19796/inferno-replaces-dust2-in-active-pool',
      hltvTitle: 'Inferno replaces Dust2 in active pool',
      note: '亚特兰大 Major 刚打完一周，V 社就把重做好的小镇放了回来，请出去翻新的是人气最高的沙二。这还是沙二头一次离开比赛主力池，官匹里倒照样单开了一个频道让人排队。'
    },
    {
      id: 'chg-2018-04',
      date: '2018-04-20',
      era: 'CS:GO',
      type: 'swap',
      title: '翻新版沙二回归，古堡退出服役池',
      added: ['dust2'],
      removed: ['cobblestone'],
      poolSize: 7,
      context: 'FACEIT Major: London 2018 启用新版沙二',
      hltvUrl: 'https://www.hltv.org/news/23367/dust2-returns-to-active-duty-map-pool-in-latest-update',
      hltvTitle: 'Dust2 returns to Active Duty map pool in latest update',
      note: '重做完的沙二回了服役池，被换下去的是古堡。当时谁也没想到，古堡这一走就再也没回过 Major，半年后万圣节那波大改更是把老图迷劝退了一大半。'
    },
    {
      id: 'chg-2019-03',
      date: '2019-03-28',
      era: 'CS:GO',
      type: 'swap',
      title: '殒命大厦空降服役池，死城之谜告别',
      added: ['vertigo'],
      removed: ['cache'],
      poolSize: 7,
      context: 'StarLadder Berlin Major 2019 首次启用大厦',
      hltvUrl: 'https://www.hltv.org/news/26418/vertigo-added-to-active-duty-map-pool-in-new-update',
      hltvTitle: 'Vertigo added to Active Duty map pool in new update',
      note: '卡托维兹 2019 打完没多久，V 社把刚回炉不久的殒命大厦直接塞进服役池，换下了大家最熟悉的死城之谜。刚换那阵职业哥吐槽满天飞，谁料大厦后来硬是待了快六年。'
    },
    {
      id: 'chg-2021-05',
      date: '2021-05-03',
      era: 'CS:GO',
      type: 'swap',
      title: '远古遗迹接棒，列车停放站退出 CS:GO 服役池',
      added: ['ancient'],
      removed: ['train'],
      poolSize: 7,
      context: 'PGL Major Stockholm 2021 启用远古遗迹',
      hltvUrl: 'https://www.hltv.org/news/31696/ancient-replaces-train-in-active-duty-map-pool-in-latest-csgo-update',
      hltvTitle: 'Ancient replaces Train in active duty map pool in latest CS:GO update',
      note: '疫情停摆一年多后图池总算动了一次。列车退居后备，狂牙大行动的新图远古遗迹接班。刚开始大伙都在抱怨绿草太暗、掉帧严重，修了几版之后反倒成了拼中路道具的热门图。'
    },
    {
      id: 'chg-2022-11',
      date: '2022-11-18',
      era: 'CS:GO',
      type: 'swap',
      title: '阿努比斯转正，沙二二次离池',
      added: ['anubis'],
      removed: ['dust2'],
      poolSize: 7,
      context: 'BLAST.tv Paris Major 2023（最后一届 CS:GO Major）启用',
      hltvUrl: 'https://www.hltv.org/news/35109/anubis-replaces-dust2-in-active-duty-map-pool-awp-and-m4a1-s-nerfed',
      hltvTitle: 'Anubis replaces Dust2 in Active Duty map pool; AWP and M4A1-S nerfed',
      note: '里约 Major 刚落幕五天，V 社直接买断社区图阿努比斯塞进服役池，把沙二又请了出去。巴黎 Major 就用这套七图收了 CS:GO 的尾。'
    },
    {
      id: 'chg-2023-09',
      date: '2023-09-27',
      era: 'CS2',
      type: 'milestone',
      title: 'Counter-Strike 2 正式上线，沿用 7 张现役图',
      added: [],
      removed: [],
      poolSize: 7,
      context: 'PGL Major Copenhagen 2024 沿用该图池',
      hltvUrl: 'https://www.hltv.org/news/37128/valve-release-counter-strike-2',
      hltvTitle: 'Valve release Counter-Strike 2',
      note: 'CS2 正式替代 CS:GO，七张现役图原封不动带进了新引擎（小镇和死亡游乐园重做幅度最大）。后备池里只先带上了沙二，列车、死城之谜和古堡都暂时缺席。'
    },
    {
      id: 'chg-2024-04',
      date: '2024-04-25',
      era: 'CS2',
      type: 'swap',
      title: 'CS2 首次换图：沙二回来，死亡游乐园让位',
      added: ['dust2'],
      removed: ['overpass'],
      poolSize: 7,
      context: 'Perfect World Shanghai Major 2024 启用',
      hltvUrl: 'https://www.hltv.org/news/38848/dust2-replaces-overpass-in-map-pool-inferno-gets-changes-in-big-post-major-update',
      hltvTitle: 'Dust2 replaces Overpass in map pool; Inferno gets changes in big post-Major update',
      note: '哥本哈根 Major 结束不到一个月，待了快十年的死亡游乐园头一回下放后备，沙二三进服役池。很多人本来猜要动大厦或米垃圾，结果 V 社把刚重做完不久的游乐园先撤了下来。'
    },
    {
      id: 'chg-2025-01',
      date: '2025-01-28',
      era: 'CS2',
      type: 'swap',
      title: 'Premier S2：雨夜新版列车回归，大厦下放',
      added: ['train'],
      removed: ['vertigo'],
      poolSize: 7,
      context: 'BLAST.tv Austin Major 2025 启用',
      hltvUrl: 'https://www.hltv.org/news/40693/train-to-replace-vertigo-for-austin-major',
      hltvTitle: 'Train to replace Vertigo for Austin Major',
      note: '上海 Major 打完、Premier 第二赛季开启，2024 年底刚上常规池的 CS2 雨夜列车直接转正，把打了快六年的殒命大厦送回了后备池。'
    },
    {
      id: 'chg-2025-07',
      date: '2025-07-15',
      era: 'CS2',
      type: 'swap',
      title: 'Premier S3：死亡游乐园返场，阿努比斯暂休',
      added: ['overpass'],
      removed: ['anubis'],
      poolSize: 7,
      context: 'StarLadder Budapest Major 2025 启用',
      hltvUrl: 'https://www.hltv.org/news/42197/overpass-replaces-anubis-in-active-duty-map-pool',
      hltvTitle: 'Overpass replaces Anubis in Active Duty map pool',
      note: '奥斯汀 Major 之后进入 Premier 第三赛季，V 社改成了跟着赛季半年动一次图池。死亡游乐园歇了一年多重新归队，阿努比斯暂时退回常规池。'
    },
    {
      id: 'chg-2026-01',
      date: '2026-01-21',
      era: 'CS2',
      type: 'swap',
      title: 'Premier S4：阿努比斯快速回归，列车仅待一年离池',
      added: ['anubis'],
      removed: ['train'],
      poolSize: 7,
      context: 'IEM Cologne Major 2026 启用',
      hltvUrl: 'https://www.hltv.org/news/43600/anubis-replaces-train-in-active-duty-pool',
      hltvTitle: 'Anubis replaces Train in Active Duty pool',
      note: 'CS2 新版列车打了一年，职业队和路人局的反馈一直不算太好。第四赛季一开，歇了半年的阿努比斯带着几处地形小改回池，把列车换了下去。'
    },
    {
      id: 'chg-2026-07',
      date: '2026-07-08',
      era: 'CS2',
      type: 'swap',
      title: 'Premier S5：死城之谜时隔七年回归，游乐园再退池',
      added: ['cache'],
      removed: ['overpass'],
      poolSize: 7,
      context: 'PGL Major Singapore 2026 启用',
      hltvUrl: 'https://www.hltv.org/news/44984/cache-replaces-overpass-in-active-duty-pool',
      hltvTitle: 'Cache replaces Overpass in Active Duty pool',
      note: 'FMPONE 的 Source 2 版死城之谜 4 月底进官匹试水了两个多月，7 月 8 日随第五赛季正式重返服役池，顶掉死亡游乐园。算下来距离它上次打 Major 已经隔了七年多。'
    }
  ];

  // 全部 25 届官方 Major（19 届 CS:GO + 6 届 CS2）
  const MAJORS = [
    { id: 'm01', name: 'DreamHack Winter 2013', short: 'DH 冬季 13', date: '2013-11-28', endDate: '2013-11-30', era: 'CS:GO', winner: 'Fnatic', location: '延雪平' },
    { id: 'm02', name: 'EMS One Katowice 2014', short: '卡托 14', date: '2014-03-13', endDate: '2014-03-16', era: 'CS:GO', winner: 'Virtus.pro', location: '卡托维兹' },
    { id: 'm03', name: 'ESL One Cologne 2014', short: '科隆 14', date: '2014-08-14', endDate: '2014-08-17', era: 'CS:GO', winner: 'NiP', location: '科隆' },
    { id: 'm04', name: 'DreamHack Winter 2014', short: 'DH 冬季 14', date: '2014-11-27', endDate: '2014-11-29', era: 'CS:GO', winner: 'LDLC', location: '延雪平' },
    { id: 'm05', name: 'ESL One Katowice 2015', short: '卡托 15', date: '2015-03-12', endDate: '2015-03-15', era: 'CS:GO', winner: 'Fnatic', location: '卡托维兹' },
    { id: 'm06', name: 'ESL One Cologne 2015', short: '科隆 15', date: '2015-08-20', endDate: '2015-08-23', era: 'CS:GO', winner: 'Fnatic', location: '科隆' },
    { id: 'm07', name: 'DH Open Cluj-Napoca 2015', short: '克卢日 15', date: '2015-10-28', endDate: '2015-11-01', era: 'CS:GO', winner: 'EnVyUs', location: '克卢日' },
    { id: 'm08', name: 'MLG Columbus 2016', short: '哥伦布 16', date: '2016-03-29', endDate: '2016-04-03', era: 'CS:GO', winner: 'Luminosity', location: '哥伦布' },
    { id: 'm09', name: 'ESL One Cologne 2016', short: '科隆 16', date: '2016-07-05', endDate: '2016-07-10', era: 'CS:GO', winner: 'SK Gaming', location: '科隆' },
    { id: 'm10', name: 'ELEAGUE Atlanta 2017', short: '亚特兰大 17', date: '2017-01-22', endDate: '2017-01-29', era: 'CS:GO', winner: 'Astralis', location: '亚特兰大' },
    { id: 'm11', name: 'PGL Major Kraków 2017', short: '克拉科夫 17', date: '2017-07-16', endDate: '2017-07-23', era: 'CS:GO', winner: 'Gambit', location: '克拉科夫' },
    { id: 'm12', name: 'ELEAGUE Boston 2018', short: '波士顿 18', date: '2018-01-12', endDate: '2018-01-28', era: 'CS:GO', winner: 'Cloud9', location: '波士顿' },
    { id: 'm13', name: 'FACEIT Major London 2018', short: '伦敦 18', date: '2018-09-20', endDate: '2018-09-23', era: 'CS:GO', winner: 'Astralis', location: '伦敦' },
    { id: 'm14', name: 'IEM Katowice 2019', short: '卡托 19', date: '2019-02-13', endDate: '2019-03-03', era: 'CS:GO', winner: 'Astralis', location: '卡托维兹' },
    { id: 'm15', name: 'StarLadder Berlin 2019', short: '柏林 19', date: '2019-08-23', endDate: '2019-09-08', era: 'CS:GO', winner: 'Astralis', location: '柏林' },
    { id: 'm16', name: 'PGL Stockholm 2021', short: '斯德哥尔摩 21', date: '2021-10-26', endDate: '2021-11-07', era: 'CS:GO', winner: 'NAVI', location: '斯德哥尔摩' },
    { id: 'm17', name: 'PGL Antwerp 2022', short: '安特卫普 22', date: '2022-05-09', endDate: '2022-05-22', era: 'CS:GO', winner: 'FaZe', location: '安特卫普' },
    { id: 'm18', name: 'IEM Rio 2022', short: '里约 22', date: '2022-10-31', endDate: '2022-11-13', era: 'CS:GO', winner: 'Outsiders', location: '里约' },
    { id: 'm19', name: 'BLAST.tv Paris 2023', short: '巴黎 23', date: '2023-05-08', endDate: '2023-05-21', era: 'CS:GO', winner: 'Vitality', location: '巴黎' },
    { id: 'm20', name: 'PGL Copenhagen 2024', short: '哥本哈根 24', date: '2024-03-17', endDate: '2024-03-31', era: 'CS2', winner: 'NAVI', location: '哥本哈根' },
    { id: 'm21', name: 'PW Shanghai 2024', short: '上海 24', date: '2024-11-30', endDate: '2024-12-15', era: 'CS2', winner: 'Spirit', location: '上海' },
    { id: 'm22', name: 'BLAST.tv Austin 2025', short: '奥斯汀 25', date: '2025-06-03', endDate: '2025-06-22', era: 'CS2', winner: 'Vitality', location: '奥斯汀' },
    { id: 'm23', name: 'StarLadder Budapest 2025', short: '布达佩斯 25', date: '2025-11-24', endDate: '2025-12-14', era: 'CS2', winner: 'Vitality', location: '布达佩斯' },
    { id: 'm24', name: 'IEM Cologne 2026', short: '科隆 26', date: '2026-06-02', endDate: '2026-06-21', era: 'CS2', winner: 'Falcons', location: '科隆' },
    { id: 'm25', name: 'PGL Singapore 2026', short: '新加坡 26', date: '2026-11-24', endDate: '2026-12-13', era: 'CS2', winner: 'FURIA', location: '新加坡' }
  ];

  // 状态语义（复刻 HLTV Roster Timeline 的蓝 / 粉 / 灰三色体系）
  const STATUS_META = {
    active: {
      name: '现役服役图池',
      short: '现役',
      desc: 'Active Duty / Major 正式比赛图池（含 2013.11–2014.06 早期 5 图阶段）'
    },
    reserve: {
      name: '后备 / 常规竞技池',
      short: '后备',
      desc: 'Reserve / 游戏内 5v5 常规竞技可玩，但未在现役服役池内'
    },
    other: {
      name: '大行动 / 搭档模式',
      short: '其他模式',
      desc: '仅在限时大行动、训练赛或搭档/休闲里出现，尚未进入常规 5v5 池'
    }
  };

  return {
    TIMELINE_START,
    TIMELINE_END,
    AXIS_END,
    FIRST_MAJOR_DATE,
    ACTIVE_DUTY_START,
    CS2_RELEASE_DATE,
    STATUS_META,
    MAPS,
    CHANGES,
    MAJORS
  };
})();
