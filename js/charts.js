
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
    const ctx = document.getElementById(canvasId);
    if (!ctx) return null;
    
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
    
    if (charts[canvasId]) {
        charts[canvasId].destroy();
    }
    
    charts[canvasId] = new Chart(ctx, {
        type: type,
        data: data,
        options: mergedOptions
    });
    
    return charts[canvasId];
}

function initOverviewCharts() {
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

    createChart('educationChart', 'pie', {
        labels: Object.keys(educationDistribution),
        datasets: [{
            data: Object.values(educationDistribution),
            backgroundColor: chartColors.colors.slice(0, Object.keys(educationDistribution).length),
            borderWidth: 0
        }]
    });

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

function initDemographicsCharts() {
    createChart('regionDistributionChart', 'bar', {
        labels: Object.keys(regionDistribution),
        datasets: [{
            label: '国内城市分布',
            data: Object.values(regionDistribution),
            backgroundColor: chartColors.colors.slice(0, Object.keys(regionDistribution).length),
            borderWidth: 0
        }]
    }, {
        scales: {
            y: {
                beginAtZero: true
            }
        }
    });

    createChart('cityChart', 'polarArea', {
        labels: Object.keys(regionDistribution).slice(0, 6),
        datasets: [{
            data: Object.values(regionDistribution).slice(0, 6),
            backgroundColor: chartColors.colors.slice(0, 6),
            borderWidth: 0
        }]
    });

    const filteredCountries = Object.fromEntries(
        Object.entries(countryDistribution).filter(([_, v]) => v > 0)
    );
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

function initEmploymentCharts() {
    const filteredIndustries = Object.fromEntries(
        Object.entries(industryDistribution).filter(([_, v]) => v > 0)
    );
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

function initIncomeCharts() {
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

    createChart('incomeCompareChart', 'bar', {
        labels: ['国内（人民币）', '国外（美元）'],
        datasets: [{
            label: '平均月收入',
            data: [statistics.avgDomesticIncome, statistics.avgForeignIncome],
            backgroundColor: [chartColors.primary, chartColors.secondary],
            borderWidth: 0
        }]
    });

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

    createChart('propertyChart', 'pie', {
        labels: Object.keys(propertyDistribution),
        datasets: [{
            data: Object.values(propertyDistribution),
            backgroundColor: chartColors.colors.slice(0, Object.keys(propertyDistribution).length),
            borderWidth: 0
        }]
    });
}

function initSideJobsCharts() {
    const sideJobData = {
        '有副业': youthData.filter(d => d.hasSideJob).length,
        '无副业': youthData.filter(d => !d.hasSideJob).length
    };
    createChart('sideJobChart', 'doughnut', {
        labels: Object.keys(sideJobData),
        datasets: [{
            data: Object.values(sideJobData),
            backgroundColor: [chartColors.success, chartColors.secondary],
            borderWidth: 0
        }]
    });

    createChart('sideJobTypeChart', 'pie', {
        labels: Object.keys(sideJobTypes),
        datasets: [{
            data: Object.values(sideJobTypes),
            backgroundColor: chartColors.colors.slice(0, Object.keys(sideJobTypes).length),
            borderWidth: 0
        }]
    });

    const entrepreneurshipData = {
        '创业中': youthData.filter(d => d.isEntrepreneur).length,
        '未创业': youthData.filter(d => !d.isEntrepreneur).length
    };
    createChart('entrepreneurshipChart', 'doughnut', {
        labels: Object.keys(entrepreneurshipData),
        datasets: [{
            data: Object.values(entrepreneurshipData),
            backgroundColor: [chartColors.warning, chartColors.secondary],
            borderWidth: 0
        }]
    });

    createChart('startupFieldChart', 'polarArea', {
        labels: Object.keys(startupFields),
        datasets: [{
            data: Object.values(startupFields),
            backgroundColor: chartColors.colors.slice(0, Object.keys(startupFields).length),
            borderWidth: 0
        }]
    });
}

function initAICharts() {
    const aiUsageData = {
        '使用AI': youthData.filter(d => d.usesAI).length,
        '不使用AI': youthData.filter(d => !d.usesAI).length
    };
    createChart('aiUsageChart', 'doughnut', {
        labels: Object.keys(aiUsageData),
        datasets: [{
            data: Object.values(aiUsageData),
            backgroundColor: [chartColors.accent, chartColors.secondary],
            borderWidth: 0
        }]
    });

    const aiUsers = youthData.filter(d => d.usesAI);
    const avgAiIncomePercent = aiUsers.length > 0 
        ? Math.round(aiUsers.reduce((sum, d) => sum + d.aiIncomePercent, 0) / aiUsers.length) 
        : 0;
    
    createChart('aiIncomeChart', 'gauge', {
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
                display: false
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

function initAllCharts() {
    initOverviewCharts();
    initDemographicsCharts();
    initEmploymentCharts();
    initIncomeCharts();
    initSideJobsCharts();
    initAICharts();
}
