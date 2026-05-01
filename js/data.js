console.log('data.js 加载中...');

function generateRealisticData() {
    console.log('开始生成真实数据...');
    
    const domesticCities = [
        { name: '北京', tier: 1, weight: 15 },
        { name: '上海', tier: 1, weight: 15 },
        { name: '广州', tier: 1, weight: 12 },
        { name: '深圳', tier: 1, weight: 12 },
        { name: '杭州', tier: 1, weight: 10 },
        { name: '成都', tier: 2, weight: 8 },
        { name: '武汉', tier: 2, weight: 7 },
        { name: '南京', tier: 2, weight: 7 },
        { name: '重庆', tier: 2, weight: 6 },
        { name: '天津', tier: 2, weight: 5 },
        { name: '西安', tier: 2, weight: 5 },
        { name: '苏州', tier: 2, weight: 5 },
        { name: '厦门', tier: 2, weight: 4 },
        { name: '青岛', tier: 2, weight: 4 },
        { name: '大连', tier: 2, weight: 3 },
        { name: '郑州', tier: 2, weight: 3 },
        { name: '长沙', tier: 2, weight: 3 },
        { name: '东莞', tier: 2, weight: 3 },
        { name: '佛山', tier: 2, weight: 2 },
        { name: '宁波', tier: 2, weight: 2 }
    ];

    const foreignCountries = [
        { name: '美国', currency: 'USD', weight: 25 },
        { name: '英国', currency: 'GBP', weight: 15 },
        { name: '日本', currency: 'USD', weight: 15 },
        { name: '加拿大', currency: 'CAD', weight: 10 },
        { name: '澳大利亚', currency: 'AUD', weight: 10 },
        { name: '德国', currency: 'EUR', weight: 8 },
        { name: '法国', currency: 'EUR', weight: 6 },
        { name: '韩国', currency: 'KRW', weight: 6 },
        { name: '新加坡', currency: 'SGD', weight: 5 }
    ];

    const educationLevels = [
        { level: '高中', weight: 20, incomeMultiplier: 0.6 },
        { level: '大专', weight: 30, incomeMultiplier: 0.8 },
        { level: '本科', weight: 40, incomeMultiplier: 1.0 },
        { level: '硕士', weight: 10, incomeMultiplier: 1.4 }
    ];

    const industries = [
        { name: 'IT互联网', weight: 18, incomeMultiplier: 1.3 },
        { name: '金融', weight: 10, incomeMultiplier: 1.25 },
        { name: '电子商务', weight: 12, incomeMultiplier: 1.0 },
        { name: '教育', weight: 8, incomeMultiplier: 0.9 },
        { name: '医疗健康', weight: 8, incomeMultiplier: 1.1 },
        { name: '制造业', weight: 10, incomeMultiplier: 0.85 },
        { name: '文化传媒', weight: 8, incomeMultiplier: 0.95 },
        { name: '零售', weight: 8, incomeMultiplier: 0.75 },
        { name: '服务业', weight: 10, incomeMultiplier: 0.7 },
        { name: '物流', weight: 5, incomeMultiplier: 0.8 },
        { name: '建筑工程', weight: 5, incomeMultiplier: 0.95 },
        { name: '能源化工', weight: 4, incomeMultiplier: 1.0 },
        { name: '法律咨询', weight: 4, incomeMultiplier: 1.15 }
    ];

    const genders = [
        { gender: '男', weight: 52 },
        { gender: '女', weight: 48 }
    ];

    const propertyLevels = [
        { level: '无自有资产', weight: 45, maxAge: 22 },
        { level: '存款5万以下', weight: 30, maxAge: 25 },
        { level: '存款5-10万', weight: 15, maxAge: 25 },
        { level: '存款10-20万', weight: 8, minAge: 23 },
        { level: '有房产', weight: 2, minAge: 25 }
    ];

    function weightedRandom(options, weightKey = 'weight') {
        const totalWeight = options.reduce((sum, item) => sum + item[weightKey], 0);
        let random = Math.random() * totalWeight;
        for (const item of options) {
            random -= item[weightKey];
            if (random <= 0) return item;
        }
        return options[options.length - 1];
    }

    function randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function calculateIncome(age, education, cityTier, industry, isDomestic) {
        const ageFactor = Math.min(1 + (age - 18) * 0.05, 1.35);
        const cityFactor = cityTier === 1 ? 1.3 : cityTier === 2 ? 1.0 : 0.8;
        const educationFactor = education.incomeMultiplier;
        const industryFactor = industry.incomeMultiplier;
        
        let baseIncome;
        if (isDomestic) {
            baseIncome = 4000;
            if (age < 20) baseIncome = 2500;
            else if (age < 22) baseIncome = 3500;
        } else {
            baseIncome = 2000;
            if (age < 20) baseIncome = 1200;
            else if (age < 22) baseIncome = 1800;
        }
        
        const finalIncome = Math.round(baseIncome * ageFactor * cityFactor * educationFactor * industryFactor);
        
        const variance = 0.15;
        const randomVariance = 1 + (Math.random() * variance * 2 - variance);
        
        return Math.max(isDomestic ? 2000 : 800, Math.round(finalIncome * randomVariance));
    }

    const data = [];
    let id = 1;

    const totalSamples = 200;
    const domesticRatio = 0.7;
    const domesticCount = Math.round(totalSamples * domesticRatio);
    const foreignCount = totalSamples - domesticCount;

    for (let i = 0; i < domesticCount; i++) {
        const age = randomInt(18, 25);
        const gender = weightedRandom(genders);
        const city = weightedRandom(domesticCities);
        const education = weightedRandom(educationLevels);
        const industry = weightedRandom(industries);
        
        const hasSideJob = Math.random() < 0.45 + (age - 18) * 0.02;
        const isEntrepreneur = Math.random() < 0.08 + (age - 18) * 0.015;
        const usesAI = Math.random() < 0.35 + (age - 18) * 0.03;
        
        let aiIncomePercent = 0;
        if (usesAI) {
            aiIncomePercent = Math.round(Math.random() * 40 + 5);
        }

        const eligibleProperties = propertyLevels.filter(p => 
            (!p.minAge || age >= p.minAge) && (!p.maxAge || age <= p.maxAge)
        );
        const property = weightedRandom(eligibleProperties);

        const income = calculateIncome(age, education, city.tier, industry, true);

        data.push({
            id: id++,
            age: age,
            gender: gender.gender,
            region: '国内',
            city: city.name,
            cityTier: city.tier,
            education: education.level,
            industry: industry.name,
            income: income,
            hasSideJob: hasSideJob,
            isEntrepreneur: isEntrepreneur,
            usesAI: usesAI,
            aiIncomePercent: aiIncomePercent,
            property: property.level
        });
    }

    for (let i = 0; i < foreignCount; i++) {
        const age = randomInt(18, 25);
        const gender = weightedRandom(genders);
        const country = weightedRandom(foreignCountries);
        const education = weightedRandom(educationLevels);
        const industry = weightedRandom(industries);
        
        const hasSideJob = Math.random() < 0.40 + (age - 18) * 0.02;
        const isEntrepreneur = Math.random() < 0.10 + (age - 18) * 0.015;
        const usesAI = Math.random() < 0.50 + (age - 18) * 0.02;
        
        let aiIncomePercent = 0;
        if (usesAI) {
            aiIncomePercent = Math.round(Math.random() * 45 + 5);
        }

        const eligibleProperties = propertyLevels.filter(p => 
            (!p.minAge || age >= p.minAge) && (!p.maxAge || age <= p.maxAge)
        );
        const property = weightedRandom(eligibleProperties);

        const income = calculateIncome(age, education, 1, industry, false);

        data.push({
            id: id++,
            age: age,
            gender: gender.gender,
            region: '国外',
            country: country.name,
            currency: country.currency,
            education: education.level,
            industry: industry.name,
            income: income,
            hasSideJob: hasSideJob,
            isEntrepreneur: isEntrepreneur,
            usesAI: usesAI,
            aiIncomePercent: aiIncomePercent,
            property: property.level
        });
    }

    console.log(`数据生成完成，共 ${data.length} 条记录`);
    console.log('国内数据:', data.filter(d => d.region === '国内').length);
    console.log('国外数据:', data.filter(d => d.region === '国外').length);
    console.log('平均收入（国内）:', Math.round(data.filter(d => d.region === '国内').reduce((s, d) => s + d.income, 0) / data.filter(d => d.region === '国内').length));
    console.log('平均收入（国外）:', Math.round(data.filter(d => d.region === '国外').reduce((s, d) => s + d.income, 0) / data.filter(d => d.region === '国外').length));
    
    return data;
}

