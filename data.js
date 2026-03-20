// ==================== 问卷数据 ====================

const questions = [
    {
        id: 1,
        text: "我更喜欢单人游戏而不是多人游戏",
        category: "social",
        reverse: true // 反向计分
    },
    {
        id: 2,
        text: "我喜欢探索游戏世界的每个角落",
        category: "explorer"
    },
    {
        id: 3,
        text: "我追求游戏中的高难度挑战",
        category: "achiever"
    },
    {
        id: 4,
        text: "我喜欢制定战略和规划",
        category: "strategist"
    },
    {
        id: 5,
        text: "我喜欢与其他玩家合作完成任务",
        category: "social"
    },
    {
        id: 6,
        text: "我会花时间阅读游戏的背景故事",
        category: "explorer"
    },
    {
        id: 7,
        text: "我会尝试解锁所有成就",
        category: "achiever"
    },
    {
        id: 8,
        text: "我喜欢分析游戏机制和优化策略",
        category: "strategist"
    },
    {
        id: 9,
        text: "我喜欢在游戏中交朋友",
        category: "social"
    },
    {
        id: 10,
        text: "我喜欢发现隐藏的秘密和彩蛋",
        category: "explorer"
    },
    {
        id: 11,
        text: "我不怕重复挑战同一关卡",
        category: "achiever"
    },
    {
        id: 12,
        text: "我喜欢思考最佳的通关路径",
        category: "strategist"
    },
    {
        id: 13,
        text: "我享受游戏中的社交互动和竞技",
        category: "social"
    },
    {
        id: 14,
        text: "我喜欢自由探索开放世界",
        category: "explorer"
    },
    {
        id: 15,
        text: "我会挑战自己获得最高分",
        category: "achiever"
    }
];

// ==================== 玩家类型定义 ====================

const personalityTypes = {
    social: {
        emoji: "🤝",
        name: "社交型玩家",
        description: "你是一个天生的社交者！你喜欢在游戏中与人互动，享受团队合作和竞技对抗带来的快感。无论是与朋友组队闯关，还是在多人游戏中展现风采，你都充满热情。对你来说，游戏不仅仅是娱乐，更是结交朋友和展示自我的平台。",
        color: "#f59e0b",
        games: [
            "英雄联盟 - 经典 MOBA 竞技游戏",
            "王者荣耀 - 移动端 MOBA 王者",
            "Among Us - 社交推理游戏",
            "火箭联盟 - 足球赛车竞技",
            "Apex Legends - 团队战术射击"
        ]
    },
    explorer: {
        emoji: "🗺️",
        name: "探索型玩家",
        description: "你是一个热爱冒险的探索者！你喜欢沉浸在游戏的世界观中，探索每一个未知的角落，发现隐藏的秘密。对你来说，游戏是一个待解开的谜题，而你是那个勇敢的探险家。你享受自由探索的乐趣，追寻每一个故事细节。",
        color: "#10b981",
        games: [
            "塞尔达传说：荒野之息 - 开放世界探索",
            "艾尔登法环 - 宏大奇幻世界",
            "我的世界 - 自由建造探索",
            "无人深空 - 星际探索",
            "赛博朋克 2077 - 未来都市冒险"
        ]
    },
    achiever: {
        emoji: "🏆",
        name: "成就型玩家",
        description: "你是一个追求卓越的成就者！你喜欢挑战自我，不畏困难，在游戏中追求完美。无论是解锁所有成就，还是登上排行榜榜首，你都全力以赴。对你来说，游戏是一个不断超越自我的舞台，每一次突破都是巨大的满足。",
        color: "#ef4444",
        games: [
            "黑暗之魂 - 硬核挑战系列",
            "空洞骑士 - 高难度平台动作",
            "超级马力欧 - 经典关卡挑战",
            "只狼：影逝二度 - 极致挑战",
            "茶杯头 - 复古硬核游戏"
        ]
    },
    strategist: {
        emoji: "🎯",
        name: "策略型玩家",
        description: "你是一个深思熟虑的谋略家！你喜欢分析游戏机制，制定最优策略，享受智斗的乐趣。你善于规划，注重效率，总能找到解决问题的最佳方案。对你来说，游戏是一场智慧较量，你用大脑而非本能来征服游戏。",
        color: "#8b5cf6",
        games: [
            "文明 VI - 宏大战略游戏",
            "星际争霸 II - 经典 RTS",
            "XCOM 2 - 战术回合制",
            "群星 - 太空战略游戏",
            "炉石传说 - 卡牌策略游戏"
        ]
    }
};

// ==================== 玩家类型别名 ====================

const personalityAliases = {
    "social": ["社交型", "社交玩家", "合作型"],
    "explorer": ["探索型", "探索玩家", "冒险型"],
    "achiever": ["成就型", "成就玩家", "挑战型"],
    "strategist": ["策略型", "策略玩家", "战术型"]
};

// ==================== 类别标签 ====================

const categoryLabels = {
    social: "社交倾向",
    explorer: "探索倾向",
    achiever: "成就倾向",
    strategist: "策略倾向"
};

// ==================== 导出数据 ====================

// 如果在浏览器中使用，数据已经可以直接访问
// 如果需要模块化导出，取消下面的注释
/*
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        questions,
        personalityTypes,
        personalityAliases,
        categoryLabels
    };
}
*/
