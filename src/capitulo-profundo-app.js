// Interactive Z-Buffer Near-Plane vs Reversed-Z Precision Calculator + Copy .md action
// for Deep Chapter Reader (/livros/engine/motor-renderizacao).
const isPt = document.documentElement.lang === 'pt-BR';

const copyBtn = document.getElementById('copy-md-btn');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const url = copyBtn.dataset.mdUrl;
    const orig = copyBtn.textContent;
    try {
      const text = await fetch(url).then(r => r.text());
      await navigator.clipboard.writeText(text);
      copyBtn.textContent = isPt ? 'Markdown copiado!' : 'Markdown copied!';
    } catch {
      copyBtn.textContent = isPt ? 'Abra .md diretamente' : 'Open .md directly';
    }
    setTimeout(() => { copyBtn.textContent = orig; }, 2200);
  });
}

const f32Buf = new ArrayBuffer(4);
const f32View = new DataView(f32Buf);
function float32Ulp(x) {
  const ax = Math.max(Math.abs(x), 1e-30);
  f32View.setFloat32(0, ax, true);
  const bits = f32View.getUint32(0, true);
  f32View.setUint32(0, bits + 1, true);
  return Math.abs(f32View.getFloat32(0, true) - ax);
}

// Depth step dz (in meters) resolvable at distance z for [0,1] D3D/WebGPU clip space.
function depthStepMeters(z, near, far, mode) {
  if (z <= near || z >= far) return 0;
  // Standard D3D/WebGPU [0,1]: d(z) = f/(f-n) * (1 - n/z)
  // |dd/dz| = (f * n) / ((f - n) * z^2)
  const slope = (far * near) / ((far - near) * z * z);
  let dd = 0;
  if (mode === 'int24') {
    dd = 1 / ((1 << 24) - 1);
  } else if (mode === 'fp32std') {
    const d = (far / (far - near)) * (1 - near / z);
    dd = float32Ulp(d);
  } else {
    // Reversed-Z: d_rev(z) = (n / (f - n)) * (f / z - 1), near->1.0, far->0.0
    const dRev = (near / (far - near)) * (far / z - 1);
    dd = float32Ulp(dRev);
  }
  return dd / slope;
}

function fmtMm(meters) {
  const mm = meters * 1000;
  if (mm < 0.01) return `${(mm * 1000).toFixed(1)} um`;
  if (mm < 10) return `${mm.toFixed(2)} mm`;
  if (mm < 1000) return `${mm.toFixed(0)} mm`;
  return `${meters.toFixed(2)} m`;
}

let zMode = 'int24';
const nearInput = document.getElementById('z-near');
const farInput = document.getElementById('z-far');
const nearVal = document.getElementById('z-near-val');
const farVal = document.getElementById('z-far-val');
const barsEl = document.getElementById('z-bars');
const verdictEl = document.getElementById('z-verdict');

function updateZCalc() {
  if (!nearInput || !farInput || !barsEl || !verdictEl) return;
  const near = parseFloat(nearInput.value);
  const far = parseFloat(farInput.value);
  nearVal.textContent = `${near.toFixed(2)} m`;
  farVal.textContent = `${far.toFixed(0)} m`;

  const probes = [10, 100, 1000, Math.min(far * 0.9, 5000)].filter((v, i, a) => v > near && a.indexOf(v) === i);
  let worstMm = 0;
  const rows = probes.map(z => {
    const dz = depthStepMeters(z, near, far, zMode);
    const mm = dz * 1000;
    if (mm > worstMm) worstMm = mm;
    // Bar width maps log10 precision quality (smaller mm = fuller green bar)
    const quality = Math.max(6, Math.min(100, Math.round(100 - Math.max(0, Math.log10(Math.max(mm, 0.001) + 0.001) + 1) * 24)));
    const cls = mm > 50 ? 'z-bad' : (mm > 5 ? 'z-warn' : 'z-good');
    return `<div class="z-row">
      <span class="z-dist">${z >= 1000 ? (z / 1000).toFixed(1) + ' km' : z.toFixed(0) + ' m'}</span>
      <div class="z-track"><div class="z-fill ${cls}" style="width:${quality}%"></div></div>
      <span class="z-step">${fmtMm(dz)}</span>
    </div>`;
  });
  barsEl.innerHTML = rows.join('');

  if (worstMm > 50) {
    verdictEl.className = 'sim-status sim-bad';
    verdictEl.textContent = isPt
      ? `RISCO SEVERO DE Z-FIGHTING (passo ${fmtMm(worstMm / 1000)} ao longe) — aumente near ou troque para Reversed-Z fp32!`
      : `SEVERE Z-FIGHTING RISK (${fmtMm(worstMm / 1000)} step at distance) — push near plane out or switch to Reversed-Z fp32!`;
  } else if (worstMm > 5) {
    verdictEl.className = 'sim-status sim-warn';
    verdictEl.textContent = isPt
      ? `PRECISÃO MODERADA (${fmtMm(worstMm / 1000)} ao longe) — decals finos e janelas distantes podem piscar.`
      : `MODERATE PRECISION (${fmtMm(worstMm / 1000)} at distance) — thin decals and distant facades may flicker.`;
  } else {
    verdictEl.className = 'sim-status sim-good';
    verdictEl.textContent = isPt
      ? `PRECISÃO CRISTALINA (${fmtMm(worstMm / 1000)} ao longe) — expoente float cancela compressão 1/z em todo o frustum.`
      : `RAZOR-SHARP PRECISION (${fmtMm(worstMm / 1000)} at distance) — float exponent cancels 1/z compression across the frustum.`;
  }
}

document.querySelectorAll('[data-z-mode]').forEach(btn => {
  btn.addEventListener('click', () => {
    zMode = btn.dataset.zMode;
    document.querySelectorAll('[data-z-mode]').forEach(b => {
      const on = b === btn;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    updateZCalc();
  });
});

nearInput?.addEventListener('input', updateZCalc);
farInput?.addEventListener('input', updateZCalc);
updateZCalc();
