console.log('charts.js 加载中...');

let charts = {};

const chartColors = {
    primary: 'rgba(74, 111, 165, 0.8)',
    secondary: 'rgba(108, 142, 191, 0.8)',
    accent: 'rgba(22, 96, 136, 0.8)',
    success: 'rgba(76, 175, 80, 0.8)',
    warning: 'rgba(255, 152, 0, 0.8)',
    danger: 'rgba(244, 67, 54, 0.8)',
    colors: [
        'rgba(74, 111, 165, 0.8)',
        'rgba(108, 142, 191, 0.8)',
        'rgba(22, 96, 136, 0.8)',
        'rgba(76, 175, 80, 0.8)',
        'rgba(255, 152, 0, 0.8)',
        'rgba(244, 67, 54, 0.8)',
        'rgba(156, 39, 176, 0.8)',
        'rgba(96, 125, 139, 0.8)',
        'rgba(233, 30, 99, 0.8)',
        'rgba(0, 188, 212, 0.8)',
        'rgba(103, 58, 183, 0.8)',
        'rgba(33, 150, 243, 0.8)'
    ]
};

function createChart(canvasId, type, data, options = {}) {
    console.log(`创建图表: ${canvasId}, 类型: ${type}`);
    
    const ctx = document.getElementById(canvasId);
    if (!ctx) {
        console.error(`Canvas 元素未找到: ${canvasId}`);
        return null;
    }
    
    const defaultOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: true,
                position: 'bottom',
                labels: {
                    padding: 15,
                    font: {
                        size: 11
                    }
                }
            },
            tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                padding: 12,
                titleFont: {
                    size: 13
                },
                bodyFont: {
                    size: 12
                }
            }
        }
    };

    const mergedOptions = { ...defaultOptions, ...options };
    
    try {
        if (charts[canvasId]) {
            console.log(`销毁已存在的图表: ${canvasId}`);
            charts[canvasId].destroy();
        }
        
        console.log(`初始化图表: ${canvasId}`);
        charts[canvasId] = new Chart(ctx, {
            type: type,
            data: data,
            options: mergedOptions
        });
        
        console.log(`图表创建成功: ${canvasId}`);
        return charts[canvasId];
    } catch (error) {
        console.error(`图表创建失败: ${canvasId}`, error);
        return null;
    }
}

function initOverviewCharts() {
    console.log('初始化概览图表...');
    
    if (typeof statistics === 'undefined') {
        console.error('statistics 未定义');
        return;
    }
    
    createChart('regionChart', 'doughnut', {
        labels: ['国内', '国外'],
        datasets: [{
            data: [statistics.domesticCount, statistics.foreignCount],
            backgroundColor: [chartColors.primary, chartColors.secondary],
            borderWidth: 0
        }]
    });

    createChart('genderChart', 'doughnut', {
        labels: ['男性', '女性'],
        datasets: [{
            data: [statistics.maleCount, statistics.femaleCount],
            backgroundColor: [chartColors.accent, chartColors.success],
            borderWidth: 0
        }]
    });

    if (typeof educationDistribution !== 'undefined') {
        createChart('educationChart', 'pie', {
            labels: Object.keys(educationDistribution),
            datasets: [{
                data: Object.values(educationDistribution),
                backgroundColor: chartColors.colors.slice(0, Object.keys(educationDistribution).length),
                borderWidth: 0
            }]
        });
    }

    if (typeof ageDistribution !== 'undefined') {
        createChart('ageChart', 'bar', {
            labels: Object.keys(ageDistribution),
            datasets: [{
                label: '人数',
                data: Object.values(ageDistribution),
                backgroundColor: chartColors.primary,
                borderColor: chartColors.primary,
                borderWidth: 1
            }]
        }, {
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            }
        });
    }
}

