
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["057"] = { zh: {"s1":"结构串不合法","s2":"序列与结构长度不一致","s3":"<option value=\"-1\">（不使用）</option>","s4":"请先选择文件","s5":"请先粘贴表格数据","s6":"<span class=\"error\">❌ 首行必须为表头（例如：基因名 序列 二级结构 反密码子起点）</span>","s7":"<span class=\"success\">✅ 读取成功：","s8":" 行，","s9":" 列</span>","s10":" <span class=\"warn\">，另有 ","s11":" 行因序列与结构长度不一致被跳过</span>","s12":"<span class=\"success\">✅ 按当前字段映射解析：有效 ","s13":" 条</span>","s14":" <span class=\"warn\">，跳过 ","s15":" 条</span>","s16":"请先勾选需要下载的文件","s17":"<div class=\"res-card\"><div class=\"res-title\">一、原始图像（RNAplot输出）</div>","s18":"<label><input type=\"checkbox\" onchange=\"toggleAll(this,'raw')\"> 全选</label>","s19":"<button class=\"btn btn-sm\" onclick=\"downloadBatch('raw')\">批量下载选中项</button>","s20":"].name)\">单独下载</button></div>","s21":"<div class=\"res-card\"><div class=\"res-title\">二、上色组图：final_color.svg</div>","s22":"<div class=\"res-btn-group\"><button class=\"btn\" onclick=\"downloadFile(finalColorSvg,'final_color.svg')\">下载上色组图</button></div></div>","s23":"<div class=\"res-card\"><div class=\"res-title\">三、未上色组图：final.svg</div>","s24":"<div class=\"res-btn-group\"><button class=\"btn\" onclick=\"downloadFile(finalNoColorSvg,'final.svg')\">下载未上色组图</button></div></div>","s25":"<div class=\"res-card\"><div class=\"res-title\">四、单tRNA美化结果（可以勾选批量下载）</div>","s26":"<label><input type=\"checkbox\" onchange=\"toggleAll(this,'beau')\"> 全选</label>","s27":"<button class=\"btn btn-sm\" onclick=\"downloadBatch('beau')\">批量下载选中项</button>","s28":"].name)\">单独下载</button></div>","s29":"<span class=\"error\">❌ 没有可用数据</span>","s30":"<span class=\"warn\">⏳ 正在计算布局并绘制...</span>","s31":"：","s32":"：","s33":"布局失败","s34":"<span class=\"error\">❌ 全部失败：","s35":"<span class=\"success\">✅ 完成：","s36":" 个tRNA结构</span>","s37":" <span class=\"warn\">，","s38":" 条失败（","s39":"<span class=\"success\">已生成：原始SVG ","s40":" 个、单图美化 ","s41":" 个、上色/未上色组图2个。</span>","s42":"第","sResidual1":"列"}, en: {"s1":"Invalid dot-bracket string","s2":"Sequence and structure lengths differ","s3":"<option value=\"-1\">(not used)</option>","s4":"Select a file first","s5":"Paste table data first","s6":"<span class=\"error\">❌ The first row must be a header (e.g. name, sequence, structure, anticodon_start)</span>","s7":"<span class=\"success\">✅ Loaded: ","s8":" rows, ","s9":" columns</span>","s10":" <span class=\"warn\">, plus ","s11":" rows skipped because the sequence and structure lengths differ</span>","s12":"<span class=\"success\">✅ Parsed with the current mapping: ","s13":" valid rows</span>","s14":" <span class=\"warn\">, ","s15":" skipped</span>","s16":"Tick the files to download first","s17":"<div class=\"res-card\"><div class=\"res-title\">I. Raw images (RNAplot output)</div>","s18":"<label><input type=\"checkbox\" onchange=\"toggleAll(this,'raw')\"> Select all</label>","s19":"<button class=\"btn btn-sm\" onclick=\"downloadBatch('raw')\">Download selected</button>","s20":"].name)\">Download</button></div>","s21":"<div class=\"res-card\"><div class=\"res-title\">II. Coloured composite: final_color.svg</div>","s22":"<div class=\"res-btn-group\"><button class=\"btn\" onclick=\"downloadFile(finalColorSvg,'final_color.svg')\">Download coloured composite</button></div></div>","s23":"<div class=\"res-card\"><div class=\"res-title\">III. Plain composite: final.svg</div>","s24":"<div class=\"res-btn-group\"><button class=\"btn\" onclick=\"downloadFile(finalNoColorSvg,'final.svg')\">Download plain composite</button></div></div>","s25":"<div class=\"res-card\"><div class=\"res-title\">IV. Single-tRNA beautified results (tick to batch download)</div>","s26":"<label><input type=\"checkbox\" onchange=\"toggleAll(this,'beau')\"> Select all</label>","s27":"<button class=\"btn btn-sm\" onclick=\"downloadBatch('beau')\">Download selected</button>","s28":"].name)\">Download</button></div>","s29":"<span class=\"error\">❌ No usable data</span>","s30":"<span class=\"warn\">⏳ Computing layout and drawing...</span>","s31":": ","s32":": ","s33":"layout failed","s34":"<span class=\"error\">❌ All structures failed: ","s35":"<span class=\"success\">✅ Done: ","s36":" tRNA structures</span>","s37":" <span class=\"warn\">, ","s38":" failed (","s39":"<span class=\"success\">Generated: ","s40":" raw SVG, ","s41":" single diagrams, 2 composites (coloured and plain).</span>","s42":"Column ","sResidual1":""} };