const youthData = generateRealisticData();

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
    "物流": youthData.filter(d => d.industry === "物流").length,
    "建筑工程": youthData.filter(d => d.industry === "建筑工程").length,
    "能源化工": youthData.filter(d => d.industry === "能源化工").length,
    "法律咨询": youthData.filter(d => d.industry === "法律咨询").length
};

const regionDistribution = {};
youthData.filter(d => d.region === "国内").forEach(d => {
    regionDistribution[d.city] = (regionDistribution[d.city] || 0) + 1;
});

const regionDistributionSorted = Object.fromEntries(
    Object.entries(regionDistribution).sort((a, b) => b[1] - a[1])
);

const countryDistribution = {};
youthData.filter(d => d.region === "国外").forEach(d => {
    countryDistribution[d.country] = (countryDistribution[d.country] || 0) + 1;
});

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
    "自媒体": Math.round(youthData.length * 0.12),
    "网络兼职": Math.round(youthData.length * 0.18),
    "技能服务": Math.round(youthData.length * 0.14),
    "代购/电商": Math.round(youthData.length * 0.10),
    "家教/培训": Math.round(youthData.length * 0.15),
    "其他": Math.round(youthData.length * 0.06)
};

const startupFields = {
    "电商/新零售": Math.round(youthData.length * 0.05),
    "互联网服务": Math.round(youthData.length * 0.06),
    "内容创作": Math.round(youthData.length * 0.04),
    "教育科技": Math.round(youthData.length * 0.03),
    "健康科技": Math.round(youthData.length * 0.02)
};

const aiTools = {
    "AI生成内容(ChatGPT等)": Math.round(youthData.length * 0.25),
    "AI设计工具(Midjourney等)": Math.round(youthData.length * 0.18),
    "AI编程助手": Math.round(youthData.length * 0.12),
    "AI数据分析工具": Math.round(youthData.length * 0.08),
    "其他AI工具": Math.round(youthData.length * 0.06)
};

const aiScenarios = {
    "内容创作": Math.round(youthData.length * 0.30),
    "副业赚钱": Math.round(youthData.length * 0.25),
    "学习提升": Math.round(youthData.length * 0.22),
    "工作效率提升": Math.round(youthData.length * 0.18),
    "创业项目": Math.round(youthData.length * 0.10)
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

console.log('data.js 初始化完成');
console.log('统计数据:', statistics);
