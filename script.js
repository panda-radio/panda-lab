// ==================== 全局状态 ====================

let currentQuestionIndex = 0;
let answers = []; // 存储所有答案

// ==================== 页面切换函数 ====================

function showPage(pageId) {
    // 隐藏所有页面
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // 显示目标页面
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
}

// ==================== 开始测试 ====================

function startQuiz() {
    currentQuestionIndex = 0;
    answers = [];
    showPage('quiz-page');
    displayQuestion();
    updateProgress();
}

// ==================== 显示问题 ====================

function displayQuestion() {
    const question = questions[currentQuestionIndex];
    
    // 更新问题编号
    const questionNum = document.getElementById('current-question-num');
    if (questionNum) {
        questionNum.textContent = currentQuestionIndex + 1;
    }
    
    // 更新问题文本
    const questionText = document.getElementById('question-text');
    if (questionText) {
        questionText.textContent = question.text;
    }
    
    // 添加淡入动画
    questionText.style.opacity = '0';
    questionText.style.transform = 'translateY(10px)';
    
    setTimeout(() => {
        questionText.style.transition = 'all 0.3s ease';
        questionText.style.opacity = '1';
        questionText.style.transform = 'translateY(0)';
    }, 50);
}

// ==================== 更新进度 ====================

function updateProgress() {
    const progressText = document.getElementById('progress-text');
    const progressFill = document.getElementById('progress-fill');
    
    if (progressText) {
        progressText.textContent = `${currentQuestionIndex + 1} / ${questions.length}`;
    }
    
    if (progressFill) {
        const percentage = ((currentQuestionIndex + 1) / questions.length) * 100;
        progressFill.style.width = `${percentage}%`;
    }
}

// ==================== 选择答案 ====================

function selectAnswer(score) {
    // 存储答案
    const question = questions[currentQuestionIndex];
    
    // 处理反向计分
    const actualScore = question.reverse ? (6 - score) : score;
    
    answers.push({
        questionId: question.id,
        category: question.category,
        score: actualScore,
        originalScore: score
    });
    
    // 添加选中动画
    const selectedButton = document.querySelector(`.option-btn[data-value="${score}"]`);
    if (selectedButton) {
        selectedButton.style.transform = 'scale(0.95)';
        setTimeout(() => {
            selectedButton.style.transform = '';
        }, 100);
    }
    
    // 延迟后进入下一题或显示结果
    setTimeout(() => {
        if (currentQuestionIndex < questions.length - 1) {
            currentQuestionIndex++;
            displayQuestion();
            updateProgress();
        } else {
            showResults();
        }
    }, 300);
}

// ==================== 计算得分 ====================

function calculateScores() {
    const scores = {
        social: 0,
        explorer: 0,
        achiever: 0,
        strategist: 0
    };
    
    // 统计各类别的分数
    answers.forEach(answer => {
        const category = answer.category;
        if (scores.hasOwnProperty(category)) {
            scores[category] += answer.score;
        }
    });
    
    return scores;
}

// ==================== 获取主导类型 ====================

function getDominantType(scores) {
    let maxScore = 0;
    let dominantType = 'social';
    
    for (const [type, score] of Object.entries(scores)) {
        if (score > maxScore) {
            maxScore = score;
            dominantType = type;
        }
    }
    
    return dominantType;
}

// ==================== 显示结果 ====================

