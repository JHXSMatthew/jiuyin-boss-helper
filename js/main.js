// 九阴真经 Boss 探点记录器
class BossTracker {
    constructor() {
        this.currentDate = this.getCurrentDate();
        this.predefinedLocations = {
            '丐帮': [
                {name: '群蜂场', x: 50, y: 701},
                {name: '断云崖', x: 360, y: 50},
                {name: '长城通道', x: 777, y: 17},
                {name: '黄天塞山崖', x: 865, y: 788},
                {name: '落武场', x: 754, y: 391}
            ],
            '明教': [
                {name: '私囚禁', x: -64, y: -331},
                {name: '侍边崖', x: -181, y: -141},
                {name: '佛光阁', x: -206, y: 21},
                {name: '大殿', x: -2, y: 71},
                {name: '武斗台', x: 260, y: 355}
            ],
            '恶人谷': [
                {name: '铜钱场', x: 263, y: 581},
                {name: '宝剑林密峡', x: -112, y: 533},
                {name: '宝剑林密峡2', x: 200, y: 350},
                {name: '机械困境', x: -476, y: 819},
                {name: '梅林谷', x: 215, y: 817}
            ],
            '大漠': [
                {name: '可可河', x: 1191, y: -314},
                {name: '璋鲁寨', x: 1444, y: -101},
                {name: '敦煌驿站', x: 939, y: 105},
                {name: '虎门出口', x: 1236, y: -5},
                {name: '月夷', x: 1080, y: 355}
            ],
            '金陵': [
                {name: '天归', x: 1378, y: 121},
                {name: '王氏牛场', x: 1273, y: 423},
                {name: '村落边路口', x: 1091, y: 359},
                {name: '明陵湾', x: 520, y: 344},
                {name: '困难寺', x: 993, y: 156}
            ],
            '君子堂': [
                {name: '高司场', x: 1154, y: 166},
                {name: '巴郎堡道', x: 6, y: 160},
                {name: '白灵洞', x: 47, y: 1030},
                {name: '白石码头', x: 156, y: 379},
                {name: '海魔笼地', x: 102, y: 1426}
            ],
            '鸡鸣驿': [
                {name: '尚斥场', x: -78, y: 930},
                {name: '伊窑', x: -50, y: 734},
                {name: '木桥边路口', x: 384, y: 463},
                {name: '驿道东眺地', x: 248, y: 378},
                {name: '白塔卡岗', x: 25, y: 471}
            ],
            '燕京': [
                {name: '白化台', x: 1540, y: 1098},
                {name: '西山堆场', x: 1332, y: 1125},
                {name: '风水宝地', x: 1044, y: 1397},
                {name: '西山古墓', x: 1415, y: 1540},
                {name: '西山山脉', x: 1203, y: 1983}
            ],
            '洛阳': [
                {name: '东阳山脉', x: 1584, y: 664},
                {name: '三叉路口', x: 1374, y: 825},
                {name: '虎庄阁', x: 1442, y: 1153},
                {name: '奉先寺', x: 1813, y: 1302},
                {name: '万佛窟', x: 1299, y: 1446}
            ],
            '烟雨庄': [
                {name: '盐场南武场', x: 293, y: 1364},
                {name: '盐桥南桥', x: -44, y: 1789},
                {name: '拉塞庄园', x: 212, y: 761},
                {name: '飞虹桥', x: 253, y: 604},
                {name: '君宅家', x: -1, y: 628}
            ]
        };
        this.currentDate = this.getCurrentDate();
        this.init();
    }
    
    getCurrentDate() {
        const now = new Date();
        return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    }
    
    init() {
        this.loadTodayBosses();
        this.loadHistory();
        this.bindEvents();
    }
    
