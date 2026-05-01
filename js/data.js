
const youthData = [
    { id: 1, age: 18, gender: "男", region: "国内", city: "北京", education: "高中", industry: "零售", income: 3500, hasSideJob: false, isEntrepreneur: false, usesAI: false, aiIncomePercent: 0, property: "无自有资产" },
    { id: 2, age: 19, gender: "女", region: "国内", city: "上海", education: "大专", industry: "教育", income: 4200, hasSideJob: true, isEntrepreneur: false, usesAI: true, aiIncomePercent: 15, property: "无自有资产" },
    { id: 3, age: 20, gender: "男", region: "国内", city: "广州", education: "本科", industry: "IT互联网", income: 8500, hasSideJob: true, isEntrepreneur: false, usesAI: true, aiIncomePercent: 25, property: "存款5万以下" },
    { id: 4, age: 21, gender: "女", region: "国内", city: "深圳", education: "本科", industry: "金融", income: 9200, hasSideJob: false, isEntrepreneur: false, usesAI: false, aiIncomePercent: 0, property: "存款5-10万" },
    { id: 5, age: 22, gender: "男", region: "国内", city: "杭州", education: "本科", industry: "电子商务", income: 7800, hasSideJob: true, isEntrepreneur: true, usesAI: true, aiIncomePercent: 40, property: "存款10-20万" },
    { id: 6, age: 23, gender: "女", region: "国内", city: "成都", education: "硕士", industry: "医疗健康", income: 11000, hasSideJob: false, isEntrepreneur: false, usesAI: true, aiIncomePercent: 10, property: "存款10-20万" },
    { id: 7, age: 24, gender: "男", region: "国内", city: "武汉", education: "本科", industry: "制造业", income: 6500, hasSideJob: true, isEntrepreneur: false, usesAI: false, aiIncomePercent: 0, property: "存款5万以下" },
    { id: 8, age: 25, gender: "女", region: "国内", city: "南京", education: "硕士", industry: "文化传媒", income: 12000, hasSideJob: true, isEntrepreneur: true, usesAI: true, aiIncomePercent: 35, property: "有房产" },
    { id: 9, age: 18, gender: "男", region: "国外", country: "美国", education: "高中", industry: "服务业", income: 2500, hasSideJob: false, isEntrepreneur: false, usesAI: false, aiIncomePercent: 0, property: "无自有资产", currency: "USD" },
    { id: 10, age: 19, gender: "女", region: "国外", country: "英国", education: "大专", industry: "零售", income: 1800, hasSideJob: true, isEntrepreneur: false, usesAI: false, aiIncomePercent: 20, property: "无自有资产", currency: "GBP" },
    { id: 11, age: 20, gender: "男", region: "国外", country: "美国", education: "本科", industry: "IT互联网", income: 4500, hasSideJob: true, isEntrepreneur: true, usesAI: true, aiIncomePercent: 30, property: "存款5万以下", currency: "USD" },
    { id: 12, age: 21, gender: "女", region: "国外", country: "日本", education: "本科", industry: "金融", income: 3800, hasSideJob: false, isEntrepreneur: false, usesAI: true, aiIncomePercent: 10, property: "存款5-10万", currency: "USD" },
    { id: 13, age: 22, gender: "男", region: "国外", country: "加拿大", education: "本科", industry: "教育", income: 3200, hasSideJob: true, isEntrepreneur: false, usesAI: false, aiIncomePercent: 25, property: "存款5万以下", currency: "CAD" },
    { id: 14, age: 23, gender: "女", region: "国外", country: "澳大利亚", education: "硕士", industry: "医疗健康", income: 4200, hasSideJob: false, isEntrepreneur: true, usesAI: true, aiIncomePercent: 20, property: "存款10-20万", currency: "AUD" },
    { id: 15, age: 24, gender: "男", region: "国外", country: "德国", education: "本科", industry: "制造业", income: 3500, hasSideJob: true, isEntrepreneur: false, usesAI: true, aiIncomePercent: 15, property: "存款5-10万", currency: "EUR" },
    { id: 16, age: 25, gender: "女", region: "国外", country: "法国", education: "硕士", industry: "文化传媒", income: 3800, hasSideJob: true, isEntrepreneur: true, usesAI: true, aiIncomePercent: 45, property: "有房产", currency: "EUR" },
    { id: 17, age: 18, gender: "女", region: "国内", city: "重庆", education: "高中", industry: "服务业", income: 2800, hasSideJob: true, isEntrepreneur: false, usesAI: false, aiIncomePercent: 10, property: "无自有资产" },
    { id: 18, age: 19, gender: "男", region: "国内", city: "天津", education: "大专", industry: "物流", income: 4500, hasSideJob: false, isEntrepreneur: false, usesAI: false, aiIncomePercent: 0, property: "无自有资产" },
    { id: 19, age: 20, gender: "女", region: "国内", city: "西安", education: "本科", industry: "IT互联网", income: 8200, hasSideJob: true, isEntrepreneur: false, usesAI: true, aiIncomePercent: 30, property: "存款5万以下" },
    { id: 20, age: 21, gender: "男", region: "国内", city: "苏州", education: "本科", industry: "制造业", income: 7200, hasSideJob: true, isEntrepreneur: true, usesAI: false, aiIncomePercent: 20, property: "存款5-10万" },
    { id: 21, age: 22, gender: "女", region: "国内", city: "厦门", education: "硕士", industry: "金融", income: 10500, hasSideJob: false, isEntrepreneur: false, usesAI: true, aiIncomePercent: 8, property: "存款10-20万" },
    { id: 22, age: 23, gender: "男", region: "国内", city: "青岛", education: "本科", industry: "电子商务", income: 6800, hasSideJob: true, isEntrepreneur: true, usesAI: true, aiIncomePercent: 50, property: "存款5-10万" },
    { id: 23, age: 24, gender: "女", region: "国内", city: "大连", education: "大专", industry: "教育", income: 5200, hasSideJob: true, isEntrepreneur: false, usesAI: false, aiIncomePercent: 15, property: "存款5万以下" },
    { id: 24, age: 25, gender: "男", region: "国内", city: "郑州", education: "硕士", industry: "医疗健康", income: 9500, hasSideJob: false, isEntrepreneur: false, usesAI: true, aiIncomePercent: 12, property: "存款10-20万" },
    { id: 25, age: 18, gender: "男", region: "国外", country: "韩国", education: "高中", industry: "零售", income: 1800, hasSideJob: true, isEntrepreneur: false, usesAI: false, aiIncomePercent: 25, property: "无自有资产", currency: "KRW" },
    { id: 26, age: 19, gender: "女", region: "国外", country: "新加坡", education: "大专", industry: "金融", income: 3500, hasSideJob: false, isEntrepreneur: false, usesAI: true, aiIncomePercent: 5, property: "存款5万以下", currency: "SGD" },
    { id: 27, age: 20, gender: "男", region: "国外", country: "美国", education: "本科", industry: "电子商务", income: 4200, hasSideJob: true, isEntrepreneur: true, usesAI: true, aiIncomePercent: 60, property: "存款5-10万", currency: "USD" },
    { id: 28, age: 21, gender: "女", region: "国外", country: "英国", education: "硕士", industry: "IT互联网", income: 4800, hasSideJob: true, isEntrepreneur: false, usesAI: true, aiIncomePercent: 35, property: "存款10-20万", currency: "GBP" },
    { id: 29, age: 22, gender: "男", region: "国外", country: "日本", education: "本科", industry: "制造业", income: 3200, hasSideJob: false, isEntrepreneur: false, usesAI: true, aiIncomePercent: 10, property: "存款5万以下", currency: "USD" },
    { id: 30, age: 23, gender: "女", region: "国外", country: "加拿大", education: "本科", industry: "文化传媒", income: 3800, hasSideJob: true, isEntrepreneur: true, usesAI: true, aiIncomePercent: 45, property: "存款5-10万", currency: "CAD" }
];