function showResults() {
    const scores = calculateScores();
    const dominantType = getDominantType(scores);
    const personality = personalityTypes[dominantType];
    
    // 更新徽章
    const badgeEmoji = document.getElementById('badge-emoji');
    const personalityName = document.getElementById('personality-name');
    
    if (badgeEmoji) {
        badgeEmoji.textContent = personality.emoji;
    }
    
    if (personalityName) {
        personalityName.textContent = personality.name;
    }
    
    // 更新描述
    const personalityDescription = document.getElementById('personality-description');
    if (personalityDescription) {
        personalityDescription.textContent = personality.description;
    }
    
    // 更新得分分布
    displayScoreBars(scores);
    
    // 更新推荐游戏
    displayRecommendedGames(personality.games);
    
    // 显示结果页
    showPage('result-page');
    
    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== 显示得分分布 ====================

function displayScoreBars(scores) {
    const scoreBarsContainer = document.getElementById('score-bars');
    if (!scoreBarsContainer) return;
    
    scoreBarsContainer.innerHTML = '';
    
    // 计算最大分数（用于比例）
    const maxScore = Math.max(...Object.values(scores));
    const minScore = Math.min(...Object.values(scores));
    const range = maxScore - minScore || 1;
    
    // 为每个类别创建得分条
    for (const [category, score] of Object.entries(scores)) {
        const label = categoryLabels[category] || category;
        const personality = personalityTypes[category];
        const color = personality ? personality.color : '#667eea';
        
        // 计算相对百分比（最小 20%，最大 100%）
        const percentage = 20 + ((score - minScore) / range) * 80;
        
        const barHTML = `
            <div class="score-bar">
                <span class="score-label">${label}</span>
                <div class="score-track">
                    <div class="score-bar-fill" style="width: ${percentage}%; background: ${color}"></div>
                </div>
                <span class="score-value">${score}分</span>
            </div>
        `;
        
        scoreBarsContainer.innerHTML += barHTML;
    }
}

// ==================== 显示推荐游戏 ====================

function displayRecommendedGames(games) {
    const gameList = document.getElementById('game-list');
    if (!gameList) return;
    
    gameList.innerHTML = '';
    
    games.forEach((game, index) => {
        const li = document.createElement('li');
        li.textContent = game;
        li.style.animationDelay = `${index * 0.1}s`;
        gameList.appendChild(li);
    });
}

// ==================== 重置测试 ====================

function resetQuiz() {
    if (confirm('确定要重新开始测试吗？')) {
        currentQuestionIndex = 0;
        answers = [];
        showPage('start-page');
        
        // 重置进度条
        const progressFill = document.getElementById('progress-fill');
        if (progressFill) {
            progressFill.style.width = '0%';
        }
    }
}

// ==================== 键盘快捷键 ====================

document.addEventListener('keydown', function(event) {
    // 只在答题页启用快捷键
    if (!document.getElementById('quiz-page').classList.contains('active')) {
        return;
    }
    
    // 1-5 数字键选择答案
    if (event.key >= '1' && event.key <= '5') {
        const score = parseInt(event.key);
        selectAnswer(score);
    }
});

// ==================== 本地存储（可选功能） ====================

// 保存测试历史
function saveTestHistory() {
    const scores = calculateScores();
    const dominantType = getDominantType(scores);
    
    const historyEntry = {
        date: new Date().toISOString(),
        dominantType: dominantType,
        scores: scores
    };
    
    let history = JSON.parse(localStorage.getItem('gamePersonalityHistory') || '[]');
    history.unshift(historyEntry); // 最新的在最前面
    
    // 只保留最近 10 条记录
    if (history.length > 10) {
        history = history.slice(0, 10);
    }
    
    localStorage.setItem('gamePersonalityHistory', JSON.stringify(history));
}

// 获取测试历史
function getTestHistory() {
    return JSON.parse(localStorage.getItem('gamePersonalityHistory') || '[]');
}

// 清除测试历史
function clearTestHistory() {
    localStorage.removeItem('gamePersonalityHistory');
}

// 修改 showResults 函数，添加保存历史记录的功能
const originalShowResults = showResults;
showResults = function() {
    originalShowResults();
    saveTestHistory();
};

// ==================== 页面加载完成 ====================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🎮 游戏性格测试已加载');
    console.log(`📋 共 ${questions.length} 道题目`);
    console.log('按 1-5 数字键可以快速选择答案');
    
    // 检查本地存储支持
    if (typeof localStorage !== 'undefined') {
        console.log('✅ 本地存储已启用，测试历史将被保存');
    } else {
        console.log('⚠️ 本地存储不可用，测试历史将不会保存');
    }
});

// ==================== 导出函数（用于调试） ====================

// 在浏览器控制台可以使用这些函数
window.gamePersonalityTest = {
    showPage,
    startQuiz,
    selectAnswer,
    resetQuiz,
    calculateScores,
    getDominantType,
    showResults,
    getTestHistory,
    clearTestHistory,
    questions,
    personalityTypes
};