    bindEvents() {
        const form = document.getElementById('bossForm');
        const sceneSelect = document.getElementById('scene');
        const locationSelect = document.getElementById('location');
        
        // 监听场景选择变化
        sceneSelect.addEventListener('change', (e) => {
            this.updateLocationOptions(e.target.value);
        });
        
        // 监听地点选择变化
        locationSelect.addEventListener('change', (e) => {
            this.updateCoordinates(e.target.value);
        });
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addBoss();
        });
    }
    
    updateLocationOptions(scene) {
        const locationSelect = document.getElementById('location');
        locationSelect.innerHTML = '<option value="">请选择地点</option>';
        
        if (scene && this.predefinedLocations[scene]) {
            this.predefinedLocations[scene].forEach(location => {
                const option = document.createElement('option');
                option.value = `${location.name}|${location.x}|${location.y}`;
                option.textContent = location.name;
                locationSelect.appendChild(option);
            });
        }
    }
    
    updateCoordinates(selectedValue) {
        if (selectedValue) {
            const parts = selectedValue.split('|');
            if (parts.length === 3) {
                const [, x, y] = parts;
                document.getElementById('coordinates').value = `X:${x} Y:${y}`;
            }
        } else {
            document.getElementById('coordinates').value = '';
        }
    }
    
    addBoss() {
        const scene = document.getElementById('scene').value;
        const location = document.getElementById('location').value;
        const coordinates = document.getElementById('coordinates').value;
        const type = document.getElementById('type').value;
        const status = document.getElementById('status').value;
        
        if (!scene || !location || !coordinates || !type) {
            alert('请填写所有必填项！');
            return;
        }
        
        const boss = {
            id: Date.now(),
            scene,
            location,
            coordinates,
            type,
            status,
            timestamp: new Date().toISOString()
        };
        
        // 获取当前日期的 Boss 列表
        let todayBosses = this.getTodayBosses();
        todayBosses.push(boss);
        
        // 保存到本地存储
        localStorage.setItem(`bosses_${this.currentDate}`, JSON.stringify(todayBosses));
        
        // 更新界面
        this.updateBossList(todayBosses);
        
        // 重置表单
        document.getElementById('bossForm').reset();
        
        console.log('Boss added:', boss);
    }
    
    getTodayBosses() {
        const stored = localStorage.getItem(`bosses_${this.currentDate}`);
        return stored ? JSON.parse(stored) : [];
    }
    
    loadTodayBosses() {
        const bosses = this.getTodayBosses();
        this.updateBossList(bosses);
    }
    
    updateBossList(bosses) {
        const bossList = document.getElementById('bossList');
        
        if (bosses.length === 0) {
            bossList.innerHTML = '<p>暂无今日 Boss 记录</p>';
            return;
        }
        
        bossList.innerHTML = bosses.map(boss => `
            <div class="boss-item ${boss.status === '活着' ? 'alive' : 'dead'}">
                <div class="boss-info">${boss.scene} - ${boss.location}</div>
                <div class="boss-location">坐标: ${boss.coordinates}</div>
                <div class="boss-meta">
                    <span class="boss-type type-${boss.type.toLowerCase()}">${boss.type}</span>
                    <span class="boss-status status-${boss.status === '活着' ? 'alive' : 'dead'}">${boss.status}</span>
                    <span class="timestamp">${new Date(boss.timestamp).toLocaleTimeString()}</span>
                    ${boss.status === '活着' ? `<button class="kill-btn" onclick="tracker.markAsDead(${boss.id})">标记为死亡</button>` : ''}
                </div>
            </div>
        `).join('');
    }
    
    markAsDead(bossId) {
        let todayBosses = this.getTodayBosses();
        const bossIndex = todayBosses.findIndex(boss => boss.id == bossId);
        
        if (bossIndex !== -1) {
            todayBosses[bossIndex].status = '已死';
            todayBosses[bossIndex].timestamp = new Date().toISOString();
            
            // 保存到本地存储
            localStorage.setItem(`bosses_${this.currentDate}`, JSON.stringify(todayBosses));
            
            // 更新界面
            this.loadTodayBosses();
        }
    }
    
    loadHistory() {
        const historyList = document.getElementById('historyList');
        const keys = Object.keys(localStorage).filter(key => key.startsWith('bosses_'));
        
        if (keys.length === 0) {
            historyList.innerHTML = '<p>暂无历史记录</p>';
            return;
        }
        
        // 按日期排序
        keys.sort((a, b) => b.localeCompare(a));
        
        const historyItems = keys.map(key => {
            const date = key.replace('bosses_', '');
            const bosses = JSON.parse(localStorage.getItem(key));
            return `
                <div class="history-date" onclick="tracker.showHistoryDetail('${date}')">
                    ${date} (${bosses.length} 条记录)
                </div>
            `;
        }).join('');
        
        historyList.innerHTML = historyItems;
    }
    
    showHistoryDetail(date) {
        const bosses = JSON.parse(localStorage.getItem(`bosses_${date}`)) || [];
        let detailHtml = `
            <h3>${date} 的 Boss 记录</h3>
            <div id="historyDetailList">
        `;
        
        if (bosses.length === 0) {
            detailHtml += '<p>暂无记录</p>';
        } else {
            detailHtml += bosses.map(boss => `
                <div class="boss-item ${boss.status === '活着' ? 'alive' : 'dead'}">
                    <div class="boss-info">${boss.scene} - ${boss.location}</div>
                    <div class="boss-location">坐标: ${boss.coordinates}</div>
                    <div class="boss-meta">
                        <span class="boss-type type-${boss.type.toLowerCase()}">${boss.type}</span>
                        <span class="boss-status status-${boss.status === '活着' ? 'alive' : 'dead'}">${boss.status}</span>
                        <span class="timestamp">${new Date(boss.timestamp).toLocaleString()}</span>
                    </div>
                </div>
            `).join('');
        }
        
        detailHtml += '</div>';
        
        // 创建弹窗显示详情
        const modal = document.createElement('div');
        modal.style.position = 'fixed';
        modal.style.top = '0';
        modal.style.left = '0';
        modal.style.width = '100%';
        modal.style.height = '100%';
        modal.style.backgroundColor = 'rgba(0,0,0,0.5)';
        modal.style.display = 'flex';
        modal.style.justifyContent = 'center';
        modal.style.alignItems = 'center';
        modal.style.zIndex = '1000';
        
        const modalContent = document.createElement('div');
        modalContent.style.backgroundColor = 'white';
        modalContent.style.padding = '20px';
        modalContent.style.borderRadius = '8px';
        modalContent.style.maxWidth = '600px';
        modalContent.style.maxHeight = '80vh';
        modalContent.style.overflowY = 'auto';
        modalContent.innerHTML = detailHtml + `<br><button onclick="this.closest('[style]').closest('[style]').remove()">关闭</button>`;
        
        modal.appendChild(modalContent);
        document.body.appendChild(modal);
    }
}

// 初始化应用
let tracker;
document.addEventListener('DOMContentLoaded', () => {
    tracker = new BossTracker();
});