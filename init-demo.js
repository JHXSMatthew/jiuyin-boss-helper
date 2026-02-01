// 初始化演示数据
function initDemoData() {
    const demoBosses = [
        {
            id: 1,
            scene: "燕子坞",
            location: "后山竹林",
            coordinates: "X:123 Y:456",
            type: "精英",
            status: "活着",
            timestamp: new Date().toISOString()
        },
        {
            id: 2,
            scene: "光明顶",
            location: "大雄宝殿",
            coordinates: "X:789 Y:101",
            type: "普通",
            status: "已死",
            timestamp: new Date(Date.now() - 3600000).toISOString() // 1小时前
        }
    ];
    
    const currentDate = new Date().toISOString().split('T')[0];
    localStorage.setItem(`bosses_${currentDate}`, JSON.stringify(demoBosses));
    
    console.log('演示数据已创建');
}

// 如果需要演示数据，取消下面一行的注释
// initDemoData();