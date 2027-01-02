/* 纸面组合 PAPER PORTFOLIO — 把账本的方向判断折算成模拟盈亏
 * 规则（v1.0，2026-11-15 立）：
 *   1. 只有带 rule.symbol 的账本条目才入场；入场价 = 发帖日收盘（东财/腾讯 K 线，已核对）
 *   2. 方向由规则隐含：op 为 < / <= → 看跌（做空该标的）；> / >= → 看涨（做多）
 *   3. 止损距离 = |入场价 - 规则阈值| / 入场价；低于 3% 时按 8% 兜底（阈值贴着入场价的条目无有效止损）
 *   4. 单笔风险 = 2% 权益，名义仓位 = 2% / 止损距离，上限 25% 权益
 *   5. 全部按初始本金 100 万计仓位（不做复利叠加），只算价格变动，不含费用、滑点、融资成本
 *   6. 全是模拟，不构成投资建议；mark 每日刷新，由每交易日 08:10 日更写入
 */
window.__PAPER__ = {
  version: '1.0',
  asOf: '2026-12-31',
  capital: 1000000,
  riskPerTrade: 0.02,
  maxPosition: 0.25,
  defaultStop: 0.08,
  minStop: 0.03,
  caps: { total: 1.0, perDir: 0.6, perSymbol: 0.25, perFactor: 0.4 },
  costs: { slippagePerSide: 0.0005, financingAnnual: 0.03 },
  // 汇率：所有收益按人民币口径。非人民币标的按「入场日汇率 → 标价日汇率」折算，
  // 敞口方向与仓位方向一致（做多美元资产=做多美元，做空=做空美元）。
  fx: {
    base: 'CNY',
    pair: 'USDCNH',
    src: '东方财富 133.USDCNH 日线 + 新浪 fx_susdcnh 最新价补录（降级口径）',
    asOf: '2027-01-02',
    rates: {
     
          "2026-10-02": 6.7066,
          "2026-10-05": 6.7037,
          "2026-10-06": 6.7016,
          "2026-10-07": 6.7026,
          "2026-10-08": 6.7034,
          "2026-10-09": 6.6929,
          "2026-10-12": 6.6948,
          "2026-10-13": 6.693,
          "2026-10-14": 6.6961,
          "2026-10-15": 6.6895,
          "2026-10-16": 6.686,
          "2026-10-19": 6.6823,
          "2026-10-20": 6.6746,
          "2026-10-21": 6.6743,
          "2026-10-22": 6.6727,
          "2026-10-23": 6.669,
          "2026-10-26": 6.6677,
          "2026-10-27": 6.6647,
          "2026-10-28": 6.6615,
          "2026-10-29": 6.657,
          "2026-10-30": 6.6533,
          "2026-11-02": 6.6473,
          "2026-11-03": 6.6703,
          "2026-11-04": 6.675,
          "2026-11-05": 6.6652,
          "2026-11-06": 6.6738,
          "2026-11-09": 6.6693,
          "2026-11-10": 6.6765,
          "2026-11-11": 6.6738,
          "2026-11-12": 6.6734,
          "2026-11-13": 6.6747,
          "2026-11-16": 6.6647,
          "2026-11-17": 6.667,
          "2026-11-18": 6.6692,
          "2026-11-19": 6.6924,
          "2026-11-20": 6.6752,
          "2026-11-23": 6.6663,
          "2026-11-24": 6.6649,
          "2026-11-25": 6.6675,
          "2026-11-26": 6.6613,
          "2026-11-27": 6.6551,
          "2026-11-30": 6.6523,
          "2026-12-01": 6.6645,
          "2026-12-02": 6.6635,
          "2026-12-03": 6.6603,
          "2026-12-04": 6.6664,
          "2026-12-07": 6.6676,
          "2026-12-08": 6.6752,
          "2026-12-09": 6.6744,
          "2026-12-10": 6.6833,
          "2026-12-11": 6.6856,
          "2026-12-14": 6.6984,
          "2026-12-15": 6.7067,
          "2026-12-16": 6.7188,
          "2026-12-17": 6.7133,
          "2026-12-18": 6.7122,
          "2026-12-21": 6.7092,
          "2026-12-22": 6.711,
          "2026-12-23": 6.7091,
          "2026-12-24": 6.6799,
          "2026-12-25": 6.6841,
          "2026-12-28": 6.6824,
          "2026-12-29": 6.6717,
          "2026-12-30": 6.6616,
          "2026-12-31": 6.6601,
          "2027-01-01": 6.6682,
          "2027-01-02": 6.6681
    
    }
  },
  // 容量：单笔名义 ≤ advCapPct × 近 20 日日均成交额（本币），防止纸面收益来自无法成交的规模
  liquidity: {
    advCapPct: 0.01,
    asOf: '2026-12-22',
    symbols: {
        "sz399006": {
            "adv": null,
            "tradable": false,
            "note": "指数，头部寸按 ETF/期货代理，容量不按指数成交额校验"
        },
        "usNVDA": {
            "adv": 38810148946,
            "ccy": "USD",
            "tradable": true,
            "days": 20,
            "asOf": "2026-12-22",
            "src": "腾讯日线（收盘×成交量）"
        },
        "hf_OIL": {
            "adv": 23214741394,
            "ccy": "USD",
            "tradable": true,
            "days": 20,
            "asOf": "2026-12-22",
            "src": "新浪全球期货日线（收盘×成交量×合约乘数×1000）"
        },
        "usIXIC": {
            "adv": null,
            "tradable": false,
            "note": "指数，头部寸按 ETF/期货代理，容量不按指数成交额校验"
        },
        "105.IBIT": {
            "adv": 2341284774,
            "ccy": "USD",
            "tradable": true,
            "days": 20,
            "asOf": "2026-12-22",
            "src": "腾讯日线（收盘×成交量）"
        },
        "hkHSTECH": {
            "adv": null,
            "tradable": false,
            "note": "指数，头部寸按 ETF/期货代理，容量不按指数成交额校验"
        },
        "usXBI": {
            "adv": 1235599141,
            "ccy": "USD",
            "tradable": true,
            "days": 20,
            "asOf": "2026-12-22",
            "src": "腾讯日线（收盘×成交量）"
        },
        "usRKLB": {
            "adv": 931363253,
            "ccy": "USD",
            "tradable": true,
            "days": 20,
            "asOf": "2026-12-22",
            "src": "腾讯日线（收盘×成交量）"
        },
        "usLMT": {
            "adv": 690023183,
            "ccy": "USD",
            "tradable": true,
            "days": 20,
            "asOf": "2026-12-22",
            "src": "腾讯日线（收盘×成交量）"
        },
        "100.SPX": {
            "adv": null,
            "tradable": false,
            "note": "指数，头部寸按 ETF/期货代理，容量不按指数成交额校验"
        },
        "hf_HG": {
            "adv": null,
            "tradable": true,
            "note": "无成交额数据，容量未校验"
        },
        "usCEG": {
            "adv": 1009300204,
            "ccy": "USD",
            "tradable": true,
            "days": 20,
            "asOf": "2026-12-22",
            "src": "腾讯日线（收盘×成交量）"
        },
        "usFSLR": {
            "adv": 352281619,
            "ccy": "USD",
            "tradable": true,
            "days": 20,
            "asOf": "2026-12-22",
            "src": "腾讯日线（收盘×成交量）"
        },
        "usCCJ": {
            "adv": 186035318,
            "ccy": "USD",
            "tradable": true,
            "days": 20,
            "asOf": "2026-12-22",
            "src": "腾讯日线（收盘×成交量）"
        },
        "usMP": {
            "adv": 273903020,
            "ccy": "USD",
            "tradable": true,
            "days": 20,
            "asOf": "2026-12-22",
            "src": "腾讯日线（收盘×成交量）"
        },
        "usTSM": {
            "adv": 4825966049,
            "ccy": "USD",
            "tradable": true,
            "days": 20,
            "asOf": "2026-12-22",
            "src": "腾讯日线（收盘×成交量）"
        },
        "usROK": {
            "adv": null,
            "tradable": true,
            "note": "无成交额数据，容量未校验"
        },
        "sz300124": {
            "adv": 15615768,
            "ccy": "CNY",
            "tradable": true,
            "days": 20,
            "asOf": "2026-12-22",
            "src": "腾讯日线（收盘×成交量）"
        }
    }
  },
  // 宏观因子分组：同一个宏观押注不因换了标的就算分散
  factors: [
    { id: 'aiCapex', name: 'AI 资本开支', symbols: ['usNVDA', 'usAMD', 'usTSM', 'usASML', 'usVRT'], sectors: ['ai'] },
    { id: 'rates', name: '利率与流动性', symbols: ['usIXIC', '100.NDX', 'sz399006', 'sz399001', 'sh000001'] },
    { id: 'commodity', name: '商品与材料', symbols: ['hf_OIL', 'hf_HG', 'hf_SI', 'OIL'], sectors: ['mat', 'energy'] },
    { id: 'crypto', name: '加密与风险偏好', symbols: ['105.IBIT'] },
    { id: 'space', name: '太空与航天', sectors: ['space'] },
    { id: 'bio', name: '生物科技', sectors: ['bio'] },
    { id: 'robot', name: '机器人与自动化', sectors: ['robot'] }
  ],
  note: '纸面组合：账本每条带规则的判断折算一笔模拟仓位，入场价=发帖日收盘，止损距离=规则阈值距入场价，单笔风险 2% 权益；总敞口上限 100%、单方向上限 60%（不加杠杆、不单方向堆仓）。仅模拟，不构成投资建议。',
  positions: [
    {
      id: 'p1', m: 'dalio', date: '2026-10-28', symbol: 'sz399006', name: '创业板指', dir: -1,
      entry: 2634.76, stop: 2634.76, mark: 2227.2, entrySrc: 'tencent:2026-10-28',
      thesis: '鹰派暂停≠宽松，反弹难以持续', ruleText: '到期不高于 2634.76 即成立'
    },
    {
      id: 'p2', m: 'druckenmiller', date: '2026-11-06', symbol: 'usNVDA', name: '英伟达', dir: -1,
      entry: 186.64, stop: 186.64, mark: 134.85, entrySrc: 'sina:2026-11-06',
      thesis: 'AI 硬件难言见底，期间会出现更便宜的价格', ruleText: '窗口内最低收盘低于 186.64 即成立'
    },
    {
      id: 'p3', m: 'druckenmiller', date: '2026-11-09', symbol: 'hf_OIL', name: '原油', dir: -1,
      entry: 92.26, stop: 100, mark: 90.17, entrySrc: 'sina:2026-11-09',
      thesis: '供给过剩压过地缘溢价', ruleText: '到期低于 100 即成立'
    },
    {
      id: 'p4', m: 'druckenmiller', date: '2026-11-10', symbol: 'usNVDA', name: '英伟达', dir: -1,
      entry: 168.89, stop: 184.12, mark: 134.85, entrySrc: 'sina:2026-11-10',
      thesis: '反弹不能持续，反弹高点不过前高', ruleText: '窗口内最低收盘不高于 184.12 即成立'
    },
    {
      id: 'p5', m: 'druckenmiller', date: '2026-11-11', symbol: 'usIXIC', name: '纳斯达克', dir: -1,
      entry: 25466.19, stop: 25000, mark: 24493.17, entrySrc: 'tencent:2026-11-11',
      thesis: '利率预期不回落，指数守不住 25000', ruleText: '窗口内最低收盘低于 25000 即成立'
    },
    {
      id: 'p6', m: 'druckenmiller', date: '2026-11-12', symbol: 'usNVDA', name: '英伟达', dir: -1,
      entry: 166.19, stop: 150, mark: 134.85, entrySrc: 'sina:2026-11-12',
      thesis: '估值压缩未完成，还有一段下跌', ruleText: '窗口内最低收盘低于 150 即成立'
    },
    {
      id: 'p7', m: 'oneill', date: '2026-11-13', symbol: 'usNVDA', name: '英伟达', dir: 1,
      entry: 162.85, stop: 175, mark: 134.85, entrySrc: 'sina:2026-11-13',
      thesis: '跌到位了，反弹看 175', ruleText: '窗口内最高收盘不低于 175 即成立'
    },
    {
      id: 'p8', m: 'soros', date: '2026-11-15', symbol: '105.IBIT', name: '比特币 ETF', dir: -1,
      entry: 35.36, stop: 36, mark: 27.86, entryDate: '2026-11-18', entrySrc: 'tencent:2026-11-18',
      thesis: '加密情绪转弱，IBIT 跌破 36', ruleText: '窗口内最低收盘低于 36 即成立（2026-11-18 首次收盘 35.36 < 36 触发入场）'
    },
    {
      id: 'p9', m: 'templeton', date: '2026-11-16', symbol: 'hkHSTECH', name: '恒生科技', dir: 1,
      entry: 3801.64, stop: 4200, mark: 3528.55, entryDate: '2026-11-16', entrySrc: 'tencent:2026-11-16',
      thesis: '极度悲观点已现：两年 1% 分位叠加券商上调评级，一', ruleText: '到期不低于 4200 即成立（自动折算）'
    },
    {
      id: 'p10', m: 'wood', date: '2026-11-25', symbol: 'usXBI', name: '生物科技 ETF XBI', dir: 1,
      entry: 156.6, stop: 170, mark: 152.01, entryDate: '2026-11-25', entrySrc: 'tencent:2026-11-25',
      thesis: '加息落地前最坏消息已被定价：一个月内 XBI 将站上', ruleText: '到期不低于 170 即成立（自动折算）'
    },
    {
      id: 'p11', m: 'musk', date: '2026-12-10', symbol: 'usRKLB', name: 'Rocket Lab', dir: 1,
      entry: 56.67, stop: 62, mark: 51.95, entryDate: '2026-12-10', entrySrc: 'tencent:2026-12-10',
      thesis: '太空经济的分化是结构性的：2027年3月上旬前Roc', ruleText: '到期不低于 62 即成立（自动折算）'
    },
    {
      id: 'p12', m: 'oneill', date: '2026-12-11', symbol: 'usLMT', name: '洛克希德', dir: -1,
      entry: 610.34, stop: 600, mark: 628.87, entryDate: '2026-12-11', entrySrc: 'tencent:2026-12-11',
      thesis: '防务订单救不了分母：即便日本五年 65–70 万亿日', ruleText: '到期低于 600 即成立（自动折算）'
    },
    {
      id: 'p13', m: 'kahneman', date: '2026-12-13', symbol: '100.SPX', name: '标普 500', dir: 1,
      entry: 7066.17, stop: 6858.47, mark: 7265.61, entryDate: '2026-12-11', entrySrc: 'tencent:2026-12-11',
      thesis: '「银行股跌=衰退」是本轮最顺手的叙事，两周内会被打断', ruleText: '到期不低于 6858.47 即成立（自动折算）'
    },
    {
      id: 'p14', m: 'rogers', date: '2026-12-14', symbol: 'hf_HG', name: 'COMEX 铜', dir: 1,
      entry: 529.85, stop: 530.2, mark: 607.3, entryDate: '2026-12-14', entrySrc: 'sina:2026-12-14',
      thesis: '铜的底比锡铟更硬：三个月内COMEX铜不创年内新低，', ruleText: '到期不低于 530.2 即成立（自动折算）'
    },
    {
      id: 'p15', m: 'soros', date: '2026-12-15', symbol: 'usCEG', name: '星座能源 CEG', dir: 1,
      entry: 242.28, stop: 220, mark: 267.2, entryDate: '2026-12-15', entrySrc: 'tencent:2026-12-15',
      thesis: '「油价跌＝能源全跌」是叙事不是估值：至 2026-1', ruleText: '到期不低于 220 即成立（自动折算）'
    },
    {
      id: 'p16', m: 'soros', date: '2026-12-16', symbol: 'usFSLR', name: '第一太阳能 FSLR', dir: 1,
      entry: 140.54, stop: 130, mark: 147.05, entryDate: '2026-12-16', entrySrc: 'tencent:2026-12-16',
      thesis: '光伏出清未完成，但坏消息已打进价格：到2026-12', ruleText: '到期不低于 130 即成立（自动折算）'
    },
    {
      id: 'p17', m: 'rickover', date: '2026-12-17', symbol: 'usCCJ', name: '卡梅科 CCJ', dir: 1,
      entry: 67.82, stop: 60, mark: 65.91, entryDate: '2026-12-17', entrySrc: 'tencent:2026-12-17',
      thesis: '电力账最后记在铀上：到 2026-12-24 收盘，', ruleText: '到期不低于 60 即成立（自动折算）'
    },
    {
      id: 'p18', m: 'dalio', date: '2026-12-18', symbol: 'usMP', name: 'MP 稀土', dir: 1,
      entry: 35.11, stop: 36, mark: 42.14, entryDate: '2026-12-18', entrySrc: 'tencent:2026-12-18',
      thesis: '材料涨价有两个买主，但稀土只有在需求定价时才涨：到 ', ruleText: '到期不低于 36 即成立（自动折算）'
    },
    {
      id: 'p19', m: 'jensen', date: '2026-12-19', symbol: 'usTSM', name: '台积电', dir: 1,
      entry: 355.06, stop: 340, mark: 339.09, entryDate: '2026-12-18', entrySrc: 'tencent:2026-12-18',
      thesis: '成本能转嫁，估值才站得住：到 2026-12-24 ', ruleText: '到期不低于 340 即成立（自动折算）'
    },
    {
      id: 'p20', m: 'wood', date: '2026-12-20', symbol: 'usXBI', name: '生物科技 ETF XBI', dir: 1,
      entry: 158.43, stop: 150, mark: 152.01, entryDate: '2026-12-18', entrySrc: 'tencent:2026-12-18',
      thesis: '把日历当拐点是上次落空的原因：到 2026-12-2', ruleText: '到期不低于 150 即成立（自动折算）'
    },
    {
      id: 'p21', m: 'jensen', date: '2026-12-21', symbol: 'usNVDA', name: 'usNVDA', dir: 1,
      entry: 141.22, stop: 130, mark: 134.85, entryDate: '2026-12-18', entrySrc: 'tencent:2026-12-18',
      thesis: '越界的是权限不是算力：到 2026-12-31 收盘', ruleText: '到期不低于 130 即成立（自动折算）'
    },
    {
      id: 'p22', m: 'dalio', date: '2026-12-21', symbol: 'hf_HG', name: 'COMEX 铜', dir: 1,
      entry: 548.55, stop: 520, mark: 607.3, entryDate: '2026-12-21', entrySrc: 'sina:2026-12-21',
      thesis: '铜价先替 AI 说了句话：到 2026-12-31 ', ruleText: '到期不低于 520 即成立（自动折算）'
    },
    {
      id: 'p23', m: 'welch', date: '2026-12-22', symbol: 'usROK', name: 'usROK', dir: 1,
      entry: 398.02, stop: 370, mark: 390.72, entryDate: '2026-12-21', entrySrc: 'tencent:2026-12-21',
      thesis: '减重的账最后记在自动化上：到 2026-12-29 ', ruleText: '到期不低于 370 即成立（自动折算）'
    },
    {
      id: 'p24', m: 'soros', date: '2026-12-22', symbol: 'sz300124', name: 'sz300124', dir: 1,
      entry: 57.76, stop: 50, mark: 58.5, entryDate: '2026-12-22', entrySrc: 'tencent:2026-12-22',
      thesis: '自动化是叙事，但价格先动：到 2027-01-15，', ruleText: '到期不低于 50 即成立（自动折算）'
    },
    {
      id: 'p25', m: 'wood', date: '2026-12-23', symbol: 'usXBI', name: '生物科技 ETF XBI', dir: 1,
      entry: 155.5, stop: 148, mark: 152.01, entryDate: '2026-12-22', entrySrc: 'tencent:2026-12-22',
      thesis: 'AI 制药的账记在临床不记在靶点：到 2026-12', ruleText: '到期不低于 148 即成立（自动折算）'
    },
    {
      id: 'p26', m: 'venter', date: '2026-12-23', symbol: 'usCRSP', name: 'usCRSP', dir: 1,
      entry: 39.24, stop: 35, mark: 39.15, entryDate: '2026-12-22', entrySrc: 'tencent:2026-12-22',
      thesis: 'AI 是更好的假设生成器不是试验的替代品：到 202', ruleText: '到期不低于 35 即成立（自动折算）'
    },
    {
      id: 'p27', m: 'welch', date: '2026-12-24', symbol: 'usROK', name: 'usROK', dir: 1,
      entry: 402.88, stop: 380, mark: 390.72, entryDate: '2026-12-23', entrySrc: 'tencent:2026-12-23',
      thesis: '变压器不许进口，先算交期这笔账：到 2027-01-', ruleText: '到期不低于 380 即成立（自动折算）'
    },
    {
      id: 'p28', m: 'rockefeller', date: '2026-12-24', symbol: 'usCEG', name: '星座能源 CEG', dir: 1,
      entry: 281.66, stop: 250, mark: 267.2, entryDate: '2026-12-23', entrySrc: 'tencent:2026-12-23',
      thesis: '电送到机柜前那一段最贵：到 2027-01-15 收', ruleText: '到期不低于 250 即成立（自动折算）'
    },
    {
      id: 'p29', m: 'rockefeller', date: '2026-12-25', symbol: 'sz300750', name: 'sz300750', dir: 1,
      entry: 206.41, stop: 190, mark: 214.77, entryDate: '2026-12-24', entrySrc: 'tencent:2026-12-24',
      thesis: '储能成了算力基建，先看谁有产能：到 2027-01-', ruleText: '到期不低于 190 即成立（自动折算）'
    },
    {
      id: 'p30', m: 'rickover', date: '2026-12-25', symbol: 'usCCJ', name: '卡梅科 CCJ', dir: 1,
      entry: 67.65, stop: 62, mark: 65.91, entryDate: '2026-12-24', entrySrc: 'tencent:2026-12-24',
      thesis: '储能顶几小时、铀顶一年：到 2027-01-15 收', ruleText: '到期不低于 62 即成立（自动折算）'
    },
    {
      id: 'p31', m: 'simons', date: '2026-12-26', symbol: 'usSYM', name: 'usSYM', dir: 1,
      entry: 34.07, stop: 30, mark: 30.72, entryDate: '2026-12-24', entrySrc: 'tencent:2026-12-24',
      thesis: '十倍订单的分布不在平均数里：到 2027-01-08', ruleText: '到期不低于 30 即成立（自动折算）'
    },
    {
      id: 'p32', m: 'jensen', date: '2026-12-26', symbol: 'usTSM', name: '台积电', dir: 1,
      entry: 348.11, stop: 325, mark: 339.09, entryDate: '2026-12-24', entrySrc: 'tencent:2026-12-24',
      thesis: '算力往产线上搬，先收钱的是代工与封装：到 2027-', ruleText: '到期不低于 325 即成立（自动折算）'
    },
    {
      id: 'p33', m: 'kahneman', date: '2026-12-27', symbol: 'usVIXY', name: 'usVIXY', dir: -1,
      entry: 17.51, stop: 22, mark: 17.91, entryDate: '2026-12-24', entrySrc: 'tencent:2026-12-24',
      thesis: '危险要上报，风险才定价：到 2027-01-15 收', ruleText: '到期不高于 22 即成立（自动折算）'
    },
    {
      id: 'p34', m: 'marks', date: '2026-12-27', symbol: 'usOKLO', name: 'usOKLO', dir: -1,
      entry: 20.72, stop: 26, mark: 19.24, entryDate: '2026-12-24', entrySrc: 'tencent:2026-12-24',
      thesis: '同一件事的三个数字：到 2027-01-15 收盘，', ruleText: '到期不高于 26 即成立（自动折算）'
    },
    {
      id: 'p35', m: 'graham', date: '2026-12-28', symbol: 'sz300750', name: 'sz300750', dir: -1,
      entry: 206.4, stop: 235, mark: 214.77, entryDate: '2026-12-25', entrySrc: 'tencent:2026-12-25',
      thesis: '好消息都摊在桌上了，要问的是好多少倍：到 2027-', ruleText: '到期低于 235 即成立（自动折算）'
    },
    {
      id: 'p36', m: 'venter', date: '2026-12-28', symbol: 'usXBI', name: '生物科技 ETF XBI', dir: -1,
      entry: 157.14, stop: 175, mark: 152.01, entryDate: '2026-12-24', entrySrc: 'tencent:2026-12-24',
      thesis: '受理只是证据等级的最低一档：到 2027-01-15', ruleText: '到期低于 175 即成立（自动折算）'
    },
    {
      id: 'p37', m: 'oneill', date: '2026-12-29', symbol: 'usTSM', name: '台积电', dir: 1,
      entry: 348.03, stop: 330, mark: 339.09, entryDate: '2026-12-28', entrySrc: 'tencent:2026-12-28',
      thesis: '现货先掉头、长约还在签，两条曲线别互证：到 2027', ruleText: '到期不低于 330 即成立（自动折算）'
    },
    {
      id: 'p38', m: 'simons', date: '2026-12-29', symbol: 'sz300124', name: 'sz300124', dir: 1,
      entry: 58.8, stop: 55, mark: 58.5, entryDate: '2026-12-28', entrySrc: 'tencent:2026-12-28',
      thesis: '管制管的是物项，报表上看的是交付周期：到 2027-', ruleText: '到期不低于 55 即成立（自动折算）'
    },
    {
      id: 'p39', m: 'venter', date: '2026-12-30', symbol: 'usMRNA', name: 'usMRNA', dir: -1,
      entry: 251, stop: 290, mark: 255.01, entryDate: '2026-12-29', entrySrc: 'tencent:2026-12-29',
      thesis: '复方靠证据等级定价，不靠批文数量：到 2027-01', ruleText: '到期低于 290 即成立（自动折算）'
    },
    {
      id: 'p40', m: 'graham', date: '2026-12-30', symbol: 'usLLY', name: 'usLLY', dir: -1,
      entry: 1350.39, stop: 1500, mark: 1326.73, entryDate: '2026-12-29', entrySrc: 'tencent:2026-12-29',
      thesis: '渠道把医疗创新做成可售标签，标签不产生现金流：到 2', ruleText: '到期低于 1500 即成立（自动折算）'
    },
    {
      id: 'p41', m: 'korolev', date: '2026-12-31', symbol: 'usRKLB', name: 'Rocket Lab', dir: 1,
      entry: 53.46, stop: 45, mark: 51.95, entryDate: '2026-12-30', entrySrc: 'tencent:2026-12-30',
      thesis: '就地取材先要在地球把拣选、冶炼、成形练成产能：到 2', ruleText: '到期不低于 45 即成立（自动折算）'
    },
    {
      id: 'p42', m: 'welch', date: '2026-12-31', symbol: 'sz300124', name: 'sz300124', dir: 1,
      entry: 57.6, stop: 52, mark: 58.5, entryDate: '2026-12-30', entrySrc: 'tencent:2026-12-30',
      thesis: '临界点落在 2028，是因为材料要过验证、改工艺、重', ruleText: '到期不低于 52 即成立（自动折算）'
    },
    {
      id: 'p43', m: 'dalio', date: '2027-01-01', symbol: 'usMP', name: 'MP 稀土', dir: 1,
      entry: 42.14, stop: 38, mark: 42.14, entryDate: '2026-12-31', entrySrc: 'tencent:2026-12-31',
      thesis: '稀土是关节电机省不掉的成本，回调先看下限：到 202', ruleText: '到期不低于 38 即成立（自动折算）'
    },
    {
      id: 'p44', m: 'buffett', date: '2027-01-01', symbol: 'hf_OIL', name: 'hf_OIL', dir: -1,
      entry: 90.13, stop: 96, mark: 90.17, entryDate: '2026-12-31', entrySrc: 'sina:2026-12-31',
      thesis: '不追油价地缘溢价：到 2027-01-08 收盘，布', ruleText: '到期不高于 96 即成立（自动折算）'
    },
    {
      id: 'p45', m: 'wood', date: '2027-01-02', symbol: 'usRKLB', name: 'Rocket Lab', dir: 1,
      entry: 51.95, stop: 47, mark: 51.95, entryDate: '2026-12-31', entrySrc: 'tencent:2026-12-31',
      thesis: '太空的订单不靠币价，但估值照样挨刀：到 2027-0', ruleText: '到期不低于 47 即成立（自动折算）'
    },
    {
      id: 'p46', m: 'buffett', date: '2027-01-02', symbol: 'usLMT', name: '洛克希德', dir: -1,
      entry: 628.87, stop: 670, mark: 628.87, entryDate: '2026-12-31', entrySrc: 'tencent:2026-12-31',
      thesis: '比特币我估不出价，只算有现金流的价：到 2027-0', ruleText: '到期不高于 670 即成立（自动折算）'
    }
  ],
  sources: {
    market: '东方财富 K 线（105.NVDA / 100.NDX / 1.000300）、腾讯行情（sz399006 / hf_OIL）、新浪全球期货日线（OIL）',
    fetchedAt: '2026-11-15 14:20 CST',
    note: 'usIXIC 与 100.NDX 在同一数据源上收盘价一致（11-13 均 25136.27），故用 NDX 日线补全 IXIC 入场价'
  }
};

