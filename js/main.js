// 九阴真经 Boss 探点记录器
class BossTracker {
    constructor() {
        this.currentDate = this.getCurrentDate();
        this.predefinedLocations = {
            '燕子坞': [
                {name: '后山竹林', x: 123, y: 456},
                {name: '水牢', x: 234, y: 567},
                {name: '燕子坞大门', x: 345, y: 678}
            ],
            '光明顶': [
                {name: '大雄宝殿', x: 789, y: 101},
                {name: '后山', x: 210, y: 321},
                {name: '光明顶广场', x: 432, y: 543}
            ],
            '武当山': [
                {name: '三清殿', x: 567, y: 678},
                {name: '太子坡', x: 789, y: 890},
                {name: '南岩宫', x: 901, y: 12}
            ],
            '峨眉山': [
                {name: '金顶', x: 234, y: 345},
                {name: '万年寺', x: 456, y: 567},
                {name: '清音阁', x: 678, y: 789}
            ],
            '少林寺': [
                {name: '大雄宝殿', x: 789, y: 890},
                {name: '塔林', x: 901, y: 12},
                {name: '少林寺山门', x: 234, y: 345}
            ],
            '华山': [
                {name: '北峰', x: 456, y: 567},
                {name: '苍龙岭', x: 678, y: 789},
                {name: '华山论剑台', x: 890, y: 12}
            ],
            '逍遥派': [
                {name: '青石桥', x: 123, y: 234},
                {name: '逍遥派大门', x: 345, y: 456},
                {name: '后山密室', x: 567, y: 678}
            ],
            '星宿海': [
                {name: '星宿海毒池', x: 789, y: 890},
                {name: '星宿海大殿', x: 12, y: 123},
                {name: '养尸地', x: 234, y: 345}
            ],
            '慕容氏': [
                {name: '还施水阁', x: 456, y: 567},
                {name: '参合庄', x: 678, y: 789},
                {name: '慕容氏后山', x: 890, y: 12}
            ],
            '明教': [
                {name: '光明顶', x: 234, y: 345},
                {name: '暗堡', x: 456, y: 567},
                {name: '明教总坛', x: 678, y: 789}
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