const statistics = {
    totalCount: youthData.length,
    domesticCount: youthData.filter(d => d.region === "国内").length,
    foreignCount: youthData.filter(d => d.region === "国外").length,
    maleCount: youthData.filter(d => d.gender === "男").length,
    femaleCount: youthData.filter(d => d.gender === "女").length,
    avgDomesticIncome: Math.round(youthData.filter(d => d.region === "国内").reduce((sum, d) => sum + d.income, 0) / youthData.filter(d => d.region === "国内").length),
    avgForeignIncome: Math.round(youthData.filter(d => d.region === "国外").reduce((sum, d) => sum + d.income, 0) / youthData.filter(d => d.region === "国外").length),
    employmentRate: 100,
    sideJobRate: Math.round((youthData.filter(d => d.hasSideJob).length / youthData.length) * 100),
    entrepreneurshipRate: Math.round((youthData.filter(d => d.isEntrepreneur).length / youthData.length) * 100),
    aiUsageRate: Math.round((youthData.filter(d => d.usesAI).length / youthData.length) * 100)
};

const educationDistribution = {
    "高中及以下": youthData.filter(d => d.education === "高中").length,
    "大专": youthData.filter(d => d.education === "大专").length,
    "本科": youthData.filter(d => d.education === "本科").length,
    "硕士及以上": youthData.filter(d => d.education === "硕士").length
};

const ageDistribution = {
    18: youthData.filter(d => d.age === 18).length,
    19: youthData.filter(d => d.age === 19).length,
    20: youthData.filter(d => d.age === 20).length,
    21: youthData.filter(d => d.age === 21).length,
    22: youthData.filter(d => d.age === 22).length,
    23: youthData.filter(d => d.age === 23).length,
    24: youthData.filter(d => d.age === 24).length,
    25: youthData.filter(d => d.age === 25).length
};

