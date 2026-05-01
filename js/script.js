
let currentPage = 1;
const itemsPerPage = 10;
let filteredData = [...youthData];

document.addEventListener('DOMContentLoaded', function() {
    initAllCharts();
    updateStatsBar();
    renderTable();
    initEventListeners();
});

function updateStatsBar() {
    animateValue('totalDataCount', 0, statistics.totalCount, 1500);
    animateValueWithPrefix('avgIncome', 0, statistics.avgDomesticIncome, '¥', 1500);
    animateValueWithSuffix('employmentRate', 0, statistics.employmentRate, '%', 1500);
    animateValueWithSuffix('sideJobRate', 0, statistics.sideJobRate, '%', 1500);
}

function animateValue(elementId, start, end, duration) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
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
    if (!element) return;
    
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
    if (!element) return;
    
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
    navButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const section = this.dataset.section;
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
        if (charts.regionChart) charts.regionChart.resize();
        if (charts.genderChart) charts.genderChart.resize();
        if (charts.educationChart) charts.educationChart.resize();
        if (charts.ageChart) charts.ageChart.resize();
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
    if (!tbody) return;

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageData = filteredData.slice(start, end);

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
