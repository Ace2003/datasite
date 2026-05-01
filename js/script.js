console.log('script.js 加载中...');

let currentPage = 1;
const itemsPerPage = 10;
let filteredData = [];

function safeInit() {
    console.log('开始安全初始化...');
    
    if (typeof youthData === 'undefined') {
        console.error('youthData 未定义，data.js可能没有正确加载');
        showErrorMessage('数据加载失败，请刷新页面重试');
        return false;
    }
    
    if (typeof statistics === 'undefined') {
        console.error('statistics 未定义');
        return false;
    }
    
    if (typeof Chart === 'undefined') {
        console.error('Chart.js 未加载');
        showErrorMessage('图表库加载失败，请刷新页面重试');
        return false;
    }
    
    filteredData = [...youthData];
    console.log('数据加载成功，样本数量:', youthData.length);
    console.log('统计数据:', statistics);
    
    return true;
}

function showErrorMessage(message) {
    const main = document.querySelector('main');
    if (main) {
        const errorDiv = document.createElement('div');
        errorDiv.style.cssText = `
            padding: 2rem;
            text-align: center;
            background: #fff3f3;
            border: 1px solid #ffcdd2;
            border-radius: 8px;
            margin: 2rem;
            color: #c62828;
        `;
        errorDiv.textContent = message;
        main.insertBefore(errorDiv, main.firstChild);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM 已加载完成');
    
    if (!safeInit()) {
        console.error('初始化失败');
        return;
    }
    
    try {
        console.log('开始初始化图表...');
        initAllCharts();
        console.log('图表初始化完成');
    } catch (error) {
        console.error('图表初始化错误:', error);
        showErrorMessage('图表初始化失败: ' + error.message);
    }
    
    try {
        console.log('开始更新统计栏...');
        updateStatsBar();
        console.log('统计栏更新完成');
    } catch (error) {
        console.error('统计栏更新错误:', error);
    }
    
    try {
        console.log('开始渲染表格...');
        renderTable();
        console.log('表格渲染完成');
    } catch (error) {
        console.error('表格渲染错误:', error);
    }
    
    try {
        console.log('开始初始化事件监听器...');
        initEventListeners();
        console.log('事件监听器初始化完成');
    } catch (error) {
        console.error('事件监听器初始化错误:', error);
    }
    
    console.log('页面初始化完成！');
});

function updateStatsBar() {
    console.log('updateStatsBar 被调用');
    console.log('statistics:', statistics);
    
    if (!statistics) {
        console.error('statistics 未定义');
        return;
    }
    
    try {
        const totalDataCount = document.getElementById('totalDataCount');
        const avgIncome = document.getElementById('avgIncome');
        const employmentRate = document.getElementById('employmentRate');
        const sideJobRate = document.getElementById('sideJobRate');
        
        console.log('元素检查:');
        console.log('totalDataCount:', totalDataCount);
        console.log('avgIncome:', avgIncome);
        console.log('employmentRate:', employmentRate);
        console.log('sideJobRate:', sideJobRate);
        
        if (totalDataCount) {
            totalDataCount.textContent = statistics.totalCount || 0;
        }
        if (avgIncome) {
            avgIncome.textContent = '¥' + (statistics.avgDomesticIncome || 0);
        }
        if (employmentRate) {
            employmentRate.textContent = (statistics.employmentRate || 0) + '%';
        }
        if (sideJobRate) {
            sideJobRate.textContent = (statistics.sideJobRate || 0) + '%';
        }
        
        console.log('统计值已设置');
    } catch (error) {
        console.error('updateStatsBar 错误:', error);
    }
}

function animateValue(elementId, start, end, duration) {
    const element = document.getElementById(elementId);
    if (!element) {
        console.log('animateValue: 元素未找到', elementId);
        return;
    }
    
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            clearInterval(timer);
            current = end;
        }
        element.textContent = Math.round(current);
    }, 16);
}

function animateValueWithPrefix(elementId, start, end, prefix, duration) {
    const element = document.getElementById(elementId);
    if (!element) {
        console.log('animateValueWithPrefix: 元素未找到', elementId);
        return;
    }
    
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            clearInterval(timer);
            current = end;
        }
        element.textContent = prefix + Math.round(current).toLocaleString();
    }, 16);
}

function animateValueWithSuffix(elementId, start, end, suffix, duration) {
    const element = document.getElementById(elementId);
    if (!element) {
        console.log('animateValueWithSuffix: 元素未找到', elementId);
        return;
    }
    
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            clearInterval(timer);
            current = end;
        }
        element.textContent = Math.round(current) + suffix;
    }, 16);
}

