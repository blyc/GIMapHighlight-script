// ==UserScript==
// @name         原神提瓦特大地图 - 收集状态高亮
// @namespace    https://github.com/blyc/GIMapHighlight-script
// @version      1.0
// @description  原神提瓦特大地图收集状态高亮，全收集绿色背景高亮，部分收集红色背景，未收集灰色背景（刚全收集需要拖一下地图触发页面变动就会刷新为绿色了）
// @author       洛零一
// @copyright    2026, 洛零一 (https://github.com/blyc/GIMapHighlight-script)
// @homepageURL  https://github.com/blyc/GIMapHighlight-script
// @supportURL   https://github.com/blyc/GIMapHighlight-script/issues
// @license      MIT
// @match        https://act.mihoyo.com/ys/app/interactive-map/index.html*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const COLOR_COMPLETED = '#4caf50'; // 满额绿色
    const COLOR_INCOMPLETE = '#f44336'; // 缺失红色
    const COLOR_LOADING = '#9e9e9e'; // 加载中灰色
    const TEXT_COLOR = '#ffffff'; // 文字颜色
    const BORDER_STYLE = '1px solid #333'; // 边框

    // 正则：匹配“数字/数字”格式
    const RE_COUNT = /^(\d+)\/(\d+)$/;

    function processItems() {
        const items = document.querySelectorAll('.filter-item.filter-panel__labels-filter-item');
        items.forEach(item => {
            const countEl = item.querySelector('.filter-item__img-count');
            if (!countEl) return;

            const text = countEl.textContent.trim();
            const match = text.match(RE_COUNT);

            if (match) {
                const current = parseInt(match[1], 10);
                const total = parseInt(match[2], 10);

                // console.log(`匹配到: ${text}, 解析为 current=${current}, total=${total}`);

                let bgColor;
                if (current === total && total > 0) {
                    bgColor = COLOR_COMPLETED;
                } else {
                    bgColor = COLOR_INCOMPLETE;
                }

                // 应用样式
                item.style.backgroundColor = bgColor;
                item.style.color = TEXT_COLOR;
                item.style.borderRadius = '5px';

                // 处理内部图片容器
                const imgContainer = item.querySelector('.filter-item__img');
                if (imgContainer) {
                    imgContainer.style.backgroundColor = 'transparent';
                    imgContainer.style.border = BORDER_STYLE;
                }
            } else {
                // 正则匹配失败（非标准格式），设为灰色
                item.style.backgroundColor = COLOR_LOADING;
                item.style.color = TEXT_COLOR;
                item.style.borderRadius = '5px';
            }
        });
    }

    // 延迟执行
    setTimeout(processItems, 1000);

    // 监听变化
    const observer = new MutationObserver(processItems);
    observer.observe(document.body, { childList: true, subtree: true });
})();