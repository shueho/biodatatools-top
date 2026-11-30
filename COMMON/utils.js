// 通用工具函数
(function() {
    // 显示提示消息（左下角浮动）
    window.showToast = function(message, duration = 2000) {
        let toast = document.querySelector('.copy-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.className = 'copy-toast';
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, duration);
    };

    // 二维数组 -> CSV 文本
    window.bdtToCSV = function(rows) {
        return rows.map(function(row) {
            return row.map(function(cell) {
                var v = (cell === null || cell === undefined) ? '' : String(cell);
                return /[",\r\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
            }).join(',');
        }).join('\n');
    };

    // 二维数组 -> TSV 文本
    window.bdtToTSV = function(rows) {
        return rows.map(function(row) {
            return row.map(function(cell) {
                var v = (cell === null || cell === undefined) ? '' : String(cell);
                return v.replace(/[\t\r\n]+/g, ' ');
            }).join('\t');
        }).join('\n');
    };

    // TSV 文本 -> CSV 文本
    window.bdtTsvToCsv = function(text) {
        return text.split('\n').map(function(line) {
            return window.bdtToCSV([line.split('\t')]);
        }).join('\n');
    };
})();