(function (global) {
    'use strict';

    const I18N = {
        zh: {
            panelTitle: '坐标轴设置',

            directionGroup: '图表方向',
            directionVertical: '竖向',
            directionHorizontal: '横向',
            directionTip: '切换柱形朝向',

            globalFontGroup: '坐标轴字体',

            frameGroup: '绘图区边框',
            frameShow: '显示',
            frameColor: '颜色',
            frameWidth: '线宽',
            frameDash: '虚线',

            refLineGroup: '参考线',
            refLineTip: '空格或逗号分隔，如5 11',
            refLineColor: '颜色',
            refLineWidth: '线宽',
            refLineDash: '虚线',

            xAxis: 'X轴',
            yAxis: 'Y轴',
            typeNumeric: '数字轴',
            typeCategory: '标签轴',

            titleLabel: '轴标题',
            titleShow: '显示',
            titleContent: '内容',
            fontSize: '字号',
            bold: '加粗',
            italic: '斜体',

            domainGroup: '轴范围',
            domainAuto: '自动',
            domainMin: '最小',
            domainMax: '最大',
            domainPad: '外扩(%)',

            scaleGroup: '刻度类型',
            scaleLinear: '线性',
            scaleLog: '对数',
            scaleLogTip: '对数轴不能有0或负数，也不能与"轴截断"同时使用',
            logBase: '底数',
            logBaseTip: '常用2/e/10',

            breakGroup: '轴截断',
            breakEnable: '启用',
            breakFrom: '断开下限值',
            breakTo: '断开上限值',
            breakTip: '落在两个值之间的数据会被视觉压缩，轴线上显示断口标记',

            tickGroup: '刻度线',
            tickShow: '显示',
            tickDir: '朝向',
            tickDirOut: '向外',
            tickDirIn: '向内',
            tickDirBoth: '双向',
            tickLength: '长度',
            tickWidth: '宽度',

            tickValueGroup: '刻度值',
            tickValueShow: '显示',
            tickFontGroup: '刻度字体',
            tickRotate: '旋转(°)',
            tickValueAuto: '自动',
            tickValueCustom: '自定义',
            tickValueCustomTip: '逗号分隔，如0,5,10,15',
            tickLabelPosLabel: '位置',
            tickLabelPosOutside: '轴外',
            tickLabelPosInside: '轴内',

            gridGroup: '网格线',
            gridShow: '显示',
            gridColor: '颜色',
            gridDash: '虚线',

            lineGroup: '轴线',
            lineShow: '显示',
            lineWidth: '线宽',
            lineColor: '颜色',
            arrowLabel: '箭头',
            arrowNone: '不显示',
            arrowEnd: '仅终点',
            arrowStart: '仅起点',
            arrowBoth: '双向',
            arrowSize: '箭头大小',

            crossGroup: '轴线位置',
            crossMode: '位置模式',
            crossAuto: '自动（按轴的最小值放置）',
            crossZero: '零点',
            crossMin: '轴最小值',
            crossMax: '轴最大值',
            crossCustom: '自定义',
            crossValue: '数值',
            crossTip: '决定另一条轴（主轴线）绘制的像素位置',

            trackGroup: '轨道',
            cbAddTrack: '添加轨道',
            cbType: '轨道类型',
            cbTypeColor: '分组色带',
            cbDel: '删除',
            cbFold: '收起',
            cbUnfold: '展开',
            cbColumn: '上色列',
            cbWidth: '宽度(px)',
            cbMerge: '同组相连',
            cbDistance: '距刻度(px)',
            cbExtend: '向外扩展(px)',
            cbPalette: '独立色板',
            cbShowLabel: '显示分组文字',
            cbNone: '尚未添加轨道',
            cbTip: '位置以刻度对面一侧为正向，距离可为负数（穿过轴到刻度一侧）；每条轨道独立配色'
        },
        en: {
            panelTitle: 'Axis Settings',

            directionGroup: 'Chart Direction',
            directionVertical: 'Vertical',
            directionHorizontal: 'Horizontal',
            directionTip: 'Switch bar orientation',

            globalFontGroup: 'Axis Font',

            frameGroup: 'Plot Frame',
            frameShow: 'Show',
            frameColor: 'Color',
            frameWidth: 'Width',
            frameDash: 'Dash',

            refLineGroup: 'Reference Lines',
            refLineTip: 'Space or comma separated, e.g. 5 11',
            refLineColor: 'Color',
            refLineWidth: 'Width',
            refLineDash: 'Dash',

            xAxis: 'X Axis',
            yAxis: 'Y Axis',
            typeNumeric: 'Numeric',
            typeCategory: 'Category',

            titleLabel: 'Axis Title',
            titleShow: 'Show',
            titleContent: 'Text',
            fontSize: 'Size',
            bold: 'Bold',
            italic: 'Italic',

            domainGroup: 'Axis Range',
            domainAuto: 'Auto',
            domainMin: 'Min',
            domainMax: 'Max',
            domainPad: 'Pad (%)',

            scaleGroup: 'Scale Type',
            scaleLinear: 'Linear',
            scaleLog: 'Log',
            scaleLogTip: 'Log axis cannot contain 0 or negative values, and cannot be combined with "Axis Break"',
            logBase: 'Base',
            logBaseTip: 'Common: 2 / e / 10',

            breakGroup: 'Axis Break',
            breakEnable: 'Enable',
            breakFrom: 'Break from',
            breakTo: 'Break to',
            breakTip: 'Data between the two values will be visually compressed; a break mark will be drawn on the axis',

            tickGroup: 'Tick Marks',
            tickShow: 'Show',
            tickDir: 'Direction',
            tickDirOut: 'Out',
            tickDirIn: 'In',
            tickDirBoth: 'Both',
            tickLength: 'Length',
            tickWidth: 'Width',

            tickValueGroup: 'Tick Values',
            tickValueShow: 'Show',
            tickValueAuto: 'Auto',
            tickValueCustom: 'Custom',
            tickValueCustomTip: 'Comma-separated, e.g. 0,5,10,15',
            tickFontGroup: 'Tick Font',
            tickRotate: 'Rotate (°)',
            tickLabelPosLabel: 'Position',
            tickLabelPosOutside: 'Outside',
            tickLabelPosInside: 'Inside',

            gridGroup: 'Grid Lines',
            gridShow: 'Show',
            gridColor: 'Color',
            gridDash: 'Dash',

            lineGroup: 'Axis Line',
            lineShow: 'Show',
            lineWidth: 'Width',
            lineColor: 'Color',
            arrowLabel: 'Arrow',
            arrowNone: 'None',
            arrowEnd: 'End only',
            arrowStart: 'Start only',
            arrowBoth: 'Both',
            arrowSize: 'Arrow size',

            crossGroup: 'Axis Position',
            crossMode: 'Mode',
            crossAuto: 'Auto (at axis minimum)',
            crossZero: 'Zero',
            crossMin: 'Axis minimum',
            crossMax: 'Axis maximum',
            crossCustom: 'Custom',
            crossValue: 'Value',
            crossTip: 'Determines the pixel position where the other axis (main axis) is drawn',

            trackGroup: 'Tracks',
            cbAddTrack: 'Add track',
            cbType: 'Track type',
            cbTypeColor: 'Group color band',
            cbDel: 'Delete',
            cbFold: 'Collapse',
            cbUnfold: 'Expand',
            cbColumn: 'Color-by column',
            cbWidth: 'Width(px)',
            cbMerge: 'Merge same group',
            cbDistance: 'From ticks (px)',
            cbExtend: 'Extend outward (px)',
            cbPalette: 'Own palette',
            cbShowLabel: 'Show group labels',
            cbNone: 'No track added yet',
            cbTip: 'Positive distance = side opposite the ticks; negative crosses the axis to the tick side. Each track has its own palette.'
        }
    };

    function getLang() {
        return window.location.pathname.includes('/en/') ? 'en' : 'zh';
    }
    function L() {
        return I18N[getLang()] || I18N.zh;
    }
    function escapeHtml(s) {
        return String(s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;')
            .replace(/>/g, '&gt;').replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    // 独立色板预设：每条轨道可自选一套，互不影响
    const COLOR_PALETTES = {
        tableau10: ['#4e79a7', '#f28e2b', '#e15759', '#76b7b2', '#59a14f',
            '#edc949', '#af7aa1', '#ff9da7', '#9c755f', '#bab0ac'],
        set1: ['#e41a1c', '#377eb8', '#4daf4a', '#984ea3', '#ff7f00',
            '#ffff33', '#a65628', '#f781bf', '#999999'],
        dark2: ['#1b9e77', '#d95f02', '#7570b3', '#e7298a', '#66a61e',
            '#e6ab02', '#a6761d', '#666666'],
        paired: ['#a6cee3', '#1f78b4', '#b2df8a', '#33a02c', '#fb9a99',
            '#e31a1c', '#fdbf6f', '#ff7f00', '#cab2d6', '#6a3d9a'],
        pastel1: ['#fbb4ae', '#b3cde3', '#ccebc5', '#decbe4', '#fed9a6',
            '#ffffcc', '#e5d8bd', '#fddaec'],
        muted: ['#4878d0', '#ee854a', '#6acc64', '#d65f5f', '#956cb4',
            '#8c613c', '#dc7ec0', '#797979']
    };
    function paletteNames() { return Object.keys(COLOR_PALETTES); }
    function paletteColors(name) { return COLOR_PALETTES[name] || COLOR_PALETTES.tableau10; }

    // 单条轨道配置（轨道式：用户可添加多条，每条独立控制）
    function colorBlockDefault() {
        return {
            id: '',              // 唯一 id
            type: 'colorstrip',  // 轨道类型，预留其他轨道
            column: '',          // 上色依据列（单列）
            width: 12,           // 色条宽度（法向厚度）
            merge: false,        // 同组相连(true)/断开(false)
            distance: 0,         // 距刻度距离：正=刻度对面一侧，负=穿过轴到刻度侧
            extend: 0,           // 向外扩展：沿类别轴向两侧拉长的像素
            palette: 'tableau10',// 独立色板名
            showLabel: false,
            labelFontSize: 11,
            collapsed: false     // 轨道卡片是否收起
        };
    }

    // 供工具调用：仅当该轴还没有轨道时，注入一条默认色条（用于分类柱状图默认开启）
    // 返回是否新建了轨道
    function ensureDefaultStrip(axisState, key, options) {
        if (!axisState || !axisState[key]) return false;
        const cfg = axisState[key];
        if (!Array.isArray(cfg.colorBlocks)) cfg.colorBlocks = [];
        if (cfg.colorBlocks.length) return false;
        const strip = Object.assign(colorBlockDefault(), options || {});
        strip.type = 'colorstrip';
        cfg.colorBlocks.push(strip);
        return true;
    }

    function singleAxisDefault() {
        return {
            fontFamily: 'Times New Roman',
            titleShow: true,
            titleContent: '',
            titleFontSize: 16,
            titleBold: true,
            titleItalic: false,
            domainAuto: true,
            domainMin: 0,
            domainMax: 100,
            domainPad: 0,
            scaleType: 'linear',
            logBase: 10,
            breakEnable: false,
            breakFrom: 0,
            breakTo: 0,
            tickShow: true,
            tickDir: 'out',
            tickLength: 6,
            tickWidth: 1,
            tickValueShow: true,
            tickValueAuto: true,
            tickValueCustom: '',
            tickLabelPos: 'outside',
            tickFontSize: 16,
            tickBold: true,
            tickItalic: false,
            tickRotate: 0,
            gridShow: false,
            gridColor: '#e5e7eb',
            gridDash: '3 3',
            lineShow: true,
            lineWidth: 1,
            lineColor: '#000000',
            arrow: 'none',
            arrowSize: 9,
            crossMode: 'auto',
            crossValue: 0,
            refLines: '',
            refLineColor: '#e15759',
            refLineWidth: 1.5,
            refLineDash: false,
            // 类别轴专用：轨道列表（色条等）
            colorBlocks: [],          // 每条是一个 colorBlockDefault()，逐条控制
            candidateColumns: [],     // 可选列（外部注入）
            colorData: {}             // 列 -> {值映射}，外部注入：{col:{valueOfLabel,labelToColor}}
        };
    }

    function frameDefault() {
        
        return { show: false, color: '#000000', width: 1, dash: false };
    }

    function defaultState() {
        return {
            x: singleAxisDefault(),
            y: singleAxisDefault(),
            frame: frameDefault()
        };
    }

    function injectStyle() {
        if (document.getElementById('plot-axis-style')) return;
        const s = document.createElement('style');
        s.id = 'plot-axis-style';
        s.textContent = `
.axis-block {
    margin: 0 0 14px 0;
    padding: 14px 16px;
    background: #fbfcfe;
    border: 1px solid var(--border, #dbe4ee);
    border-radius: 6px;
}
.axis-block:last-child { margin-bottom: 0; }
.axis-direction-block {
    background: #fbfcfe;
    border-color: var(--border, #dbe4ee);
}
.axis-block-title {
    font-size: 14px;
    font-weight: 700;
    color: var(--primary, #1f4068);
    margin: 0 0 10px 0;
    padding: 0 0 6px 0;
    border-bottom: 2px solid #1f4068;
    display: flex;
    align-items: center;
    gap: 6px;
}
.axis-block-title > span:first-of-type { flex: 1; }
.axis-block-title .axis-type-hint {
    font-size: 12px;
    font-weight: 400;
    color: #8da3b8;
    background: #eef4fb;
    padding: 2px 8px;
    border-radius: 10px;
}
.axis-subsection {
    font-size: 14px;
    font-weight: 700;
    color: var(--primary, #1f4068);
    margin: 14px 0 8px 0;
    padding: 0;
    border-bottom: none;
}
.axis-subsection:first-child { margin-top: 0; }

.axis-block .font-row,
.axis-block .font-row > label,
.axis-block .font-row > .font-label,
.axis-block .font-row > label.mini-check,
.axis-block .font-row > label.axis-direction-radio,
.axis-block .axis-tip {
    font-size: 14px;
    line-height: 1.35;
}
.axis-block .font-row { align-items: center; }
.axis-block .font-row > label.mini-check,
.axis-block .font-row > label.axis-direction-radio {
    display: inline-flex;
    align-items: center;
    min-height: 21px;
}
.axis-block .font-row > label.mini-check > input[type="checkbox"],
.axis-block .font-row > label.mini-check > input[type="radio"],
.axis-block .font-row > label.axis-direction-radio > input[type="radio"] {
    margin: 0;
    flex: none;
    align-self: center;
    position: relative;
    top: 0;
}
.axis-tip {
    font-size: 14px;
    color: var(--text-muted, #4a6784);
    line-height: 1.35;
}
.axis-direction-radio {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-right: 16px;
    cursor: pointer;
    font-size: 14px;
    line-height: 1.35;
    color: var(--text-muted, #4a6784);
}
/* 轨道卡片：统一 select 与 number 控件宽度，保证色板与向外扩展等样式一致 */
.ax-cb-item .ax-cb-ctl {
    width: 84px;
    box-sizing: border-box;
    height: 25px;
    padding: 2px 4px;
    font-size: 13px;
    line-height: 1.3;
}
.ax-cb-item .ax-cb-head { cursor: pointer; }
.ax-cb-item .ax-cb-track-title { font-size: 13px; }
`;
        document.head.appendChild(s);
    }

    function directionPanelHTML(t, currentDir) {
        return `
        <div class="axis-block axis-direction-block">
            <div class="axis-block-title">
                <span>${t.directionGroup}</span>
            </div>
            <div class="font-row">
                <label class="axis-direction-radio">
                    <input type="radio" name="axisDirection" value="vertical"
                           ${currentDir === 'vertical' ? 'checked' : ''}>
                    ${t.directionVertical}
                </label>
                <label class="axis-direction-radio">
                    <input type="radio" name="axisDirection" value="horizontal"
                           ${currentDir === 'horizontal' ? 'checked' : ''}>
                    ${t.directionHorizontal}
                </label>
                <span class="axis-tip" style="margin-left:10px;">${t.directionTip}</span>
            </div>
        </div>
        `;
    }

    function globalFontPanelHTML(t, st) {
        const fs = st.x.tickFontSize;
        const fb = st.x.tickBold;
        const fi = st.x.tickItalic;
        const tfs = st.x.titleFontSize;
        const tb = st.x.titleBold;
        const ti = st.x.titleItalic;

        return `
        <div class="axis-block">
            <div class="axis-block-title">
                <span>${t.globalFontGroup}</span>
            </div>
            <div class="font-row">
                <span class="font-label">${t.tickFontGroup}</span>
                <input type="number" class="ax-global-tick-fs" value="${fs}" min="6" max="36" style="width:60px;">
                <label class="mini-check"><input type="checkbox" class="ax-global-tick-b" ${fb ? 'checked' : ''}> ${t.bold}</label>
                <label class="mini-check"><input type="checkbox" class="ax-global-tick-i" ${fi ? 'checked' : ''}> ${t.italic}</label>
            </div>
            <div class="font-row">
                <span class="font-label">${t.titleLabel}</span>
                <input type="number" class="ax-global-title-fs" value="${tfs}" min="6" max="48" style="width:60px;">
                <label class="mini-check"><input type="checkbox" class="ax-global-title-b" ${tb ? 'checked' : ''}> ${t.bold}</label>
                <label class="mini-check"><input type="checkbox" class="ax-global-title-i" ${ti ? 'checked' : ''}> ${t.italic}</label>
            </div>
        </div>
        `;
    }

    function framePanelHTML(t, frameCfg) {
        const f = Object.assign(frameDefault(), frameCfg || {});
        return `
        <div class="axis-block">
            <div class="axis-block-title"><span>${t.frameGroup}</span></div>
            <div class="font-row">
                <label class="mini-check"><input type="checkbox" class="ax-frame-show" ${f.show ? 'checked' : ''}> ${t.frameShow}</label>
                <label>${t.frameColor}
                    <input type="color" class="ax-frame-color" value="${f.color}">
                </label>
                <label>${t.frameWidth}
                    <input type="number" class="ax-frame-width" value="${f.width}" min="0" max="10" step="0.5" style="width:60px;">
                </label>
                <label class="mini-check"><input type="checkbox" class="ax-frame-dash" ${f.dash ? 'checked' : ''}> ${t.frameDash}</label>
            </div>
        </div>
        `;
    }

    const PAGE_PRESETS = {

        '015': { cross: false },

        '016': { log: false, break: false, cross: false },

        '017': { log: false, break: false, cross: false, dir: false },

        '018': { log: false, break: false, cross: false },

        '019': { log: false, break: false, cross: false },

        '023': { log: false, break: false, cross: false },

        '024': { log: false, cross: false, dir: false },

        '028': { log: false, cross: false, dir: false },

        '029': { log: false, break: false, cross: false }
    };

    const FEATURE_BASE = { refLines: true, log: true, break: true, cross: true, grid: true };

    function pageId() {

        const m = /(?:^|\/)(\d{3})\.html$/.exec(window.location.pathname || '');
        return m ? m[1] : '';
    }

    function preset() {
        return PAGE_PRESETS[pageId()] || null;
    }

    function normalizeFeatures(feat) {
        const base = Object.assign({}, FEATURE_BASE);
        const p = preset();
        if (p) {
            Object.keys(p).forEach(function (k) {
                if (k !== 'dir') base[k] = p[k];
            });
        }
        return Object.assign(base, feat || {});
    }

    function axisPanelHTML(key, cfg, t, axisType, features) {
        const isX = (key === 'x');
        const isNumeric = (axisType === 'numeric');
        const feat = normalizeFeatures(features);

        let html = `<div class="axis-block">`;

        html += `
            <div class="axis-block-title">
                <span>${isX ? t.xAxis : t.yAxis}</span>
                <span class="axis-type-hint">${isNumeric ? t.typeNumeric : t.typeCategory}</span>
            </div>
        `;

        html += `
            <div class="axis-subsection">${t.titleLabel}</div>
            <div class="font-row">
                <label class="mini-check"><input type="checkbox" class="ax-${key}-title-show" ${cfg.titleShow ? 'checked' : ''}> ${t.titleShow}</label>
                <input type="text" class="ax-${key}-title" value="${escapeHtml(cfg.titleContent)}" style="flex:1;min-width:140px;">
            </div>
        `;

        if (isNumeric) {
            html += `
                <div class="axis-subsection">${t.domainGroup}</div>
                <div class="font-row">
                    <label class="mini-check"><input type="checkbox" class="ax-${key}-domain-auto" ${cfg.domainAuto ? 'checked' : ''}> ${t.domainAuto}</label>
                    <label>${t.domainMin}
                        <input type="number" class="ax-${key}-domain-min" value="${cfg.domainMin}" style="width:80px;">
                    </label>
                    <label>${t.domainMax}
                        <input type="number" class="ax-${key}-domain-max" value="${cfg.domainMax}" style="width:80px;">
                    </label>
                    <label>${t.domainPad}
                        <input type="number" class="ax-${key}-domain-pad" value="${cfg.domainPad}" min="0" max="100" step="1" style="width:60px;">
                    </label>
                </div>
            `;

            if (feat.refLines) {
                html += `
                <div class="axis-subsection">${t.refLineGroup}</div>
                <div class="font-row">
                    <input type="text" class="ax-${key}-reflines" value="${escapeHtml(cfg.refLines || '')}" placeholder="${t.refLineTip}" style="flex:1;min-width:150px;">
                    <label>${t.refLineColor}
                        <input type="color" class="ax-${key}-refline-color" value="${cfg.refLineColor || '#e15759'}">
                    </label>
                    <label>${t.refLineWidth}
                        <input type="number" class="ax-${key}-refline-width" value="${cfg.refLineWidth || 1.5}" min="0.5" max="10" step="0.5" style="width:60px;">
                    </label>
                    <label class="mini-check"><input type="checkbox" class="ax-${key}-refline-dash" ${cfg.refLineDash ? 'checked' : ''}> ${t.refLineDash}</label>
                </div>
                `;
            }

            if (feat.log) {
                html += `
                <div class="axis-subsection">${t.scaleGroup}</div>
                <div class="font-row">
                    <select class="ax-${key}-scale-type">
                        <option value="linear" ${cfg.scaleType === 'linear' ? 'selected' : ''}>${t.scaleLinear}</option>
                        <option value="log" ${cfg.scaleType === 'log' ? 'selected' : ''}>${t.scaleLog}</option>
                    </select>
                    <label class="ax-${key}-logbase-wrap" style="display:${cfg.scaleType === 'log' ? '' : 'none'}">
                        ${t.logBase}
                        <input type="number" class="ax-${key}-log-base" value="${cfg.logBase || 10}" min="0.0001" step="0.1" style="width:70px;">
                        <span class="axis-tip" style="margin-left:8px;">${t.logBaseTip}</span>
                    </label>
                </div>
                `;
            }

            if (feat.break) {
                html += `
                <div class="axis-subsection">${t.breakGroup}</div>
                <div class="font-row">
                    <label class="mini-check"><input type="checkbox" class="ax-${key}-break-en" ${cfg.breakEnable ? 'checked' : ''}> ${t.breakEnable}</label>
                    <label>${t.breakFrom}
                        <input type="number" class="ax-${key}-break-from" value="${cfg.breakFrom}" style="width:80px;">
                    </label>
                    <label>${t.breakTo}
                        <input type="number" class="ax-${key}-break-to" value="${cfg.breakTo}" style="width:80px;">
                    </label>
                </div>
                <div class="info-box" style="margin-top:8px;">${t.breakTip}</div>
                `;
            }
        }

        if (!isNumeric) {
            const cands = cfg.candidateColumns || [];
            const colOpts = function (sel, withEmpty) {
                let s = withEmpty ? `<option value="" ${!sel ? 'selected' : ''}>—</option>` : '';
                // 候选列 + 当前已选列（即便候选注入滞后，也保证选中值可见）
                const all = cands.slice();
                if (sel && all.indexOf(sel) < 0) all.push(sel);
                s += all.map(function (c) {
                    return `<option value="${escapeHtml(c)}" ${c === sel ? 'selected' : ''}>${escapeHtml(c)}</option>`;
                }).join('');
                return s;
            };
            const palOpts = function (sel) {
                return paletteNames().map(function (p) {
                    return `<option value="${p}" ${p === sel ? 'selected' : ''}>${p}</option>`;
                }).join('');
            };
            // 色板色块预览：直接用 paletteColors 渲染，保证与实际绘制完全一致
            const palSwatches = function (name) {
                return paletteColors(name).slice(0, 10).map(function (c) {
                    return `<i class="ax-cb-sw" style="display:inline-block;width:15px;height:12px;background:${c};border:1px solid rgba(0,0,0,.12);border-radius:2px;" title="${c}"></i>`;
                }).join('');
            };
            const strips = cfg.colorBlocks || [];
            const stripRows = strips.map(function (b, i) {
                const bb = Object.assign(colorBlockDefault(), b || {});
                const collapsed = !!bb.collapsed;
                return `
                <div class="ax-cb-item" data-cb-idx="${i}" style="border:1px solid var(--border,#dbe4ee);border-radius:5px;margin-bottom:8px;overflow:hidden;">
                    <div class="font-row ax-cb-head" style="justify-content:space-between;background:var(--panel-alt,#f6f9fc);padding:5px 8px;">
                        <button type="button" class="ax-cb-fold ax-${key}-cb-fold" data-cb-idx="${i}"
                                title="${collapsed ? t.cbUnfold : t.cbFold}"
                                style="border:none;background:transparent;cursor:pointer;padding:0 6px 0 0;font-size:13px;line-height:1;color:var(--text,#223648);">
                            ${collapsed ? '▶' : '▼'}
                        </button>
                        <span class="ax-cb-track-title" style="flex:1;font-weight:600;">${t.cbType} · ${t.cbTypeColor} #${i + 1}</span>
                        <button type="button" class="btn btn-outline ax-${key}-cb-del" data-cb-idx="${i}" style="padding:2px 8px;">${t.cbDel}</button>
                    </div>
                    <div class="ax-cb-body" data-cb-idx="${i}" style="padding:8px;${collapsed ? 'display:none;' : ''}">
                        <div class="font-row">
                            <label>${t.cbColumn}
                                <select class="ax-cb-ctl ax-${key}-cb-col" data-cb-idx="${i}">${colOpts(bb.column, true)}</select>
                            </label>
                            <label>${t.cbPalette}
                                <select class="ax-cb-ctl ax-${key}-cb-palette" data-cb-idx="${i}">${palOpts(bb.palette)}</select>
                            </label>
                        </div>
                        <div class="font-row">
                            <span class="ax-cb-pal-preview" data-cb-idx="${i}" style="display:inline-flex;gap:2px;vertical-align:middle;">${palSwatches(bb.palette)}</span>
                        </div>
                        <div class="font-row">
                            <label>${t.cbWidth}<input type="number" class="ax-cb-ctl ax-${key}-cb-width" data-cb-idx="${i}" value="${bb.width}" min="4" max="60" step="1"></label>
                            <label>${t.cbDistance}<input type="number" class="ax-cb-ctl ax-${key}-cb-distance" data-cb-idx="${i}" value="${bb.distance}" min="-300" max="300" step="1"></label>
                            <label>${t.cbExtend}<input type="number" class="ax-cb-ctl ax-${key}-cb-extend" data-cb-idx="${i}" value="${bb.extend}" min="0" max="100" step="1"></label>
                        </div>
                        <div class="font-row">
                            <label class="mini-check"><input type="checkbox" class="ax-${key}-cb-merge" data-cb-idx="${i}" ${bb.merge ? 'checked' : ''}> ${t.cbMerge}</label>
                            <label class="mini-check"><input type="checkbox" class="ax-${key}-cb-label" data-cb-idx="${i}" ${bb.showLabel ? 'checked' : ''}> ${t.cbShowLabel}</label>
                        </div>
                    </div>
                </div>`;
            }).join('');

            html += `
            <div class="axis-subsection">${t.trackGroup}</div>
            <div class="ax-${key}-cb-list">${stripRows || `<div class="axis-tip">${t.cbNone}</div>`}</div>
            <div class="font-row" style="margin-top:6px;align-items:center;">
                <label style="display:inline-flex;align-items:center;gap:5px;">${t.cbType}
                    <select class="ax-cb-ctl ax-${key}-cb-add-type" style="width:110px;">
                        <option value="colorstrip">${t.cbTypeColor}</option>
                    </select>
                </label>
                <button type="button" class="btn ax-${key}-cb-add" style="padding:5px 12px;">${t.cbAddTrack}</button>
            </div>
            <div class="info-box" style="margin-top:6px;">${t.cbTip}</div>
            `;
        }

        html += `
            <div class="axis-subsection">${t.tickGroup}</div>
            <div class="font-row">
                <label class="mini-check"><input type="checkbox" class="ax-${key}-tick-show" ${cfg.tickShow ? 'checked' : ''}> ${t.tickShow}</label>
                <label>${t.tickDir}
                    <select class="ax-${key}-tick-dir">
                        <option value="out" ${cfg.tickDir === 'out' ? 'selected' : ''}>${t.tickDirOut}</option>
                        <option value="in" ${cfg.tickDir === 'in' ? 'selected' : ''}>${t.tickDirIn}</option>
                        <option value="both" ${cfg.tickDir === 'both' ? 'selected' : ''}>${t.tickDirBoth}</option>
                    </select>
                </label>
                <label>${t.tickLength}
                    <input type="number" class="ax-${key}-tick-len" value="${cfg.tickLength}" min="0" max="30" style="width:60px;">
                </label>
                <label>${t.tickWidth}
                    <input type="number" class="ax-${key}-tick-w" value="${cfg.tickWidth}" min="0" max="6" step="0.5" style="width:60px;">
                </label>
            </div>
        `;

        html += `
            <div class="axis-subsection">${t.tickValueGroup}</div>
            <div class="font-row">
                <label class="mini-check"><input type="checkbox" class="ax-${key}-tickvalue-show" ${cfg.tickValueShow ? 'checked' : ''}> ${t.tickValueShow}</label>
                <label>${t.tickLabelPosLabel}
                    <select class="ax-${key}-ticklabel-pos">
                        <option value="outside" ${cfg.tickLabelPos !== 'inside' ? 'selected' : ''}>${t.tickLabelPosOutside}</option>
                        <option value="inside" ${cfg.tickLabelPos === 'inside' ? 'selected' : ''}>${t.tickLabelPosInside}</option>
                    </select>
                </label>
        `;
        if (isNumeric) {
            html += `
                <label class="mini-check"><input type="checkbox" class="ax-${key}-tickvalue-auto" ${cfg.tickValueAuto ? 'checked' : ''}> ${t.tickValueAuto}</label>
                <input type="text" class="ax-${key}-tickvalue-custom" value="${escapeHtml(cfg.tickValueCustom)}" placeholder="${t.tickValueCustomTip}" style="flex:1;min-width:150px;">
            `;
        }
        html += `</div>`;

        html += `
            <div class="font-row">
                <span class="font-label">${t.tickFontGroup}</span>
                <label>${t.tickRotate}
                    <input type="number" class="ax-${key}-tick-rot" value="${cfg.tickRotate}" min="-90" max="90" style="width:60px;">
                </label>
            </div>
        `;

        if (feat.grid) {
            html += `
            <div class="axis-subsection">${t.gridGroup}</div>
            <div class="font-row">
                <label class="mini-check"><input type="checkbox" class="ax-${key}-grid-show" ${cfg.gridShow ? 'checked' : ''}> ${t.gridShow}</label>
                <label>${t.gridColor}
                    <input type="color" class="ax-${key}-grid-color" value="${cfg.gridColor}">
                </label>
                <label>${t.gridDash}
                    <input type="text" class="ax-${key}-grid-dash" value="${escapeHtml(cfg.gridDash)}" style="width:80px;">
                </label>
            </div>
            `;
        }

        html += `
            <div class="axis-subsection">${t.lineGroup}</div>
            <div class="font-row">
                <label class="mini-check"><input type="checkbox" class="ax-${key}-line-show" ${cfg.lineShow ? 'checked' : ''}> ${t.lineShow}</label>
                <label>${t.lineWidth}
                    <input type="number" class="ax-${key}-line-w" value="${cfg.lineWidth}" min="0" max="6" step="0.5" style="width:60px;">
                </label>
                <label>${t.lineColor}
                    <input type="color" class="ax-${key}-line-color" value="${cfg.lineColor}">
                </label>
            </div>
            <div class="font-row">
                <label>${t.arrowLabel}
                    <select class="ax-${key}-arrow">
                        <option value="none" ${(!cfg.arrow || cfg.arrow === 'none') ? 'selected' : ''}>${t.arrowNone}</option>
                        <option value="end" ${cfg.arrow === 'end' ? 'selected' : ''}>${t.arrowEnd}</option>
                        <option value="start" ${cfg.arrow === 'start' ? 'selected' : ''}>${t.arrowStart}</option>
                        <option value="both" ${cfg.arrow === 'both' ? 'selected' : ''}>${t.arrowBoth}</option>
                    </select>
                </label>
                <label>${t.arrowSize}
                    <input type="number" class="ax-${key}-arrow-size" value="${cfg.arrowSize != null ? cfg.arrowSize : 9}" min="3" max="40" step="1" style="width:60px;">
                </label>
            </div>
        `;

        if (feat.cross) {
            html += `
            <div class="axis-subsection">${t.crossGroup}</div>
            <div class="font-row">
                <label>${t.crossMode}
                    <select class="ax-${key}-cross-mode">
                        <option value="auto" ${cfg.crossMode === 'auto' ? 'selected' : ''}>${t.crossAuto}</option>
                        <option value="zero" ${cfg.crossMode === 'zero' ? 'selected' : ''}>${t.crossZero}</option>
                        <option value="min" ${cfg.crossMode === 'min' ? 'selected' : ''}>${t.crossMin}</option>
                        <option value="max" ${cfg.crossMode === 'max' ? 'selected' : ''}>${t.crossMax}</option>
                        <option value="custom" ${cfg.crossMode === 'custom' ? 'selected' : ''}>${t.crossCustom}</option>
                    </select>
                </label>
                <label>${t.crossValue}
                    <input type="number" class="ax-${key}-cross-value" value="${cfg.crossValue}" style="width:80px;">
                </label>
            </div>
            <div class="info-box" style="margin-top:8px;">${t.crossTip}</div>
            `;
        }

        html += `</div>`;
        return html;
    }

    function readFromDOM(container, st) {
        const val = (g, id) => { const el = g(id); return el ? el.value : undefined; };
        const chk = (g, id) => { const el = g(id); return el ? el.checked : undefined; };
        const num = (g, id, fb) => {
            const el = g(id);
            if (!el) return undefined;
            const v = parseFloat(el.value);
            return isFinite(v) ? v : fb;
        };
        const setIf = (cfg, key, v) => { if (v !== undefined) cfg[key] = v; };

        ['x', 'y'].forEach(key => {
            const cfg = st[key];
            const g = id => container.querySelector(`.ax-${key}-${id}`);

            setIf(cfg, 'titleShow', chk(g, 'title-show'));
            setIf(cfg, 'titleContent', val(g, 'title'));
            setIf(cfg, 'titleFontSize', num(g, 'title-fs', 16));
            setIf(cfg, 'titleBold', chk(g, 'title-b'));
            setIf(cfg, 'titleItalic', chk(g, 'title-i'));

            setIf(cfg, 'domainAuto', chk(g, 'domain-auto'));
            setIf(cfg, 'domainMin', num(g, 'domain-min', 0));
            setIf(cfg, 'domainMax', num(g, 'domain-max', 100));
            const pad = num(g, 'domain-pad', 0);
            if (pad !== undefined) cfg.domainPad = Math.max(0, pad);

            setIf(cfg, 'refLines', val(g, 'reflines'));
            setIf(cfg, 'refLineColor', val(g, 'refline-color'));
            const rlw = num(g, 'refline-width', 1.5);
            if (rlw !== undefined) cfg.refLineWidth = Math.max(0.5, rlw);
            setIf(cfg, 'refLineDash', chk(g, 'refline-dash'));

            setIf(cfg, 'scaleType', val(g, 'scale-type'));
            const lb = num(g, 'log-base', 10);
            if (lb !== undefined) cfg.logBase = (lb > 0 ? lb : 10);

            setIf(cfg, 'breakEnable', chk(g, 'break-en'));
            setIf(cfg, 'breakFrom', num(g, 'break-from', 0));
            setIf(cfg, 'breakTo', num(g, 'break-to', 0));

            setIf(cfg, 'tickShow', chk(g, 'tick-show'));
            setIf(cfg, 'tickDir', val(g, 'tick-dir'));
            const tl = num(g, 'tick-len', 6);
            if (tl !== undefined) cfg.tickLength = Math.max(0, tl);
            const tw = num(g, 'tick-w', 1);
            if (tw !== undefined) cfg.tickWidth = Math.max(0, tw);

            setIf(cfg, 'tickValueShow', chk(g, 'tickvalue-show'));
            setIf(cfg, 'tickValueAuto', chk(g, 'tickvalue-auto'));
            setIf(cfg, 'tickValueCustom', val(g, 'tickvalue-custom'));
            setIf(cfg, 'tickLabelPos', val(g, 'ticklabel-pos'));
            const tfs = num(g, 'tick-fs', 16);
            if (tfs !== undefined) cfg.tickFontSize = Math.max(6, tfs);
            setIf(cfg, 'tickBold', chk(g, 'tick-b'));
            setIf(cfg, 'tickItalic', chk(g, 'tick-i'));
            setIf(cfg, 'tickRotate', num(g, 'tick-rot', 0));

            setIf(cfg, 'gridShow', chk(g, 'grid-show'));
            setIf(cfg, 'gridColor', val(g, 'grid-color'));
            setIf(cfg, 'gridDash', val(g, 'grid-dash'));

            setIf(cfg, 'lineShow', chk(g, 'line-show'));
            const lw = num(g, 'line-w', 1);
            if (lw !== undefined) cfg.lineWidth = Math.max(0, lw);
            setIf(cfg, 'lineColor', val(g, 'line-color'));
            setIf(cfg, 'arrow', val(g, 'arrow'));
            const as = num(g, 'arrow-size', 9);
            if (as !== undefined) cfg.arrowSize = Math.max(3, as);

            setIf(cfg, 'crossMode', val(g, 'cross-mode'));
            setIf(cfg, 'crossValue', num(g, 'cross-value', 0));

            // 轨道式色条列表：按 data-cb-idx 逐条读回
            const items = container.querySelectorAll(`.ax-${key}-cb-list .ax-cb-item`);
            if (items.length) {
                const strips = [];
                items.forEach(function (item) {
                    const idx = Number(item.getAttribute('data-cb-idx'));
                    const prev = cfg.colorBlocks && cfg.colorBlocks[idx] ? cfg.colorBlocks[idx] : {};
                    const strip = Object.assign(colorBlockDefault(), prev);
                    const pick = suffix => item.querySelector(`.ax-${key}-cb-${suffix}`);
                    const colEl = pick('col');
                    strip.column = colEl ? colEl.value : (strip.column || '');
                    const palEl = pick('palette');
                    if (palEl) strip.palette = palEl.value || 'tableau10';
                    const wEl = pick('width');
                    if (wEl) { const w = parseFloat(wEl.value); strip.width = isFinite(w) ? Math.max(4, w) : 12; }
                    const dEl = pick('distance');
                    if (dEl) { const d = parseFloat(dEl.value); strip.distance = isFinite(d) ? d : 0; }
                    const eEl = pick('extend');
                    if (eEl) { const e = parseFloat(eEl.value); strip.extend = isFinite(e) ? Math.max(0, e) : 0; }
                    const mergeEl = pick('merge');
                    if (mergeEl) strip.merge = !!mergeEl.checked;
                    const labelEl = pick('label');
                    if (labelEl) strip.showLabel = !!labelEl.checked;
                    const foldEl = item.querySelector(`.ax-${key}-cb-fold`);
                    const bodyEl = item.querySelector(`.ax-cb-body`);
                    strip.collapsed = foldEl
                        ? (foldEl.textContent.trim() === '▶')
                        : (bodyEl ? (bodyEl.style.display === 'none') : !!prev.collapsed);
                    strip.type = 'colorstrip';
                    strips.push(strip);
                });
                cfg.colorBlocks = strips;
            } else if (g('cb-add')) {
                // 列表为空但控件存在（用户删光了）
                cfg.colorBlocks = [];
            }
        });

        if (!st.frame) st.frame = frameDefault();
        const fShow = container.querySelector('.ax-frame-show');
        const fColor = container.querySelector('.ax-frame-color');
        const fWidth = container.querySelector('.ax-frame-width');
        const fDash = container.querySelector('.ax-frame-dash');
        if (fShow) st.frame.show = fShow.checked;
        if (fColor) st.frame.color = fColor.value;
        if (fWidth) {
            const v = parseFloat(fWidth.value);
            if (isFinite(v)) st.frame.width = Math.max(0, v);
        }
        if (fDash) st.frame.dash = fDash.checked;
    }

    function getAxisTypesForDirection(direction) {
        if (direction === 'horizontal') return { x: 'numeric', y: 'category' };
        return { x: 'category', y: 'numeric' };
    }

    function render(containerOrId, opts) {
        opts = opts || {};
        const container = typeof containerOrId === 'string'
            ? document.getElementById(containerOrId)
            : containerOrId;
        if (!container) return;

        injectStyle();

        const t = L();
        const st = opts.state || defaultState();
        if (!st.x) st.x = singleAxisDefault();
        if (!st.y) st.y = singleAxisDefault();
        if (!st.frame) st.frame = frameDefault();

        let currentDirection = opts.direction || 'vertical';
        const presetCfg = preset() || {};
        const showDirection = (opts.showDirection !== undefined)
            ? opts.showDirection !== false
            : presetCfg.dir !== false;
        const useGlobalFont = opts.showGlobalFont !== false;
        const panelTitle = opts.title || t.panelTitle;
        const features = normalizeFeatures(opts.features);

        function build() {
            const axisTypes = opts.axisTypes || getAxisTypesForDirection(currentDirection);
            container.className = 'param-panel';
            container.innerHTML = `
                <div class="param-panel-title">${panelTitle}</div>
                ${showDirection ? directionPanelHTML(t, currentDirection) : ''}
                ${useGlobalFont ? globalFontPanelHTML(t, st) : ''}
                ${framePanelHTML(t, st.frame)}
                ${axisPanelHTML('x', st.x, t, axisTypes.x, features)}
                ${axisPanelHTML('y', st.y, t, axisTypes.y, features)}
            `;

            container.querySelectorAll('input[name="axisDirection"]').forEach(r => {
                r.addEventListener('change', () => {
                    const newDir = container.querySelector('input[name="axisDirection"]:checked').value;
                    if (newDir === currentDirection) return;
                    readFromDOM(container, st);
                    ['refLines', 'refLineColor', 'refLineWidth', 'refLineDash', 'colorBlocks', 'candidateColumns', 'colorData'].forEach(k => {
                        const tmp = st.x[k];
                        st.x[k] = st.y[k];
                        st.y[k] = tmp;
                    });
                    currentDirection = newDir;
                    if (opts.onDirectionChange) opts.onDirectionChange(newDir);
                    build();
                });
            });

            ['x', 'y'].forEach(key => {
                const sel = container.querySelector(`.ax-${key}-scale-type`);
                const wrap = container.querySelector(`.ax-${key}-logbase-wrap`);
                if (sel && wrap) {
                    const update = () => { wrap.style.display = (sel.value === 'log') ? '' : 'none'; };
                    sel.addEventListener('change', update);
                    update();
                }

                // 轨道式色条：添加 / 删除
                const addBtn = container.querySelector(`.ax-${key}-cb-add`);
                if (addBtn) {
                    addBtn.addEventListener('click', () => {
                        readFromDOM(container, st);
                        if (!Array.isArray(st[key].colorBlocks)) st[key].colorBlocks = [];
                        const typeSel = container.querySelector(`.ax-${key}-cb-add-type`);
                        const newType = (typeSel && typeSel.value) || 'colorstrip';
                        const strip = colorBlockDefault();
                        strip.type = newType;
                        // 默认上色列取候选列第一个，避免新轨道上色列为空
                        const cands = st[key].candidateColumns || [];
                        if (newType === 'colorstrip' && cands.length) strip.column = cands[0];
                        st[key].colorBlocks.push(strip);
                        build();
                        if (opts.onChange) opts.onChange();
                    });
                }
                container.querySelectorAll(`.ax-${key}-cb-del`).forEach(btn => {
                    btn.addEventListener('click', () => {
                        readFromDOM(container, st);
                        const idx = Number(btn.getAttribute('data-cb-idx'));
                        if (Array.isArray(st[key].colorBlocks)) st[key].colorBlocks.splice(idx, 1);
                        build();
                        if (opts.onChange) opts.onChange();
                    });
                });
                // 色板下拉变化 → 实时刷新色块预览（保证所见即所得）
                container.querySelectorAll(`.ax-${key}-cb-palette`).forEach(sel => {
                    sel.addEventListener('change', () => {
                        const idx = sel.getAttribute('data-cb-idx');
                        const pv = container.querySelector(`.ax-${key}-cb-list .ax-cb-pal-preview[data-cb-idx="${idx}"]`);
                        if (!pv) return;
                        pv.innerHTML = paletteNames().length
                            ? paletteColors(sel.value).slice(0, 10).map(function (c) {
                                return `<i class="ax-cb-sw" style="display:inline-block;width:15px;height:12px;background:${c};border:1px solid rgba(0,0,0,.12);border-radius:2px;" title="${c}"></i>`;
                            }).join('')
                            : '';
                        // 同步到 state
                        const strips = st[key].colorBlocks || [];
                        if (strips[Number(idx)]) strips[Number(idx)].palette = sel.value;
                    });
                });
                container.querySelectorAll(`.ax-${key}-cb-fold`).forEach(btn => {
                    btn.addEventListener('click', () => {
                        const idx = Number(btn.getAttribute('data-cb-idx'));
                        const item = btn.closest('.ax-cb-item');
                        const body = item ? item.querySelector('.ax-cb-body') : null;
                        if (!body) return;
                        const willCollapse = (body.style.display !== 'none');
                        body.style.display = willCollapse ? 'none' : '';
                        btn.textContent = willCollapse ? '▶' : '▼';
                        btn.title = willCollapse ? t.cbUnfold : t.cbFold;
                        // 同步到 state 并保持一致（折叠只影响面板显隐，不触发重绘）
                        const strips = st[key].colorBlocks || [];
                        if (strips[idx]) strips[idx].collapsed = willCollapse;
                    });
                });
            });

            if (useGlobalFont) bindGlobalFont();
        }

        function bindGlobalFont() {
            const g = sel => container.querySelector(sel);

            function syncFontInputs() {
                ['x', 'y'].forEach(k => {
                    const cfg = st[k];
                    const setVal = (sel, v) => {
                        const el = container.querySelector('.ax-' + k + '-' + sel);
                        if (!el) return;
                        if (el.type === 'checkbox') el.checked = !!v;
                        else el.value = v;
                    };
                    setVal('tick-fs', cfg.tickFontSize);
                    setVal('tick-b', cfg.tickBold);
                    setVal('tick-i', cfg.tickItalic);
                    setVal('title-fs', cfg.titleFontSize);
                    setVal('title-b', cfg.titleBold);
                    setVal('title-i', cfg.titleItalic);
                });
            }

            function readGlobalFont() {
                const fs = parseFloat((g('.ax-global-tick-fs') || {}).value);
                const fb = !!(g('.ax-global-tick-b') || {}).checked;
                const fi = !!(g('.ax-global-tick-i') || {}).checked;
                const tfs = parseFloat((g('.ax-global-title-fs') || {}).value);
                const tb = !!(g('.ax-global-title-b') || {}).checked;
                const ti = !!(g('.ax-global-title-i') || {}).checked;

                ['x', 'y'].forEach(k => {
                    if (isFinite(fs)) st[k].tickFontSize = Math.max(6, fs);
                    st[k].tickBold = fb;
                    st[k].tickItalic = fi;
                    if (isFinite(tfs)) st[k].titleFontSize = Math.max(6, tfs);
                    st[k].titleBold = tb;
                    st[k].titleItalic = ti;
                });

                syncFontInputs();
                if (opts.onGlobalFontChange) opts.onGlobalFontChange();
                if (opts.onChange) opts.onChange();
            }

            container.querySelectorAll('.ax-global-tick-fs, .ax-global-title-fs').forEach(el => {
                el.addEventListener('input', readGlobalFont);
                el.addEventListener('change', readGlobalFont);
            });
            container.querySelectorAll('.ax-global-tick-b, .ax-global-tick-i, .ax-global-title-b, .ax-global-title-i').forEach(el => {
                el.addEventListener('change', readGlobalFont);
            });
        }

        build();

        if (!container._plotAxisBinding) {
            const binding = container._plotAxisBinding = { state: st, opts: opts };
            let raf = null;
            const onChange = () => {
                if (raf) return;
                raf = requestAnimationFrame(() => {
                    raf = null;
                    readFromDOM(container, binding.state);
                    binding.opts.onChange && binding.opts.onChange();
                });
            };
            container.addEventListener('change', onChange);
            container.addEventListener('input', onChange);
        } else {
            container._plotAxisBinding.state = st;
            container._plotAxisBinding.opts = opts;
        }
    }

    function renderFor(app, opts) {
        opts = opts || {};
        if (!app || !app.state) return null;

        const container = opts.container
            ? (typeof opts.container === 'string' ? app.$(opts.container) : opts.container)
            : app.$('axisPanelContainer');
        if (!container) return null;

        const state = opts.state || app.state.axis;
        if (!state) return null;

        const redraw = opts.redraw || function () {
            if (app.state.currentSvg) app.drawChart();
        };

        function syncFontInputs() {
            ['x', 'y'].forEach(function (k) {
                const cfg = state[k];
                if (!cfg) return;
                const q = function (sel) { return container.querySelector('.ax-' + k + '-' + sel); };
                const setVal = function (el, v) {
                    if (!el) return;
                    if (el.type === 'checkbox') el.checked = !!v;
                    else el.value = v;
                };
                setVal(q('tick-fs'), cfg.tickFontSize);
                setVal(q('tick-b'), cfg.tickBold);
                setVal(q('tick-i'), cfg.tickItalic);
                setVal(q('title-fs'), cfg.titleFontSize);
                setVal(q('title-b'), cfg.titleBold);
                setVal(q('title-i'), cfg.titleItalic);
            });
        }

        const direction = opts.direction
            || app.state.barDirection
            || 'vertical';

        const axisTypes = (typeof opts.axisTypes === 'function')
            ? opts.axisTypes(direction)
            : opts.axisTypes;

        render(container, {
            state: state,
            direction: direction,
            title: opts.title,
            showDirection: opts.showDirection,
            showGlobalFont: opts.showGlobalFont,
            axisTypes: axisTypes,
            features: opts.features,
            onGlobalFontChange: function () {
                syncFontInputs();
                if (opts.onGlobalFontChange) opts.onGlobalFontChange(app);
                else redraw();
            },
            onChange: function () {
                if (opts.onChange) opts.onChange(app);
                else redraw();
            },
            onDirectionChange: function (newDir) {
                app.state.barDirection = newDir;
                if (opts.syncTitles) opts.syncTitles(app);

                redraw();
            }
        });

        ['x', 'y'].forEach(function (k) {
            const input = container.querySelector('.ax-' + k + '-title');
            if (input) {
                input.addEventListener('input', function () {
                    if (state[k]) state[k].titleEdited = true;
                });
            }
        });

        return container;
    }

    function applyAxis(axisG, cfg, orientation, breakPos) {
        if (!axisG || !cfg) return;

        const domain = axisG.select('.domain');
        domain
            .style('display', cfg.lineShow ? null : 'none')
            .attr('stroke', cfg.lineColor)
            .attr('stroke-width', cfg.lineWidth);

        const pathD = domain.attr('d');
        if (pathD) {
            const horiz = (orientation === 'bottom' || orientation === 'top');
            if (horiz) {
                const m = pathD.match(/^M\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*(?:V\s*(-?[\d.]+)\s*)?H\s*(-?[\d.]+)/);
                if (m && m[3] !== undefined) {
                    domain.attr('d', `M${m[1]},${m[3]}H${m[4]}`);
                }
            } else {
                const m = pathD.match(/^M\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*H\s*(-?[\d.]+)\s*(?:V\s*(-?[\d.]+))?/);
                if (m && m[4] !== undefined) {
                    domain.attr('d', `M${m[3]},${m[2]}V${m[4]}`);
                }
            }
        }

        axisG.selectAll('.tick').each(function () {
            const t = d3.select(this);
            const textEl = t.select('text');
            if (textEl.empty() || !textEl.text().trim()) {
                t.style('display', 'none');
            }
        });

        const len = cfg.tickLength;
        const horiz = (orientation === 'bottom' || orientation === 'top');
        const outwardSign = horiz
            ? (orientation === 'bottom' ? 1 : -1)
            : (orientation === 'right' ? 1 : -1);

        let v1 = 0, v2 = 0;
        if (cfg.tickDir === 'out') {
            v1 = 0; v2 = outwardSign * len;
        } else if (cfg.tickDir === 'in') {
            v1 = 0; v2 = -outwardSign * len;
        } else {
            v1 = -outwardSign * len; v2 = outwardSign * len;
        }

        axisG.selectAll('.tick line')
            .style('display', cfg.tickShow ? null : 'none')
            .attr('stroke', cfg.lineColor)
            .attr('stroke-width', cfg.tickWidth);

        if (horiz) {
            axisG.selectAll('.tick line').attr('y1', v1).attr('y2', v2);
        } else {
            axisG.selectAll('.tick line').attr('x1', v1).attr('x2', v2);
        }

        axisG.selectAll('.tick text')
            .style('display', cfg.tickValueShow ? null : 'none')
            .style('font-size', cfg.tickFontSize + 'px')
            .style('font-weight', cfg.tickBold ? 'bold' : 'normal')
            .style('font-style', cfg.tickItalic ? 'italic' : 'normal')
            .style('font-family', cfg.fontFamily || null);

        if (cfg.tickColor) {
            axisG.selectAll('.tick text').attr('fill', cfg.tickColor);
        }

        const labelPos = cfg.tickLabelPos || 'outside';
        const tickLen = cfg.tickShow ? cfg.tickLength : 0;

        if (horiz) {
            const outY = outwardSign > 0 ? (tickLen + 6) : -(tickLen + 6);
            const inY = outwardSign > 0 ? -(tickLen + 6) : (tickLen + 6);
            const outDy = outwardSign > 0 ? '0.71em' : '0em';
            axisG.selectAll('.tick text')
                .attr('y', labelPos === 'inside' ? inY : outY)
                .attr('dy', labelPos === 'inside' ? '0.35em' : outDy)
                .attr('text-anchor', 'middle');
        } else {
            const outX = outwardSign * (tickLen + 6);
            const inX = -outwardSign * (tickLen + 6);
            axisG.selectAll('.tick text')
                .attr('x', labelPos === 'inside' ? inX : outX)
                .attr('dy', '0.35em')
                .attr('text-anchor', (labelPos === 'inside')
                    ? (outwardSign > 0 ? 'end' : 'start')
                    : (outwardSign > 0 ? 'start' : 'end'));
        }

        if (cfg.tickRotate) {
            axisG.selectAll('.tick text').attr('transform', `rotate(${cfg.tickRotate})`);
        } else {
            axisG.selectAll('.tick text').attr('transform', null);
        }

        axisG.selectAll('.axis-break-mark').remove();
        if (cfg.breakEnable && isFinite(breakPos)) {
            const s = 5, d = 4;
            const strokeW = Math.max(1.5, cfg.lineWidth);
            if (horiz) {
                axisG.append('line').attr('class', 'axis-break-mark')
                    .attr('x1', breakPos - d).attr('y1', s)
                    .attr('x2', breakPos).attr('y2', -s)
                    .attr('stroke', cfg.lineColor).attr('stroke-width', strokeW).attr('stroke-linecap', 'round');
                axisG.append('line').attr('class', 'axis-break-mark')
                    .attr('x1', breakPos).attr('y1', s)
                    .attr('x2', breakPos + d).attr('y2', -s)
                    .attr('stroke', cfg.lineColor).attr('stroke-width', strokeW).attr('stroke-linecap', 'round');
            } else {
                axisG.append('line').attr('class', 'axis-break-mark')
                    .attr('x1', -s).attr('y1', breakPos - d)
                    .attr('x2', s).attr('y2', breakPos)
                    .attr('stroke', cfg.lineColor).attr('stroke-width', strokeW).attr('stroke-linecap', 'round');
                axisG.append('line').attr('class', 'axis-break-mark')
                    .attr('x1', -s).attr('y1', breakPos)
                    .attr('x2', s).attr('y2', breakPos + d)
                    .attr('stroke', cfg.lineColor).attr('stroke-width', strokeW).attr('stroke-linecap', 'round');
            }
        }

        drawAxisArrow(axisG, cfg, orientation);
    }

    function arrowHeadPath(tipX, tipY, ux, uy, size) {
        const bx = tipX - ux * size;
        const by = tipY - uy * size;
        const half = size * 0.4;
        const px = -uy * half;
        const py = ux * half;
        return 'M' + tipX + ',' + tipY +
            'L' + (bx + px) + ',' + (by + py) +
            'L' + (bx - px) + ',' + (by - py) + 'Z';
    }

    function drawAxisArrow(axisG, cfg, orientation) {
        axisG.selectAll('.axis-arrow').remove();
        const mode = cfg.arrow || 'none';
        if (mode === 'none' || !cfg.lineShow) return;

        const node = axisG.select('.domain').node();
        if (!node || typeof node.getTotalLength !== 'function') return;

        let total = 0;
        try { total = node.getTotalLength(); } catch (e) { return; }
        if (!isFinite(total) || total <= 1) return;

        const size = Math.max(3, cfg.arrowSize != null ? cfg.arrowSize : 9);
        const p0 = node.getPointAtLength(0);
        const p1 = node.getPointAtLength(total);

        const horiz2 = (orientation === 'bottom' || orientation === 'top');
        let endPt, startPt, endAngle, startAngle;

        if (horiz2) {
            const rightIsP1 = p1.x >= p0.x;
            endPt = rightIsP1 ? p1 : p0;
            startPt = rightIsP1 ? p0 : p1;
            endAngle = 0;
            startAngle = Math.PI;
        } else {
            const topIsP1 = p1.y <= p0.y;
            endPt = topIsP1 ? p1 : p0;
            startPt = topIsP1 ? p0 : p1;
            endAngle = -Math.PI / 2;
            startAngle = Math.PI / 2;
        }

        function head(x, y, angle) {
            axisG.append('path')
                .attr('class', 'axis-arrow')
                .attr('d', arrowHeadPath(x, y, Math.cos(angle), Math.sin(angle), size))
                .attr('fill', cfg.lineColor)
                .attr('stroke', 'none');
        }

        if (mode === 'end' || mode === 'both') head(endPt.x, endPt.y, endAngle);
        if (mode === 'start' || mode === 'both') head(startPt.x, startPt.y, startAngle);
    }

    function resolveDomain(cfg, dataExtent) {
        if (!dataExtent || dataExtent.length < 2) return [0, 1];
        let [lo, hi] = dataExtent;
        if (!isFinite(lo) || !isFinite(hi)) return [0, 1];
        if (cfg.domainAuto) {
            if (lo === hi) {
                const pad = Math.abs(lo) * 0.1 || 1;
                return [lo - pad, hi + pad];
            }
            const pad = (hi - lo) * (cfg.domainPad / 100);
            return [lo - pad, hi + pad];
        }
        return [cfg.domainMin, cfg.domainMax];
    }

    function applyBreak(scale, cfg) {
        if (!cfg || !cfg.breakEnable) return scale;
        if (!isFinite(cfg.breakFrom) || !isFinite(cfg.breakTo)) return scale;
        if (cfg.breakTo <= cfg.breakFrom) return scale;
        const domain = scale.domain();
        if (!Array.isArray(domain) || domain.length !== 2) return scale;
        const [dMin, dMax] = domain;
        if (!isFinite(dMin) || !isFinite(dMax)) return scale;
        if (cfg.breakFrom <= dMin || cfg.breakTo >= dMax) return scale;
        const range = scale.range();
        const [r0, r1] = range;
        const dataBelow = cfg.breakFrom - dMin;
        const dataAbove = dMax - cfg.breakTo;
        const totalData = dataBelow + dataAbove;
        if (totalData <= 0) return scale;
        const totalPx = Math.abs(r1 - r0);
        const gapPx = 14;
        const availPx = totalPx - gapPx;
        if (availPx <= 0) return scale;
        const belowPx = (dataBelow / totalData) * availPx;
        const abovePx = (dataAbove / totalData) * availPx;
        const sign = r1 > r0 ? 1 : -1;
        return d3.scaleLinear()
            .domain([dMin, cfg.breakFrom, cfg.breakTo, dMax])
            .range([
                r0,
                r0 + sign * belowPx,
                r0 + sign * (belowPx + gapPx),
                r0 + sign * (belowPx + gapPx + abovePx)
            ]);
    }

    function getBreakPosition(scale, cfg) {
        if (!cfg || !cfg.breakEnable) return NaN;
        const domain = scale.domain();
        if (!Array.isArray(domain) || domain.length !== 4) return NaN;
        const range = scale.range();
        if (!Array.isArray(range) || range.length !== 4) return NaN;
        return (range[1] + range[2]) / 2;
    }

    function resolveTicks(cfg, scale) {
        if (cfg.tickValueAuto) return null;
        const raw = String(cfg.tickValueCustom || '').trim();
        if (!raw) return null;
        const arr = raw.split(/[,，;\s]+/).map(s => parseFloat(s)).filter(v => isFinite(v));
        return arr.length ? arr : null;
    }

    function resolveCrossValue(cfg, domain) {
        const [lo, hi] = domain;
        switch (cfg.crossMode) {
            case 'zero':   return 0;
            case 'min':    return lo;
            case 'max':    return hi;
            case 'custom': return cfg.crossValue;
            case 'auto':
            default:       return lo;
        }
    }

    function drawGrid(g, scale, cfg, plotRect, axis, tickValues) {
        if (!cfg.gridShow) return;
        const ticks = tickValues || (scale.ticks ? scale.ticks() : scale.domain());
        const grid = g.append('g').attr('class', `grid grid-${axis}`);
        const { x, y, w, h } = plotRect;

        if (axis === 'x') {
            grid.selectAll('line').data(ticks).enter().append('line')
                .attr('x1', d => scale(d) + (scale.bandwidth ? scale.bandwidth() / 2 : 0))
                .attr('x2', d => scale(d) + (scale.bandwidth ? scale.bandwidth() / 2 : 0))
                .attr('y1', y).attr('y2', y + h)
                .attr('stroke', cfg.gridColor).attr('stroke-dasharray', cfg.gridDash).attr('stroke-width', 0.6);
        } else {
            grid.selectAll('line').data(ticks).enter().append('line')
                .attr('x1', x).attr('x2', x + w)
                .attr('y1', d => scale(d)).attr('y2', d => scale(d))
                .attr('stroke', cfg.gridColor).attr('stroke-dasharray', cfg.gridDash).attr('stroke-width', 0.6);
        }
    }

    function drawFrameAndRefLines(svg, opts) {
        opts = opts || {};
        const axisCfg = opts.axisCfg || {};
        const plotX = opts.plotX, plotY = opts.plotY;
        const plotW = opts.plotW, plotH = opts.plotH;

        const f = axisCfg.frame;
        if (f && f.show) {
            
            
            
            const fw = f.width || 1;
            svg.append('rect')
                .attr('class', 'axis-frame')
                .attr('x', plotX + 0.5).attr('y', plotY + 0.5)
                .attr('width', plotW).attr('height', plotH)
                .attr('fill', 'none')
                .attr('stroke', f.color || '#000000')
                .attr('stroke-width', fw)
                .attr('stroke-dasharray', f.dash ? '5 3' : null)
                .attr('pointer-events', 'none');
        }

        ['x', 'y'].forEach(key => {
            const axCfg = axisCfg[key];
            if (!axCfg || !axCfg.refLines) return;
            const raw = String(axCfg.refLines).trim();
            if (!raw) return;
            const values = raw.split(/[,，\s]+/).map(parseFloat).filter(v => isFinite(v));
            if (!values.length) return;

            const scale = opts[key + 'Scale'];
            if (!scale) return;
            const isLog = axCfg.scaleType === 'log';

            const g = svg.append('g').attr('class', 'axis-ref-lines axis-ref-lines-' + key);
            values.forEach(v => {
                if (isLog && v <= 0) return;
                const rawPos = scale(v);
                if (!isFinite(rawPos)) return;
                const pos = opts.exact
                    ? rawPos + 0.5
                    : (Math.round(rawPos) + 0.5);
                const line = g.append('line')
                    .attr('stroke', axCfg.refLineColor || '#e15759')
                    .attr('stroke-width', axCfg.refLineWidth || 1.5)
                    .attr('stroke-dasharray', axCfg.refLineDash ? '6 4' : null)
                    .attr('pointer-events', 'none');
                if (key === 'y') {
                    line.attr('x1', plotX).attr('x2', plotX + plotW)
                        .attr('y1', pos).attr('y2', pos);
                } else {
                    line.attr('x1', pos).attr('x2', pos)
                        .attr('y1', plotY).attr('y2', plotY + plotH);
                }
            });
        });
    }

    function resolveCategoryColors(cb, categories) {
        const map = {};
        const palette = ['#4e79a7', '#f28e2b', '#e15759', '#76b7b2', '#59a14f',
            '#edc949', '#af7aa1', '#ff9da7', '#9c755f', '#bab0ab'];
        const order = [];
        categories.forEach(function (cat) {
            const label = String(cat);
            const raw = (cb.labelToColor && cb.labelToColor[label] != null)
                ? cb.labelToColor[label]
                : null;
            if (raw != null) {
                map[label] = raw;
            } else {
                let idx = order.indexOf(cb.valueOfLabel && cb.valueOfLabel[label] != null
                    ? String(cb.valueOfLabel[label]) : label);
                if (idx < 0) { idx = order.length; order.push(cb.valueOfLabel && cb.valueOfLabel[label] != null
                    ? String(cb.valueOfLabel[label]) : label); }
                map[label] = palette[idx % palette.length];
            }
        });
        return map;
    }

    function drawColorBlocks(svg, opts) {
        opts = opts || {};
        const key = opts.key || 'x';
        const strips = opts.colorBlocks;
        if (!Array.isArray(strips) || !strips.length) return;
        const cats = opts.categories || [];
        if (!cats.length) return;

        const scale = opts.scale;
        if (!scale) return;
        const axisPos = opts.axisPos;
        if (!isFinite(axisPos)) return;
        const colorData = opts.colorData || {};
        const stripGap = opts.gap != null ? opts.gap : 4; // 色条之间的间距
        const innerPad = opts.innerPad != null ? opts.innerPad : 1; // 断开时每格内缩

        const horiz = (key === 'x');
        const bandW = (scale.bandwidth ? scale.bandwidth() : 0) || 0;

        const g = svg.append('g').attr('class', 'axis-color-blocks axis-color-blocks-' + key);
        let acc = 0; // 已占用的法向厚度（沿当前侧累加）

        strips.forEach(function (rawStrip) {
            const strip = Object.assign(colorBlockDefault(), rawStrip || {});
            if (strip.type && strip.type !== 'colorstrip') return; // 预留：其他轨道类型跳过
            if (!strip.column) return; // 未选上色列则跳过该条
            const w = Math.max(4, strip.width || 12);
            const distance = strip.distance || 0;
            const sign = distance >= 0 ? 1 : -1;   // +1=刻度对面一侧，-1=穿过轴到刻度侧
            const baseDist = Math.abs(distance);    // 第一条距轴的绝对像素
            const extend = Math.max(0, strip.extend || 0);

            // 法向起始像素：正 distance 朝刻度对面（x轴向上/y轴向右），负 distance 反之
            let base;
            if (horiz) {
                base = sign > 0
                    ? (axisPos - baseDist - acc - w)   // 轴上方
                    : (axisPos + baseDist + acc);      // 轴下方（刻度侧）
            } else {
                base = sign > 0
                    ? (axisPos + baseDist + acc)       // 轴右侧
                    : (axisPos - baseDist - acc - w);  // 轴左侧（刻度侧）
            }
            acc += w + stripGap;

            // 独立色板：按该条选的 palette 分配颜色，不受外部 labelToColor 影响
            const pal = paletteColors(strip.palette);
            const cd = colorData[strip.column] || {};
            const valueOf = cd.valueOfLabel || {};
            const grpOf = function (cat) {
                return valueOf[String(cat)] != null ? String(valueOf[String(cat)]) : String(cat);
            };
            const distinct = [];
            cats.forEach(function (cat) {
                const gv = grpOf(cat);
                if (distinct.indexOf(gv) < 0) distinct.push(gv);
            });
            const colorOfGroup = function (gv) {
                return pal[distinct.indexOf(gv) % pal.length];
            };

            // 生成段：同组相连 => 相邻同值合并成一段；断开 => 每类一段
            const segs = [];
            if (strip.merge) {
                let cur = null;
                cats.forEach(function (cat) {
                    const gv = grpOf(cat);
                    if (cur && cur.gv === gv) cur.end = cat;
                    else { cur = { gv: gv, start: cat, end: cat }; segs.push(cur); }
                });
            } else {
                cats.forEach(function (cat) { segs.push({ gv: grpOf(cat), start: cat, end: cat }); });
            }

            segs.forEach(function (seg) {
                const p0 = scale(seg.start);
                const p1 = scale(seg.end);
                if (!isFinite(p0) || !isFinite(p1)) return;
                let lo = Math.min(p0, p1);
                let hi = Math.max(p0, p1) + bandW;
                if (!strip.merge) { lo += innerPad; hi -= innerPad; }
                lo -= extend; hi += extend; // 向外扩展：沿类别轴向两端拉长
                const len = Math.max(1, hi - lo);
                const fill = colorOfGroup(seg.gv);

                g.append('rect')
                    .attr('class', 'axis-color-band')
                    .attr('fill', fill)
                    .attr('stroke', 'none')
                    .attr('pointer-events', 'none')
                    .attr('x', horiz ? lo : base)
                    .attr('width', horiz ? len : w)
                    .attr('y', horiz ? base : lo)
                    .attr('height', horiz ? w : len);

                if (strip.showLabel) {
                    const mid = (lo + hi) / 2;
                    const txt = g.append('text')
                        .attr('class', 'axis-color-band-label')
                        .attr('fill', '#333')
                        .style('font-size', (strip.labelFontSize || 11) + 'px')
                        .attr('pointer-events', 'none')
                        .attr('x', horiz ? mid : (base + w / 2))
                        .attr('y', horiz ? (base + w / 2) : mid)
                        .attr('dy', '0.35em')
                        .attr('text-anchor', 'middle');
                    txt.text(strip.merge ? seg.gv : String(seg.start));
                }
            });
        });
        return g;
    }

    function applyFontFamily(target, family) {
        if (!target || !family) return;
        const sel = (target.node && typeof target.node === 'function') ? target : d3.select(target);
        sel.selectAll('text').style('font-family', family);
    }

    global.PlotAxis = {
        defaultState,
        singleAxisDefault,
        frameDefault,
        colorBlockDefault,
        ensureDefaultStrip,
        paletteNames,
        paletteColors,
        drawColorBlocks,
        resolveCategoryColors,
        getAxisTypesForDirection,
        render,
        renderFor,
        pageId,
        preset,
        applyAxis,
        applyBreak,
        getBreakPosition,
        resolveDomain,
        resolveTicks,
        resolveCrossValue,
        drawGrid,
        drawFrameAndRefLines,
        applyFontFamily,
        L
    };
})(window);