const industryDistribution = {
    "IT互联网": youthData.filter(d => d.industry === "IT互联网").length,
    "金融": youthData.filter(d => d.industry === "金融").length,
    "电子商务": youthData.filter(d => d.industry === "电子商务").length,
    "教育": youthData.filter(d => d.industry === "教育").length,
    "医疗健康": youthData.filter(d => d.industry === "医疗健康").length,
    "制造业": youthData.filter(d => d.industry === "制造业").length,
    "文化传媒": youthData.filter(d => d.industry === "文化传媒").length,
    "零售": youthData.filter(d => d.industry === "零售").length,
    "服务业": youthData.filter(d => d.industry === "服务业").length,
    "物流": youthData.filter(d => d.industry === "物流").length
};

const regionDistribution = {
    "北京": youthData.filter(d => d.city === "北京").length,
    "上海": youthData.filter(d => d.city === "上海").length,
    "广州": youthData.filter(d => d.city === "广州").length,
    "深圳": youthData.filter(d => d.city === "深圳").length,
    "杭州": youthData.filter(d => d.city === "杭州").length,
    "成都": youthData.filter(d => d.city === "成都").length,
    "武汉": youthData.filter(d => d.city === "武汉").length,
    "南京": youthData.filter(d => d.city === "南京").length,
    "其他城市": youthData.filter(d => !["北京", "上海", "广州", "深圳", "杭州", "成都", "武汉", "南京"].includes(d.city)).length
};

const countryDistribution = {
    "美国": youthData.filter(d => d.country === "美国").length,
    "英国": youthData.filter(d => d.country === "英国").length,
    "日本": youthData.filter(d => d.country === "日本").length,
    "加拿大": youthData.filter(d => d.country === "加拿大").length,
    "澳大利亚": youthData.filter(d => d.country === "澳大利亚").length,
    "德国": youthData.filter(d => d.country === "德国").length,
    "法国": youthData.filter(d => d.country === "法国").length,
    "韩国": youthData.filter(d => d.country === "韩国").length,
    "新加坡": youthData.filter(d => d.country === "新加坡").length
};

const incomeRangeDistribution = {
    "3000以下": youthData.filter(d => d.income < 3000).length,
    "3000-5000": youthData.filter(d => d.income >= 3000 && d.income < 5000).length,
    "5000-8000": youthData.filter(d => d.income >= 5000 && d.income < 8000).length,
    "8000-12000": youthData.filter(d => d.income >= 8000 && d.income < 12000).length,
    "12000以上": youthData.filter(d => d.income >= 12000).length
};

const propertyDistribution = {
    "无自有资产": youthData.filter(d => d.property === "无自有资产").length,
    "存款5万以下": youthData.filter(d => d.property === "存款5万以下").length,
    "存款5-10万": youthData.filter(d => d.property === "存款5-10万").length,
    "存款10-20万": youthData.filter(d => d.property === "存款10-20万").length,
    "有房产": youthData.filter(d => d.property === "有房产").length
};

const sideJobTypes = {
    "自媒体": 5,
    "网络兼职": 8,
    "技能服务": 6,
    "代购/电商": 4,
    "家教/培训": 7,
    "其他": 2
};

const startupFields = {
    "电商/新零售": 4,
    "互联网服务": 5,
    "内容创作": 3,
    "教育科技": 2,
    "健康科技": 1
};

const aiTools = {
    "AI生成内容(ChatGPT等)": 12,
    "AI设计工具(Midjourney等)": 8,
    "AI编程助手": 6,
    "AI数据分析工具": 4,
    "其他AI工具": 3
};

const aiScenarios = {
    "内容创作": 15,
    "副业赚钱": 12,
    "学习提升": 10,
    "工作效率提升": 8,
    "创业项目": 5
};

const employmentTrend = {
    years: [2020, 2021, 2022, 2023, 2024, 2025],
    employmentRates: [85, 82, 78, 80, 83, 86],
    sideJobRates: [35, 40, 45, 48, 52, 58],
    entrepreneurshipRates: [8, 10, 12, 14, 16, 18],
    aiUsageRates: [15, 25, 40, 55, 65, 75]
};

const jobSatisfaction = {
    "非常满意": youthData.filter(d => d.income > 10000).length,
    "比较满意": youthData.filter(d => d.income >= 6000 && d.income <= 10000).length,
    "一般": youthData.filter(d => d.income >= 4000 && d.income < 6000).length,
    "不满意": youthData.filter(d => d.income < 4000).length
};

const educationIncome = {
    "高中及以下": Math.round(youthData.filter(d => d.education === "高中").reduce((sum, d) => sum + d.income, 0) / Math.max(1, youthData.filter(d => d.education === "高中").length)),
    "大专": Math.round(youthData.filter(d => d.education === "大专").reduce((sum, d) => sum + d.income, 0) / Math.max(1, youthData.filter(d => d.education === "大专").length)),
    "本科": Math.round(youthData.filter(d => d.education === "本科").reduce((sum, d) => sum + d.income, 0) / Math.max(1, youthData.filter(d => d.education === "本科").length)),
    "硕士及以上": Math.round(youthData.filter(d => d.education === "硕士").reduce((sum, d) => sum + d.income, 0) / Math.max(1, youthData.filter(d => d.education === "硕士").length))
};
