'use strict';

// 配置常量
const COLOR_COMPLETED = '#4caf50'; // 满额绿色
const COLOR_INCOMPLETE = '#f44336'; // 缺失红色
const COLOR_LOADING = '#9e9e9e';   // 加载中/未知 灰色
const TEXT_COLOR = '#ffffff';      // 文字颜色
const BORDER_STYLE = '1px solid #333'; // 边框

// 正则：匹配“数字/数字”格式
const RE_COUNT = /^(\d+)\/(\d+)$/;

/**
 * 处理地图上的物品元素
 */
function processItems() {
    // 选择所有过滤项
    const items = document.querySelectorAll('.filter-item.filter-panel__labels-filter-item');

    items.forEach(item => {
        const countEl = item.querySelector('.filter-item__img-count');
        if (!countEl) return;

        const text = countEl.textContent.trim();
        const match = text.match(RE_COUNT);

        if (match) {
            const current = parseInt(match, 10);
            const total = parseInt(match, 10);
            let bgColor;

            // 判断收集状态
            if (current === total && total > 0) {
                bgColor = COLOR_COMPLETED; // 全收集
            } else {
                bgColor = COLOR_INCOMPLETE; // 部分收集或未收集
            }

            // 应用样式到父容器
            item.style.backgroundColor = bgColor;
            item.style.color = TEXT_COLOR;
            item.style.borderRadius = '5px';

            // 处理内部图片容器（去除干扰色）
            const imgContainer = item.querySelector('.filter-item__img');
            if (imgContainer) {
                imgContainer.style.backgroundColor = 'transparent';
                imgContainer.style.border = BORDER_STYLE;
            }

        } else {
            // 如果文本格式不符合“数字/数字”，标记为加载中/未知状态
            item.style.backgroundColor = COLOR_LOADING;
            item.style.color = TEXT_COLOR;
            item.style.borderRadius = '5px';
        }
    });
}

/**
 * 初始化与监听
 */
function init() {
    // 页面加载完成后立即执行一次
    processItems();

    // 监听 DOM 变化（例如切换地图区域或筛选项时）
    const observer = new MutationObserver(processItems);
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
}

// 页面资源加载完成后启动
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
