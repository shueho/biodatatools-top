(function (global) {
'use strict';
const C = global.TreeCore;

let bmLastFrame = null;

function exportSvgString() {
  const svg = C.getSvg(); const vb = C.getViewBox();
  if (!svg) return '';
  const clone = svg.cloneNode(true);
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.setAttribute("viewBox", `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
  const k = 1600 / Math.max(vb.w, vb.h, 1);
  clone.setAttribute("width", Math.round(vb.w * k));
  clone.setAttribute("height", Math.round(vb.h * k));
  clone.querySelectorAll('[fill="transparent"]').forEach(el => el.remove());
  clone.querySelectorAll('[stroke="transparent"]').forEach(el => el.remove());
  clone.querySelectorAll('[style*="transparent"]').forEach(el => {
    const s = (el.getAttribute('style') || '');
    if (/fill\s*:\s*transparent/i.test(s) || /stroke\s*:\s*transparent/i.test(s)) el.remove();
  });
  clone.querySelectorAll('.node-hotspot').forEach(el => {
    const fill = el.getAttribute('fill');
    const stroke = el.getAttribute('stroke');
    if (fill === 'transparent' || stroke === 'transparent' ||
        fill === 'none' || stroke === 'none') {
      if ((fill === 'none' || fill === 'transparent') &&
          (stroke === 'none' || stroke === 'transparent')) el.remove();
      else { el.removeAttribute('class'); el.removeAttribute('data-id'); }
    } else { el.removeAttribute('class'); el.removeAttribute('data-id'); }
  });
  clone.querySelectorAll('[class],[style],[data-id],[data-track-band],[data-node-label-group],[data-length-label],[data-pie-marker-group],[data-range],[data-geo]').forEach(el => {
    el.removeAttribute('class');
    el.removeAttribute('style');
    el.removeAttribute('data-id');
    el.removeAttribute('data-track-band');
    el.removeAttribute('data-node-label-group');
    el.removeAttribute('data-length-label');
    el.removeAttribute('data-pie-marker-group');
    el.removeAttribute('data-range');
    el.removeAttribute('data-geo');
    el.removeAttribute('data-selected-for');
    el.removeAttribute('data-palette-version');
  });
  clone.querySelectorAll('[pointer-events],[cursor]').forEach(el => {
    el.removeAttribute('pointer-events');
    el.removeAttribute('cursor');
  });
  clone.querySelectorAll('.legend-hit').forEach(el => el.remove());
  bmLastFrame = { x: vb.x, y: vb.y, w: vb.w * k, h: vb.h * k };
  return new XMLSerializer().serializeToString(clone);
}

function download(filename, content, type) {
  const blob = new Blob([content], { type });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function renderSvgToCanvas(scale) {
  scale = scale || 2;
  return new Promise(resolve => {
    const svgText = exportSvgString();
    const img = new Image();
    const url = URL.createObjectURL(new Blob([svgText], { type: "image/svg+xml;charset=utf-8" }));
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(bmLastFrame.w * scale);
      canvas.height = Math.round(bmLastFrame.h * scale);
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "white"; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url); resolve(canvas);
    };
    img.src = url;
  });
}

function pngCrc32(buf) {
  if (!pngCrc32.table) {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      table[n] = c >>> 0;
    }
    pngCrc32.table = table;
  }
  const table = pngCrc32.table;
  let c = 0xFFFFFFFF;
  for (let i = 0; i < buf.length; i++) c = table[(c ^ buf[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}
function withPngDpi(blob, dpi) {
  if (!blob || !blob.arrayBuffer) return Promise.resolve(blob);
  return blob.arrayBuffer().then(ab => {
    const src = new Uint8Array(ab);
    const sig = [137, 80, 78, 71, 13, 10, 26, 10];
    for (let i = 0; i < 8; i++) if (src[i] !== sig[i]) return blob;
    const ppm = Math.round(dpi / 0.0254);
    const chunk = new Uint8Array(21);
    const dv = new DataView(chunk.buffer);
    dv.setUint32(0, 9);
    chunk.set([112, 72, 89, 115], 4);
    dv.setUint32(8, ppm);
    dv.setUint32(12, ppm);
    chunk[16] = 1;
    dv.setUint32(17, pngCrc32(chunk.subarray(4, 17)));
    let off = 8;
    while (off + 12 <= src.length) {
      const len = new DataView(src.buffer, src.byteOffset + off, 4).getUint32(0);
      const type = String.fromCharCode(src[off + 4], src[off + 5], src[off + 6], src[off + 7]);
      if (type === 'pHYs' && len === 9) {
        src.set(chunk.subarray(8, 17), off + 8);
        new DataView(src.buffer, src.byteOffset + off + 17, 4).setUint32(0, pngCrc32(src.subarray(off + 4, off + 17)));
        return new Blob([src], { type: 'image/png' });
      }
      if (type === 'IDAT' || type === 'IEND') break;
      off += 12 + len;
    }
    const out = new Uint8Array(src.length + 21);
    out.set(src.subarray(0, 33));
    out.set(chunk, 33);
    out.set(src.subarray(33), 54);
    return new Blob([out], { type: 'image/png' });
  });
}
async function downloadPng(scale, filename, dpi) {
  const canvas = await renderSvgToCanvas(scale);
  const outDpi = Number(dpi) > 0 ? Number(dpi) : 300;
  canvas.toBlob(async blob => {
    if (!blob) return;
    let finalBlob = blob;
    try { finalBlob = await withPngDpi(blob, outDpi); } catch (_) { finalBlob = blob; }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(finalBlob); a.download = filename; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }, "image/png");
}

global.TreeExport = { exportSvgString, download, renderSvgToCanvas, withPngDpi, downloadPng };
})(window);