function initDemographicsCharts() {
    console.log('初始化人口特征图表...');
    
    const regionData = typeof regionDistributionSorted !== 'undefined' ? regionDistributionSorted : regionDistribution;
    
    if (typeof regionData !== 'undefined' && Object.keys(regionData).length > 0) {
        const topCities = Object.entries(regionData).slice(0, 12);
        console.log('城市分布数据（前12）:', topCities);
        
        createChart('regionDistributionChart', 'bar', {
            labels: topCities.map(([city, _]) => city),
            datasets: [{
                label: '国内城市分布',
                data: topCities.map(([_, count]) => count),
                backgroundColor: chartColors.colors.slice(0, topCities.length),
                borderWidth: 0
            }]
        }, {
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        });

        const top6Cities = topCities.slice(0, 6);
        createChart('cityChart', 'polarArea', {
            labels: top6Cities.map(([city, _]) => city),
            datasets: [{
                data: top6Cities.map(([_, count]) => count),
                backgroundColor: chartColors.colors.slice(0, 6),
                borderWidth: 0
            }]
        });
    }

    if (typeof countryDistribution !== 'undefined') {
        const filteredCountries = Object.fromEntries(
            Object.entries(countryDistribution).filter(([_, v]) => v > 0)
        );
        console.log('国家分布数据:', filteredCountries);
        
        if (Object.keys(filteredCountries).length > 0) {
            createChart('countryChart', 'radar', {
                labels: Object.keys(filteredCountries),
                datasets: [{
                    label: '国外国家分布',
                    data: Object.values(filteredCountries),
                    backgroundColor: 'rgba(74, 111, 165, 0.2)',
                    borderColor: chartColors.primary,
                    borderWidth: 2,
                    pointBackgroundColor: chartColors.primary
                }]
            });
        }
    }
}

function initEmploymentCharts() {
    console.log('初始化就业分析图表...');
    
    if (typeof industryDistribution !== 'undefined') {
        const filteredIndustries = Object.fromEntries(
            Object.entries(industryDistribution).filter(([_, v]) => v > 0)
        );
        console.log('行业分布数据:', filteredIndustries);
        
        if (Object.keys(filteredIndustries).length > 0) {
            createChart('industryChart', 'bar', {
                labels: Object.keys(filteredIndustries),
                datasets: [{
                    label: '行业分布',
                    data: Object.values(filteredIndustries),
                    backgroundColor: chartColors.colors.slice(0, Object.keys(filteredIndustries).length),
                    borderWidth: 0
                }]
            }, {
                indexAxis: 'y',
                scales: {
                    x: {
                        beginAtZero: true
                    }
                }
            });
        }
    }

    if (typeof youthData !== 'undefined') {
        const employmentTypeData = {
            '全职就业': youthData.length - youthData.filter(d => d.isEntrepreneur).length,
            '创业': youthData.filter(d => d.isEntrepreneur).length,
            '待业/灵活就业': 0
        };
        createChart('employmentTypeChart', 'doughnut', {
            labels: Object.keys(employmentTypeData),
            datasets: [{
                data: Object.values(employmentTypeData),
                backgroundColor: [chartColors.primary, chartColors.success, chartColors.warning],
                borderWidth: 0
            }]
        });
    }

    if (typeof employmentTrend !== 'undefined') {
        console.log('就业趋势数据:', employmentTrend);
        createChart('employmentTrendChart', 'line', {
            labels: employmentTrend.years,
            datasets: [
                {
                    label: '就业率(%)',
                    data: employmentTrend.employmentRates,
                    backgroundColor: 'rgba(74, 111, 165, 0.1)',
                    borderColor: chartColors.primary,
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: '副业参与率(%)',
                    data: employmentTrend.sideJobRates,
                    backgroundColor: 'rgba(76, 175, 80, 0.1)',
                    borderColor: chartColors.success,
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: '创业率(%)',
                    data: employmentTrend.entrepreneurshipRates,
                    backgroundColor: 'rgba(255, 152, 0, 0.1)',
                    borderColor: chartColors.warning,
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }
            ]
        }, {
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100
                }
            },
            interaction: {
                intersect: false,
                mode: 'index'
            }
        });
    }

    if (typeof jobSatisfaction !== 'undefined') {
        console.log('工作满意度数据:', jobSatisfaction);
        createChart('jobSatisfactionChart', 'bar', {
            labels: Object.keys(jobSatisfaction),
            datasets: [{
                label: '工作满意度分布',
                data: Object.values(jobSatisfaction),
                backgroundColor: [
                    chartColors.success,
                    chartColors.primary,
                    chartColors.warning,
                    chartColors.danger
                ],
                borderWidth: 0
            }]
        });
    }
}