const __i18nT = window.SITE_I18N.t.bind(null, "057");
(function (global) {
  'use strict';

  var PI = 3.141592654;
  var ANUM = 9999.0;
  var LENCUT = 0.5;

  function ptableFromDotBracket(db) {
    var n = db.length;
    var pt = new Array(n + 4).fill(0);
    var stack = [];
    var ok = true;
    var ltAt = db.indexOf('<'), gtAt = db.indexOf('>');
    var angleOpen = (ltAt >= 0 && (gtAt < 0 || ltAt < gtAt)) ? '<' : '>';
    var angleClose = angleOpen === '<' ? '>' : '<';
    var openers = '([{' + angleOpen, closers = ')]}' + angleClose;
    for (var i = 1; i <= n; i++) {
      var c = db.charAt(i - 1);
      var po = openers.indexOf(c), pc = closers.indexOf(c);
      if (po >= 0) stack.push(i);
      else if (pc >= 0) {
        if (!stack.length) { ok = false; break; }
        var k = stack.pop();
        pt[k] = i; pt[i] = k;
      }
    }
    if (stack.length) ok = false;
    pt[0] = n;
    return { pt: pt, ok: ok && n > 0 };
  }

  function naviewCoords(pt) {
    var nbase = pt[0];
    var bases = [];
    var regions = [];
    var loops = [];
    var loopCount = 0;
    var root = null;

    for (var i = 0; i <= nbase; i++) {
      bases.push({ mate: 0, x: ANUM, y: ANUM, extracted: false, region: -1 });
    }

    bases[0].mate = 0;
    bases[0].extracted = false;
    bases[0].x = ANUM; bases[0].y = ANUM;
    var npairs = 0;
    for (i = 1; i <= nbase; i++) {
      bases[i].extracted = false;
      bases[i].x = ANUM; bases[i].y = ANUM;
      bases[i].mate = pt[i];
      if (pt[i] > i) npairs++;
    }
    if (npairs === 0) {
      bases[1].mate = nbase;
      bases[nbase].mate = 1;
    }

    var mark = new Array(nbase + 2).fill(false);
    var nregion = 0;
    for (i = 0; i <= nbase; i++) {
      var mate0 = bases[i].mate;
      if (mate0 && !mark[i]) {
        var r = { start1: i, end1: 0, start2: 0, end2: mate0 };
        regions[nregion] = r;
        mark[i] = true; mark[mate0] = true;
        bases[i].region = nregion; bases[mate0].region = nregion;
        var ii = i + 1, mm = mate0 - 1;
        while (ii < mm && bases[ii].mate === mm) {
          mark[ii] = true; mark[mm] = true;
          bases[ii].region = nregion; bases[mm].region = nregion;
          ii++; mm--;
        }
        r.end1 = ii - 1;
        r.start2 = mm + 1;
        nregion++;
      }
    }

    function constructLoop(ibase) {
      var idx = loopCount++;
      var retloop = loops[idx] = {
        nconnection: 0, connections: [], number: idx + 1,
        depth: 0, mark: false, x: 0, y: 0, radius: 0.0, _id: idx
      };
      var i = ibase;
      do {
        var mate = bases[i].mate;
        if (mate !== 0) {
          var rp = regions[bases[i].region];
          if (!bases[rp.start1].extracted) {
            var lp;
            if (i === rp.start1) {
              bases[rp.start1].extracted = true;
              bases[rp.end1].extracted = true;
              bases[rp.start2].extracted = true;
              bases[rp.end2].extracted = true;
              lp = constructLoop(rp.end1 < nbase ? rp.end1 + 1 : 0);
            } else if (i === rp.start2) {
              bases[rp.start2].extracted = true;
              bases[rp.end2].extracted = true;
              bases[rp.start1].extracted = true;
              bases[rp.end1].extracted = true;
              lp = constructLoop(rp.end2 < nbase ? rp.end2 + 1 : 0);
            } else {
              throw new Error('construct_loop: base not found in region table');
            }

            retloop.connections.push({
              loop: lp,
              region: rp,
              start: (i === rp.start1) ? rp.start1 : rp.start2,
              end: (i === rp.start1) ? rp.end2 : rp.end1,
              xrad: 0, yrad: 0, angle: 0, extruded: false, broken: false
            });
            retloop.nconnection = retloop.connections.length;

            lp.connections.push({
              loop: retloop,
              region: rp,
              start: (i === rp.start1) ? rp.start2 : rp.start1,
              end: (i === rp.start1) ? rp.end1 : rp.end2,
              xrad: 0, yrad: 0, angle: 0, extruded: false, broken: false
            });
            lp.nconnection = lp.connections.length;
          }
          i = mate;
        }
        if (++i > nbase) i = 0;
      } while (i !== ibase);
      return retloop;
    }

    constructLoop(0);

    function depth(lp) {
      if (lp.nconnection <= 1) return 0;
      if (lp.mark) return -1;
      lp.mark = true;
      var count = 0, ret = 0;
      for (var q = 0; q < lp.connections.length; q++) {
        var d = depth(lp.connections[q].loop);
        if (d >= 0) {
          if (++count === 1) ret = d;
          else if (ret > d) ret = d;
        }
      }
      lp.mark = false;
      return ret + 1;
    }

    for (var il = 0; il < loopCount; il++) {
      for (var jl = 0; jl < loopCount; jl++) loops[jl].mark = false;
      loops[il].depth = depth(loops[il]);
    }

    var maxconn = 0, maxdepth = -1;
    for (i = 0; i < loopCount; i++) {
      var lpp = loops[i];
      if (lpp.nconnection > maxconn) { maxdepth = lpp.depth; maxconn = lpp.nconnection; root = lpp; }
      else if (lpp.depth > maxdepth && lpp.nconnection === maxconn) { maxdepth = lpp.depth; root = lpp; }
    }

    function generateRegion(cp) {
      var rp = cp.region;
      var start, end;
      if (cp.start === rp.start1) { start = rp.start1; end = rp.end1; }
      else { start = rp.start2; end = rp.end2; }
      if (bases[cp.start].x > ANUM - 100.0 || bases[cp.end].x > ANUM - 100.0) return;
      var l = 0;
      for (var q = start + 1; q <= end; q++) {
        l++;
        bases[q].x = bases[cp.start].x + l * cp.xrad;
        bases[q].y = bases[cp.start].y + l * cp.yrad;
        var mt = bases[q].mate;
        bases[mt].x = bases[cp.end].x + l * cp.xrad;
        bases[mt].y = bases[cp.end].y + l * cp.yrad;
      }
    }

    var RT2_2 = 0.7071068;
    function determineRadius(lp, lencutIn) {
      var radius, mindit, ci, dt, sumn, sumd, dit, imindit = 0;
      do {
        mindit = 1.0e10;
        sumd = 0.0; sumn = 0.0;
        for (var q = 0; q < lp.connections.length; q++) {
          var cp = lp.connections[q];
          var jq = q + 1; if (jq >= lp.connections.length) jq = 0;
          var cpnext = lp.connections[jq];
          var end = cp.end;
          var start = cpnext.start;
          if (start < end) start += nbase + 1;
          dt = cpnext.angle - cp.angle;
          if (dt <= 0.0) dt += 2 * PI;
          if (!cp.extruded) ci = start - end;
          else ci = (dt <= PI / 2) ? 2.0 : 1.5;
          sumn += dt * (1.0 / ci + 1.0);
          sumd += dt * dt / ci;
          dit = dt / ci;
          if (dit < mindit && !cp.extruded && ci > 1.0) { mindit = dit; imindit = q; }
        }
        radius = sumn / sumd;
        if (radius < RT2_2) radius = RT2_2;
        if (mindit * radius < lencutIn) lp.connections[imindit].extruded = true;
      } while (mindit * radius < lencutIn);
      if (lp.radius > 0.0) radius = lp.radius;
      else lp.radius = radius;
      return radius;
    }

    function connectedConnection(cp, cpnext) {
      if (cp.extruded) return true;
      if (cp.end + 1 === cpnext.start) return true;
      return false;
    }

    function findIcMiddle(icstart, icend, anchorConnection, acp, lp) {
      var count = 0, ret = -1, ic = icstart, done = false;
      while (!done) {
        if (count++ > lp.connections.length * 2) return ret;
        if (anchorConnection !== null && lp.connections[ic] === acp) ret = ic;
        done = (ic === icend);
        if (++ic >= lp.connections.length) ic = 0;
      }
      if (ret === -1) {
        var ic2 = icstart;
        for (var q = 1; q < (count + 1) / 2; q++) {
          if (++ic2 >= lp.connections.length) ic2 = 0;
        }
        ret = ic2;
      }
      return ret;
    }

    function findCenterForArc(nn, b) {
      var hhi = (nn + 1) / PI;
      var hlow = -hhi - b / (nn + 1.000001 - b);
      if (b < 1) hlow = 0;
      var iter = 0, h = 0, r = 0, theta = 0, e = 0;
      do {
        h = (hhi + hlow) / 2.0;
        r = Math.sqrt(h * h + b * b / 4.0);
        var disc = 1.0 - 0.5 / (r * r);
        if (Math.abs(disc) > 1.0) { return { h: 0, theta: 0 }; }
        theta = Math.acos(disc);
        var phi = Math.acos(h / r);
        e = theta * (nn + 1) + 2 * phi - 2 * PI;
        if (e > 0.0) hlow = h;
        else hhi = h;
      } while (Math.abs(e) > 0.0001 && ++iter < 500);
      if (iter >= 500) return { h: 0, theta: 0 };
      return { h: h, theta: theta };
    }

    function constructCircleSegment(start, end) {
      var dx = bases[end].x - bases[start].x;
      var dy = bases[end].y - bases[start].y;
      var rr = Math.sqrt(dx * dx + dy * dy);
      var l = end - start;
      if (l < 0) l += nbase + 1;
      var j, i2;
      if (rr >= l) {
        dx /= rr; dy /= rr;
        for (j = 1; j < l; j++) {
          i2 = start + j;
          if (i2 > nbase) i2 -= nbase + 1;
          bases[i2].x = bases[start].x + dx * j / l;
          bases[i2].y = bases[start].y + dy * j / l;
        }
      } else {
        var fc = findCenterForArc(l - 1, rr);
        var h = fc.h, angleinc2 = fc.theta;
        dx /= rr; dy /= rr;
        var midx = bases[start].x + dx * rr / 2.0;
        var midy = bases[start].y + dy * rr / 2.0;
        var xn = dy, yn = -dx;
        var nrx = midx + h * xn, nry = midy + h * yn;
        var mx = bases[start].x - nrx, my = bases[start].y - nry;
        rr = Math.sqrt(mx * mx + my * my);
        var a = Math.atan2(my, mx);
        for (j = 1; j < l; j++) {
          i2 = start + j;
          if (i2 > nbase) i2 -= nbase + 1;
          bases[i2].x = nrx + rr * Math.cos(a + j * angleinc2);
          bases[i2].y = nry + rr * Math.sin(a + j * angleinc2);
        }
      }
    }

    function constructExtrudedSegment(cp, cpnext) {
      var astart = cp.angle;
      var aend1 = cpnext.angle, aend2 = cpnext.angle;
      if (aend2 < astart) aend2 += 2 * PI;
      var aave = (astart + aend2) / 2.0;
      var start = cp.end, end = cpnext.start;
      var nn = end - start;
      if (nn < 0) nn += nbase + 1;
      var da = cpnext.angle - cp.angle;
      if (da < 0.0) da += 2 * PI;

      if (nn === 2) {
        constructCircleSegment(start, end);
      } else {
        var dx = bases[end].x - bases[start].x;
        var dy = bases[end].y - bases[start].y;
        var rr = Math.sqrt(dx * dx + dy * dy);
        dx /= rr; dy /= rr;
        var nstart, nend, a1, a2, ac, dac;
        if (rr >= 1.5 && da <= PI / 2) {
          nstart = start + 1; if (nstart > nbase) nstart -= nbase + 1;
          nend = end - 1; if (nend < 0) nend += nbase + 1;
          bases[nstart].x = bases[start].x + 0.5 * dx;
          bases[nstart].y = bases[start].y + 0.5 * dy;
          bases[nend].x = bases[end].x - 0.5 * dx;
          bases[nend].y = bases[end].y - 0.5 * dy;
          start = nstart; end = nend;
        }
        var collision;
        do {
          collision = false;
          constructCircleSegment(start, end);
          nstart = start + 1; if (nstart > nbase) nstart -= nbase + 1;
          dx = bases[nstart].x - bases[start].x;
          dy = bases[nstart].y - bases[start].y;
          a1 = Math.atan2(dy, dx);
          if (a1 < 0.0) a1 += 2 * PI;
          dac = a1 - astart;
          if (dac < 0.0) dac += 2 * PI;
          if (dac > PI) collision = true;
          nend = end - 1; if (nend < 0) nend += nbase + 1;
          dx = bases[nend].x - bases[end].x;
          dy = bases[nend].y - bases[end].y;
          a2 = Math.atan2(dy, dx);
          if (a2 < 0.0) a2 += 2 * PI;
          dac = aend1 - a2;
          if (dac < 0.0) dac += 2 * PI;
          if (dac > PI) collision = true;
          if (collision) {
            ac = Math.min(aave, astart + 0.5);
            bases[nstart].x = bases[start].x + Math.cos(ac);
            bases[nstart].y = bases[start].y + Math.sin(ac);
            start = nstart;
            ac = Math.max(aave, aend2 - 0.5);
            bases[nend].x = bases[end].x + Math.cos(ac);
            bases[nend].y = bases[end].y + Math.sin(ac);
            end = nend;
            nn -= 2;
          }
        } while (collision && nn > 1);
      }
    }

    function traverseLoop(lp, anchorConnection) {
      var acp = null;
      var icroot = -1;
      var angleinc = 2 * PI / (nbase + 1);

      for (var q = 0; q < lp.connections.length; q++) {
        var cp = lp.connections[q];
        var xs = -Math.sin(angleinc * cp.start);
        var ys = Math.cos(angleinc * cp.start);
        var xe = -Math.sin(angleinc * cp.end);
        var ye = Math.cos(angleinc * cp.end);
        var xn = ye - ys;
        var yn = xs - xe;
        var r = Math.sqrt(xn * xn + yn * yn);
        cp.xrad = xn / r;
        cp.yrad = yn / r;
        cp.angle = Math.atan2(yn, xn);
        if (cp.angle < 0.0) cp.angle += 2 * PI;
        if (anchorConnection !== null && anchorConnection.region === cp.region) {
          acp = cp;
          icroot = q;
        }
      }

      var restart = true;
      var radius, xc, yc;

      while (restart) {
        restart = false;

        radius = determineRadius(lp, LENCUT);
        if (anchorConnection === null) { xc = 0.0; yc = 0.0; }
        else {
          var xo = (bases[acp.start].x + bases[acp.end].x) / 2.0;
          var yo = (bases[acp.start].y + bases[acp.end].y) / 2.0;
          xc = xo - radius * acp.xrad;
          yc = yo - radius * acp.yrad;
        }

        var icstart = (icroot === -1) ? 0 : icroot;
        cp = lp.connections[icstart];
        var count = 0, done = false, imaxloop = 0;
        do {
          var j = icstart - 1;
          if (j < 0) j = lp.connections.length - 1;
          var cpprev = lp.connections[j];
          if (!connectedConnection(cpprev, cp)) {
            done = true;
          } else {
            icstart = j;
            cp = cpprev;
          }
          if (++count > lp.connections.length) {
            var maxang = -1.0;
            for (var ic = 0; ic < lp.connections.length; ic++) {
              var jj = ic + 1;
              if (jj >= lp.connections.length) jj = 0;
              var cpa = lp.connections[ic];
              var cpn = lp.connections[jj];
              var ac = cpn.angle - cpa.angle;
              if (ac < 0.0) ac += 2 * PI;
              if (ac > maxang) { maxang = ac; imaxloop = ic; }
            }
            var icend0 = imaxloop;
            icstart = imaxloop + 1;
            if (icstart >= lp.connections.length) icstart = 0;
            lp.connections[icend0].broken = true;
            done = true;
          }
        } while (!done);

        var doneAll = false;
        var icstart1 = icstart;
        var icstartCur = icstart;

        while (!doneAll) {
          count = 0; done = false;
          var icend = icstartCur, rooted = false;
          while (!done) {
            cp = lp.connections[icend];
            if (icend === icroot) rooted = true;
            var jn = icend + 1;
            if (jn >= lp.connections.length) jn = 0;
            var cpnext = lp.connections[jn];
            if (connectedConnection(cp, cpnext)) {
              if (++count >= lp.connections.length) break;
              icend = jn;
            } else {
              done = true;
            }
          }

          var icmiddle = findIcMiddle(icstartCur, icend, anchorConnection, acp, lp);
          var ic2 = icmiddle;
          var icup = icmiddle, icdown = icmiddle;
          done = false;
          var direction = 0, imaxloop2 = 0;

          while (!done) {
            if (direction < 0) ic2 = icup;
            else if (direction === 0) ic2 = icmiddle;
            else ic2 = icdown;

            if (ic2 >= 0) {
              cp = lp.connections[ic2];
              if (anchorConnection === null || acp !== cp) {
                var astart, aend, cpx, cpy, cnx, cny, lnx, lny, rl, acm, da, cpnx, cpny;
                if (direction === 0) {
                  astart = cp.angle - Math.asin(1.0 / 2.0 / radius);
                  aend = cp.angle + Math.asin(1.0 / 2.0 / radius);
                  bases[cp.start].x = xc + radius * Math.cos(astart);
                  bases[cp.start].y = yc + radius * Math.sin(astart);
                  bases[cp.end].x = xc + radius * Math.cos(aend);
                  bases[cp.end].y = yc + radius * Math.sin(aend);
                } else if (direction < 0) {
                  var j1 = ic2 + 1;
                  if (j1 >= lp.connections.length) j1 = 0;
                  cp = lp.connections[ic2];
                  cpnext = lp.connections[j1];
                  cpx = cp.xrad; cpy = cp.yrad;
                  acm = (cp.angle + cpnext.angle) / 2.0;
                  if (cp.angle > cpnext.angle) acm -= PI;
                  cnx = Math.cos(acm); cny = Math.sin(acm);
                  lnx = cny; lny = -cnx;
                  da = cpnext.angle - cp.angle;
                  if (da < 0.0) da += 2 * PI;
                  if (cp.extruded) { rl = (da <= PI / 2) ? 2.0 : 1.5; } else { rl = 1.0; }
                  bases[cp.end].x = bases[cpnext.start].x + rl * lnx;
                  bases[cp.end].y = bases[cpnext.start].y + rl * lny;
                  bases[cp.start].x = bases[cp.end].x + cpy;
                  bases[cp.start].y = bases[cp.end].y - cpx;
                } else {
                  var j2 = ic2 - 1;
                  if (j2 < 0) j2 = lp.connections.length - 1;
                  cp = lp.connections[j2];
                  cpnext = lp.connections[ic2];
                  cpnx = cpnext.xrad; cpny = cpnext.yrad;
                  acm = (cp.angle + cpnext.angle) / 2.0;
                  if (cp.angle > cpnext.angle) acm -= PI;
                  cnx = Math.cos(acm); cny = Math.sin(acm);
                  lnx = -cny; lny = cnx;
                  da = cpnext.angle - cp.angle;
                  if (da < 0.0) da += 2 * PI;
                  if (cp.extruded) { rl = (da <= PI / 2) ? 2.0 : 1.5; } else { rl = 1.0; }
                  bases[cpnext.start].x = bases[cp.end].x + rl * lnx;
                  bases[cpnext.start].y = bases[cp.end].y + rl * lny;
                  bases[cpnext.end].x = bases[cpnext.start].x - cpny;
                  bases[cpnext.end].y = bases[cpnext.start].y + cpnx;
                }
              }
            }

            if (direction < 0) {
              if (icdown === icend) { icdown = -1; }
              else if (icdown >= 0) { if (++icdown >= lp.connections.length) icdown = 0; }
              direction = 1;
            } else {
              if (icup === icstartCur) icup = -1;
              else if (icup >= 0) { if (--icup < 0) icup = lp.connections.length - 1; }
              direction = -1;
            }
            done = (icup === -1 && icdown === -1);
          }

          var icnext = icend + 1;
          if (icnext >= lp.connections.length) icnext = 0;

          if (icend !== icstartCur && !(icstartCur === icstart1 && icnext === icstart1)) {
            cp = lp.connections[icstartCur];
            cpnext = lp.connections[icend];
            var dx = bases[cpnext.end].x - bases[cp.start].x;
            var dy = bases[cpnext.end].y - bases[cp.start].y;
            var midx = bases[cp.start].x + dx / 2.0;
            var midy = bases[cp.start].y + dy / 2.0;
            var rr = Math.sqrt(dx * dx + dy * dy);
            var mx = dx / rr, my = dy / rr;
            var vx = xc - midx, vy = yc - midy;
            rr = Math.sqrt(dx * dx + dy * dy);
            vx /= rr; vy /= rr;
            var dotmv = vx * mx + vy * my;
            var nrx = dotmv * mx - vx;
            var nry = dotmv * my - vy;
            rr = Math.sqrt(nrx * nrx + nry * nry);
            nrx /= rr; nry /= rr;

            dx = bases[cp.start].x - xc;
            dy = bases[cp.start].y - yc;
            var acg = Math.atan2(dy, dx);
            if (acg < 0.0) acg += 2 * PI;
            dx = bases[cpnext.end].x - xc;
            dy = bases[cpnext.end].y - yc;
            var acn = Math.atan2(dy, dx);
            if (acn < 0.0) acn += 2 * PI;
            if (acn < acg) acn += 2 * PI;
            var sign = (acn - acg > PI) ? -1 : 1;
            var nmidx = xc + sign * radius * nrx;
            var nmidy = yc + sign * radius * nry;

            if (rooted) {
              xc -= nmidx - midx;
              yc -= nmidy - midy;
            } else {
              var ic3 = icstartCur;
              while (true) {
                cp = lp.connections[ic3];
                var ib = cp.start;
                bases[ib].x += nmidx - midx;
                bases[ib].y += nmidy - midy;
                ib = cp.end;
                bases[ib].x += nmidx - midx;
                bases[ib].y += nmidy - midy;
                if (ic3 === icend) break;
                if (++ic3 >= lp.connections.length) ic3 = 0;
              }
            }
          }

          icstartCur = icnext;
          doneAll = (icstartCur === icstart1);
        }

        for (var ic4 = 0; ic4 < lp.connections.length; ic4++) {
          cp = lp.connections[ic4];
          var j3 = ic4 + 1;
          if (j3 >= lp.connections.length) j3 = 0;
          cpnext = lp.connections[j3];
          var dx2 = bases[cp.end].x - xc;
          var dy2 = bases[cp.end].y - yc;
          var rc = Math.sqrt(dx2 * dx2 + dy2 * dy2);
          var ac2 = Math.atan2(dy2, dx2);
          if (ac2 < 0.0) ac2 += 2 * PI;
          dx2 = bases[cpnext.start].x - xc;
          dy2 = bases[cpnext.start].y - yc;
          var rcn = Math.sqrt(dx2 * dx2 + dy2 * dy2);
          var acn2 = Math.atan2(dy2, dx2);
          if (acn2 < 0.0) acn2 += 2 * PI;
          if (acn2 < ac2) acn2 += 2 * PI;
          var dan = acn2 - ac2;
          var dcp = cpnext.angle - cp.angle;
          if (dcp <= 0.0) dcp += 2 * PI;
          if (Math.abs(dan - dcp) > PI) {
            if (!cp.extruded && (cpnext.start - cp.end) !== 1) {
              cp.extruded = true;
              restart = true;
              break;
            }
          }
          if (cp.extruded) {
            constructExtrudedSegment(cp, cpnext);
          } else {
            var nb = cpnext.start - cp.end;
            if (nb < 0) nb += nbase + 1;
            var angleinc3 = dan / nb;
            for (var jq = 1; jq < nb; jq++) {
              var iq = cp.end + jq;
              if (iq > nbase) iq -= nbase + 1;
              var aq = ac2 + jq * angleinc3;
              var rrq = rc + (rcn - rc) * (aq - ac2) / dan;
              bases[iq].x = xc + rrq * Math.cos(aq);
              bases[iq].y = yc + rrq * Math.sin(aq);
            }
          }
        }
        if (restart) continue;

        for (var ic5 = 0; ic5 < lp.connections.length; ic5++) {
          if (icroot !== ic5) {
            var cpc = lp.connections[ic5];
            generateRegion(cpc);
            traverseLoop(cpc.loop, cpc);
          }
        }

        var nsum = 0, sx = 0.0, sy = 0.0;
        for (var ic6 = 0; ic6 < lp.connections.length; ic6++) {
          var j6 = ic6 + 1;
          if (j6 >= lp.connections.length) j6 = 0;
          cp = lp.connections[ic6];
          cpnext = lp.connections[j6];
          nsum += 2;
          sx += bases[cp.start].x + bases[cp.end].x;
          sy += bases[cp.start].y + bases[cp.end].y;
          if (!cp.extruded) {
            for (var j7 = cp.end + 1; j7 !== cpnext.start; j7++) {
              if (j7 > nbase) j7 -= nbase + 1;
              nsum++;
              sx += bases[j7].x;
              sy += bases[j7].y;
            }
          }
        }
        lp.x = sx / nsum;
        lp.y = sy / nsum;
      }

      return lp;
    }

    traverseLoop(root, null);

    var X = new Array(nbase), Y = new Array(nbase);
    for (i = 0; i < nbase; i++) {
      X[i] = 100 + 15 * bases[i + 1].x;
      Y[i] = 100 + 15 * bases[i + 1].y;
    }
    return { x: X, y: Y, pt: pt, n: nbase };
  }

  function simpleCoords(pt) {
    var n = pt[0];
    var angle = new Array(n + 8).fill(0);

    function loopRec(i, j) {
      var count = 2, r = 0, bubble = 0;
      var remember = new Array(2 * (3 + Math.floor((j - i) / 5)) + 16).fill(0);
      var iOld = i - 1;
      j = j + 1;
      while (i !== j) {
        var partner = (i < pt.length) ? pt[i] : 0;
        if (!partner || i === 0) {
          i++; count++; bubble++;
        } else {
          count += 2;
          var k = i, l = partner;
          r++; remember[r] = k;
          r++; remember[r] = l;
          i = partner + 1;
          var startK = k, startL = l, ladder = 0;
          do { k++; l--; ladder++; } while (pt[k] === l && pt[k] > k);
          var fill = ladder - 2;
          if (ladder >= 2) {
            angle[startK + 1 + fill] += PI / 2;
            angle[startL - 1 - fill] += PI / 2;
            angle[startK] += PI / 2;
            angle[startL] += PI / 2;
            if (ladder > 2) {
              for (; fill >= 1; fill--) {
                angle[startK + fill] = PI;
                angle[startL - fill] = PI;
              }
            }
          }
          if (k <= l) loopRec(k, l);
        }
      }
      var polygon = PI * (count - 2) / count;
      r++; remember[r] = j;
      var begin = (iOld < 0) ? 0 : iOld;
      for (var v = 1; v <= r; v++) {
        var diff = remember[v] - begin;
        for (var fi = 0; fi <= diff; fi++) angle[begin + fi] += polygon;
        if (v > r) break;
        v++; begin = remember[v];
      }
    }

    loopRec(0, n);

    var x = new Array(n + 1), y = new Array(n + 1);
    var alpha = 0.0;
    x[0] = 100.0; y[0] = 100.0;
    for (var i2 = 1; i2 <= n; i2++) {
      x[i2] = x[i2 - 1] + 15.0 * Math.cos(alpha);
      y[i2] = y[i2 - 1] + 15.0 * Math.sin(alpha);
      alpha += PI - angle[i2 + 1];
    }
    return { x: x, y: y, pt: pt, n: n };
  }

  function fp(v) { return v.toFixed(3); }
  function fmt(v) {
    var s = v.toFixed(3);
    if (s.length < 6 && s.charAt(0) !== '-') s = ' ' + s;
    return s;
  }

  function buildRnaplotSvg(sequence, db, opts) {
    opts = opts || {};
    var layoutType = opts.layout || 'naview';
    var parsed = ptableFromDotBracket(db);
    if (!parsed.ok) return { ok: false, error: __i18nT('s1') };
    var pt = parsed.pt;
    var n = pt[0];
    if (sequence.length !== n) return { ok: false, error: __i18nT('s2') };

    var res = (layoutType === 'simple') ? simpleCoords(pt) : naviewCoords(pt);

    if (layoutType === 'simple') {

      var Xs = [], Ys = [];
      for (var i = 0; i < n; i++) { Xs.push(res.x[i]); Ys.push(res.y[i]); }
      res = { x: Xs, y: Ys, pt: pt, n: n };
    }

    var X = res.x, Y = res.y;
    var xmin = Math.min.apply(null, X), xmax = Math.max.apply(null, X);
    var ymin = Math.min.apply(null, Y), ymax = Math.max.apply(null, Y);

    var yy = [];
    for (var i2 = 0; i2 < n; i2++) yy.push(ymin + ymax - Y[i2]);

    var size = Math.max(xmax - xmin, ymax - ymin) + 10;
    var scale = 452.0 / size;
    var tx = (size - xmin - xmax) / 2.0;
    var ty = (size - ymin - ymax) / 2.0;

    var out = [];
    out.push('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>');
    out.push('<svg xmlns="http://www.w3.org/2000/svg" height="452" width="452">');
    out.push('<script type="text/ecmascript">');
    out.push('      <![CDATA[');
    out.push('        var shown = 1;');
    out.push('        function click() {');
    out.push('             var seq = document.getElementById("seq");');
    out.push('             if (shown==1) {');
    out.push('               seq.setAttribute("style", "visibility: hidden");');
    out.push('               shown = 0;');
    out.push('             } else {');
    out.push('               seq.setAttribute("style", "visibility: visible");');
    out.push('               shown = 1;');
    out.push('             }');
    out.push('         }');
    out.push('        ]]>');
    out.push('<\/script>');
    out.push('  <rect style="stroke: white; fill: white" height="452" x="0" y="0" width="452" onclick="click(evt)" />');
    out.push('  <g transform="scale(' + scale.toFixed(6) + ',' + scale.toFixed(6) + ') translate(' + tx.toFixed(6) + ',' + ty.toFixed(6) + ')">');

    out.push('    <polyline style="stroke: black; fill: none; stroke-width: 1.5" id="outline" points="');
    for (var i3 = 0; i3 < n; i3++) out.push('      ' + fp(X[i3]) + ',' + fp(yy[i3]));
    out.push('    " />');

    out.push('    <g style="stroke: black; stroke-width: 1" id="pairs">');
    for (var i4 = 1; i4 <= n; i4++) {
      var j4 = pt[i4];
      if (j4 > i4) {
        out.push('      <line id="' + i4 + ',' + j4 + '" x1="' + fmt(X[i4 - 1]) + '" y1="' + fmt(yy[i4 - 1]) +
                 '" x2="' + fmt(X[j4 - 1]) + '" y2="' + fmt(yy[j4 - 1]) + '" />');
      }
    }
    out.push('    </g>');

    out.push('    <g style="font-family: SansSerif" transform="translate(-4.6, 4)" id="seq">');
    for (var i5 = 0; i5 < n; i5++) {
      var ch = sequence.charAt(i5);
      if ((opts.tAsU !== false) && (ch === 'T' || ch === 't')) ch = 'U';
      out.push('      <text x="' + fp(X[i5]) + '" y="' + fp(yy[i5]) + '">' + ch + '</text>');
    }
    out.push('    </g>');
    out.push('  </g>');
    out.push('</svg>');

    var svgText = out.join('\n') + '\n';
    svgText = padSvgCanvas(svgText, true);
    return { ok: true, svg: svgText, x: X, y: yy, pt: pt, n: n, scale: scale };
  }

  var API = {
    ptableFromDotBracket: ptableFromDotBracket,
    naviewCoords: naviewCoords,
    simpleCoords: simpleCoords,
    buildRnaplotSvg: buildRnaplotSvg
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else global.RnaplotLayout = API;

})(typeof window !== 'undefined' ? window : globalThis);

var rawRows = [];
var tableModel = null;
var rawSvgList = [];
var beautifulList = [];
var finalNoColorSvg = '';
var finalColorSvg = '';

function el(id) { return document.getElementById(id); }

function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function setTip(target, html) {
  target.className = 'tip-text';
  target.innerHTML = '';
  var holder = document.createElement('div');
  holder.innerHTML = String(html == null ? '' : html);
  var text = holder.textContent || '';
  if (window.showToast) window.showToast(text);
}

function splitLines(text) {
  return text.replace(/\r\n?/g, '\n').split('\n');
}

function pickDelim(text) {
  if (/\t/.test(text)) return '\t';
  var first = splitLines(text).filter(function (l) { return l.trim() !== ''; })[0] || '';
  if ((first.match(/,/g) || []).length >= 2) return ',';
  return null;
}

function splitRow(line, delim) {
  if (delim === null) return line.trim().split(/\s+/);
  return line.split(delim).map(function (s) { return s.trim(); });
}

var reSeq = /^[ACGTUNacgtun]+$/;
var reDB = /^[.()\[\]{}<>:_~,+\-]+$/;

function parseTable(text) {
  var lines = splitLines(text).filter(function (l) { return l.trim() !== ''; });
  if (lines.length < 2) return { error: 'header' };
  var delim = pickDelim(text);
  var rows = lines.map(function (l) { return splitRow(l, delim); });
  var ncol = rows.reduce(function (a, r) { return Math.max(a, r.length); }, 0);
  rows = rows.map(function (r) { while (r.length < ncol) r.push(''); return r; });
  var r0 = rows[0];
  var dataLike = false;
  for (var i = 0; i < r0.length; i++) {
    if (reSeq.test(r0[i]) && r0[i].length > 10) dataLike = true;
    if (reDB.test(r0[i]) && /[.()]/.test(r0[i]) && r0[i].length > 10) dataLike = true;
  }
  if (dataLike) return { error: 'header' };
  return { rows: rows.slice(1), header: r0, ncol: ncol, delim: delim };
}

function guessMap(t) {
  var head = t.header || [];
  var map = { name: 0, seq: 1, struct: 2, acStart: -1 };
  var found = {};
  for (var i = 0; i < head.length; i++) {
    var h = String(head[i]).toLowerCase();
    if (found.name === undefined && (((/(name|名称|编号|基因|gene|trna)/.test(h) && !/(seq|序列|sequence)/.test(h))) || /(^|[^a-z])id$/.test(h))) { found.name = i; continue; }
    if (found.seq === undefined && /(seq|序列|sequence)/.test(h)) { found.seq = i; continue; }
    if (found.struct === undefined && /(struct|结构|secondary|dot|db|ss|vienna|括号)/.test(h)) { found.struct = i; continue; }
    if (found.acStart === undefined && /(anticodon|反密码子|acc|^ac$|^ac[_\-\s])/.test(h)) { found.acStart = i; continue; }
  }
  if (found.seq !== undefined) map.seq = found.seq;
  if (found.struct !== undefined) map.struct = found.struct;
  if (found.name !== undefined) map.name = found.name;
  if (found.acStart !== undefined) map.acStart = found.acStart;
  if (found.seq === undefined || found.struct === undefined) {
    var seqCol = -1, dbCol = -1;
    for (var r = 0; r < Math.min(t.rows.length, 3); r++) {
      for (var c = 0; c < t.rows[r].length; c++) {
        var v = t.rows[r][c];
        if (seqCol < 0 && reSeq.test(v) && v.length > 10) seqCol = c;
        if (dbCol < 0 && reDB.test(v) && /[.()]/.test(v) && v.length > 10) dbCol = c;
      }
    }
    if (seqCol >= 0) map.seq = seqCol;
    if (dbCol >= 0) map.struct = dbCol;
  }
  return map;
}

function fillSelects(t, map) {
  var sels = [el('selName'), el('selSeq'), el('selStruct'), el('selAcStart')];
  var opts = '';
  for (var i = 0; i < t.ncol; i++) {
    var label = String(t.header[i] || '').trim() || (__i18nT('s42') + (i + 1) + __i18nT('sResidual1'));
    opts += '<option value="' + i + '">' + escapeHtml(label) + '</option>';
  }
  sels[0].innerHTML = opts;
  sels[1].innerHTML = opts;
  sels[2].innerHTML = opts;
  sels[3].innerHTML = __i18nT('s3') + opts;
  sels[0].value = String(map.name);
  sels[1].value = String(map.seq);
  sels[2].value = String(map.struct);
  sels[3].value = String(map.acStart);
}

function renderPreview() {
  var wrap = el('previewWrap');
  var tbl = el('originTable');
  if (!tableModel) {
    wrap.style.display = 'none';
    tbl.innerHTML = '';
    return;
  }
  var html = '<thead><tr>';
  tableModel.header.forEach(function (h) { html += '<th>' + escapeHtml(String(h)) + '</th>'; });
  html += '</tr></thead><tbody>';
  tableModel.rows.forEach(function (r) {
    html += '<tr>';
    r.forEach(function (c) { html += '<td>' + escapeHtml(String(c)) + '</td>'; });
    html += '</tr>';
  });
  html += '</tbody>';
  tbl.innerHTML = html;
  wrap.style.display = 'block';
}

function buildRowsFromUI() {
  var t = tableModel;
  if (!t) return { rows: [], bad: 0 };
  var iName = parseInt(el('selName').value, 10);
  var iSeq = parseInt(el('selSeq').value, 10);
  var iStruct = parseInt(el('selStruct').value, 10);
  var iAcs = parseInt(el('selAcStart').value, 10);
  var out = [];
  var bad = 0;
  t.rows.forEach(function (r, idx) {
    var seq = String(r[iSeq] || '').toUpperCase().replace(/[^ACGTUN]/g, '');
    var db = String(r[iStruct] || '').trim();
    var name = String(r[iName] || '').trim() || ('tRNA_' + (idx + 1));
    if (!seq || !db || seq.length !== db.length) { bad++; return; }
    var acS = iAcs >= 0 ? parseInt(String(r[iAcs] || '').replace(/[^0-9]/g, ''), 10) : NaN;
    var acOK = !isNaN(acS) && acS >= 1 && acS <= seq.length;
    out.push({ name: name, seq: seq, db: db,
               acStart: acOK ? acS : 0,
               acEnd: acOK ? Math.min(acS + 2, seq.length) : 0 });
  });
  var cbSort = el('chkSortName');
  if (cbSort && cbSort.checked) {
    out.sort(function (a, b) {
      return String(a.name).localeCompare(String(b.name), 'zh-Hans-CN', { numeric: true, sensitivity: 'base' });
    });
  }
  return { rows: out, bad: bad };
}

function loadFromText() {
  var text = el('dataInput').value || '';
  var tip = el('msgTip');
  if (!text.trim()) {
    var mode = document.querySelector('input[name="inputMode"]:checked').value;
    setTip(tip, '❌ ' + (mode === 'file' ? __i18nT('s4') : __i18nT('s5')), 'error');
    return;
  }
  var t = parseTable(text);
  if (t.error === 'header') {
    setTip(tip, __i18nT('s6'), 'error');
    return;
  }
  tableModel = t;
  fillSelects(t, guessMap(t));
  rawRows = [];
  renderPreview();
  setTip(tip, __i18nT('s7') + t.rows.length + __i18nT('s8') + t.ncol + __i18nT('s9'), 'success');
  el('runBtn').disabled = t.rows.length === 0;
}

function loadTable() {
  var mode = document.querySelector('input[name="inputMode"]:checked').value;
  var fi = el('fileInput');
  if (mode === 'file' && (!fi.files || !fi.files.length)) { fi.click(); return; }
  loadFromText();
}

function loadSample() {
  var r = document.querySelector('input[name="inputMode"][value="text"]');
  if (r) { r.checked = true; switchInput(); }
  el('dataInput').value = el('sampleData').textContent.replace(/\s+$/, '');
  loadFromText();
}

function switchInput() {
  var mode = document.querySelector('input[name="inputMode"]:checked').value;
  var fi = el('fileInput');
  var ta = el('dataInput');
  if (mode === 'file') {
    fi.disabled = false;
    ta.disabled = true;
    ta.value = '';
  } else {
    fi.disabled = true;
    fi.value = '';
    ta.disabled = false;
  }
  tableModel = null;
  rawRows = [];
  el('msgTip').className = 'tip-text';
  el('msgTip').innerHTML = '';
  el('previewWrap').style.display = 'none';
  el('originTable').innerHTML = '';
  el('runBtn').disabled = true;
}

function onMapChange() {
  if (!tableModel) return;
  rawRows = [];
  el('runBtn').disabled = tableModel.rows.length === 0;
}

function getOpts() {
  return {
    layout: el('layoutSelect').value,
    tAsU: el('tAsU').checked,
    scale: parseFloat(el('sizeWeight').value) || 1.4,
    perRow: Math.max(1, parseInt(el('perRow').value, 10) || 4),
    horGap: Math.max(0, parseInt(el('horGap').value, 10) || 0),
    verGap: Math.max(0, parseInt(el('verGap').value, 10) || 0),
    pairColor: el('pairColor').value,
    adjColor: el('adjColor').value,
    baseFill: el('baseFill').value,
    baseStroke: el('baseStroke').value,
    colors: { A: el('colorA').value, U: el('colorU').value, G: el('colorG').value, C: el('colorC').value },
    showAdj: el('chkAdj').checked,
    showPair: el('chkPair').checked,
    showCircle: el('chkCircle').checked,
    showLetter: el('chkLetter').checked,
    letterColor: el('letterColor').value,
    showAc: el('chkAc').checked,
    showAcText: el('chkAcText').checked,
    acStroke: el('acStroke').value,
    acFill: el('acFill').value,
    acText: el('acText').value,
    acWidth: parseFloat(el('acWidth').value) || 0,
    acRadius: parseFloat(el('acRadius').value) || 0,
    autoFit: el('autoFit').checked,
    nameSize: parseFloat(el('nameSize').value) || 20,
    nameBold: el('nameBold').checked,
    nameItalic: el('nameItalic').checked
  };
}

function padSvgCanvas(svgText, whiteBg) {
  if (!svgText || typeof document === 'undefined') return svgText;
  var openMatch = svgText.match(/<svg[^>]*>/i);
  var closeAt = svgText.lastIndexOf('</svg>');
  if (!openMatch || closeAt < 0) return svgText;
  var host = document.createElement('div');
  host.setAttribute('style', 'position:fixed;left:-100000px;top:0;width:1200px;height:1200px;visibility:hidden;');
  host.innerHTML = svgText;
  document.body.appendChild(host);
  var root = host.getElementsByTagName('svg')[0];
  if (!root) { document.body.removeChild(host); return svgText; }
  var W = parseFloat(root.getAttribute('width')) || 452;
  var H = parseFloat(root.getAttribute('height')) || 452;
  var kids = root.children;
  var rects = [];
  for (var i = 0; i < kids.length; i++) {
    if (kids[i].tagName.toLowerCase() === 'rect') rects.push(kids[i]);
  }
  for (var r = 0; r < rects.length; r++) root.removeChild(rects[r]);
  var box = null;
  try { box = root.getBBox(); } catch (e) { box = null; }
  document.body.removeChild(host);
  if (!box || !isFinite(box.width) || !isFinite(box.height)) return svgText;

  var gap = 10;
  var overT = Math.max(0, -box.y);
  var overR = Math.max(0, box.x + box.width - W);
  var overB = Math.max(0, box.y + box.height - H);
  var needL = Math.max(0, 24 - box.x);
  if (needL < 0.5 && overR < 0.5 && overT < 0.5 && overB < 0.5) return svgText;

  var dx = needL > 0.5 ? Math.ceil(needL) : 0;
  var dy = overT > 0.5 ? Math.ceil(overT + gap) : 0;
  var nw = W + dx + (overR > 0.5 ? Math.ceil(overR + gap) : 0);
  var nh = H + dy + (overB > 0.5 ? Math.ceil(overB + gap) : 0);

  var openTag = openMatch[0];
  var newOpen = openTag.replace(/width="[^"]*"/i, 'width="' + nw + '"').replace(/height="[^"]*"/i, 'height="' + nh + '"');
  var inner = svgText.slice(svgText.indexOf(openTag) + openTag.length, closeAt);
  var bg = whiteBg ? '<rect x="0" y="0" width="' + nw + '" height="' + nh + '" fill="#ffffff"/>' : '';
  return svgText.slice(0, svgText.indexOf(openTag)) + newOpen + bg +
         '<g transform="translate(' + dx + ',' + dy + ')">' + inner + '</g></svg>';
}

function extractTextInfo(svgStr) {
  var regText = /<text\b[^>]*x="([^"]+)"[^>]*y="([^"]+)"[^>]*>(.*?)<\/text>/g;
  var textList = [];
  var m;
  while ((m = regText.exec(svgStr)) !== null) {
    textList.push([parseFloat(m[1]), parseFloat(m[2]), m[3].toUpperCase().replace(/T/g, 'U')]);
  }
  return textList;
}

function getPairLines(svgStr, pairColor) {
  var regLine = /<line\b[^>]*x1="([^"]+)"[^>]*y1="([^"]+)"[^>]*x2="([^"]+)"[^>]*y2="([^"]+)"[^>]*>/g;
  var res = '';
  var m;
  while ((m = regLine.exec(svgStr)) !== null) {
    res += '<line x1="' + m[1] + '" y1="' + m[2] + '" x2="' + m[3] + '" y2="' + m[4] +
           '" stroke="' + pairColor + '" stroke-width="1"/>';
  }
  return res;
}

function computeFit(textList, o) {
  if (!o.autoFit) return { auto: false, scale: o.scale, tx: 45, ty: 45 };
  var R = 7;
  var xs = textList.map(function (p) { return p[0]; });
  var ys = textList.map(function (p) { return p[1]; });
  var xmin = Math.min.apply(null, xs) - R, xmax = Math.max.apply(null, xs) + R;
  var ymin = Math.min.apply(null, ys) - R, ymax = Math.max.apply(null, ys) + R;
  var w = Math.max(xmax - xmin, 1e-6), h = Math.max(ymax - ymin, 1e-6);
  var padL = 22, padR = 22, padT = Math.max(42, (o.nameSize || 20) + 22), padB = 20;
  var s = Math.min((452 - padL - padR) / w, (452 - padT - padB) / h);
  return { auto: true, scale: s, tx: padL / s - xmin, ty: padT / s - ymin };
}

function sanitize(s) {
  return String(s).replace(/[\\/:*?"<>|\s]+/g, '_').replace(/_+$/, '') || 'tRNA';
}

function buildBeautified(rawSvg, name, row, o) {
  var t = extractTextInfo(rawSvg);
  var fit = computeFit(t, o);
  var inner = '<g style="font-family: Times New Roman" transform="translate(-4.6, 4)" id="seq">';
  var i;

  if (o.showAdj) {
    for (i = 0; i < t.length - 1; i++) {
      inner += '<line x1="' + t[i][0] + '" y1="' + t[i][1] + '" x2="' + t[i + 1][0] +
               '" y2="' + t[i + 1][1] + '" stroke="' + o.adjColor + '" stroke-width="1"/>';
    }
  }
  if (o.showPair) inner += getPairLines(rawSvg, o.pairColor);

  var acS = -1, acE = -1;
  if (o.showAc && row && row.acStart > 0) {
    acS = row.acStart - 1;
    acE = Math.min((row.acEnd || row.acStart + 2) - 1, t.length - 1);
    if (acS >= 0 && acS < t.length) {
      for (i = acS; i <= acE; i++) {
        inner += '<circle cx="' + t[i][0] + '" cy="' + t[i][1] + '" r="' + o.acRadius +
                 '" fill="' + o.acFill + '" stroke="' + o.acStroke + '" stroke-width="' + o.acWidth + '"/>';
      }
    }
  } else {
    acS = -1;
  }

  if (o.showCircle || o.showLetter) {
    for (i = 0; i < t.length; i++) {
      if (o.showCircle) {
        inner += '<circle cx="' + t[i][0] + '" cy="' + t[i][1] + '" r="5" fill="' + o.baseFill +
                 '" stroke="' + o.baseStroke + '" />\n';
      }
      if (o.showLetter) {
        inner += '<text x="' + t[i][0] + '" y="' + t[i][1] +
                 '" text-anchor="middle" dy="3.33333" font-size="10" fill="' + o.letterColor + '">' + t[i][2] + '</text>\n';
      }
    }
  }
  if (acS >= 0 && o.showAcText) {
    var cx = 0, cy = 0;
    for (i = 0; i < t.length; i++) { cx += t[i][0]; cy += t[i][1]; }
    cx /= t.length;
    cy /= t.length;
    var mid = Math.round((acS + acE) / 2);
    var vx = t[mid][0] - cx, vy = t[mid][1] - cy;
    var vlen = Math.sqrt(vx * vx + vy * vy) || 1;
    var label = row.acSeq || row.seq.slice(acS, acE + 1);
    if (o.tAsU) label = label.replace(/T/g, 'U');
    inner += '<text x="' + (t[mid][0] + vx / vlen * (o.acRadius + 8)).toFixed(2) + '" y="' +
             (t[mid][1] + vy / vlen * (o.acRadius + 8)).toFixed(2) +
             '" text-anchor="middle" font-size="11" font-family="Arial" fill="' + o.acText + '">' +
             escapeHtml(label) + '</text>';
  }
  inner += '</g>';

  var head = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n' +
             '<svg xmlns="http://www.w3.org/2000/svg" height="452" width="452">\n' +
             '  <rect style="stroke: none; fill: none" height="452" x="0" y="0" width="452" onclick="click(evt)" />\n';
  var nm = escapeHtml(name);
  var nStyle = (o.nameBold ? ' font-weight="bold"' : '') + (o.nameItalic ? ' font-style="italic"' : '');
  if (fit.auto) {
    head += '  <g transform="translate(' + fit.tx.toFixed(4) + ',' + fit.ty.toFixed(4) + ') scale(' +
            fit.scale.toFixed(6) + ')">\n' + inner + '\n  </g>\n';
    head += '  <g style="font-family: Times New Roman" id="name"><text font-size="' + o.nameSize + '"' + nStyle +
            ' x="22" y="' + ((o.nameSize || 20) + 10) + '">' + nm + '</text></g>\n';
  } else {
    head += '  <g transform="scale(' + fit.scale + ') translate(' + fit.tx + ',' + fit.ty + ')">\n' +
            '  <g style="font-family: Times New Roman" id="name">\n' +
            '      <text font-size="' + o.nameSize + '"' + nStyle + ' x="1" y="10">' + nm + '</text>\n  </g>\n' +
            inner + '\n  </g>\n';
  }
  head += '</svg>';
  return { name: 'modified_' + sanitize(name) + '.svg', content: padSvgCanvas(head, false) };
}

function removeXmlDecl(svg) { return svg.replace(/<\?xml[^>]*\?>\s*/gi, ''); }

function getSvgSize(svg) {
  var w = svg.match(/width="([^"]+)"/);
  var h = svg.match(/height="([^"]+)"/);
  return { w: parseFloat(w ? w[1] : '452'), h: parseFloat(h ? h[1] : '452') };
}

function mergeHorizontal(svgArr, gap) {
  var totalW = 0, maxH = 0, list = [];
  svgArr.forEach(function (s) {
    var noXml = removeXmlDecl(s);
    var size = getSvgSize(noXml);
    list.push({ content: noXml, w: size.w, h: size.h });
    totalW += size.w;
    if (maxH < size.h) maxH = size.h;
  });
  totalW += gap * (list.length - 1);
  var out = '<?xml version="1.0" encoding="UTF-8" standalone="no"?>\n' +
            '<svg xmlns="http://www.w3.org/2000/svg" width="' + totalW + '" height="' + maxH + '">';
  var x = 0;
  list.forEach(function (item) {
    var inner = item.content.replace(/<svg[^>]*>/i, '').replace(/<\/svg>/i, '');
    out += '<g transform="translate(' + x + ',0)">' + inner + '</g>';
    x += item.w + gap;
  });
  out += '</svg>';
  return out;
}

function mergeVertical(groupArr, gap) {
  var maxW = 0, totalH = 0, list = [];
  groupArr.forEach(function (s) {
    var noXml = removeXmlDecl(s);
    var size = getSvgSize(noXml);
    list.push({ content: noXml, w: size.w, h: size.h });
    if (maxW < size.w) maxW = size.w;
    totalH += size.h;
  });
  totalH += gap * (list.length - 1);
  var out = '<?xml version="1.0" encoding="UTF-8" standalone="no"?>\n' +
            '<svg xmlns="http://www.w3.org/2000/svg" width="' + maxW + '" height="' + totalH + '">';
  var y = 0;
  list.forEach(function (item) {
    var inner = item.content.replace(/<svg[^>]*>/i, '').replace(/<\/svg>/i, '');
    out += '<g transform="translate(0,' + y + ')">' + inner + '</g>';
    y += item.h + gap;
  });
  out += '</svg>';
  return out;
}

function colorCircle(svg, colorMap) {
  var lines = svg.split('\n');
  var res = '';
  for (var i = 0; i < lines.length; i++) {
    if (lines[i].indexOf('<circle cx') >= 0 && lines[i].indexOf('r="5"') >= 0) {
      var ch = '';
      for (var j = i + 1; j < lines.length; j++) {
        var m = lines[j].match(/([A-Z])<\/text>/);
        if (m) { ch = m[1]; break; }
      }
      if (ch && colorMap[ch]) lines[i] = lines[i].replace(/#ffffff|white/gi, colorMap[ch]);
    }
    res += lines[i] + '\n';
  }
  return res;
}

function downloadFile(content, fileName) {
  var blob = new Blob([content], { type: 'image/svg+xml' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(a.href);
}

function svgToImgSrc(svg) {
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

function toggleAll(box, kind) {
  var checks = document.querySelectorAll('.batch-check[data-kind="' + kind + '"]');
  for (var i = 0; i < checks.length; i++) checks[i].checked = box.checked;
}

function downloadBatch(kind) {
  var checks = document.querySelectorAll('.batch-check[data-kind="' + kind + '"]:checked');
  if (!checks.length) { alert(__i18nT('s16')); return; }
  var list = kind === 'raw' ? rawSvgList : beautifulList;
  for (var i = 0; i < checks.length; i++) {
    var idx = parseInt(checks[i].getAttribute('data-idx'), 10);
    if (!list[idx]) continue;
    (function (item, k) {
      setTimeout(function () { downloadFile(item.content, item.name); }, k * 120);
    })(list[idx], i);
  }
}

function renderResults() {
  var box = el('resultContainer');
  var html = __i18nT('s17') +
             '<div class="batch-container"><div class="batch-head">' +
             __i18nT('s18') +
             __i18nT('s19') +
             '</div><div class="batch-scroll">';
  rawSvgList.forEach(function (item, i) {
    html += '<div class="batch-item"><label class="batch-label">' +
            '<input type="checkbox" class="batch-check" data-kind="raw" data-idx="' + i + '">' +
            '<img class="batch-thumb" src="' + svgToImgSrc(item.content) + '">' +
            '<span>' + escapeHtml(item.name) + '</span></label>' +
            '<button class="btn btn-sm" onclick="downloadFile(rawSvgList[' + i + '].content, rawSvgList[' + i + __i18nT('s20');
  });
  html += '</div></div></div>';

  if (finalColorSvg) {
    html += __i18nT('s21') +
            '<img class="comp-preview" src="' + svgToImgSrc(finalColorSvg) + '">' +
            __i18nT('s22');
  }
  if (finalNoColorSvg) {
    html += __i18nT('s23') +
            '<img class="comp-preview" src="' + svgToImgSrc(finalNoColorSvg) + '">' +
            __i18nT('s24');
  }

  html += __i18nT('s25') +
          '<div class="batch-container"><div class="batch-head">' +
          __i18nT('s26') +
          __i18nT('s27') +
          '</div><div class="batch-scroll">';
  beautifulList.forEach(function (item, i) {
    html += '<div class="batch-item"><label class="batch-label">' +
            '<input type="checkbox" class="batch-check" data-kind="beau" data-idx="' + i + '">' +
            '<img class="batch-thumb" src="' + svgToImgSrc(item.content) + '">' +
            '<span>' + escapeHtml(item.name) + '</span></label>' +
            '<button class="btn btn-sm" onclick="downloadFile(beautifulList[' + i + '].content, beautifulList[' + i + __i18nT('s28');
  });
  html += '</div></div></div>';
  box.innerHTML = html;
}

function runAll() {
  var tip = el('runTip');
  var skipped = 0;
  if (tableModel) {
    var tmp = buildRowsFromUI();
    rawRows = tmp.rows;
    skipped = tmp.bad || 0;
  }
  if (!rawRows.length) {
    var emptyMsg = __i18nT('s12') + rawRows.length + __i18nT('s13');
    if (skipped) emptyMsg += __i18nT('s14') + skipped + __i18nT('s15');
    setTip(tip, emptyMsg, skipped ? 'warn' : 'error');
    return;
  }
  var o = getOpts();
  setTip(tip, __i18nT('s30'), 'warn');

  rawSvgList = [];
  beautifulList = [];
  var errs = [];

  rawRows.forEach(function (row) {
    var res;
    try {
      res = RnaplotLayout.buildRnaplotSvg(row.seq, row.db, { layout: o.layout, tAsU: o.tAsU });
    } catch (e) {
      errs.push(row.name + __i18nT('s31') + e.message);
      return;
    }
    if (!res.ok) { errs.push(row.name + __i18nT('s32') + (res.error || __i18nT('s33'))); return; }
    rawSvgList.push({ name: sanitize(row.name) + '_rnaplot.svg', content: res.svg, row: row });
    beautifulList.push(buildBeautified(res.svg, row.name, row, o));
  });

  var skipNote = skipped ? __i18nT('s14') + skipped + __i18nT('s15') : '';

  if (!beautifulList.length) {
    setTip(tip, __i18nT('s34') + escapeHtml(errs.slice(0, 3).join('；')) + skipNote, 'error');
    return;
  }

  var groups = [];
  var pureArr = beautifulList.map(function (x) { return x.content; });
  for (var i = 0; i < pureArr.length; i += o.perRow) {
    groups.push(mergeHorizontal(pureArr.slice(i, i + o.perRow), o.horGap));
  }
  finalNoColorSvg = mergeVertical(groups, o.verGap);
  finalColorSvg = colorCircle(finalNoColorSvg, o.colors);

  renderResults();

  var msg = __i18nT('s35') + beautifulList.length + __i18nT('s36');
  if (errs.length) msg += __i18nT('s37') + errs.length + __i18nT('s38') + escapeHtml(errs[0]) + '）';
  msg += skipNote;
  setTip(tip, msg, 'success');
  setTip(el('resTip'), __i18nT('s39') + rawSvgList.length +
                        __i18nT('s40') + beautifulList.length + __i18nT('s41'), 'success');
}

(function bind() {
  var fi = el('fileInput');
  if (fi) {
    fi.addEventListener('change', function (e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      var r = new FileReader();
      r.onload = function (ev) {
        var ta = el('dataInput');
        var wasOff = ta.disabled;
        ta.disabled = false;
        ta.value = String(ev.target.result || '');
        if (wasOff) ta.disabled = true;
        loadFromText();
      };
      r.readAsText(f, 'UTF-8');
    });
  }
  ['selName', 'selSeq', 'selStruct', 'selAcStart', 'chkSortName'].forEach(function (id) {
    var s = el(id);
    if (s) s.addEventListener('change', onMapChange);
  });
})();