function initEventListeners() {
    const navButtons = document.querySelectorAll('.nav-btn');
    console.log('找到导航按钮数量:', navButtons.length);
    
    navButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const section = this.dataset.section;
            console.log('导航按钮点击:', section);
            switchSection(section);
        });
    });

    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(filterTable, 300));
    }

    const regionFilter = document.getElementById('regionFilter');
    if (regionFilter) {
        regionFilter.addEventListener('change', filterTable);
    }

    const educationFilter = document.getElementById('educationFilter');
    if (educationFilter) {
        educationFilter.addEventListener('change', filterTable);
    }

    const prevPage = document.getElementById('prevPage');
    if (prevPage) {
        prevPage.addEventListener('click', function() {
            if (currentPage > 1) {
                currentPage--;
                renderTable();
            }
        });
    }

    const nextPage = document.getElementById('nextPage');
    if (nextPage) {
        nextPage.addEventListener('click', function() {
            const totalPages = Math.ceil(filteredData.length / itemsPerPage);
            if (currentPage < totalPages) {
                currentPage++;
                renderTable();
            }
        });
    }
}

function switchSection(sectionId) {
    console.log('切换到 section:', sectionId);
    
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    const activeBtn = document.querySelector(`.nav-btn[data-section="${sectionId}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }

    setTimeout(() => {
        Object.values(charts).forEach(chart => {
            if (chart && chart.resize) {
                chart.resize();
            }
        });
    }, 100);
}

function filterTable() {
    const searchValue = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const regionValue = document.getElementById('regionFilter')?.value || 'all';
    const educationValue = document.getElementById('educationFilter')?.value || 'all';

    filteredData = youthData.filter(item => {
        const matchesSearch = !searchValue || 
            Object.values(item).some(val => 
                String(val).toLowerCase().includes(searchValue)
            );
        
        const matchesRegion = regionValue === 'all' || item.region === regionValue;
        
        const matchesEducation = educationValue === 'all' || 
            (educationValue === '高中及以下' && item.education === '高中') ||
            (educationValue === '硕士及以上' && item.education === '硕士') ||
            item.education === educationValue;
        
        return matchesSearch && matchesRegion && matchesEducation;
    });

    currentPage = 1;
    renderTable();
}

function renderTable() {
    const tbody = document.querySelector('#dataTableMain tbody');
    if (!tbody) {
        console.log('renderTable: 未找到 tbody');
        return;
    }

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageData = filteredData.slice(start, end);

    console.log('renderTable: 显示数据范围', start, '-', end, '，总数:', filteredData.length);

    tbody.innerHTML = '';

    if (pageData.length === 0) {
        const tr = document.createElement('tr');
        tr.innerHTML = '<td colspan="12" style="text-align: center; padding: 2rem;">暂无数据</td>';
        tbody.appendChild(tr);
    } else {
        pageData.forEach(item => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${item.id}</td>
                <td>${item.age}</td>
                <td>${item.gender}</td>
                <td>${item.region}</td>
                <td>${item.region === '国内' ? item.city : item.country}</td>
                <td>${item.education}</td>
                <td>${item.industry}</td>
                <td>${formatIncome(item)}</td>
                <td><span class="tag ${item.hasSideJob ? 'positive' : 'neutral'}">${item.hasSideJob ? '是' : '否'}</span></td>
                <td><span class="tag ${item.isEntrepreneur ? 'warning' : 'neutral'}">${item.isEntrepreneur ? '是' : '否'}</span></td>
                <td><span class="tag ${item.usesAI ? 'primary' : 'neutral'}">${item.usesAI ? '是' : '否'}</span></td>
                <td>${item.aiIncomePercent}%</td>
            `;
            tbody.appendChild(tr);
        });
    }

    updatePagination();
}

function formatIncome(item) {
    if (item.region === '国外') {
        const currencySymbols = {
            'USD': '$',
            'GBP': '£',
            'EUR': '€',
            'CAD': 'C$',
            'AUD': 'A$',
            'KRW': '₩',
            'SGD': 'S$'
        };
        const symbol = currencySymbols[item.currency] || '$';
        return symbol + item.income.toLocaleString();
    } else {
        return '¥' + item.income.toLocaleString();
    }
}

function updatePagination() {
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const pageInfo = document.getElementById('pageInfo');
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');

    if (pageInfo) {
        pageInfo.textContent = `第 ${currentPage} 页 / 共 ${Math.max(1, totalPages)} 页`;
    }

    if (prevBtn) {
        prevBtn.disabled = currentPage <= 1;
    }

    if (nextBtn) {
        nextBtn.disabled = currentPage >= totalPages;
    }
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