function initIncomeCharts() {
    console.log('初始化收入分析图表...');
    
    if (typeof incomeRangeDistribution !== 'undefined') {
        console.log('收入区间分布:', incomeRangeDistribution);
        createChart('incomeRangeChart', 'bar', {
            labels: Object.keys(incomeRangeDistribution),
            datasets: [{
                label: '收入区间分布',
                data: Object.values(incomeRangeDistribution),
                backgroundColor: [
                    chartColors.danger,
                    chartColors.warning,
                    chartColors.secondary,
                    chartColors.primary,
                    chartColors.success
                ],
                borderWidth: 0
            }]
        }, {
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        });
    }

    if (typeof statistics !== 'undefined') {
        createChart('incomeCompareChart', 'bar', {
            labels: ['国内（人民币）', '国外（美元）'],
            datasets: [{
                label: '平均月收入',
                data: [statistics.avgDomesticIncome, statistics.avgForeignIncome],
                backgroundColor: [chartColors.primary, chartColors.secondary],
                borderWidth: 0
            }]
        });
    }

    if (typeof educationIncome !== 'undefined') {
        console.log('学历收入数据:', educationIncome);
        createChart('educationIncomeChart', 'bar', {
            labels: Object.keys(educationIncome),
            datasets: [{
                label: '平均月收入（元）',
                data: Object.values(educationIncome),
                backgroundColor: chartColors.colors.slice(0, Object.keys(educationIncome).length),
                borderWidth: 0
            }]
        }, {
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        });
    }

    if (typeof propertyDistribution !== 'undefined') {
        console.log('财产分布数据:', propertyDistribution);
        createChart('propertyChart', 'pie', {
            labels: Object.keys(propertyDistribution),
            datasets: [{
                data: Object.values(propertyDistribution),
                backgroundColor: chartColors.colors.slice(0, Object.keys(propertyDistribution).length),
                borderWidth: 0
            }]
        });
    }
}

function initSideJobsCharts() {
    console.log('初始化副业与创业图表...');
    
    if (typeof youthData !== 'undefined') {
        const sideJobData = {
            '有副业': youthData.filter(d => d.hasSideJob).length,
            '无副业': youthData.filter(d => !d.hasSideJob).length
        };
        console.log('副业数据:', sideJobData);
        createChart('sideJobChart', 'doughnut', {
            labels: Object.keys(sideJobData),
            datasets: [{
                data: Object.values(sideJobData),
                backgroundColor: [chartColors.success, chartColors.secondary],
                borderWidth: 0
            }]
        });
    }

    if (typeof sideJobTypes !== 'undefined') {
        console.log('副业类型数据:', sideJobTypes);
        createChart('sideJobTypeChart', 'pie', {
            labels: Object.keys(sideJobTypes),
            datasets: [{
                data: Object.values(sideJobTypes),
                backgroundColor: chartColors.colors.slice(0, Object.keys(sideJobTypes).length),
                borderWidth: 0
            }]
        });
    }

    if (typeof youthData !== 'undefined') {
        const entrepreneurshipData = {
            '创业中': youthData.filter(d => d.isEntrepreneur).length,
            '未创业': youthData.filter(d => !d.isEntrepreneur).length
        };
        console.log('创业数据:', entrepreneurshipData);
        createChart('entrepreneurshipChart', 'doughnut', {
            labels: Object.keys(entrepreneurshipData),
            datasets: [{
                data: Object.values(entrepreneurshipData),
                backgroundColor: [chartColors.warning, chartColors.secondary],
                borderWidth: 0
            }]
        });
    }

    if (typeof startupFields !== 'undefined') {
        console.log('创业领域数据:', startupFields);
        createChart('startupFieldChart', 'polarArea', {
            labels: Object.keys(startupFields),
            datasets: [{
                data: Object.values(startupFields),
                backgroundColor: chartColors.colors.slice(0, Object.keys(startupFields).length),
                borderWidth: 0
            }]
        });
    }
}