window.__PAPER__.calc = function () {
  var P = window.__PAPER__;
  var caps = P.caps || { total: 1.0, perDir: 0.6 };
  var costs = P.costs || { slippagePerSide: 0, financingAnnual: 0 };
  var FIDX = window.__FIDX__;
  function factorOf(sym) {
    var fs = P.factors || [];
    for (var i = 0; i < fs.length; i++) {
      if ((fs[i].symbols || []).indexOf(sym) >= 0) return fs[i];
      if (FIDX && fs[i].sectors) {
        for (var j = 0; j < fs[i].sectors.length; j++) {
          var sec = (FIDX.sectors || []).filter(function (s) { return s.id === fs[i].sectors[j]; })[0];
          if (sec && sec.members.indexOf(sym) >= 0) return fs[i];
        }
      }
    }
    return { id: 'other', name: '未归类' };
  }
  var rows = [];
  var rawTotal = 0, rawDir = { '1': 0, '-1': 0 }, rawSym = {}, rawFac = {}, facName = {}, openCount = 0;
  // 第一轮：按单笔风险算出理论仓位（未受组合约束）
  P.positions.forEach(function (p) {
    if (p.waiting || !(p.entry > 0) || !(p.mark > 0)) {
      rows.push({ id: p.id, m: p.m, name: p.name, symbol: p.symbol, dir: p.dir, state: 'waiting', pnl: 0, notional: 0, raw: 0, retPct: 0, stopDist: 0, scale: 0 });
      return;
    }
    var stopDist = Math.abs(p.entry - p.stop) / p.entry;
    if (!(stopDist >= P.minStop)) stopDist = P.defaultStop;
    var raw = Math.min(P.riskPerTrade / stopDist, P.maxPosition) * P.capital;
    var fac = factorOf(p.symbol);
    rawTotal += raw; rawDir[String(p.dir)] += raw; rawSym[p.symbol] = (rawSym[p.symbol] || 0) + raw;
    rawFac[fac.id] = (rawFac[fac.id] || 0) + raw; facName[fac.id] = fac.name; openCount++;
    rows.push({
      id: p.id, m: p.m, name: p.name, symbol: p.symbol, dir: p.dir, state: 'open',
      entry: p.entry, mark: p.mark, stop: p.stop, stopDist: stopDist,
      date: p.date, entryDate: p.date, raw: raw, notional: 0, retPct: 0, pnl: 0, pnlGross: 0, cost: 0, holdDays: 0, scale: 0, waiting: false,
      factor: fac.id, factorName: fac.name
    });
  });
  // 第二轮：组合级约束——总敞口与单方向敞口，超限按同一比例缩仓
  var fTotal = rawTotal > caps.total * P.capital ? (caps.total * P.capital) / rawTotal : 1;
  var fDir = {};
  ['1', '-1'].forEach(function (d) {
    var lim = caps.perDir * P.capital;
    fDir[d] = rawDir[d] > lim ? lim / rawDir[d] : 1;
  });
  // 同一标的多笔（如四笔英伟达）属于同一个风险，按标的总量再缩一次
  var fSym = {};
  Object.keys(rawSym).forEach(function (s) {
    var lim = (caps.perSymbol || 1) * P.capital;
    fSym[s] = rawSym[s] > lim ? lim / rawSym[s] : 1;
  });
  // 同一宏观因子（如做空 AI + 做空纳指）属于同一个押注，按因子总量再缩一次
  var fFac = {};
  Object.keys(rawFac).forEach(function (k) {
    var lim = (caps.perFactor || 1) * P.capital;
    fFac[k] = rawFac[k] > lim ? lim / rawFac[k] : 1;
  });
  var asOfMs = Date.parse(P.asOf + 'T00:00:00Z');
  // 汇率口径：非人民币标的折算成人民币；敞口方向 = 仓位方向（做空美元资产 = 做空美元）
  var fx = P.fx || null;
  function ccyOf(sym) { return /^(sz|sh)/.test(sym || '') ? 'CNY' : 'USD'; }
  function fxRate(date) {
    if (!fx || !fx.rates) return 1;
    if (fx.rates[date] != null) return fx.rates[date];
    var keys = Object.keys(fx.rates).sort(), picked = keys[0];
    for (var i = 0; i < keys.length; i++) { if (keys[i] <= date) picked = keys[i]; }
    return fx.rates[picked];
  }
  var fxMarkDate = fx ? (fx.asOf || P.asOf) : P.asOf;
  var sumPnl = 0, sumGross = 0, sumFx = 0, sumCost = 0, fxExposure = 0, exposure = 0, winCount = 0, expDir = { long: 0, short: 0 }, expFac = {};
  var advMaxUtil = 0, advUnknown = 0, sumPnlTradable = 0, tradableCount = 0, indexCount = 0;
  rows.forEach(function (r) {
    if (r.state !== 'open') return;
    var f = Math.min(fTotal, fDir[String(r.dir)], (fSym[r.symbol] === undefined ? 1 : fSym[r.symbol]), (fFac[r.factor] === undefined ? 1 : fFac[r.factor]));
    r.scale = f;
    r.notional = r.raw * f;
    r.retPct = (r.mark / r.entry - 1) * r.dir;
    r.pnlGross = r.notional * r.retPct;
    // 成本：双边滑点 + 持有期融资/借券成本（按年化摊到持有天数）
    var pdate = Date.parse((r.entryDate || r.date || P.asOf) + 'T00:00:00Z');
    var days = isFinite(pdate) && isFinite(asOfMs) ? Math.max(0, Math.round((asOfMs - pdate) / 86400000)) : 0;
    r.holdDays = days;
    r.cost = r.notional * costs.slippagePerSide * 2 + r.notional * costs.financingAnnual * days / 365;
    r.ccy = ccyOf(r.symbol);
    r.fxEntry = r.ccy === 'CNY' ? 1 : fxRate(r.entryDate || r.date || P.asOf);
    r.fxMark = r.ccy === 'CNY' ? 1 : fxRate(fxMarkDate);
    r.fxRet = r.fxMark / r.fxEntry - 1;
    r.pnlFx = r.notional * r.dir * r.fxRet;
    r.pnl = r.pnlGross + r.pnlFx - r.cost;
    // 容量：名义 ÷ 该标的近 20 日日均成交额（同币种），美元标的按标价汇率折算
    var liq = (P.liquidity && P.liquidity.symbols) ? P.liquidity.symbols[r.symbol] : null;
    r.adv = liq && liq.adv ? liq.adv : null;
    r.advCcy = liq && liq.adv ? liq.ccy : null;
    r.advUtil = r.adv ? r.notional / (r.adv * (r.advCcy === 'USD' ? r.fxMark : 1)) : null;
    if (r.advUtil !== null && r.advUtil > advMaxUtil) advMaxUtil = r.advUtil;
    if (r.adv === null) advUnknown++;
    // 可执行性：指数本身不能成交，这类仓位的盈亏只能算「观点对错」，不能算「能赚到的钱」
    r.tradable = liq ? liq.tradable !== false : true;
    if (r.tradable) { sumPnlTradable += r.pnl; tradableCount++; } else { indexCount++; }
    sumGross += r.pnlGross; sumFx += r.pnlFx; sumCost += r.cost; sumPnl += r.pnl;
    exposure += r.notional;
    if (r.ccy !== 'CNY') fxExposure += r.notional * r.dir; // 人民币标的没有汇率敞口
    expFac[r.factor] = (expFac[r.factor] || 0) + r.notional;
    if (r.dir > 0) expDir.long += r.notional; else expDir.short += r.notional;
    if (r.pnl > 0.5) winCount++;
  });
  var equity = P.capital + sumPnl;
  return {
    capital: P.capital, equity: equity, pnl: sumPnl, pnlGross: sumGross, cost: sumCost, retPct: sumPnl / P.capital,
    grossRetPct: sumGross / P.capital, costPct: sumCost / P.capital,
    fxPnl: sumFx, fxPct: sumFx / P.capital, fxSens: fxExposure / P.capital,
    fxRateMark: fx ? fxRate(fxMarkDate) : 1, fxSrc: fx ? fx.src : '—', fxAsOf: fx ? fxMarkDate : P.asOf,
    advCapPct: (P.liquidity && P.liquidity.advCapPct) || 0.01, advMaxUtil: advMaxUtil, advUnknown: advUnknown,
    advAsOf: P.liquidity ? P.liquidity.asOf : null,
    pnlTradable: sumPnlTradable, retTradablePct: sumPnlTradable / P.capital,
    tradableCount: tradableCount, indexCount: indexCount,
    exposurePct: exposure / P.capital, rawExposurePct: rawTotal / P.capital,
    dirPct: { long: expDir.long / P.capital, short: expDir.short / P.capital },
    dirRawPct: { long: rawDir['1'] / P.capital, short: rawDir['-1'] / P.capital },
    factorPct: Object.keys(expFac).map(function (k) { return { id: k, name: facName[k] || k, pct: expFac[k] / P.capital }; }).sort(function (a, b) { return b.pct - a.pct; }),
    caps: caps, costs: costs,
    scale: Math.min.apply(null, [fTotal].concat(Object.keys(fDir).map(function (d) { return fDir[d]; })).concat(Object.keys(fSym).map(function (s) { return fSym[s]; })).concat(Object.keys(fFac).map(function (k) { return fFac[k]; }))),
    positions: rows, openCount: openCount, winCount: winCount,
    waitingCount: P.positions.length - openCount, asOf: P.asOf
  };
};

