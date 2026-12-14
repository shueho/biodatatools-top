(function () {
    'use strict';

    if (document.getElementById('bdt-jsonld')) return;

    var path = window.location.pathname.replace(/\/+$/, '') || '/';
    var lower = path.toLowerCase();
    var isZh = /index-ch\.html$|home-ch\.html$|\/ch\//i.test(path);
    var canonicalEl = document.querySelector('head link[rel="canonical"]');
    var pageUrl = (canonicalEl && canonicalEl.href) ? canonicalEl.href : window.location.href;
    var siteUrl = 'https://www.biodatatools.top/';
    var plotUrl = siteUrl + 'BioStatPlot/';
    var siteName = 'BioDataTools';
    var graph = [];

    var title = (document.title || '').split(' - ')[0].trim() || siteName;
    var descEl = document.querySelector('head meta[name="description"]');
    var description = descEl ? descEl.content : '';

    var isMainHome = /(^|\/)(index\.html|index-ch\.html)?$/.test(path) &&
        path.indexOf('BioStatPlot') < 0 && path.indexOf('/blog/') < 0;
    var isPlotHome = /BioStatPlot\/(home|home-ch)\.html$/i.test(path);
    var isToolPage = /\.(html?)$/i.test(path) && !isMainHome && !isPlotHome &&
        (/\/(ch|en)\//i.test(path) || /\/BioStatPlot\/(ch|en)\//i.test(path));

    if (isMainHome || isPlotHome) {
        var homeUrl = isMainHome ? siteUrl : (isZh ? plotUrl + 'home-ch.html' : plotUrl + 'home.html');
        var homeName = isMainHome ? siteName : 'BioStatPlot';
        graph.push({
            '@type': 'WebSite',
            '@id': homeUrl + '#website',
            'url': homeUrl,
            'name': homeName,
            'description': description,
            'inLanguage': isZh ? 'zh-CN' : 'en',
            'publisher': {
                '@type': 'Organization',
                'name': siteName,
                'url': siteUrl
            },
            'potentialAction': {
                '@type': 'SearchAction',
                'target': {
                    '@type': 'EntryPoint',
                    'urlTemplate': homeUrl + '?q={search_term_string}'
                },
                'query-input': 'required name=search_term_string'
            }
        });
    }

    if (isToolPage) {
        var homeLabel = isZh ? '首页' : 'Home';
        var toolsLabel = isZh ? '工具' : 'Tools';
        var moduleHome = path.indexOf('BioStatPlot') >= 0
            ? (isZh ? plotUrl + 'home-ch.html' : plotUrl + 'home.html')
            : siteUrl + (isZh ? 'index-ch.html' : 'index.html');

        graph.push({
            '@type': 'BreadcrumbList',
            '@id': pageUrl + '#breadcrumb',
            'itemListElement': [
                { '@type': 'ListItem', 'position': 1, 'name': homeLabel, 'item': siteUrl },
                { '@type': 'ListItem', 'position': 2, 'name': toolsLabel, 'item': moduleHome },
                { '@type': 'ListItem', 'position': 3, 'name': title, 'item': pageUrl }
            ]
        });

        graph.push({
            '@type': 'SoftwareApplication',
            '@id': pageUrl + '#software',
            'name': title,
            'description': description,
            'url': pageUrl,
            'applicationCategory': 'ScienceApplication',
            'operatingSystem': 'Web browser',
            'isAccessibleForFree': true,
            'inLanguage': isZh ? 'zh-CN' : 'en',
            'author': {
                '@type': 'Organization',
                'name': siteName,
                'url': siteUrl
            },
            'offers': {
                '@type': 'Offer',
                'price': '0',
                'priceCurrency': 'USD'
            }
        });
    }

    if (!graph.length) return;

    var script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'bdt-jsonld';
    script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);
    document.head.appendChild(script);
})();
