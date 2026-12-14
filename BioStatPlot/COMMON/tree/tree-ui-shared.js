(function (global) {
'use strict';
const C = global.TreeCore;
const T = global.TreeTraverse;
const I = global.TreeI18N;

function escapeHtml(s) { return String(s).replace(/[&<>"]/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch])); }
function escapeAttr(s) { return escapeHtml(s).replace(/'/g, "&#39;"); }

function randomPaletteHslToHex(h, s, l) {
  s /= 100;
  l /= 100;
  const k = n => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = n => {
    const v = l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return Math.round(255 * v).toString(16).padStart(2, '0');
  };
  return '#' + f(0) + f(8) + f(4);
}

function buildRandomPaletteText(count) {
  const start = Math.random() * 360;
  const colors = [];
  for (let i = 0; i < count; i++) {
    const hue = (start + i * 360 / count + (Math.random() * 20 - 10) + 360) % 360;
    const saturation = 55 + Math.floor(Math.random() * 25);
    const lightness = 42 + Math.floor(Math.random() * 16);
    colors.push(randomPaletteHslToHex(hue, saturation, lightness));
  }
  return colors.join(' ');
}

function showExternalPaletteDialog(initialValue, onApply) {
  let overlay = document.getElementById('tree-external-palette-dialog');
  if (!overlay) {
    const pickerUrl = window.location.pathname.indexOf('/en/') >= 0
      ? '../../en/063.Image_color_extractor.html'
      : '../../ch/063.Image_color_extractor.html';
    overlay = document.createElement('div');
    overlay.id = 'tree-external-palette-dialog';
    overlay.className = 'bdt-modal-overlay';
    overlay.innerHTML = `<div class="bdt-modal-content"><div class="bdt-modal-header"><span>${escapeHtml(I.t('paletteImportExternal'))}</span><button type="button" class="bdt-modal-close" aria-label="Close">×</button></div><div class="bdt-modal-body"><textarea class="bdt-modal-input" rows="4" placeholder="${escapeHtml(I.t('paletteExternalPlaceholder'))}"></textarea><div class="bdt-modal-picker">${escapeHtml(I.t('paletteExternalPickerHint'))}<a href="${pickerUrl}" target="_blank" rel="noopener">${escapeHtml(I.t('paletteExternalPickerLink'))}</a></div><div class="bdt-modal-hint"></div></div><div class="bdt-modal-footer"><button type="button" class="btn btn-modal-outline bdt-modal-btn-random">${escapeHtml(I.t('paletteExternalRandom'))}</button><div class="bdt-modal-actions"><button type="button" class="btn btn-modal-outline bdt-modal-btn-cancel">${escapeHtml(I.t('paletteExternalCancel'))}</button><button type="button" class="btn bdt-modal-btn-primary">${escapeHtml(I.t('paletteExternalApply'))}</button></div></div></div>`;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', e => {
      if (e.target === overlay || e.target.classList.contains('bdt-modal-close')) overlay.style.display = 'none';
    });
  }
  const input = overlay.querySelector('.bdt-modal-input');
  const hint = overlay.querySelector('.bdt-modal-hint');
  const randomBtn = overlay.querySelector('.bdt-modal-btn-random');
  const cancelBtn = overlay.querySelector('.bdt-modal-btn-cancel');
  const applyBtn = overlay.querySelector('.bdt-modal-btn-primary');
  input.value = initialValue || '';
  hint.textContent = '';
  overlay.style.display = 'flex';
  input.focus();
  input.select();
  randomBtn.onclick = () => {
    input.value = buildRandomPaletteText(8);
    hint.textContent = '';
    input.focus();
  };
  cancelBtn.onclick = () => { overlay.style.display = 'none'; };
  applyBtn.onclick = () => {
    const colors = global.TreePalette.parseExternalColors(input.value);
    if (!colors.length) {
      hint.textContent = I.t('paletteExternalEmpty');
      return;
    }
    overlay.style.display = 'none';
    onApply(colors, input.value);
  };
}

function renderGroupPaletteDropdown(container, opts) {
  opts = opts || {};
  if (!container || !global.TreePalette) return;
  const pal = global.TreePalette;
  const externalNames = [pal.EXTERNAL_IMPORT, pal.EXTERNAL_RANDOM]
    .concat(pal.exportCustomPalettes().map(def => def.name));
  const groups = [
    { key: "external", label: I.t('paletteGroupExternal'), names: externalNames },
    { key: "d3", label: I.t('paletteGroupD3'), names: ["tableau10","category10","set1","set2","set3","paired","dark2","accent","pastel1","pastel2"] },
    { key: "ggsci", label: I.t('paletteGroupGgsci'), names: ["npg","aaas","nejm","lancet","jama","bmj","jco","locuszoom","uchicago","startrek","tron","futurama","rickandmorty","simpsons"] },
    { key: "other", label: I.t('paletteGroupOther'), names: ["okabeito","ibm","tolBright","tolVibrant","tolMuted","tolLight","tolHighContrast","tolMediumContrast","kelly","ggplotHue"] }
  ];
  let current = opts.selected || (global.TreeRanges && global.TreeRanges.ringPalette) || "tableau10";
  if (current === pal.EXTERNAL_IMPORT) current = "tableau10";

  function schemeColors(name) {
    try { return pal.getCategoricalScheme(name) || []; } catch (_) { return []; }
  }
  function swatchesHtml(name) {
    let cols = schemeColors(name);
    if (!cols.length) cols = ["#cccccc"];
    return `<div class="palette-swatches-mini">${cols.map(c => `<div style="background:${c}"></div>`).join('')}</div>`;
  }
  function displayName(name) {
    if (name === pal.EXTERNAL_IMPORT) return I.t('paletteImportExternal');
    if (name === pal.EXTERNAL_RANDOM) return I.t('paletteUniquePerGroup');
    if (pal.exportCustomPalettes().some(def => def.name === name)) {
      const label = I.t('paletteGroupExternal');
      return label + (/[\u4e00-\u9fff]$/.test(label) ? '' : ' ') + (parseInt(String(name).slice(8), 10) || '');
    }
    return name;
  }

  container.innerHTML = "";
  container.className = "palette-select-wrap";
  const trigger = document.createElement("div");
  trigger.className = "palette-select-trigger";
  trigger.innerHTML = `<span class="palette-name">${escapeHtml(displayName(current))}</span><span class="palette-preview-slot">${swatchesHtml(current)}</span><span class="caret">▼</span>`;
  const dropdown = document.createElement("div");
  dropdown.className = "palette-select-dropdown";
  groups.forEach(g => {
    const gl = document.createElement("div");
    gl.className = "palette-group-label";
    gl.dataset.group = g.key;
    gl.textContent = g.label;
    dropdown.appendChild(gl);
    g.names.forEach(name => {
      const opt = document.createElement("div");
      opt.className = "palette-option" + (name === current ? " active" : "");
      opt.dataset.value = name;
      opt.dataset.group = g.key;
      if (name === pal.EXTERNAL_IMPORT) {
        opt.classList.add("palette-external-import");
        opt.innerHTML = `<span class="palette-name">${escapeHtml(I.t('paletteImportExternal'))}</span><span class="palette-external-plus">＋</span><span class="palette-check">✓</span>`;
        opt.addEventListener("click", e => {
          e.stopPropagation();
          container.classList.remove("open");
          showExternalPaletteDialog('', colors => {
            const name = pal.registerCustomPalette(colors);
            if (!name) return;
            renderGroupPaletteDropdown(container, Object.assign({}, opts, { selected: name }));
            if (opts.onSelect) opts.onSelect(name);
          });
        });
        dropdown.appendChild(opt);
        return;
      }
      opt.innerHTML = `<span class="palette-name">${escapeHtml(displayName(name))}</span>${swatchesHtml(name)}<span class="palette-check">✓</span>`;
      opt.addEventListener("click", e => {
        e.stopPropagation();
        current = name;
        trigger.querySelector(".palette-name").textContent = displayName(name);
        trigger.querySelector(".palette-preview-slot").innerHTML = swatchesHtml(name);
        dropdown.querySelectorAll(".palette-option").forEach(o => o.classList.toggle("active", o.dataset.value === name));
        container.classList.remove("open");
        if (opts.onSelect) opts.onSelect(name);
      });
      dropdown.appendChild(opt);
    });
  });
  trigger.addEventListener("click", e => {
    e.stopPropagation();
    document.querySelectorAll(".palette-select-wrap.open").forEach(el => { if (el !== container) el.classList.remove("open"); });
    container.classList.toggle("open");
  });
  container.appendChild(trigger);
  container.appendChild(dropdown);
  if (!document.__paletteDropdownClickBound) {
    document.__paletteDropdownClickBound = true;
    document.addEventListener("click", () => { document.querySelectorAll(".palette-select-wrap.open").forEach(el => el.classList.remove("open")); });
  }
}

let drag = null, legendDrag = null, moveDrag = null, scaleDrag = null;
let trackDrag = null, nodeLabelDrag = null, lengthLabelDrag = null, pieMarkerDrag = null;
let connectDrag = null;
let moveLineEl = null, moveRingEl = null;
let suppressSvgClick = false;

function clientToSvg(svg, cx, cy) {
  const pt = svg.createSVGPoint();
  pt.x = cx; pt.y = cy;
  const ctm = svg.getScreenCTM();
  return ctm ? pt.matrixTransform(ctm.inverse()) : { x: cx, y: cy };
}
function nodeSize(n) { return T.isLeaf(n) ? 4.5 : 3.8; }

function legendSoloId() {
  const Tk = global.TreeTracks;
  return (Tk && Tk.legendSoloId) ? Number(Tk.legendSoloId) || 0 : 0;
}

function legendBoxId(el) {
  if (!el || !el.getAttribute) return 0;
  const raw = el.getAttribute("data-legend-id");
  if (raw != null && raw !== "") {
    const v = Number(raw);
    if (Number.isFinite(v)) return v;
  }
  if (el.getAttribute("data-legend-range") === "1") return -1;
  return Number(el.getAttribute("data-track-id")) || 0;
}

function pinLegendAt(el, x, y) {
  const id = legendBoxId(el);
  if (id === -1) {
    const R = global.TreeRanges;
    if (R) { R.rangeLegendX = x; R.rangeLegendY = y; }
    return true;
  }
  if (!id) return false;
  const t = global.TreeTracks && global.TreeTracks.tracks.find(tr => tr.id === id);
  if (!t) return false;
  t.legendX = x; t.legendY = y;
  return true;
}
function setLegendSoloId(v) {
  if (global.TreeTracks) global.TreeTracks.legendSoloId = Number(v) || 0;
  if (global.TreeTracks && global.TreeTracks.syncLegendSoloClass) global.TreeTracks.syncLegendSoloClass();
}

function enableDrag(svg) {
  if (!svg || svg.dataset.dragBound === "1") return;
  svg.dataset.dragBound = "1";
  let legendRaf = null;
  let legendPending = null;
  let legendLastTap = { t: 0, id: -1 };

  svg.addEventListener("pointerdown", e => {
    if (e.button !== 0) return;
    const st = C.state;
    const vb = C.getViewBox();
    const legendEl = e.target.closest && e.target.closest(".legend-box");
    if (legendEl) {
      const rect = svg.getBoundingClientRect();
      
      const clickedId = legendBoxId(legendEl);
      const now = Date.now();
      const isDouble = (now - legendLastTap.t < 350) && legendLastTap.id === clickedId;
      legendLastTap = { t: now, id: clickedId };
      if (isDouble) {
        e.preventDefault(); e.stopPropagation();
        
        legendDrag = null;
        setLegendSoloId(legendSoloId() === clickedId ? 0 : clickedId);
        return;
      }
      const solo = !!clickedId && clickedId === legendSoloId();
      
      
      let els;
      if (solo) els = [legendEl];
      else {
        const colAttr = legendEl.getAttribute && legendEl.getAttribute("data-legend-col");
        if (colAttr != null && colAttr !== "") {
          const sameCol = Array.prototype.slice.call(svg.querySelectorAll(".legend-box"))
            .filter(el => el.getAttribute && el.getAttribute("data-legend-col") === colAttr);
          els = sameCol.length ? sameCol : [legendEl];
        } else {
          els = Array.prototype.slice.call(svg.querySelectorAll(".legend-box"));
        }
      }
      const items = [];
      els.forEach(el => {
        const tr = el.getAttribute("transform") || "";
        const m = tr.match(/translate\(([-\d.]+)\s+([-\d.]+)\)/);
        const id = legendBoxId(el);
        items.push({
          el,
          id,
          isRange: id === -1,
          x0: m ? parseFloat(m[1]) : 0,
          y0: m ? parseFloat(m[2]) : 0,
          offX0: Number(st.legendOffsetX) || 0,
          offY0: Number(st.legendOffsetY) || 0
        });
      });
      legendDrag = {
        items, solo,
        
        
        others: Array.prototype.slice.call(svg.querySelectorAll(".legend-box"))
          .filter(el => items.every(it => it.el !== el))
          .map(el => {
            const tr = el.getAttribute("transform") || "";
            const m = tr.match(/translate\(([-\d.]+)\s+([-\d.]+)\)/);
            return { el, x: m ? parseFloat(m[1]) : 0, y: m ? parseFloat(m[2]) : 0 };
          }),
        pinnedOthers: false,
        startX: e.clientX, startY: e.clientY,
        unitX: (vb.w / st.zoom) / Math.max(1, rect.width),
        unitY: (vb.h / st.zoom) / Math.max(1, rect.height),
        moved: false
      };
      e.preventDefault(); e.stopPropagation();
      return;
    }
    const scaleEl = e.target.closest && e.target.closest(".scale-box");
    if (scaleEl) {
      const rect = svg.getBoundingClientRect();
      scaleDrag = {
        el: scaleEl, startX: e.clientX, startY: e.clientY,
        ox0: Number(st.scaleBoxOffsetX) || 0, oy0: Number(st.scaleBoxOffsetY) || 0,
        unitX: (vb.w / st.zoom) / Math.max(1, rect.width),
        unitY: (vb.h / st.zoom) / Math.max(1, rect.height),
        moved: false
      };
      e.preventDefault(); e.stopPropagation();
      return;
    }
    const nodeLabelEl = e.target.closest && e.target.closest("[data-node-label-group]");
    if (nodeLabelEl) {
      if (st.mode === "unrooted") { e.preventDefault(); e.stopPropagation(); return; }
      const rect = svg.getBoundingClientRect();
      nodeLabelDrag = {
        startX: e.clientX, startY: e.clientY,
        ox0: Number(st.nodeLabelCommon.offsetX) || 0,
        oy0: Number(st.nodeLabelCommon.offsetY) || 0,
        ot0: Number(st.nodeLabelCommon.offsetTangent) || 0,
        or0: Number(st.nodeLabelCommon.offsetRadial) || 0,
        unitX: (vb.w / st.zoom) / Math.max(1, rect.width),
        unitY: (vb.h / st.zoom) / Math.max(1, rect.height),
        isRadial: st.mode === "circular",
        moved: false
      };
      e.preventDefault(); e.stopPropagation();
      return;
    }
    const lengthLabelEl = e.target.closest && e.target.closest("[data-length-label]");
    if (lengthLabelEl) {
      if (st.mode === "unrooted") { e.preventDefault(); e.stopPropagation(); return; }
      const rect = svg.getBoundingClientRect();
      let refAngleDeg = null;
      if (st.mode === "circular") {
        const nid = lengthLabelEl.getAttribute("data-id");
        const nd = nid ? T.nodeById(nid) : null;
        if (nd && nd.angle != null) refAngleDeg = nd.angle;
        else {
          const pt = clientToSvg(svg, e.clientX, e.clientY);
          const mx = pt.x - 470, my = pt.y - 380;
          if (Math.hypot(mx, my) > 10) refAngleDeg = Math.atan2(my, mx) * 180 / Math.PI + 90;
        }
        if (refAngleDeg == null) refAngleDeg = (Number(st.rotation) || 0) + (Number(st.axisRotation) || 0);
      }
      lengthLabelDrag = {
        startX: e.clientX, startY: e.clientY,
        ox0: Number(st.lengthLabel.offsetX) || 0,
        oy0: Number(st.lengthLabel.offsetY) || 0,
        ot0: Number(st.lengthLabel.offsetTangent) || 0,
        or0: Number(st.lengthLabel.offsetRadial) || 0,
        unitX: (vb.w / st.zoom) / Math.max(1, rect.width),
        unitY: (vb.h / st.zoom) / Math.max(1, rect.height),
        isRadial: st.mode === "circular", refAngleDeg, moved: false
      };
      e.preventDefault(); e.stopPropagation();
      return;
    }
    const pieEl = e.target.closest && e.target.closest("[data-pie-marker-group]");
    if (pieEl) {
      if (st.mode === "unrooted") { e.preventDefault(); e.stopPropagation(); return; }
      const rect = svg.getBoundingClientRect();
      pieMarkerDrag = {
        startX: e.clientX, startY: e.clientY,
        ox0: Number(st.pieMarker.offsetX) || 0, oy0: Number(st.pieMarker.offsetY) || 0,
        ot0: Number(st.pieMarker.offsetTangent) || 0, or0: Number(st.pieMarker.offsetRadial) || 0,
        unitX: (vb.w / st.zoom) / Math.max(1, rect.width),
        unitY: (vb.h / st.zoom) / Math.max(1, rect.height),
        isRadial: st.mode === "circular", moved: false
      };
      e.preventDefault(); e.stopPropagation();
      return;
    }
    const connectEl = e.target.closest && e.target.closest("[data-connect-line]");
    if (connectEl) {
      const trackId = Number(connectEl.getAttribute("data-connect-line"));
      const track = global.TreeTracks && global.TreeTracks.tracks.find(x => x.id === trackId);
      if (track) {
        const rect = svg.getBoundingClientRect();
        connectDrag = {
          track, trackId,
          startX: e.clientX, startY: e.clientY,
          offset0: (st.mode === "circular")
            ? (Number(track.connectOffset) || 0)
            : (Number(track.connectOffsetRect != null ? track.connectOffsetRect : 0) || 0),
          unitX: (vb.w / st.zoom) / Math.max(1, rect.width),
          unitY: (vb.h / st.zoom) / Math.max(1, rect.height),
          isRadial: st.mode === "circular",
          moved: false
        };
        e.preventDefault(); e.stopPropagation();
        return;
      }
    }
    const trackEl = e.target.closest && e.target.closest("[data-track-band]");
    if (trackEl) {
      const trackId = Number(trackEl.getAttribute("data-track-band"));
      const track = global.TreeTracks && global.TreeTracks.tracks.find(x => x.id === trackId);
      if (track) {
        const rect = svg.getBoundingClientRect();
        trackDrag = {
          track, trackId, startX: e.clientX, startY: e.clientY,
          offset0: Number(track.offset) || 0,
          unitX: (vb.w / st.zoom) / Math.max(1, rect.width),
          unitY: (vb.h / st.zoom) / Math.max(1, rect.height),
          isRadial: st.mode === "circular", moved: false
        };
        e.preventDefault(); e.stopPropagation();
        return;
      }
    }
    const rect = svg.getBoundingClientRect();
    drag = {
      startX: e.clientX, startY: e.clientY,
      panX: st.panX || 0, panY: st.panY || 0,
      unitX: (vb.w / st.zoom) / Math.max(1, rect.width),
      unitY: (vb.h / st.zoom) / Math.max(1, rect.height),
      snapped: false
    };
  });

  svg.addEventListener("pointermove", e => {
    const st = C.state;
    if (legendDrag) {
      const dx = (e.clientX - legendDrag.startX) * legendDrag.unitX;
      const dy = (e.clientY - legendDrag.startY) * legendDrag.unitY;
      if (!legendDrag.moved && Math.abs(dx) + Math.abs(dy) < 2) return;
      if (!legendDrag.moved) {
        legendDrag.moved = true;
        suppressSvgClick = true;
        
        if (!legendDrag.pinnedOthers) {
          legendDrag.pinnedOthers = true;
          (legendDrag.others || []).forEach(o => { try { pinLegendAt(o.el, o.x, o.y); } catch (_) {} });
        }
        try { svg.setPointerCapture(e.pointerId); } catch (_) {}
      }
      legendPending = { dx, dy };
      if (!legendRaf) {
        legendRaf = requestAnimationFrame(() => {
          legendRaf = null;
          const p = legendPending;
          legendPending = null;
          if (!legendDrag || !p) return;
          legendDrag.items.forEach(it => {
            const nx = it.x0 + p.dx, ny = it.y0 + p.dy;
            if (it.isRange) {
              
              const R = global.TreeRanges;
              if (R) { R.rangeLegendX = nx; R.rangeLegendY = ny; }
            } else if (it.id) {
              const t = global.TreeTracks && global.TreeTracks.tracks.find(x => x.id === it.id);
              if (t) { t.legendX = nx; t.legendY = ny; }
            } else {
              st.legendOffsetX = it.offX0 + p.dx;
              st.legendOffsetY = it.offY0 + p.dy;
            }
            if (it.el) it.el.setAttribute("transform", `translate(${nx} ${ny})`);
          });
        });
      }
      return;
    }
    if (scaleDrag) {
      const dx = (e.clientX - scaleDrag.startX) * scaleDrag.unitX;
      const dy = (e.clientY - scaleDrag.startY) * scaleDrag.unitY;
      if (!scaleDrag.moved && Math.abs(dx) + Math.abs(dy) < 2) return;
      if (!scaleDrag.moved) { scaleDrag.moved = true; suppressSvgClick = true; try { svg.setPointerCapture(e.pointerId); } catch (_) {} }
      st.scaleBoxOffsetX = scaleDrag.ox0 + dx;
      st.scaleBoxOffsetY = scaleDrag.oy0 + dy;
      global.TreeRenderer.draw();
      return;
    }
    if (nodeLabelDrag) {
      const dx = (e.clientX - nodeLabelDrag.startX) * nodeLabelDrag.unitX;
      const dy = (e.clientY - nodeLabelDrag.startY) * nodeLabelDrag.unitY;
      if (!nodeLabelDrag.moved && Math.abs(dx) + Math.abs(dy) < 2) return;
      if (!nodeLabelDrag.moved) { nodeLabelDrag.moved = true; suppressSvgClick = true; try { svg.setPointerCapture(e.pointerId); } catch (_) {} }
      if (nodeLabelDrag.isRadial) {
        const axisAngle = (Number(st.rotation) || 0) + (Number(st.axisRotation) || 0);
        const radRad = (axisAngle - 90) * Math.PI / 180;
        const tanRad = axisAngle * Math.PI / 180;
        st.nodeLabelCommon.offsetRadial = nodeLabelDrag.or0 + (dx * Math.cos(radRad) + dy * Math.sin(radRad));
        st.nodeLabelCommon.offsetTangent = nodeLabelDrag.ot0 + (dx * Math.cos(tanRad) + dy * Math.sin(tanRad));
      } else {
        st.nodeLabelCommon.offsetX = nodeLabelDrag.ox0 + dx;
        st.nodeLabelCommon.offsetY = nodeLabelDrag.oy0 + dy;
      }
      global.TreeRenderer.draw();
      return;
    }
    if (lengthLabelDrag) {
      const dx = (e.clientX - lengthLabelDrag.startX) * lengthLabelDrag.unitX;
      const dy = (e.clientY - lengthLabelDrag.startY) * lengthLabelDrag.unitY;
      if (!lengthLabelDrag.moved && Math.abs(dx) + Math.abs(dy) < 2) return;
      if (!lengthLabelDrag.moved) { lengthLabelDrag.moved = true; suppressSvgClick = true; try { svg.setPointerCapture(e.pointerId); } catch (_) {} }
      if (lengthLabelDrag.isRadial) {
        const ang = lengthLabelDrag.refAngleDeg;
        const radRad = (ang - 90) * Math.PI / 180;
        const tanRad = ang * Math.PI / 180;
        st.lengthLabel.offsetRadial = lengthLabelDrag.or0 + (dx * Math.cos(radRad) + dy * Math.sin(radRad));
        st.lengthLabel.offsetTangent = lengthLabelDrag.ot0 + (dx * Math.cos(tanRad) + dy * Math.sin(tanRad));
      } else {
        st.lengthLabel.offsetX = lengthLabelDrag.ox0 + dx;
        st.lengthLabel.offsetY = lengthLabelDrag.oy0 + dy;
      }
      global.TreeRenderer.draw();
      return;
    }
    if (pieMarkerDrag) {
      const dx = (e.clientX - pieMarkerDrag.startX) * pieMarkerDrag.unitX;
      const dy = (e.clientY - pieMarkerDrag.startY) * pieMarkerDrag.unitY;
      if (!pieMarkerDrag.moved && Math.abs(dx) + Math.abs(dy) < 2) return;
      if (!pieMarkerDrag.moved) { pieMarkerDrag.moved = true; suppressSvgClick = true; try { svg.setPointerCapture(e.pointerId); } catch (_) {} }
      if (pieMarkerDrag.isRadial) {
        const axisAngle = (Number(st.rotation) || 0) + (Number(st.axisRotation) || 0);
        const radRad = (axisAngle - 90) * Math.PI / 180;
        const tanRad = axisAngle * Math.PI / 180;
        st.pieMarker.offsetRadial = pieMarkerDrag.or0 + (dx * Math.cos(radRad) + dy * Math.sin(radRad));
        st.pieMarker.offsetTangent = pieMarkerDrag.ot0 + (dx * Math.cos(tanRad) + dy * Math.sin(tanRad));
      } else {
        st.pieMarker.offsetX = pieMarkerDrag.ox0 + dx;
        st.pieMarker.offsetY = pieMarkerDrag.oy0 + dy;
      }
      global.TreeRenderer.draw();
      return;
    }
    if (connectDrag) {
      const rawDx = e.clientX - connectDrag.startX;
      const rawDy = e.clientY - connectDrag.startY;
      if (!connectDrag.moved && Math.abs(rawDx) + Math.abs(rawDy) < 3) return;
      if (!connectDrag.moved) {
        connectDrag.moved = true;
        suppressSvgClick = true;
        try { svg.setPointerCapture(e.pointerId); } catch (_) {}
        svg.style.cursor = 'grabbing';
      }
      if (connectDrag.isRadial) {
        const axisAngle = (Number(C.state.rotation) || 0) + (Number(C.state.axisRotation) || 0);
        const rad = (axisAngle - 90) * Math.PI / 180;
        const ux = Math.cos(rad), uy = Math.sin(rad);
        const dxSvg = rawDx * connectDrag.unitX;
        const dySvg = rawDy * connectDrag.unitY;
        connectDrag.track.connectOffset = connectDrag.offset0 + (dxSvg * ux + dySvg * uy);
      } else {
        const dxSvg = rawDx * connectDrag.unitX;
        connectDrag.track.connectOffsetRect = connectDrag.offset0 + dxSvg;
      }
      global.TreeRenderer.draw();
      return;
    }
    if (trackDrag) {
      const rawDx = e.clientX - trackDrag.startX;
      const rawDy = e.clientY - trackDrag.startY;
      if (!trackDrag.moved && Math.abs(rawDx) + Math.abs(rawDy) < 3) return;
      if (!trackDrag.moved) { trackDrag.moved = true; suppressSvgClick = true; try { svg.setPointerCapture(e.pointerId); } catch (_) {} svg.style.cursor = 'grabbing'; }
      if (trackDrag.isRadial) {
        const axisAngle = (Number(C.state.rotation) || 0) + (Number(C.state.axisRotation) || 0);
        const rad = (axisAngle - 90) * Math.PI / 180;
        const ux = Math.cos(rad), uy = Math.sin(rad);
        const dxSvg = rawDx * trackDrag.unitX;
        const dySvg = rawDy * trackDrag.unitY;
        trackDrag.track.offset = trackDrag.offset0 + (dxSvg * ux + dySvg * uy);
      } else {
        const dxSvg = rawDx * trackDrag.unitX;
        trackDrag.track.offset = trackDrag.offset0 + dxSvg;
      }
      global.TreeRenderer.draw();
      return;
    }
    if (moveDrag) {
      if (Math.abs(e.clientX - moveDrag.startX) + Math.abs(e.clientY - moveDrag.startY) < 3) return;
      if (!moveDrag.moved) {
        moveDrag.moved = true;
        suppressSvgClick = true;
        try { svg.setPointerCapture(e.pointerId); } catch (_) {}
        const src = T.nodeById(moveDrag.srcId);
        if (src) {
          moveRingEl = C.el("circle", { cx: src.x, cy: src.y, r: nodeSize(src) + 6, fill: "none", stroke: "#ff3b3b", "stroke-width": 2 });
          moveLineEl = C.el("line", { x1: src.x, y1: src.y, x2: src.x, y2: src.y, stroke: "#2f6bd8", "stroke-width": 2, "stroke-dasharray": "5 4" });
        }
      }
      const loc = clientToSvg(svg, e.clientX, e.clientY);
      if (moveLineEl) { moveLineEl.setAttribute("x2", loc.x); moveLineEl.setAttribute("y2", loc.y); }
      return;
    }
    if (!drag) return;
    const dx = (e.clientX - drag.startX) * drag.unitX;
    const dy = (e.clientY - drag.startY) * drag.unitY;
    if (Math.abs(dx) + Math.abs(dy) < 2) return;
    if (!drag.snapped) { drag.snapped = true; try { svg.setPointerCapture(e.pointerId); } catch (_) {} }
    suppressSvgClick = true;
    st.panX = drag.panX + dx;
    st.panY = drag.panY + dy;
    svg.classList.add("dragging");
    global.TreeRenderer.draw();
  });

  const endDrag = e => {
    if (connectDrag) {
      try { svg.releasePointerCapture(e.pointerId); } catch (_) {}
      const wasMoved = connectDrag.moved;
      const tid = connectDrag.trackId;
      connectDrag = null;
      svg.style.cursor = '';
      setTimeout(() => {
        suppressSvgClick = false;
        if (wasMoved) {
          const inp = document.querySelector('input[data-tprop="connectOffset"][data-tid="' + tid + '"]');
          if (inp) {
            const tr = global.TreeTracks && global.TreeTracks.tracks.find(x => x.id === tid);
            if (tr) inp.value = Math.round(Number(tr.connectOffset) || 0);
          }
          global.TreeRenderer.draw();
        }
      }, 0);
      return;
    }
    if (legendDrag) {
      if (legendRaf) { cancelAnimationFrame(legendRaf); legendRaf = null; }
      legendPending = null;
      try { svg.releasePointerCapture(e.pointerId); } catch (_) {}
      const wasMoved = legendDrag.moved;
      legendDrag = null;
      setTimeout(() => { suppressSvgClick = false; if (wasMoved) global.TreeRenderer.draw(); }, 0);
      return;
    }
    if (scaleDrag) { try { svg.releasePointerCapture(e.pointerId); } catch (_) {} const wasMoved = scaleDrag.moved; scaleDrag = null; setTimeout(() => { suppressSvgClick = false; if (wasMoved) global.TreeRenderer.draw(); }, 0); return; }
    if (nodeLabelDrag) {
      try { svg.releasePointerCapture(e.pointerId); } catch (_) {}
      const wasMoved = nodeLabelDrag.moved; const isRadial = nodeLabelDrag.isRadial;
      nodeLabelDrag = null;
      setTimeout(() => {
        suppressSvgClick = false;
        if (wasMoved) {
          const st = C.state;
          if (isRadial) {
            const ot = document.getElementById('nodeLabelOffsetTangent');
            const or = document.getElementById('nodeLabelOffsetRadial');
            if (ot) ot.value = Math.round(st.nodeLabelCommon.offsetTangent || 0);
            if (or) or.value = Math.round(st.nodeLabelCommon.offsetRadial || 0);
          } else {
            const ox = document.getElementById('nodeLabelOffsetX');
            const oy = document.getElementById('nodeLabelOffsetY');
            if (ox) ox.value = Math.round(st.nodeLabelCommon.offsetX);
            if (oy) oy.value = Math.round(st.nodeLabelCommon.offsetY);
          }
          global.TreeRenderer.draw();
        }
      }, 0);
      return;
    }
    if (lengthLabelDrag) {
      try { svg.releasePointerCapture(e.pointerId); } catch (_) {}
      const wasMoved = lengthLabelDrag.moved;
      lengthLabelDrag = null;
      setTimeout(() => {
        suppressSvgClick = false;
        if (wasMoved) {
          const st = C.state;
          const ox = document.getElementById('lenLabelOffsetX');
          const oy = document.getElementById('lenLabelOffsetY');
          const ot = document.getElementById('lenLabelOffsetTangent');
          const or = document.getElementById('lenLabelOffsetRadial');
          if (ox) ox.value = Math.round(st.lengthLabel.offsetX || 0);
          if (oy) oy.value = Math.round(st.lengthLabel.offsetY || 0);
          if (ot) ot.value = Math.round(st.lengthLabel.offsetTangent || 0);
          if (or) or.value = Math.round(st.lengthLabel.offsetRadial || 0);
          global.TreeRenderer.draw();
        }
      }, 0);
      return;
    }
    if (pieMarkerDrag) {
      try { svg.releasePointerCapture(e.pointerId); } catch (_) {}
      const wasMoved = pieMarkerDrag.moved; const isRadial = pieMarkerDrag.isRadial;
      pieMarkerDrag = null;
      setTimeout(() => {
        suppressSvgClick = false;
        if (wasMoved) {
          const st = C.state;
          if (isRadial) {
            const ot = document.getElementById('pieMarkerOffsetTangent');
            const or = document.getElementById('pieMarkerOffsetRadial');
            if (ot) ot.value = Math.round(st.pieMarker.offsetTangent || 0);
            if (or) or.value = Math.round(st.pieMarker.offsetRadial || 0);
          } else {
            const ox = document.getElementById('pieMarkerOffsetX');
            const oy = document.getElementById('pieMarkerOffsetY');
            if (ox) ox.value = Math.round(st.pieMarker.offsetX);
            if (oy) oy.value = Math.round(st.pieMarker.offsetY);
          }
          global.TreeRenderer.draw();
        }
      }, 0);
      return;
    }

    if (trackDrag) {
      try { svg.releasePointerCapture(e.pointerId); } catch (_) {}
      const wasMoved = trackDrag.moved;
      trackDrag = null;
      svg.style.cursor = '';
      setTimeout(() => { suppressSvgClick = false; if (wasMoved) global.TreeRenderer.draw(); }, 0);
      return;
    }
    if (moveDrag) {
      const moved = moveDrag.moved;
      const srcId = moveDrag.srcId;
      moveDrag = null;
      moveLineEl = null;
      moveRingEl = null;
      try { svg.releasePointerCapture(e.pointerId); } catch (_) {}
      if (moved) {
        const tgtEl = document.elementFromPoint(e.clientX, e.clientY);
        const tn = tgtEl && tgtEl.closest ? tgtEl.closest("[data-id]") : null;
        const src = T.nodeById(srcId);
        const target = tn ? T.nodeById(tn.dataset.id) : null;
        const statusEl = document.getElementById("status");
        if (src && target && T.moveNodeBeside(src, target)) {
          if (statusEl) statusEl.textContent = I.t('statusMoved', { src: T.labelOf(src), tgt: T.labelOf(target) });
        } else {
          if (statusEl) statusEl.textContent = I.t('statusMoveCancel');
        }
        global.TreeRenderer.draw();
      }
      setTimeout(() => suppressSvgClick = false, 0);
      return;
    }
    if (drag && e.pointerId !== undefined) { try { svg.releasePointerCapture(e.pointerId); } catch (_) {} }
    drag = null;
    svg.classList.remove("dragging");
    setTimeout(() => suppressSvgClick = false, 0);
  };

  svg.addEventListener("pointerup", endDrag);
  svg.addEventListener("pointercancel", endDrag);
}

function bindSvgClick(svg) {
  if (!svg || svg.dataset.clickBound === "1") return;
  svg.dataset.clickBound = "1";
  svg.addEventListener("click", e => {
    if (suppressSvgClick) return;
    
    if (legendSoloId() && !(e.target.closest && e.target.closest(".legend-box"))) setLegendSoloId(0);
    const branchEl = e.target.closest && e.target.closest("[data-branch-id]");
    if (branchEl) {
      const bid = branchEl.getAttribute("data-branch-id");
      const bn = T.nodeById(bid);
      if (bn && bn.parent) {
        C.setSelectedId(null);
        C.setSelectedBranchId(bn.id);
        global.TreeRenderer.draw();
        const cx = e.clientX, cy = e.clientY;
        if (global.TreeApp && typeof global.TreeApp.showBranchActionPanel === "function") setTimeout(() => global.TreeApp.showBranchActionPanel(bn.id, cx, cy), 0);
        return;
      }
    }
    const target = e.target.closest && e.target.closest("[data-id]");
    if (!target) {
      const panel = document.getElementById("nodeActionPanel");
      if (panel) panel.style.display = "none";
      const bpanel = document.getElementById("branchActionPanel");
      if (bpanel) bpanel.style.display = "none";
      C.setSelectedId(null);
      C.setSelectedBranchId(null);
      global.TreeRenderer.draw();
      return;
    }
    let n = null;
    T.allWalk(C.getRoot(), x => { if (x.id === target.dataset.id) n = x; });
    if (!n) return;
    C.setSelectedBranchId(null);
    C.setSelectedId(n.id);
    global.TreeRenderer.draw();
    const cx = e.clientX, cy = e.clientY;
    if (global.TreeApp && typeof global.TreeApp.showNodeActionPanel === "function") setTimeout(() => global.TreeApp.showNodeActionPanel(n.id, cx, cy), 0);
  });
}

function renderEditor() {
  const editor = document.getElementById("selectedEditor");
  if (!editor) return;
  const n = T.nodeById(C.getSelectedId());
  if (!n) { editor.classList.add("hidden"); return; }
  editor.classList.remove("hidden");
  editor.innerHTML = `<h4>${I.t('editorTitle', { name: escapeHtml(T.labelOf(n)) })}</h4><div class="inner">
    <label>${I.t('editorLabel')} <input id="selLabel" type="text" value="${escapeAttr(T.labelOf(n))}"></label>
    <label>${I.t('editorColor')} <input id="selColor" type="color" value="${n.color || '#e64b35'}"></label>
    <button class="btn" id="selApply" type="button">${I.t('editorApply')}</button>
    <button class="btn btn-outline" id="selCollapse" type="button">${n.collapsed ? I.t('editorExpand') : I.t('editorCollapse')}</button>
    <button class="btn btn-outline" id="selDelete" type="button">${I.t('editorDelete')}</button>
  </div>`;
  document.getElementById("selApply").onclick = () => { n.label = document.getElementById("selLabel").value; n.color = document.getElementById("selColor").value; global.TreeRenderer.draw(); };
  document.getElementById("selCollapse").onclick = () => { n.collapsed = !n.collapsed; global.TreeRenderer.draw(); };
  document.getElementById("selDelete").onclick = () => { n.deleted = true; global.TreeRenderer.draw(); };
}

function refreshTreeView() {
  if (global.TreeRenderer && global.TreeRenderer.draw) global.TreeRenderer.draw();
  if (global.TreeRanges && global.TreeRanges.renderRangesPanel) global.TreeRanges.renderRangesPanel();
}

global.TreeDrag = { enableDrag, bindSvgClick, clientToSvg };
global.TreeUI = {
  renderGroupPaletteDropdown, escapeHtml, escapeAttr,
  renderEditor, refreshTreeView,
  renderRangesPanel: () => global.TreeRanges && global.TreeRanges.renderRangesPanel()
};
})(window);