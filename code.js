const gridContainer = document.getElementById("gridContainer");
const colorButton = document.getElementById("color-button");
const congratulationButton = document.getElementById("congratulationButton");
const congratulationMessage = document.getElementById("congratulationMessage");

// 這是八月份的日期，0 代表空白
const dates = [
    0, 0, 0, 0, 0, 1, 2,
    3, 4, 5, 6, 7, 8, 9,
    10, 11, 12, 13, 14, 15, 16,
    17, 18, 19, 20, 21, 22, 23,
    24, 25, 26, 27, 28, 29, 30,
    31, 0, 0, 0, 0, 0, 0
];

// 函數：生成隨機 RGB 顏色
function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

function createCalendarBlocks() {
    gridContainer.innerHTML = ''; // 清空現有方塊
    
    // 星期幾的標籤陣列
    const dayLabels = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

    for (let i = 0; i < dates.length; i++) {
        const block = document.createElement("div");
        block.className = "block";

        // 在小螢幕時，新增星期幾標籤
        const dayLabel = document.createElement("span");
        dayLabel.className = "mobile-day-label";
        // 根據索引 i 判斷是星期幾
        dayLabel.textContent = dayLabels[i % 7]; 
        block.appendChild(dayLabel);
        
        // 如果日期不為 0，則顯示文字
        if (dates[i] !== 0) {
            const dateText = document.createElement("h2");
            dateText.textContent = dates[i];
            block.appendChild(dateText);
        }

        // 設定隨機背景顏色
        block.style.backgroundColor = getRandomColor();
        
        gridContainer.appendChild(block);
    }
}

// 首次載入頁面時生成方塊
createCalendarBlocks();

// 為按鈕添加點擊事件監聽器
colorButton.addEventListener('click', createCalendarBlocks);

congratulationButton.addEventListener('click', function() {
    congratulationMessage.classList.remove('hidden');
});