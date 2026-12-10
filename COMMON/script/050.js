/* 050 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["050"] = { zh: {"s1":"请输入GitHub文件链接","s2":"请输入GitHub文件链接","s3":"无效的URL格式","s4":"仅支持github.com与raw.githubusercontent.com链接","s5":"仅支持raw文件、Release资源以及blob页面链接","s6":"复制","s7":"打开","s8":"复制","s9":"已复制","s10":"已复制","s11":"复制失败，请手动复制","s12":"✅ 已解析文件链接","s13":"GitHub 原始链接"}, en: {"s1":"Please enter a GitHub file link","s2":"Please enter a GitHub file link","s3":"Invalid URL format","s4":"Only links from github.com and raw.githubusercontent.com are supported","s5":"Only raw file, Release asset, and blob page links are supported","s6":"Copy","s7":"Open","s8":"Copy","s9":"Copied","s10":"Copied","s11":"Copy failed, please copy manually","s12":"✅ File link parsed","s13":"GitHub Original Link"} };
/* 050.GitHub_mirror.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "050");
(function () {
            'use strict';

            const urlInput = document.getElementById('urlInput');
            const genBtn = document.getElementById('genBtn');
            const msgTip = document.getElementById('msgTip');
            const emptyResult = document.getElementById('emptyResult');
            const resultContent = document.getElementById('resultContent');
            const origUrlBox = document.getElementById('origUrlBox');
            const mirrorList = document.getElementById('mirrorList');
            const wgetList = document.getElementById('wgetList');
            const curlList = document.getElementById('curlList');

            const MIRRORS = [
                { id: 'cf',      name: 'Cloudflare (v4)',    domain: 'gh-proxy.org' },
                { id: 'hk',      name: 'Cloudflare (v4)',    domain: 'v4.gh-proxy.org' },
                { id: 'v6',      name: 'Cloudflare (v4/v6)', domain: 'v6.gh-proxy.org' },
                { id: 'cdn',     name: 'Fastly (v4)',        domain: 'cdn.gh-proxy.org' },
                { id: 'axisnow', name: 'AxisNow (v4)',       domain: 'axisnow.gh-proxy.org' }
            ];

            const GITHUB_HOSTS = [
                'github.com',
                'raw.githubusercontent.com'
            ];

            function showMsg(msg, type) {
                msgTip.innerHTML = '<span class="' + type + '">' + msg + '</span>';
                setTimeout(function () {
                    if (msgTip.innerHTML === '<span class="' + type + '">' + msg + '</span>') msgTip.innerHTML = '';
                }, 6000);
            }

            function toast(msg) {
                if (window.showToast) window.showToast(msg);
            }

            function parseGithubInput(input) {
                let k = (input || '').trim();
                if (!k) return { ok: false, error: __i18nT('s1') };

                k = k.replace(/^(wget\s+-c\s+|wget\s+|curl\s+-sLO\s+|curl\s+-LO\s+|curl\s+-O\s+|curl\s+-fsSL\s+|curl\s+)/i, '').trim();
                k = k.replace(/^["']|["']$/g, '');
                k = k.replace(/^(?:https?:\/\/)?(?:[a-zA-Z0-9-]+\.)?gh-proxy\.(?:com|org)\/+(https?:\/\/)?/i, function (_, s) {
                    return s || 'https://';
                });

                if (!k) return { ok: false, error: __i18nT('s2') };

                if (!k.startsWith('http://') && !k.startsWith('https://')) {
                    k = 'https://' + k;
                }

                let parsed;
                try {
                    parsed = new URL(k);
                } catch (e) {
                    return { ok: false, error: __i18nT('s3') };
                }

                if (!GITHUB_HOSTS.some(function (h) {
                    return parsed.hostname === h || parsed.hostname.endsWith('.' + h);
                })) {
                    return { ok: false, error: __i18nT('s4') };
                }

                let finalUrl = parsed.href;

                if (parsed.hostname === 'github.com' || parsed.hostname === 'www.github.com') {
                    const parts = parsed.pathname.split('/').filter(Boolean);

                    const isBlobOrRaw = (parts.length >= 5 && (parts[2] === 'blob' || parts[2] === 'raw'));
                    const isReleaseAsset = (parts.length >= 6 && parts[2] === 'releases' && parts[3] === 'download');

                    if (isBlobOrRaw) {
                        const owner = parts[0];
                        const repo = parts[1];
                        const branch = parts[3];
                        const restPath = parts.slice(4).join('/');
                        finalUrl = 'https://raw.githubusercontent.com/' + owner + '/' + repo + '/' + branch + '/' + restPath;
                    } else if (isReleaseAsset) {
                        finalUrl = parsed.href;
                    } else {
                        return { ok: false, error: __i18nT('s5') };
                    }
                }

                return { ok: true, url: finalUrl };
            }

            function makeMirrorRows(url) {
                return MIRRORS.map(function (m) {
                    return {
                        name: m.name,
                        url: 'https://' + m.domain + '/' + url
                    };
                });
            }

            function makeCommandRows(prefix, suffix, url) {
                return MIRRORS.map(function (m) {
                    return {
                        name: m.name,
                        cmd: prefix + 'https://' + m.domain + '/' + url + suffix
                    };
                });
            }

            function renderUrlRow(row) {
                const wrap = document.createElement('div');
                wrap.className = 'result-item';
                wrap.style.cssText = 'padding:10px 12px; margin-bottom:8px; display:flex; ' +
                    'align-items:flex-start; gap:10px; flex-wrap:wrap;';

                const nameDiv = document.createElement('div');
                nameDiv.style.cssText = 'font-weight:600; color:#1f4068; min-width:160px; flex-shrink:0;';
                nameDiv.textContent = row.name || '';

                const urlDiv = document.createElement('div');
                urlDiv.style.cssText = 'flex:1 1 320px; font-family:Consolas,monospace; ' +
                    'font-size:0.88rem; color:#333; word-break:break-all; line-height:1.6;';
                urlDiv.textContent = row.url || '';

                const btnWrap = document.createElement('div');
                btnWrap.style.cssText = 'display:flex; gap:6px; flex-shrink:0;';

                const copyBtn = document.createElement('button');
                copyBtn.className = 'btn btn-sm';
                copyBtn.textContent = __i18nT('s6');
                copyBtn.addEventListener('click', function () { copyText(row.url || ''); });

                const openBtn = document.createElement('button');
                openBtn.className = 'btn btn-sm';
                openBtn.textContent = __i18nT('s7');
                openBtn.addEventListener('click', function () {
                    window.open(row.url, '_blank', 'noopener,noreferrer');
                });

                btnWrap.appendChild(copyBtn);
                btnWrap.appendChild(openBtn);

                wrap.appendChild(nameDiv);
                wrap.appendChild(urlDiv);
                wrap.appendChild(btnWrap);
                return wrap;
            }

            function renderCmdRow(row) {
                const wrap = document.createElement('div');
                wrap.className = 'result-item';
                wrap.style.cssText = 'padding:10px 12px; margin-bottom:8px; display:flex; ' +
                    'align-items:flex-start; gap:10px; flex-wrap:wrap;';

                const nameDiv = document.createElement('div');
                nameDiv.style.cssText = 'font-weight:600; color:#1f4068; min-width:160px; flex-shrink:0;';
                nameDiv.textContent = row.name || '';

                const cmdDiv = document.createElement('div');
                cmdDiv.style.cssText = 'flex:1 1 320px; font-family:Consolas,monospace; ' +
                    'font-size:0.88rem; color:#333; word-break:break-all; line-height:1.6; ' +
                    'background:#f8fafc; padding:6px 10px; border-radius:4px; border:1px solid #e8edf2;';
                cmdDiv.textContent = row.cmd || '';

                const btnWrap = document.createElement('div');
                btnWrap.style.cssText = 'display:flex; gap:6px; flex-shrink:0;';

                const copyBtn = document.createElement('button');
                copyBtn.className = 'btn btn-sm';
                copyBtn.textContent = __i18nT('s8');
                copyBtn.addEventListener('click', function () { copyText(row.cmd || ''); });

                btnWrap.appendChild(copyBtn);

                wrap.appendChild(nameDiv);
                wrap.appendChild(cmdDiv);
                wrap.appendChild(btnWrap);
                return wrap;
            }

            function copyText(text) {
                if (!text) return;
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(text).then(function () {
                        toast(__i18nT('s9'));
                    }).catch(function () { fallbackCopy(text); });
                } else {
                    fallbackCopy(text);
                }
            }

            function fallbackCopy(text) {
                const ta = document.createElement('textarea');
                ta.value = text;
                ta.style.position = 'fixed';
                ta.style.left = '-9999px';
                document.body.appendChild(ta);
                ta.select();
                try {
                    document.execCommand('copy');
                    toast(__i18nT('s10'));
                } catch (e) {
                    toast(__i18nT('s11'));
                }
                document.body.removeChild(ta);
            }

            function doGenerate() {
                const result = parseGithubInput(urlInput.value);

                if (!result.ok) {
                    showMsg('❌ ' + result.error, 'error');
                    emptyResult.style.display = 'block';
                    resultContent.style.display = 'none';
                    return;
                }

                showMsg(__i18nT('s12'), 'success');

                origUrlBox.innerHTML = '';
                origUrlBox.appendChild(renderUrlRow({
                    name: __i18nT('s13'),
                    url: result.url
                }));

                mirrorList.innerHTML = '';
                makeMirrorRows(result.url).forEach(function (row) {
                    mirrorList.appendChild(renderUrlRow(row));
                });

                wgetList.innerHTML = '';
                makeCommandRows('wget "', '"', result.url).forEach(function (row) {
                    wgetList.appendChild(renderCmdRow(row));
                });

                curlList.innerHTML = '';
                makeCommandRows('curl -LO "', '"', result.url).forEach(function (row) {
                    curlList.appendChild(renderCmdRow(row));
                });

                emptyResult.style.display = 'none';
                resultContent.style.display = 'block';
            }

            function setExample(text) {
                urlInput.value = text;
                urlInput.focus();
                doGenerate();
            }

            genBtn.addEventListener('click', doGenerate);

            urlInput.addEventListener('keydown', function (e) {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    doGenerate();
                }
            });

            document.getElementById('exampleRawBtn').addEventListener('click', function () {
                setExample('https://raw.githubusercontent.com/shueho/BioDataTools/master/BioDataSpider/GenoSpider/GenoSpider.py');
            });

            document.getElementById('exampleBlobBtn').addEventListener('click', function () {
                setExample('https://github.com/shueho/BioDataTools/blob/master/BioDataSpider/GenoSpider/GenoSpider.py');
            });

            document.getElementById('exampleAssetBtn').addEventListener('click', function () {
                setExample('https://github.com/shueho/BioDataTools/releases/download/v20250918/BioDataTools-v20250918.zip');
            });
        })();