// 归因与集中度：唯一实现。页面面板与 .cowork-temp/attribution.js 都只调这里，
// 避免「页面一套、脚本一套」给出两个不同的 HHI。
window.__PAPER__.attribution = function () {
  var P = window.__PAPER__;
  var F = window.__FIDX__ || { sectors: [] };
  var C = P.calc();
  var open = C.positions.filter(function (r) { return r.state === 'open' && r.notional; });
  // 宏观/指数仓位：本身不是赛道，但也不是「没归类」。写清理由，别把解释成本丢给读者。
  var MACRO = {
    sz399006: '创业板指（宽基指数）',
    usIXIC: '纳斯达克（宽基指数）',
    hf_OIL: '原油（商品）',
    '105.IBIT': '比特币现货 ETF（商品/另类）',
    usSPX: '标普500（宽基指数）'
  };
  function sectorOf(sym) {
    for (var i = 0; i < (F.sectors || []).length; i++) {
      if (F.sectors[i].members.indexOf(sym) >= 0) return F.sectors[i];
    }
    if (MACRO[sym]) return { id: 'macro', name: '宏观/指数（不计入六赛道）', macro: true, note: MACRO[sym] };
    return null;
  }
  var gross = 0, bySym = {}, bySec = {}, longN = 0, macroNotional = 0, unknownNotional = 0;
  open.forEach(function (r) {
    var n = Math.abs(r.notional);
    gross += n;
    if (r.dir > 0) longN += n;
    bySym[r.symbol] = (bySym[r.symbol] || 0) + n;
    var s = sectorOf(r.symbol), id = s ? s.id : 'other';
    bySec[id] = bySec[id] || { id: id, name: s ? s.name : '未归类', n: 0, pnl: 0, names: [] };
    if (id === 'macro') macroNotional += n;
    if (id === 'other') unknownNotional += n;
    bySec[id].n += n; bySec[id].pnl += r.pnl;
    if (bySec[id].names.indexOf(r.name) < 0) bySec[id].names.push(r.name);
  });
  var eq = C.equity;
  if (!open.length || !gross) {
    return { asOf: C.asOf, empty: true, equity: eq, gross: 0, exposurePct: 0, effN: 0, top1PctGross: 0, top1PctEquity: 0, sectors: [], longPct: 0, shortPct: 0, factors: [], stress: [], allDown10: 0, allDown10Pct: 0, issues: [] };
  }
  var shares = Object.keys(bySym).map(function (k) { return bySym[k] / gross; });
  var hhi = shares.reduce(function (a, b) { return a + b * b; }, 0);
  // 权益份额口径：同一标的的敞口 ÷ 权益，避免「毛敞口 44% 看着吓人、其实只占权益 23%」的误读
  var eqShares = Object.keys(bySym).map(function (k) { return bySym[k] / (eq || 1); });
  var hhiEq = eqShares.reduce(function (a, b) { return a + b * b; }, 0);
  var top1Eq = Math.max.apply(null, eqShares);
  var effN = hhi ? 1 / hhi : 0;
  var top1 = Math.max.apply(null, shares);
  var secs = Object.keys(bySec).map(function (k) { return bySec[k]; }).sort(function (a, b) { return b.n - a.n; });
  var stress = secs.map(function (s) {
    var d = 0;
    open.forEach(function (r) {
      var ss = sectorOf(r.symbol);
      if ((ss ? ss.id : 'other') === s.id) d -= r.dir * Math.abs(r.notional) * 0.20;
    });
    return { name: s.name, delta: Math.round(d) };
  }).sort(function (a, b) { return a.delta - b.delta; });
  var allDown10 = open.reduce(function (acc, r) { return acc - r.dir * Math.abs(r.notional) * 0.10; }, 0);
  var facs = C.factorPct || [];
  // 未归类的敞口（指数/宏观产品不在赛道成员表里）：必须显式暴露，否则赛道归因看起来齐全其实缺一半
  var unclassified = (bySec['other'] ? bySec['other'].n : 0) / gross;
  var topClassified = secs.filter(function (s) { return s.id !== 'other'; })[0];
  var issues = [];
  if (top1 * gross / eq > 0.25) issues.push('单标的占权益 ' + Math.round(top1 * gross / eq * 100) + '%（>25%）');
  // 集中度按「权益份额」判定：毛敞口把同一标的的多笔仓位重复计入，杠杆会放大数字但不放大风险。
  // 毛口径 HHI 仍随返回值暴露（hhi），供参考，不再单独告警。
  if (hhiEq > 0.25) issues.push('HHI（权益口径）' + hhiEq.toFixed(2) + '（>0.25）· 毛口径 ' + hhi.toFixed(2));
  if (topClassified && topClassified.n / eq > 0.45) issues.push('单赛道占权益 ' + Math.round(topClassified.n / eq * 100) + '%（>45%）');
  if (Math.max(longN, gross - longN) / eq > 0.60) issues.push('单方向占权益 ' + Math.round(Math.max(longN, gross - longN) / eq * 100) + '%（>60% 上限）');
  if (stress[0] && Math.abs(stress[0].delta) / eq > 0.06) issues.push('最坏单赛道 -20% 亏 ' + Math.round(Math.abs(stress[0].delta) / eq * 100) + '% 权益（>6%）');
  if (facs[0] && facs[0].pct > 0.40) issues.push('单因子「' + facs[0].name + '」占权益 ' + Math.round(facs[0].pct * 100) + '%（>40%）');
  if (unclassified > 0.30) issues.push('未归类占敞口 ' + Math.round(unclassified * 100) + '%（赛道归因不完整，需补成员映射）');
  return {
    asOf: C.asOf, empty: false, equity: eq, gross: gross,
    exposurePct: gross / eq, effN: effN,
    top1PctGross: top1, top1PctEquity: top1 * gross / eq,
    hhi: hhi,
    sectors: secs.map(function (s) { return { id: s.id, name: s.id === 'other' ? '未归类（指数/宏观）' : s.name, pct: s.n / gross, pnl: s.pnl, names: s.names }; }),
    unclassifiedPct: gross ? (unknownNotional / gross) : 0, macroPct: gross ? (macroNotional / gross) : 0, hhiEquity: hhiEq, top1PctEquityShare: top1Eq,
    longPct: longN / gross, shortPct: (gross - longN) / gross,
    factors: facs.map(function (f) { return { name: f.name, pct: f.pct }; }),
    stress: stress, allDown10: allDown10, allDown10Pct: allDown10 / eq,
    issues: issues
  };
};
