/* Tidara — site check: compare the prediction with a short record from your own temporary tide gauge.
   Loaded after the main script in index.html and uses its globals (E, state, select, datumsFor, t, nf, $, C, ...).
   Field practice behind it: a pressure gauge in the survey block, logging at about 1 minute; a non-vented sensor
   needs a barometric record beside it; the sensor zero must be levelled to a mark ashore, or the heights sit on an
   unknown datum offset; where the residual runs outside the confidence band, keep the gauge in for the whole job. */
(() => {
  const L = {
    en: {
      siteNav: "Site check", siteT: "Site check with your own gauge",
      siteIntro: "Load a short record from a temporary tide gauge in your survey area. Tidara compares it with this prediction, shows the difference against the confidence band and can turn it into a site correction.",
      scFile: "Gauge record (CSV or text)", scCol: "Value column", scKind: "Record type",
      scK_lvl: "Water level in metres", scK_pv: "Pressure, vented sensor (water only)", scK_pn: "Pressure, non-vented sensor (water + air)",
      scUnit: "Pressure unit", scRho: "Water density (kg/m³)", scAir: "Air pressure (barometer)",
      scA_col: "A column in this file", scA_file: "A separate barometer file", scA_none: "Not available (1013.25 hPa assumed)",
      scBFile: "Barometer file", scBCol: "Barometer column", scBUnit: "Barometer unit", scTz: "Times in the file",
      scZero: "Sensor zero", scZ_no: "Not levelled", scZ_cd: "Levelled to chart datum (LAT)", scZh: "Sensor zero above chart datum (m)",
      scZhHint: "Use 0 if your levels are already reduced to chart datum.",
      scGo: "Compare", scLoaded: "{n} readings, {a} to {b}, every {s}", scNoData: "No readings found. The file needs a date/time and a number on each line.",
      scNoBaro: "No barometer readings found in that file.",
      scLen: "Record", scStep: "Interval", scRms: "Residual RMS", scOut: "Outside the band", scBand: "Confidence band",
      scOff: "Datum offset", scAmp: "Amplitude", scLag: "Timing", scLagE: "{m} min later", scLagL: "{m} min earlier", scLag0: "on time",
      scSys: "Tidal part", scNoise: "Non-tidal part",
      scGoodT: "The prediction agrees with your gauge", scGoodP: "Residual RMS {r} cm, inside the ±{b} cm band. The prediction is fine for this site; a spot-check during the job is still good practice.",
      scBadT: "Keep the gauge in for the whole job", scBadP: "Residual RMS {r} cm, outside the ±{b} cm band. Reduce your soundings to the observed tide rather than the prediction.",
      scWhyTide: "Most of the difference is tidal (offset, amplitude or timing), so the site correction below removes most of it.",
      scWhyWx: "Most of the difference is not tidal (weather, river flow, or a sensor or barometric problem). A site correction cannot remove that; only the gauge sees it.",
      scW_short: "Shorter than a full day: a quick check only. Amplitude and timing need at least 25 hours, better a few days; about a month allows a full harmonic analysis.",
      scW_halfday: "Shorter than one tide cycle: only the mean offset is meaningful.",
      scW_nobaro: "Non-vented sensor without a barometer: every 1 hPa of weather change looks like 1 cm of tide. Log air pressure beside the gauge.",
      scW_level: "Sensor zero not levelled: the heights sit on an unknown datum, so the offset to chart datum cannot be checked. Level the sensor zero (or a tide staff beside it) to a mark ashore.",
      scW_step: "Readings are more than 15 minutes apart; 1-minute logging is better.",
      scW_odd: "Large amplitude or timing difference: check the sensor, its depth and the time zone of the file.",
      scLeg_obs: "Your gauge", scLeg_pred: "Prediction", scLeg_cor: "Corrected", scLeg_res: "Residual",
      scApplyT: "Site correction", scUseOff: "Datum offset", scUseAmp: "Amplitude", scUseLag: "Timing",
      scApply: "Use site correction", scRemove: "Remove site correction",
      scApplied: "Site correction in use (from your gauge, {d}). Predictions, tidal levels and exports for this place include it.",
      scNoteOff: "Offset only applies to heights above chart datum (LAT).", scCorrName: "{n} (site-corrected)",
      scLevelOnly: "Datum offset needs a levelled sensor.", scShortOnly: "Amplitude and timing need at least 25 hours.",
      scZ_feed: "Saved real-time feed offset", scXlsx: "Could not read this Excel file. Save it as CSV and try again.",
      fdT: "Real-time feed", fdLbl: "Feed offset (m)", fdHint: "A reading from this station's real-time feed minus this value is the height above chart datum (LAT). Saved in this browser only.",
      fdSave: "Save", fdClear: "Clear", fdCol: "Feed", fdNow: "≈ {v} m in the real-time feed", fdFrom: "Save as real-time feed offset",
      fdSaved: "Feed offset saved: {v} m. Feed reading − {v} m = height above LAT.", fdNeed: "Compare an unlevelled record (sensor zero not levelled) from the feed first.",
      fdAbout: "Estimated from {d}: the feed's mean level minus Tidara's MSL above LAT. Check it with a longer record; weather can move it by a few centimetres.",
    },
    id: {
      siteNav: "Cek lokasi", siteT: "Cek lokasi dengan alat ukur Anda",
      siteIntro: "Muat rekaman singkat dari alat ukur pasut sementara di area survei Anda. Tidara membandingkannya dengan prediksi ini, menampilkan selisihnya terhadap rentang keyakinan, dan dapat mengubahnya menjadi koreksi lokasi.",
      scFile: "Rekaman alat ukur (CSV atau teks)", scCol: "Kolom nilai", scKind: "Jenis rekaman",
      scK_lvl: "Tinggi muka air dalam meter", scK_pv: "Tekanan, sensor vented (air saja)", scK_pn: "Tekanan, sensor non-vented (air + udara)",
      scUnit: "Satuan tekanan", scRho: "Densitas air (kg/m³)", scAir: "Tekanan udara (barometer)",
      scA_col: "Kolom di berkas ini", scA_file: "Berkas barometer terpisah", scA_none: "Tidak ada (diasumsikan 1013,25 hPa)",
      scBFile: "Berkas barometer", scBCol: "Kolom barometer", scBUnit: "Satuan barometer", scTz: "Waktu dalam berkas",
      scZero: "Nol sensor", scZ_no: "Belum disipat datar", scZ_cd: "Disipat datar ke chart datum (LAT)", scZh: "Nol sensor di atas chart datum (m)",
      scZhHint: "Isi 0 jika data Anda sudah direduksi ke chart datum.",
      scGo: "Bandingkan", scLoaded: "{n} data, {a} sampai {b}, tiap {s}", scNoData: "Tidak ada data. Setiap baris perlu tanggal/waktu dan angka.",
      scNoBaro: "Tidak ada data barometer di berkas itu.",
      scLen: "Rekaman", scStep: "Interval", scRms: "RMS residu", scOut: "Di luar rentang", scBand: "Rentang keyakinan",
      scOff: "Selisih datum", scAmp: "Amplitudo", scLag: "Waktu", scLagE: "{m} menit lebih lambat", scLagL: "{m} menit lebih cepat", scLag0: "tepat waktu",
      scSys: "Bagian pasut", scNoise: "Bagian non-pasut",
      scGoodT: "Prediksi sesuai dengan alat ukur Anda", scGoodP: "RMS residu {r} cm, di dalam rentang ±{b} cm. Prediksi layak dipakai untuk lokasi ini; cek berkala selama pekerjaan tetap dianjurkan.",
      scBadT: "Pertahankan alat ukur selama pekerjaan", scBadP: "RMS residu {r} cm, di luar rentang ±{b} cm. Reduksi data pemeruman ke pasut hasil pengamatan, bukan ke prediksi.",
      scWhyTide: "Sebagian besar selisih bersifat pasut (offset, amplitudo atau waktu), sehingga koreksi lokasi di bawah menghilangkan sebagian besar selisih itu.",
      scWhyWx: "Sebagian besar selisih bukan pasut (cuaca, aliran sungai, atau masalah sensor/barometer). Koreksi lokasi tidak dapat menghilangkannya; hanya alat ukur yang merekamnya.",
      scW_short: "Kurang dari satu hari penuh: hanya cek cepat. Amplitudo dan waktu butuh minimal 25 jam, lebih baik beberapa hari; sekitar sebulan memungkinkan analisis harmonik lengkap.",
      scW_halfday: "Kurang dari satu siklus pasut: hanya offset rata-rata yang bermakna.",
      scW_nobaro: "Sensor non-vented tanpa barometer: setiap perubahan cuaca 1 hPa terlihat seperti 1 cm pasut. Rekam tekanan udara di samping alat ukur.",
      scW_level: "Nol sensor belum disipat datar: tinggi berada pada datum yang tidak diketahui, sehingga selisih terhadap chart datum tidak dapat dicek. Sipat datar nol sensor (atau rambu pasut di sampingnya) ke titik tetap di darat.",
      scW_step: "Interval data lebih dari 15 menit; perekaman 1 menit lebih baik.",
      scW_odd: "Selisih amplitudo atau waktu besar: periksa sensor, kedalamannya, dan zona waktu berkas.",
      scLeg_obs: "Alat ukur Anda", scLeg_pred: "Prediksi", scLeg_cor: "Terkoreksi", scLeg_res: "Residu",
      scApplyT: "Koreksi lokasi", scUseOff: "Selisih datum", scUseAmp: "Amplitudo", scUseLag: "Waktu",
      scApply: "Pakai koreksi lokasi", scRemove: "Hapus koreksi lokasi",
      scApplied: "Koreksi lokasi aktif (dari alat ukur Anda, {d}). Prediksi, level pasut, dan ekspor untuk tempat ini sudah memakainya.",
      scNoteOff: "Offset hanya berlaku untuk tinggi di atas chart datum (LAT).", scCorrName: "{n} (terkoreksi lokasi)",
      scLevelOnly: "Selisih datum membutuhkan sensor yang disipat datar.", scShortOnly: "Amplitudo dan waktu butuh minimal 25 jam.",
      scZ_feed: "Offset feed real-time tersimpan", scXlsx: "Berkas Excel ini tidak dapat dibaca. Simpan sebagai CSV lalu coba lagi.",
      fdT: "Feed real-time", fdLbl: "Offset feed (m)", fdHint: "Bacaan feed real-time stasiun ini dikurangi nilai ini adalah tinggi di atas chart datum (LAT). Hanya tersimpan di peramban ini.",
      fdSave: "Simpan", fdClear: "Hapus", fdCol: "Feed", fdNow: "≈ {v} m pada feed real-time", fdFrom: "Simpan sebagai offset feed real-time",
      fdSaved: "Offset feed tersimpan: {v} m. Bacaan feed − {v} m = tinggi di atas LAT.", fdNeed: "Bandingkan dulu rekaman feed yang belum disipat datar (nol sensor belum disipat datar).",
      fdAbout: "Diperkirakan dari {d}: rata-rata muka air feed dikurangi MSL di atas LAT menurut Tidara. Cek dengan rekaman yang lebih panjang; cuaca dapat menggesernya beberapa sentimeter.",
    },
  };
  for (const lg of ["en", "id"]) Object.assign(I18N[lg], L[lg]);

  const UNITS = { dbar: 1e4, hPa: 100, kPa: 1e3, psi: 6894.757, bar: 1e5 };   // to pascal
  const G = 9.80665, STD_AIR = 101325;
  const SC = { file: null, baro: null, res: null };

  /* ---------- parsing ---------- */
  function splitLine(line, d) { return d === "ws" ? line.trim().split(/\s+/) : line.split(d).map((x) => x.trim().replace(/^"|"$/g, "")); }
  function parseFile(text) {
    const lines = text.replace(/\r/g, "").split("\n").filter((l) => l.trim()).slice(0, 600000);
    const sample = lines.slice(0, 60).join("\n");
    const d = ["\t", ";", ","].map((c) => [c, (sample.match(new RegExp(c === "\t" ? "\t" : c, "g")) || []).length]).sort((a, b) => b[1] - a[1])[0];
    const delim = d[1] >= Math.min(lines.length, 60) ? d[0] : "ws";
    const decComma = delim === ";" || delim === "\t" || delim === "ws";
    const num = (s) => { if (s == null || s === "") return NaN; const v = decComma ? s.replace(",", ".") : s; return /^[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?$/.test(v) ? +v : NaN; };
    let dmy = null;   // decide D/M/Y vs M/D/Y for slash dates from the whole file
    for (const l of lines.slice(0, 2000)) { const m = l.match(/(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})/); if (m) { if (+m[1] > 12) { dmy = true; break; } if (+m[2] > 12) { dmy = false; break; } } }
    if (dmy === null) dmy = true;
    const dt = (s) => {
      let m = s.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})(?:[T\s]+(\d{1,2}):(\d{2})(?::(\d{2}(?:\.\d+)?))?)?\s*(Z|UTC)?$/i);
      if (m) return Date.UTC(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0), 0) + Math.round((+(m[6] || 0)) * 1000);
      m = s.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})(?:[T\s]+(\d{1,2}):(\d{2})(?::(\d{2}(?:\.\d+)?))?)?$/);
      if (m) { const D = dmy ? +m[1] : +m[2], M = dmy ? +m[2] : +m[1]; return Date.UTC(+m[3], M - 1, D, +(m[4] || 0), +(m[5] || 0), 0) + Math.round((+(m[6] || 0)) * 1000); }
      return NaN;
    };
    const rows = []; let header = null, ncol = 0, lastText = null;
    for (const l of lines) {
      const f = splitLine(l, delim); let t0 = NaN, used = 1;
      if (f.length > 1 && /^\d{1,2}:\d{2}/.test(f[1])) { t0 = dt(f[0] + " " + f[1]); used = 2; }
      if (isNaN(t0)) { t0 = dt(f[0]); used = 1; }
      if (isNaN(t0)) { lastText = f; continue; }
      const vals = f.slice(used).map(num);
      if (!vals.some((v) => !isNaN(v))) continue;
      if (!header && lastText && lastText.length >= used + vals.length - 1) header = lastText.slice(used);
      ncol = Math.max(ncol, vals.length); rows.push([t0, vals]);
    }
    rows.sort((a, b) => a[0] - b[0]);
    const cols = []; for (let k = 0; k < ncol; k++) if (rows.some((r) => !isNaN(r[1][k]))) cols.push(k);
    return { rows, cols, names: cols.map((k) => (header && header[k]) || `#${k + 1}`) };
  }

  /* ---------- Excel (.xlsx) reader: first worksheet to CSV text, no library ---------- */
  async function xlsxToCsv(buf) {
    const u8 = new Uint8Array(buf), dv = new DataView(buf), td = new TextDecoder();
    let eocd = -1; for (let i = u8.length - 22; i >= Math.max(0, u8.length - 70000); i--) if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    if (eocd < 0) throw new Error("zip");
    const files = {}; let p = dv.getUint32(eocd + 16, true); const n = dv.getUint16(eocd + 10, true);
    for (let k = 0; k < n; k++) {
      const meth = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), lo = dv.getUint32(p + 42, true);
      files[td.decode(u8.subarray(p + 46, p + 46 + nl))] = { meth, csize, lo }; p += 46 + nl + xl + cl;
    }
    const get = async (name) => { const f = files[name]; if (!f) return null;
      const nl = dv.getUint16(f.lo + 26, true), xl = dv.getUint16(f.lo + 28, true), data = u8.subarray(f.lo + 30 + nl + xl, f.lo + 30 + nl + xl + f.csize);
      if (f.meth === 0) return td.decode(data);
      const st = new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw")); return await new Response(st).text(); };
    const X = (txt) => new DOMParser().parseFromString(txt, "application/xml");
    const ss = []; const sst = await get("xl/sharedStrings.xml");
    if (sst) for (const si of X(sst).getElementsByTagName("si")) ss.push([...si.getElementsByTagName("t")].map((e) => e.textContent).join(""));
    let sheet = "xl/worksheets/sheet1.xml";
    if (!files[sheet]) sheet = Object.keys(files).filter((f) => /^xl\/worksheets\/[^/]+\.xml$/.test(f)).sort()[0];
    const doc = X(await get(sheet)), out = [];
    const colIx = (ref) => { let c = 0; for (const ch of ref.replace(/\d+/g, "")) c = c * 26 + ch.charCodeAt(0) - 64; return c - 1; };
    for (const row of doc.getElementsByTagName("row")) {
      const vals = [];
      for (const c of row.getElementsByTagName("c")) {
        const tp = c.getAttribute("t"), v = c.getElementsByTagName("v")[0], isel = c.getElementsByTagName("is")[0];
        let x = v ? v.textContent : isel ? isel.textContent : "";
        if (tp === "s") x = ss[+x] ?? ""; vals[colIx(c.getAttribute("r") || "A")] = x;
      }
      out.push(vals);
    }
    // the first column holds Excel serial dates when it is numeric in the date range
    const isSerial = out.slice(1, 50).some((r) => r[0] && +r[0] > 20000 && +r[0] < 80000);
    return out.map((r, i) => { const a = [...r].map((x) => (x ?? "").toString().replace(/,/g, " "));
      if (isSerial && i > 0 && a[0] && !isNaN(+a[0])) { const ms = Math.round((+a[0] - 25569) * 86400) * 1000, d = new Date(ms);
        a[0] = `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}T${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`; }
      return a.join(","); }).join("\n");
  }
  async function readAny(file) {
    if (/\.xlsx$/i.test(file.name)) { try { return await xlsxToCsv(await file.arrayBuffer()); } catch (e) { toast(t("scXlsx")); return ""; } }
    return await read(file);
  }

  /* ---------- UI ---------- */
  const html = `
<h3 data-i18n="siteT"></h3>
<p class="hint" data-i18n="siteIntro" style="margin:0 0 10px"></p>
<div class="form" id="scForm">
  <label style="grid-column:1/-1"><span data-i18n="scFile"></span><input type="file" id="scFile" accept=".csv,.txt,.tsv,.dat,.asc,.xlsx"></label>
  <div class="hint" id="scInfo" style="grid-column:1/-1"></div>
  <label><span data-i18n="scCol"></span><select id="scCol"></select></label>
  <label><span data-i18n="scTz"></span><select id="scTz"></select></label>
  <label style="grid-column:1/-1"><span data-i18n="scKind"></span><select id="scKind"><option value="lvl"></option><option value="pv"></option><option value="pn"></option></select></label>
  <label class="scP"><span data-i18n="scUnit"></span><select id="scUnit"><option value="dbar">dbar</option><option value="hPa">hPa / mbar</option><option value="kPa">kPa</option><option value="psi">psi</option><option value="bar">bar</option></select></label>
  <label class="scP"><span data-i18n="scRho"></span><input type="number" id="scRho" value="1025" min="990" max="1040" step="1"></label>
  <label class="scPN" style="grid-column:1/-1"><span data-i18n="scAir"></span><select id="scAir"><option value="col"></option><option value="file"></option><option value="none"></option></select></label>
  <label class="scPN scAc"><span data-i18n="scBCol"></span><select id="scBCol"></select></label>
  <label class="scPN scAf" style="grid-column:1/-1"><span data-i18n="scBFile"></span><input type="file" id="scBFile" accept=".csv,.txt,.tsv,.dat,.asc,.xlsx"></label>
  <label class="scPN scAf"><span data-i18n="scBCol"></span><select id="scBFCol"></select></label>
  <label class="scPN scAc scAf"><span data-i18n="scBUnit"></span><select id="scBUnit"><option value="hPa">hPa / mbar</option><option value="dbar">dbar</option><option value="kPa">kPa</option><option value="psi">psi</option><option value="bar">bar</option></select></label>
  <label><span data-i18n="scZero"></span><select id="scZero"><option value="no"></option><option value="cd"></option><option value="feed"></option></select></label>
  <label class="scZ"><span data-i18n="scZh"></span><input type="number" id="scZh" value="0" step="0.001"></label>
  <div class="hint scZ" data-i18n="scZhHint" style="grid-column:1/-1"></div>
  <div class="run"><button class="btn" id="scGo" type="button" data-i18n="scGo" disabled></button></div>
</div>
<div id="scOut" hidden>
  <div class="conf" id="scVerdict" style="margin-top:12px"><i class="dot"></i><div><b id="scVT"></b><p id="scVP"></p></div></div>
  <div class="stats num" id="scStats"></div>
  <div class="chart" style="height:260px"><canvas id="scChart"></canvas></div>
  <div class="hint" id="scLegend" style="margin-top:4px"></div>
  <ul class="hint" id="scWarn" style="margin:8px 0 0;padding-left:18px"></ul>
  <div class="run" id="scFeedRow" style="margin-top:8px"><button class="btn ghost" id="scFeed" type="button" data-i18n="fdFrom"></button></div>
  <div class="card" style="margin:12px 0 0;padding:10px 12px">
    <h3 data-i18n="scApplyT"></h3>
    <div style="display:flex;gap:14px;flex-wrap:wrap;font-size:13px">
      <label><input type="checkbox" id="scUOff" checked> <span data-i18n="scUseOff"></span></label>
      <label><input type="checkbox" id="scUAmp" checked> <span data-i18n="scUseAmp"></span></label>
      <label><input type="checkbox" id="scULag" checked> <span data-i18n="scUseLag"></span></label>
    </div>
    <div class="hint" id="scUHint" style="margin-top:4px"></div>
    <div class="run" style="margin-top:8px"><button class="btn" id="scApply" type="button" data-i18n="scApply"></button></div>
  </div>
</div>
<div class="conf c-hi" id="scActive" hidden style="margin-top:10px"><i class="dot"></i><div><p id="scActiveP" style="margin:0"></p>
  <button class="btn ghost" id="scRemove" type="button" data-i18n="scRemove" style="margin-top:8px"></button></div></div>`;
  const css = document.createElement("style");
  css.textContent = "#cSite [hidden]{display:none!important} #cSite input[type=file]{font:inherit;font-size:12px;color:var(--ink);max-width:100%} #scWarn li{margin:3px 0} #cSite .stats span{display:block;font-size:10.5px}";
  document.head.appendChild(css);
  const sec = document.createElement("section"); sec.className = "card"; sec.id = "cSite"; sec.innerHTML = html;
  $("cPred").after(sec);
  const nb = document.createElement("button"); nb.type = "button"; nb.dataset.go = "cSite"; nb.dataset.i18n = "siteNav";
  $("pNav").querySelector('[data-go="cLevels"]').before(nb);

  function vis() {
    const k = $("scKind").value, air = $("scAir").value;
    sec.querySelectorAll(".scP").forEach((e) => e.hidden = k === "lvl");
    sec.querySelectorAll(".scPN").forEach((e) => e.hidden = k !== "pn");
    if (k === "pn") { sec.querySelectorAll(".scAc,.scAf").forEach((e) => e.hidden = true);
      sec.querySelectorAll(air === "col" ? ".scAc" : air === "file" ? ".scAf" : "._none").forEach((e) => e.hidden = false); }
    sec.querySelectorAll(".scZ").forEach((e) => e.hidden = $("scZero").value !== "cd");
  }
  ["scKind", "scAir", "scZero"].forEach((id) => $(id).addEventListener("change", vis));
  function langUI() {
    const o = (id, keys) => [...$(id).options].forEach((op, i) => op.textContent = t(keys[i]));
    o("scKind", ["scK_lvl", "scK_pv", "scK_pn"]); o("scAir", ["scA_col", "scA_file", "scA_none"]); o("scZero", ["scZ_no", "scZ_cd", "scZ_feed"]);
    if (SC.file) info(); if (SC.res) show();
    active(); if (typeof feedUI === "function" && state.sel) { feedUI(); datumTable(state.sel); updateNow(); }
  }
  const fmtDT = (ms) => { const p = parts(ms, "0"); return `${p.Y}-${pad(p.M + 1)}-${pad(p.D)} ${pad(p.h)}:${pad(p.m)}`; };
  const fmtStep = (ms) => ms < 60000 ? `${Math.round(ms / 1000)} s` : ms < HOUR ? `${nf(ms / 60000, ms % 60000 ? 1 : 0)} min` : `${nf(ms / HOUR, 1)} h`;
  function medStep(rows) { const d = []; for (let i = 1; i < Math.min(rows.length, 5000); i++) d.push(rows[i][0] - rows[i - 1][0]); d.sort((a, b) => a - b); return d[d.length >> 1] || 60000; }
  function info() {
    const f = SC.file; if (!f || !f.rows.length) { $("scInfo").textContent = t("scNoData"); return; }
    $("scInfo").textContent = t("scLoaded", { n: nint(f.rows.length), a: fmtDT(f.rows[0][0]), b: fmtDT(f.rows[f.rows.length - 1][0]), s: fmtStep(medStep(f.rows)) });
  }
  const fill = (id, f, pick) => { $(id).innerHTML = f.cols.map((k, i) => `<option value="${k}">${f.names[i].replace(/</g, "&lt;")}</option>`).join(""); if (pick != null && f.cols.includes(pick)) $(id).value = pick; };
  const read = (file) => new Promise((res) => { const r = new FileReader(); r.onload = () => res(String(r.result)); r.readAsText(file); });
  $("scFile").addEventListener("change", async (e) => {
    const file = e.target.files[0]; if (!file) return;
    SC.file = parseFile(await readAny(file)); SC.file.fname = file.name; info();
    const f = SC.file; fill("scCol", f); fill("scBCol", f, f.cols[1]);
    const nm = f.names.map((x) => x.toLowerCase()), ib = nm.findIndex((x) => /baro|air|atm/.test(x));
    if (ib >= 0) $("scBCol").value = f.cols[ib];
    const ip = nm.findIndex((x) => /press|pres|level|depth|wl|tide|water/.test(x) && !/baro|air|atm/.test(x)); if (ip >= 0) $("scCol").value = f.cols[ip];
    if (nm.some((x) => /press|dbar|kpa|psi|mbar|hpa/.test(x))) { $("scKind").value = nm.some((x) => /baro|air|atm/.test(x)) || /abs/.test(nm.join(" ")) ? "pn" : "pv"; }
    $("scGo").disabled = !f.rows.length; vis();
  });
  $("scBFile").addEventListener("change", async (e) => {
    const file = e.target.files[0]; if (!file) return;
    SC.baro = parseFile(await readAny(file)); if (!SC.baro.rows.length) toast(t("scNoBaro")); fill("scBFCol", SC.baro);
  });

  /* ---------- analysis ---------- */
  function interp(ts, vs, tq) {   // ts sorted
    let lo = 0, hi = ts.length - 1; if (tq <= ts[0]) return tq < ts[0] - 3 * HOUR ? NaN : vs[0]; if (tq >= ts[hi]) return tq > ts[hi] + 3 * HOUR ? NaN : vs[hi];
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (ts[m] <= tq) lo = m; else hi = m; }
    const w = (tq - ts[lo]) / (ts[hi] - ts[lo] || 1); return vs[lo] + (vs[hi] - vs[lo]) * w;
  }
  function band(s) { return s.virtual ? Math.max(1, Math.round(s.conf * 100)) : (s.rmse != null ? Math.max(1, Math.round(s.rmse * 100)) : 5); }
  function compare() {
    const s0 = state.sel; if (!s0 || !SC.file) return;
    const s = s0.siteBase || s0, f = SC.file, k = +$("scCol").value, kind = $("scKind").value, tzv = $("scTz").value;
    const toUTC = (tt) => tzv === "local" ? tt + new Date(tt).getTimezoneOffset() * 60000 : tt - (+tzv) * HOUR;
    const rho = Math.min(1040, Math.max(990, +$("scRho").value || 1025)), pu = UNITS[$("scUnit").value], bu = UNITS[$("scBUnit").value];
    const air = kind === "pn" ? $("scAir").value : "none", warns = [];
    let bT = null, bV = null;
    if (kind === "pn" && air === "file" && SC.baro && SC.baro.rows.length) { const bk = +$("scBFCol").value; const r = SC.baro.rows.filter((x) => !isNaN(x[1][bk])); bT = r.map((x) => toUTC(x[0])); bV = r.map((x) => x[1][bk] * bu); }
    const T = [], Y = [];
    for (const [tt, v] of f.rows) {
      let y = v[k]; if (isNaN(y)) continue; const tu = toUTC(tt);
      if (kind !== "lvl") {
        let p = y * pu;
        if (kind === "pn") { let pa = STD_AIR;
          if (air === "col") pa = (v[+$("scBCol").value] ?? NaN) * bu; else if (air === "file" && bT) pa = interp(bT, bV, tu);
          if (isNaN(pa)) continue; p -= pa; }
        y = p / (rho * G);
      }
      T.push(tu); Y.push(y);
    }
    if (T.length < 10) { toast(t("scNoData")); return; }
    if (kind === "pn" && (air === "none" || (air === "file" && !bT))) warns.push("scW_nobaro");
    const zsel = $("scZero").value, fo = feedOff(s), lev = zsel === "cd" || (zsel === "feed" && fo != null), zh = zsel === "feed" ? -(fo || 0) : +$("scZh").value || 0;
    if (lev) for (let i = 0; i < Y.length; i++) Y[i] += zh; else warns.push("scW_level");
    const span = T[T.length - 1] - T[0], step = medStep(T.map((x) => [x]));
    if (span < 12.5 * HOUR) warns.push("scW_halfday"); else if (span < 25 * HOUR) warns.push("scW_short");
    if (step > 15 * 60000) warns.push("scW_step");
    // prediction (relative to MSL) on a 1-minute grid around the record
    const pst = 60000, p0 = T[0] - 3 * HOUR, pn = Math.ceil((span + 6 * HOUR) / pst) + 1;
    // tidal part (scaled and shifted by the fit) and seasonal part (Sa, Ssa: kept as they are) predicted separately
    const ct = {}, cs = {}; for (const n in s.c) (n === "Sa" || n === "Ssa" ? cs : ct)[n] = s.c[n];
    const P = E.series({ c: ct }, p0, pst, pn), PS = Object.keys(cs).length ? E.series({ c: cs }, p0, pst, pn) : new Float64Array(pn);
    const at = (A) => (tq) => { const x = (tq - p0) / pst, i = Math.floor(x), w = x - i; return i < 0 || i + 1 >= pn ? NaN : A[i] + (A[i + 1] - A[i]) * w; };
    const pT = at(P), pS = at(PS), pAt = (tq) => pT(tq) + pS(tq);
    const fit = (tauMin) => {
      let n = 0, sx = 0, sy = 0, sxx = 0, sxy = 0;
      for (let i = 0; i < T.length; i++) { const x = pT(T[i] - tauMin * 60000), y = Y[i] - pS(T[i]); if (isNaN(x) || isNaN(y)) continue; n++; sx += x; sy += y; sxx += x * x; sxy += x * y; }
      const mx = sx / n, my = sy / n, vx = sxx / n - mx * mx, a = vx > 1e-9 ? (sxy / n - mx * my) / vx : 1, m = my - a * mx;
      let e = 0; for (let i = 0; i < T.length; i++) { const x = pT(T[i] - tauMin * 60000), y = Y[i] - pS(T[i]); if (!isNaN(x) && !isNaN(y)) e += (y - a * x - m) ** 2; }
      return { a, m, rms: Math.sqrt(e / n), tau: tauMin };
    };
    const full = span >= 25 * HOUR;
    let best = fit(0);
    if (full) { for (let tm = -120; tm <= 120; tm += 4) { const r = fit(tm); if (r.rms < best.rms) best = r; }
      for (let tm = best.tau - 4; tm <= best.tau + 4; tm++) { const r = fit(tm); if (r.rms < best.rms) best = r; } }
    else { let d = 0, n = 0; for (let i = 0; i < T.length; i++) { const x = pAt(T[i]); if (!isNaN(x)) { d += Y[i] - x; n++; } } best = { a: 1, m: d / n, tau: 0 }; }
    // residual against the plain prediction: on chart datum if levelled, otherwise after removing the mean
    let m0 = 0; if (lev) m0 = s.mslLat; else { let d = 0, n = 0; for (let i = 0; i < T.length; i++) { const x = pAt(T[i]); if (!isNaN(x)) { d += Y[i] - x; n++; } } m0 = d / n; }
    const R = new Float64Array(T.length), PR = new Float64Array(T.length), CR = new Float64Array(T.length);
    const b = band(s); let se = 0, out = 0, sys = 0, noi = 0, n = 0;
    for (let i = 0; i < T.length; i++) {
      const x = pAt(T[i]), xc = pT(T[i] - best.tau * 60000); PR[i] = x + m0; CR[i] = best.a * xc + pS(T[i]) + best.m; R[i] = Y[i] - PR[i];
      if (isNaN(x)) continue; n++; se += R[i] ** 2; if (Math.abs(R[i]) * 100 > b) out++;
      sys += (CR[i] - PR[i]) ** 2; noi += (Y[i] - CR[i]) ** 2;
    }
    const rms = Math.sqrt(se / n) * 100;
    if (full && (best.a < 0.8 || best.a > 1.25 || Math.abs(best.tau) > 60)) warns.push("scW_odd");
    SC.res = { s, T, Y, PR, CR, R, b, rms, out: out / n, sys: Math.sqrt(sys / n) * 100, noi: Math.sqrt(noi / n) * 100, fit: best, lev, full, span, step, warns,
      off: lev ? best.m - s.mslLat : null, feed: best.m - s.mslLat, fname: f.fname };
    show();
  }
  function show() {
    const r = SC.res; $("scOut").hidden = false;
    const good = r.rms <= r.b && r.out <= 0.35;   // the band is an RMS (1 sigma): about a third of readings fall outside it even when all is well
    $("scVerdict").className = "conf " + (good ? "c-hi" : "c-lo");
    $("scVT").textContent = t(good ? "scGoodT" : "scBadT");
    $("scVP").textContent = t(good ? "scGoodP" : "scBadP", { r: nf(r.rms, 1), b: r.b }) + (good ? "" : " " + t(r.sys >= r.noi ? "scWhyTide" : "scWhyWx"));
    const lag = Math.round(r.fit.tau), per = r.span >= 2 * DAY ? t("days", { n: nf(r.span / DAY, 1) }) : t("hours", { n: nf(r.span / HOUR, 1) });
    const cell = (k, v, sub) => `<div>${t(k)}<b>${v}</b>${sub ? `<span>${sub}</span>` : ""}</div>`;
    $("scStats").innerHTML = cell("scLen", per, fmtStep(r.step)) + cell("scRms", `${nf(r.rms, 1)} cm`, `${t("scBand")} ±${r.b} cm`) + cell("scOut", `${nf(r.out * 100, 0)}%`) +
      cell("scOff", r.lev ? `${r.off >= 0 ? "+" : ""}${nf(r.off * 100, 1)} cm` : "—", r.lev ? "" : t("scZ_no")) +
      cell("scAmp", r.full ? `× ${nf(r.fit.a, 3)}` : "—") + cell("scLag", r.full ? (lag === 0 ? t("scLag0") : t(lag > 0 ? "scLagE" : "scLagL", { m: Math.abs(lag) })) : "—") +
      cell("scSys", `${nf(r.sys, 1)} cm`) + cell("scNoise", `${nf(r.noi, 1)} cm`);
    $("scWarn").innerHTML = r.warns.map((w) => `<li>${t(w)}</li>`).join("");
    $("scLegend").innerHTML = `<span style="color:${C.ink}">■</span> ${t("scLeg_obs")} &nbsp; <span style="color:${C.accent}">■</span> ${t("scLeg_pred")} &nbsp; <span style="color:#e0782f">■</span> ${t("scLeg_cor")} &nbsp; <span style="color:${C.muted}">■</span> ${t("scLeg_res")} (±${r.b} cm)`;
    $("scFeedRow").hidden = r.s.virtual || r.lev;
    $("scUOff").disabled = !r.lev; $("scUOff").checked = r.lev && $("scUOff").checked;
    $("scUAmp").disabled = $("scULag").disabled = !r.full; if (!r.full) $("scUAmp").checked = $("scULag").checked = false;
    $("scUHint").textContent = [!r.lev ? t("scLevelOnly") : t("scNoteOff"), !r.full ? t("scShortOnly") : ""].filter(Boolean).join(" ");
    chart();
  }
  function chart() {
    const r = SC.res, cv = $("scChart"); if (!r || !cv.clientWidth) return;
    const w = cv.clientWidth, h = cv.clientHeight, k = dpr(); cv.width = w * k; cv.height = h * k;
    const g = cv.getContext("2d"); g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h);
    const Lp = 42, Rp = 8, top = 8, mid = Math.round(h * 0.66), bot = h - 18, t0 = r.T[0], t1 = r.T[r.T.length - 1];
    const xs = (tt) => Lp + (tt - t0) / Math.max(1, t1 - t0) * (w - Lp - Rp);
    let lo = 1e9, hi = -1e9; for (let i = 0; i < r.T.length; i++) for (const v of [r.Y[i], r.PR[i], r.CR[i]]) if (!isNaN(v)) { if (v < lo) lo = v; if (v > hi) hi = v; }
    const pad_ = (hi - lo) * 0.08 || 0.1; lo -= pad_; hi += pad_;
    const ys = (v) => top + (hi - v) / (hi - lo) * (mid - 10 - top);
    let rm = r.b / 100 * 1.6; for (const v of r.R) if (!isNaN(v)) rm = Math.max(rm, Math.abs(v)); rm *= 1.1;
    const yr = (v) => mid + 6 + (rm - v) / (2 * rm) * (bot - mid - 6);
    g.font = "10.5px " + getComputedStyle(document.body).fontFamily; g.fillStyle = C.muted; g.strokeStyle = C.line; g.lineWidth = 1; g.textBaseline = "middle";
    const st = [0.05, 0.1, 0.2, 0.25, 0.5, 1, 2].find((x) => (hi - lo) / x <= 5) || 5;
    for (let z = Math.ceil(lo / st) * st; z <= hi; z += st) { g.beginPath(); g.moveTo(Lp, ys(z)); g.lineTo(w - Rp, ys(z)); g.stroke(); g.fillText(nf(z, st < 0.1 ? 2 : 1), 4, ys(z)); }
    // residual band
    g.fillStyle = "rgba(12,163,12,.12)"; g.fillRect(Lp, yr(r.b / 100), w - Lp - Rp, yr(-r.b / 100) - yr(r.b / 100));
    g.strokeStyle = C.line; g.beginPath(); g.moveTo(Lp, yr(0)); g.lineTo(w - Rp, yr(0)); g.stroke();
    g.fillStyle = C.muted; g.fillText(`±${r.b} cm`, 4, yr(0));
    const line = (arr, y, col, wd) => { g.strokeStyle = col; g.lineWidth = wd; g.beginPath(); let on = false;
      const stp = Math.max(1, Math.floor(r.T.length / (w * 2)));
      for (let i = 0; i < r.T.length; i += stp) { const v = arr[i]; if (isNaN(v)) { on = false; continue; } const X = xs(r.T[i]), Yv = y(v); if (on) g.lineTo(X, Yv); else { g.moveTo(X, Yv); on = true; } } g.stroke(); };
    line(r.PR, ys, C.accent, 1.6); line(r.CR, ys, "#e0782f", 1.2); line(r.Y, ys, C.ink, 1.1); line(r.R, yr, C.muted, 1);
    // time ticks
    g.fillStyle = C.muted; g.textBaseline = "top"; g.strokeStyle = C.line;
    const sp = t1 - t0, tk = [HOUR, 3 * HOUR, 6 * HOUR, 12 * HOUR, DAY, 2 * DAY, 7 * DAY].find((c) => sp / c <= Math.max(3, (w - Lp) / 90)) || 14 * DAY;
    for (let v = Math.ceil(t0 / tk) * tk; v <= t1; v += tk) { const p = parts(v, "0"), lab = tk < DAY ? `${pad(p.h)}:${pad(p.m)}` : `${p.D} ${mon(p.M)}`;
      g.beginPath(); g.moveTo(xs(v), top); g.lineTo(xs(v), bot); g.stroke(); g.fillText(lab, xs(v) + 3, bot + 4); }
  }
  addEventListener("resize", () => SC.res && chart());

  /* ---------- applying the correction ---------- */
  function corrected(base, r, useOff, useAmp, useLag) {
    const a = useAmp ? r.fit.a : 1, tau = useLag ? r.fit.tau / 60 : 0, c = {};
    for (const [n, [H, g]] of Object.entries(base.c)) c[n] = n === "Sa" || n === "Ssa" ? [H, g] : [H * a, (((g + E.speed(n) * tau) % 360) + 360) % 360];
    const p = Object.assign({}, base, { c, siteBase: base, name: t("scCorrName", { n: base.name }),
      siteCorr: { off: useOff ? r.off : 0, a, tau: tau * 60, from: `${r.fname || "gauge"}, ${nf(r.span / DAY, 1)} d` } });
    datumsFor(p);
    if (useOff) p.mslLat += r.off;
    return p;
  }
  $("scGo").onclick = compare;
  $("scApply").onclick = () => {
    const r = SC.res; if (!r) return;
    const keep = SC.res, file = SC.file;
    select(corrected(r.s, r, $("scUOff").checked && r.lev, $("scUAmp").checked && r.full, $("scULag").checked && r.full), false);
    SC.res = keep; SC.file = file; show(); active();
  };
  $("scRemove").onclick = () => { const s = state.sel; if (s && s.siteBase) { const keep = SC.res, file = SC.file; select(s.siteBase, false); SC.res = keep; SC.file = file; if (keep) show(); active(); } };
  function active() {
    const s = state.sel, on = !!(s && s.siteCorr); $("scActive").hidden = !on;
    if (on) $("scActiveP").textContent = t("scApplied", { d: s.siteCorr.from });
  }

  /* ---------- real-time feed offset per station (this browser only) ---------- */
  const FK = "tidara.feedoff";
  const feedAll = () => { try { return JSON.parse(localStorage.getItem(FK) || "{}"); } catch (e) { return {}; } };
  function feedOff(s) { if (!s || s.virtual) return null; const v = feedAll()[s.code]; return v && typeof v.off === "number" ? v.off : null; }
  function feedSet(s, off, from) { const a = feedAll(); if (off == null) delete a[s.code]; else a[s.code] = { off: +off.toFixed(3), from: from || "", at: new Date().toISOString().slice(0, 10) };
    try { localStorage.setItem(FK, JSON.stringify(a)); } catch (e) {} feedUI(); datumTable(state.sel); updateNow(); }
  const fbox = document.createElement("div"); fbox.id = "feedBox"; fbox.style.cssText = "margin-top:12px;padding-top:10px;border-top:1px solid var(--line)";
  fbox.innerHTML = `<h3 data-i18n="fdT"></h3><div style="display:flex;gap:8px;align-items:end;flex-wrap:wrap">
    <label class="form" style="display:grid;gap:3px;font-size:11.5px;color:var(--muted)"><span data-i18n="fdLbl"></span><input type="number" id="fdIn" step="0.001" style="width:120px"></label>
    <button class="btn ghost" id="fdSave" type="button" data-i18n="fdSave"></button><button class="btn ghost" id="fdClear" type="button" data-i18n="fdClear"></button></div>
    <p class="hint" id="fdHint" style="margin:6px 0 0"></p>`;
  $("cLevels").appendChild(fbox);
  const fnow = document.createElement("div"); fnow.className = "lbl"; fnow.id = "feedNow"; fnow.style.marginTop = "2px"; $("nowTrend").after(fnow);
  function feedUI() {
    const s = state.sel, st = s && !s.virtual; fbox.hidden = !st; if (!st) { fnow.textContent = ""; return; }
    const v = feedAll()[s.code], off = feedOff(s);
    $("fdIn").value = off != null ? off.toFixed(3) : "";
    $("fdHint").textContent = t("fdHint") + (v && v.from ? " " + t("fdAbout", { d: `${v.from}, ${v.at}` }) : "");
  }
  $("fdSave").onclick = () => { const v = parseFloat(String($("fdIn").value).replace(",", ".")); if (state.sel && !isNaN(v)) { feedSet(state.sel.siteBase || state.sel, v, ""); toast(t("fdSaved", { v: nf(v, 3) })); } };
  $("fdClear").onclick = () => state.sel && feedSet(state.sel.siteBase || state.sel, null);
  $("scFeed").onclick = () => { const r = SC.res; if (!r || r.lev || r.s.virtual) { toast(t("fdNeed")); return; }
    feedSet(r.s, r.feed, `${r.fname || "feed"}, ${nf(r.span / DAY, 1)} d`); toast(t("fdSaved", { v: nf(r.feed, 3) })); };
  const _datumTable = datumTable;
  datumTable = function (s) {
    _datumTable(s); const off = feedOff(s && (s.siteBase || s)); if (off == null) return;
    const tb = $("pDatums"); const hr = tb.rows[0]; if (!hr) return; hr.insertAdjacentHTML("beforeend", `<th class="r">${t("fdCol")}</th>`);
    const rows = ["HAT", "MHWS", "MHWN", "MSL", "MLWN", "MLWS", "LAT"];
    rows.forEach((k, i) => { const v = (k === "MSL" ? 0 : s.datums[k]) + s.mslLat + off; const tr = tb.rows[i + 1]; if (tr) tr.insertAdjacentHTML("beforeend", `<td class="r">${nf(v, 3)}</td>`); });
  };
  const _updateNow = updateNow;
  updateNow = function () { _updateNow(); const s = state.sel; const off = feedOff(s && (s.siteBase || s));
    fnow.textContent = off == null ? "" : t("fdNow", { v: nf(E.height(s, state.t) + s.mslLat + off) }); };

  /* hooks into the main script */
  const _select = select;
  select = function (s, fly) {
    const same = SC.res && state.sel && ((s.siteBase || s) === (state.sel.siteBase || state.sel));
    _select(s, fly);
    if (!same) { SC.res = null; SC.file = null; SC.baro = null; $("scOut").hidden = true; $("scInfo").textContent = ""; $("scGo").disabled = true;
      $("scFile").value = ""; $("scBFile").value = ""; $("scCol").innerHTML = ""; }
    $("scTz").innerHTML = tzOptions(s.tz); $("scTz").value = "0";
    active(); feedUI(); datumTable(state.sel); updateNow();
  };
  const _applyLang = applyLang;
  applyLang = function () { _applyLang(); langUI(); };
  applyLang(); vis();
  if (state.sel) { $("scTz").innerHTML = tzOptions(state.sel.tz); $("scTz").value = "0"; feedUI(); datumTable(state.sel); updateNow(); } else $("scTz").innerHTML = tzOptions(7);
})();
