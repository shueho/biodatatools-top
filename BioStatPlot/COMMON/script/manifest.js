(function (global) {
    'use strict';

    const GROUPS = {
        core: ['core/plot-runtime', 'core/plot-canvas', 'core/plot-i18n', 'core/plot-app', 'core/plot-mini-preview'],
        coreLite: ['core/plot-runtime', 'core/plot-canvas', 'core/plot-i18n', 'core/plot-mini-preview'],
        axis: ['axis/plot-axis'],
        shapes: ['core/plot-shapes'],
        formula: ['core/plot-formula'],
        errorbar: ['renderers/errorbar-renderer'],
        stacked: ['renderers/stacked-renderer'],
        facet: ['renderers/facet-renderer'],
        plottest: ['renderers/significance-renderer'],
        bar: ['renderers/bar-renderer'],
        box: ['renderers/box-renderer'],
        line: ['renderers/line-renderer'],
        scatter: ['renderers/scatter-renderer'],
        heatmap: ['renderers/heatmap-renderer'],
        stat: ['stat/stat-common'],
        stattest: ['stat/stat-test'],
        fitting: ['stat/stat-fitting'],
        palette: ['style/plot-continuous-palette', 'style/plot-color-bar'],
        paletteOnly: ['style/plot-continuous-palette']
    };

    const ORDER = [
        'core/plot-runtime',
        'core/plot-canvas',
        'core/plot-i18n',
        'core/plot-app',
        'core/plot-mini-preview',
        'core/plot-shapes',
        'core/plot-formula',
        'axis/plot-axis',
        'style/plot-continuous-palette',
        'style/plot-color-bar',
        'stat/stat-common',
        'stat/stat-test',
        'stat/stat-fitting',
        'renderers/errorbar-renderer',
        'renderers/significance-renderer',
        'renderers/bar-renderer',
        'renderers/box-renderer',
        'renderers/line-renderer',
        'renderers/scatter-renderer',
        'renderers/heatmap-renderer',
        'renderers/stacked-renderer',
        'renderers/facet-renderer'
    ];

    const SHELL = ['core/plot-bootstrap', 'core/plot-examples', 'plot-header', 'plot-footer', 'donate-widget-left'];

    const EXAMPLES = [
        '001', '002', '003', '004', '005', '006', '007', '008', '009', '010',
        '011', '012', '013', '014', '016', '019', '020', '021', '022', '023',
        '026', '027', '029', '030', '031', '035', '036', '037', 's001', 's002'
    ];

    const PATHS = {
        'donate-widget-left': '../donate-widget-left'
    };

    const PAGES = {
        '001': ['core'],
        '002': ['shapes', 'core'],
        '003': ['core'],
        '004': ['core'],
        '005': ['errorbar', 'core'],
        '006': ['core'],
        '007': ['axis', 'errorbar', 'bar', 'core'],
        '008': ['axis', 'errorbar', 'bar', 'core'],
        '009': ['axis', 'errorbar', 'bar', 'stacked', 'core'],
        '010': ['axis', 'errorbar', 'bar', 'stacked', 'core'],
        '011': ['axis', 'stat', 'stattest', 'errorbar', 'plottest', 'bar', 'core'],
        '012': ['axis', 'stat', 'stattest', 'bar', 'box', 'plottest', 'shapes', 'core'],
        '013': ['axis', 'stat', 'stattest', 'bar', 'box', 'plottest', 'shapes', 'core'],
        '014': ['axis', 'stat', 'stattest', 'bar', 'box', 'plottest', 'shapes', 'core'],
        '015': ['axis', 'stat', 'stattest', 'bar', 'box', 'plottest', 'shapes', 'facet', 'core'],
        '016': ['formula', 'axis', 'stat', 'fitting', 'bar', 'core'],
        '017': ['shapes', 'formula', 'axis', 'stat', 'fitting', 'bar', 'scatter', 'core'],
        '018': ['shapes', 'axis', 'stat', 'bar', 'line', 'core'],
        '019': ['shapes', 'axis', 'core'],
        '020': ['shapes', 'axis', 'bar', 'core'],
        '021': ['shapes', 'axis', 'stat', 'errorbar', 'plottest', 'bar', 'core'],
        '022': ['palette', 'axis', 'stat', 'heatmap', 'core'],
        '023': ['shapes', 'axis', 'core'],
        '024': ['axis', 'core'],
        '025': ['coreLite', 'paletteOnly'],
        '026': ['core'],
        '027': ['core'],
        '028': ['axis', 'core'],
        '029': ['axis', 'errorbar', 'bar', 'core'],
        '030': ['axis', 'core'],
        '031': ['core'],
        '032': ['shapes', 'axis', 'bar', 'core'],
        '033': ['axis', 'core'],
        '034': ['shapes', 'formula', 'axis', 'core'],
        '035': ['shapes', 'axis', 'stat', 'bar', 'box', 'core'],
        '036': ['shapes', 'axis', 'bar', 'core'],
        '037': ['core'],
        's001': ['core', 'stat', 'stattest'],
        's002': ['core', 'stat', 'fitting']
    };

    const CHART_DIR = 'charts';
    const EXAMPLE_DIR = 'example';

    global.PlotManifest = {
        GROUPS: GROUPS,
        ORDER: ORDER,
        SHELL: SHELL,
        EXAMPLES: EXAMPLES,
        PATHS: PATHS,
        PAGES: PAGES,
        CHART_DIR: CHART_DIR,
        EXAMPLE_DIR: EXAMPLE_DIR
    };
})(window);
