// 老年人课堂 - JavaScript功能

// 字体大小调节
function adjustFontSize(action) {
    const body = document.body;
    const currentSize = parseFloat(getComputedStyle(body).fontSize);
    
    if (action === 'increase') {
        body.style.fontSize = (currentSize + 2) + 'px';
    } else if (action === 'decrease') {
        body.style.fontSize = Math.max(14, currentSize - 2) + 'px';
    } else {
        body.style.fontSize = '18px';
    }
    
    localStorage.setItem('fontSize', body.style.fontSize);
}

// 页面加载时恢复字体大小
document.addEventListener('DOMContentLoaded', function() {
    const savedFontSize = localStorage.getItem('fontSize');
    if (savedFontSize) {
        document.body.style.fontSize = savedFontSize;
    }
});

// 高对比度模式
function toggleContrast() {
    document.body.classList.toggle('high-contrast');
    const isHighContrast = document.body.classList.contains('high-contrast');
    localStorage.setItem('highContrast', isHighContrast);
}

// 页面加载时恢复高对比度设置
document.addEventListener('DOMContentLoaded', function() {
    if (localStorage.getItem('highContrast') === 'true') {
        document.body.classList.add('high-contrast');
    }
});

// FAQ折叠展开
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                item.classList.toggle('active');
            });
        }
    });
}

// 课程筛选
function filterCourses(category) {
    const cards = document.querySelectorAll('.course-card');
    const buttons = document.querySelectorAll('.filter-btn');
    
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    cards.forEach(card => {
        if (category === '全部' || card.dataset.category === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// 搜索功能
function searchCourses(query) {
    const cards = document.querySelectorAll('.course-card');
    query = query.toLowerCase();
    
    cards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const desc = card.querySelector('p').textContent.toLowerCase();
        
        if (title.includes(query) || desc.includes(query)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// 城市搜索
function searchCities(query) {
    const buttons = document.querySelectorAll('.city-btn');
    query = query.toLowerCase();
    
    buttons.forEach(btn => {
        const city = btn.textContent.toLowerCase();
        btn.style.display = city.includes(query) ? 'block' : 'none';
    });
}

// 平滑滚动
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// 返回顶部
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// 显示/隐藏返回顶部按钮
window.addEventListener('scroll', function() {
    const btn = document.getElementById('back-to-top');
    if (btn) {
        if (window.pageYOffset > 300) {
            btn.style.display = 'block';
        } else {
            btn.style.display = 'none';
        }
    }
});

// 表单验证
function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = 'red';
            isValid = false;
        } else {
            input.style.borderColor = '#eee';
        }
    });
    
    return isValid;
}

// 表单提交
document.addEventListener('DOMContentLoaded', function() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(form)) {
                alert('感谢您的申请！我们会尽快与您联系。');
                form.reset();
            } else {
                alert('请填写所有必填项。');
            }
        });
    });
});

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    initFAQ();
    console.log('老年人课堂网站已加载完成');
});