function initAICharts() {
    console.log('初始化AI应用图表...');
    
    if (typeof youthData !== 'undefined') {
        const aiUsageData = {
            '使用AI': youthData.filter(d => d.usesAI).length,
            '不使用AI': youthData.filter(d => !d.usesAI).length
        };
        console.log('AI使用数据:', aiUsageData);
        createChart('aiUsageChart', 'doughnut', {
            labels: Object.keys(aiUsageData),
            datasets: [{
                data: Object.values(aiUsageData),
                backgroundColor: [chartColors.accent, chartColors.secondary],
                borderWidth: 0
            }]
        });
    }

    if (typeof youthData !== 'undefined') {
        const aiUsers = youthData.filter(d => d.usesAI);
        const avgAiIncomePercent = aiUsers.length > 0 
            ? Math.round(aiUsers.reduce((sum, d) => sum + d.aiIncomePercent, 0) / aiUsers.length) 
            : 0;
        console.log('AI收入贡献占比:', avgAiIncomePercent);
        
        createChart('aiIncomeChart', 'doughnut', {
            labels: ['AI收入贡献占比', '其他收入'],
            datasets: [{
                data: [avgAiIncomePercent, 100 - avgAiIncomePercent],
                backgroundColor: [chartColors.accent, 'rgba(200, 200, 200, 0.3)'],
                borderWidth: 0
            }]
        }, {
            rotation: 270,
            circumference: 180,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.raw + '%';
                        }
                    }
                }
            }
        });
    }

    if (typeof aiTools !== 'undefined') {
        console.log('AI工具数据:', aiTools);
        createChart('aiToolsChart', 'bar', {
            labels: Object.keys(aiTools),
            datasets: [{
                label: '使用人数',
                data: Object.values(aiTools),
                backgroundColor: chartColors.colors.slice(0, Object.keys(aiTools).length),
                borderWidth: 0
            }]
        }, {
            indexAxis: 'y',
            scales: {
                x: {
                    beginAtZero: true
                }
            }
        });
    }

    if (typeof aiScenarios !== 'undefined') {
        console.log('AI使用场景数据:', aiScenarios);
        createChart('aiScenarioChart', 'radar', {
            labels: Object.keys(aiScenarios),
            datasets: [{
                label: 'AI使用场景',
                data: Object.values(aiScenarios),
                backgroundColor: 'rgba(22, 96, 136, 0.2)',
                borderColor: chartColors.accent,
                borderWidth: 2,
                pointBackgroundColor: chartColors.accent
            }]
        });
    }
}

function initAllCharts() {
    console.log('开始初始化所有图表...');
    console.log('Chart 版本:', typeof Chart !== 'undefined' ? '已加载' : '未加载');
    
    try {
        initOverviewCharts();
    } catch (e) {
        console.error('初始化概览图表失败:', e);
    }
    
    try {
        initDemographicsCharts();
    } catch (e) {
        console.error('初始化人口特征图表失败:', e);
    }
    
    try {
        initEmploymentCharts();
    } catch (e) {
        console.error('初始化就业分析图表失败:', e);
    }
    
    try {
        initIncomeCharts();
    } catch (e) {
        console.error('初始化收入分析图表失败:', e);
    }
    
    try {
        initSideJobsCharts();
    } catch (e) {
        console.error('初始化副业与创业图表失败:', e);
    }
    
    try {
        initAICharts();
    } catch (e) {
        console.error('初始化AI应用图表失败:', e);
    }
    
    console.log('图表初始化完成');
}
