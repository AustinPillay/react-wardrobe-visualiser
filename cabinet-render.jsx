import { useState } from "react";

/* ═══════════════════════════════════════════
   COLOURS  (PG Bison official hex)
═══════════════════════════════════════════ */
const C = {
  caraz:     "#74826e",
  carazDk:   "#556059",
  carazLt:   "#92a08c",
  carazFace: "#6b7a66",
  napoca:    "#8B6242",
  napocaDk:  "#6A4A2E",
  napocaMd:  "#A87A55",
  napocaLt:  "#C49A70",
  interior:  "#F0EDE7",
  led:       "#FFF5A0",
  wall:      "#DDD5C8",
  floor:     "#C4BAB0",
  dark:      "#111118",
};

/* ═══════════════════════════════════════════
   SCALE
═══════════════════════════════════════════ */
const S  = 0.135;
const mm = v => v * S;

/* ═══════════════════════════════════════════
   CABINET DIMENSIONS  (px at S scale)
═══════════════════════════════════════════ */
const W     = mm(3200);
const H     = mm(2650);
const Dpx   = mm(600);
const SW    = W / 3;
const dW    = SW / 2;

const capH  = mm(130);
const topH  = mm(620);
const botH  = mm(1800);
const baseH = mm(100);
const intH  = topH + botH;

const capY  = 0;
const topY  = capH;
const bsY   = capH + topH + botH;

// Full doors from below capping to above base
const doorY = topY;
const doorH = topH + botH;

// Perspective offsets
const PX = Dpx * 0.64;
const PY = Dpx * 0.34;

/* ═══════════════════════════════════════════
   VERTICAL SLATS  (seen end, 600 mm depth)
   14 slats x 30mm + 13 gaps x 13mm = 589mm
   margin = 5.5mm each side
═══════════════════════════════════════════ */
const N_SL    = 14;
const SL_W_MM = 30;
const SL_G_MM = 13;
const SL_MAR  = (600 - N_SL * SL_W_MM - (N_SL - 1) * SL_G_MM) / 2;

const vSlats = Array.from({ length: N_SL }, (_, i) => ({
  f1:   (SL_MAR + i * (SL_W_MM + SL_G_MM)) / 600,
  f2:   (SL_MAR + i * (SL_W_MM + SL_G_MM) + SL_W_MM) / 600,
  caraz: i % 2 === 0,
}));

/* ═══════════════════════════════════════════
   WOOD GRAIN PATTERN (Napoca)
═══════════════════════════════════════════ */
function WoodDefs({ id }) {
  return (
    <pattern id={id} x="0" y="0" width="40" height="80" patternUnits="userSpaceOnUse">
      <rect width="40" height="80" fill={C.napoca} />
      <line x1="0" y1="9"  x2="40" y2="11" stroke={C.napocaDk} strokeWidth="1.2" opacity="0.28" />
      <line x1="0" y1="20" x2="40" y2="18" stroke={C.napocaDk} strokeWidth="0.7" opacity="0.18" />
      <line x1="0" y1="33" x2="40" y2="36" stroke={C.napocaDk} strokeWidth="1.3" opacity="0.22" />
      <line x1="0" y1="47" x2="40" y2="44" stroke={C.napocaMd} strokeWidth="0.6" opacity="0.18" />
      <line x1="0" y1="60" x2="40" y2="63" stroke={C.napocaDk} strokeWidth="1"   opacity="0.2"  />
      <line x1="0" y1="73" x2="40" y2="71" stroke={C.napocaDk} strokeWidth="0.8" opacity="0.15" />
    </pattern>
  );
}

/* ═══════════════════════════════════════════
   VIEW 1 — FRONT ELEVATION
═══════════════════════════════════════════ */
function FrontElevation({ dims }) {
  const mx = 55, my = 18;
  const svgW = W + mx + 80;
  const svgH = H + my + 55;

  return (
    <svg viewBox={`0 0 ${svgW} ${svgH}`} style={{ width: "100%", maxWidth: svgW, display: "block", margin: "0 auto" }}>
      <defs>
        <filter id="fs"><feDropShadow dx="2" dy="3" stdDeviation="5" floodOpacity="0.4" /></filter>
      </defs>
      <rect width={svgW} height={svgH} fill="#1a1a26" />
      <g transform={`translate(${mx},${my})`} filter="url(#fs)">

        {/* CAPPING */}
        <rect x={0} y={capY} width={W} height={capH} fill={C.caraz} stroke={C.carazDk} strokeWidth="0.8" />
        <text x={W/2} y={capY+capH/2+3} textAnchor="middle" fill="rgba(255,255,255,0.28)" fontSize="6" fontFamily="'DM Mono',monospace">CARAZ MATT CAPPING</text>

        {/* 6 FULL-HEIGHT DOORS */}
        {[0,1,2].flatMap(i => [0,1].map(d => {
          const x = i*SW + d*dW;
          return (
            <g key={`${i}-${d}`}>
              <rect x={x} y={doorY} width={dW} height={doorH} fill={C.caraz} stroke={C.carazDk} strokeWidth="1.1" />
              <rect x={x+5} y={doorY+5} width={dW-10} height={doorH-10} fill="none" stroke={C.carazDk} strokeWidth="0.5" opacity="0.25" />
              <rect x={d===0 ? x+dW-10 : x+6} y={doorY+doorH*0.44} width={4} height={doorH*0.12} fill={C.carazDk} rx="2" opacity="0.75" />
            </g>
          );
        }))}

        {/* BASE */}
        <rect x={0} y={bsY} width={W} height={baseH} fill={C.carazDk} />

        {/* BAY DIVIDERS */}
        {[1,2].map(i => <line key={i} x1={i*SW} y1={doorY} x2={i*SW} y2={bsY} stroke={C.carazDk} strokeWidth="1.4" />)}

        {/* OUTER FRAME */}
        <rect x={0} y={0} width={W} height={H} fill="none" stroke={C.carazDk} strokeWidth="1.5" />

        {dims && <>
          <line x1={0} y1={H+16} x2={W} y2={H+16} stroke="#555" strokeWidth="0.8" />
          <line x1={0} y1={H+11} x2={0} y2={H+21} stroke="#555" strokeWidth="0.8" />
          <line x1={W} y1={H+11} x2={W} y2={H+21} stroke="#555" strokeWidth="0.8" />
          <text x={W/2} y={H+31} textAnchor="middle" fill="#777" fontSize="9" fontFamily="'DM Mono',monospace">3200mm</text>
          {[
            {y:capY,  h:capH,  label:"130  Cap"},
            {y:doorY, h:doorH, label:"2420 Doors"},
            {y:bsY,   h:baseH, label:"100  Base"},
          ].map((d,i) => (
            <g key={i}>
              <line x1={W+4} y1={d.y}      x2={W+4} y2={d.y+d.h}   stroke="#444" strokeWidth="0.6" />
              <line x1={W+2} y1={d.y}      x2={W+6} y2={d.y}       stroke="#444" strokeWidth="0.6" />
              <line x1={W+2} y1={d.y+d.h}  x2={W+6} y2={d.y+d.h}  stroke="#444" strokeWidth="0.6" />
              <text x={W+10} y={d.y+d.h/2+3} fill="#777" fontSize="7.5" fontFamily="'DM Mono',monospace">{d.label}</text>
            </g>
          ))}
        </>}
      </g>
    </svg>
  );
}

/* ═══════════════════════════════════════════
   VIEW 2 — 3-D PERSPECTIVE
═══════════════════════════════════════════ */
function PerspectiveView({ dims }) {
  const ox = 28, oy = PY + 22;
  const svgW = W + PX + ox + 22;
  const svgH = H + oy + 48;

  return (
    <svg viewBox={`0 0 ${svgW} ${svgH}`} style={{ width: "100%", maxWidth: svgW, display: "block", margin: "0 auto" }}>
      <defs>
        <WoodDefs id="wP" />
        <filter id="pSh"><feDropShadow dx="4" dy="6" stdDeviation="7" floodOpacity="0.45" /></filter>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* ROOM */}
      <rect width={svgW} height={svgH} fill={C.wall} />
      <rect x={0} y={oy+H} width={svgW} height={svgH-(oy+H)} fill={C.floor} />
      <line x1={0} y1={oy+H} x2={svgW} y2={oy+H} stroke="rgba(0,0,0,0.07)" strokeWidth="2" />

      {/* TOP FACE */}
      <polygon points={`${ox},${oy} ${ox+W},${oy} ${ox+W+PX},${oy-PY} ${ox+PX},${oy-PY}`} fill={C.carazDk} />

      {/* SEEN END — vertical slat strips (parallelogram) */}
      <polygon points={`${ox+W},${oy} ${ox+W+PX},${oy-PY} ${ox+W+PX},${oy+H-PY} ${ox+W},${oy+H}`} fill="#111" />
      {vSlats.map((sl, i) => {
        const pts = [
          `${ox+W+sl.f1*PX},${oy     -sl.f1*PY}`,
          `${ox+W+sl.f2*PX},${oy     -sl.f2*PY}`,
          `${ox+W+sl.f2*PX},${oy+H   -sl.f2*PY}`,
          `${ox+W+sl.f1*PX},${oy+H   -sl.f1*PY}`,
        ].join(" ");
        return <polygon key={i} points={pts} fill={sl.caraz ? C.carazFace : "url(#wP)"} stroke={sl.caraz ? C.carazDk : C.napocaDk} strokeWidth="0.2" />;
      })}
      <line x1={ox+W+PX} y1={oy-PY} x2={ox+W+PX} y2={oy+H-PY} stroke="rgba(255,255,255,0.14)" strokeWidth="1.2" />

      {/* FRONT FACE */}
      <g transform={`translate(${ox},${oy})`} filter="url(#pSh)">
        {/* CAPPING */}
        <rect x={0} y={capY} width={W} height={capH} fill={C.caraz} stroke={C.carazDk} strokeWidth="0.7" />

        {/* 6 FULL-HEIGHT DOORS */}
        {[0,1,2].flatMap(i => [0,1].map(d => {
          const x = i*SW + d*dW;
          return (
            <g key={`${i}-${d}`}>
              <rect x={x} y={doorY} width={dW} height={doorH} fill={C.caraz} stroke={C.carazDk} strokeWidth="1.1" />
              <rect x={x+5} y={doorY+5} width={dW-10} height={doorH-10} fill="none" stroke={C.carazDk} strokeWidth="0.5" opacity="0.25" />
              <rect x={d===0 ? x+dW-10 : x+6} y={doorY+doorH*0.44} width={4} height={doorH*0.12} fill={C.carazDk} rx="2" opacity="0.75" />
            </g>
          );
        }))}

        {/* BASE */}
        <rect x={0} y={bsY} width={W} height={baseH} fill={C.carazDk} />
        {[1,2].map(i => <line key={i} x1={i*SW} y1={doorY} x2={i*SW} y2={bsY} stroke={C.carazDk} strokeWidth="1.4" />)}
        <rect x={0} y={0} width={W} height={H} fill="none" stroke={C.carazDk} strokeWidth="1.5" />
      </g>

      <ellipse cx={ox+W/2+PX*0.3} cy={oy+H+7} rx={W*0.42} ry={7} fill="rgba(0,0,0,0.18)" />

      {dims && <text x={svgW/2} y={svgH-10} textAnchor="middle" fill="#999" fontSize="8.5" fontFamily="'DM Mono',monospace">3200W × 2650H × 600D mm</text>}
    </svg>
  );
}

/* ═══════════════════════════════════════════
   VIEW 3 — SEEN END DETAIL  (larger scale)
═══════════════════════════════════════════ */
function SeenEndView() {
  const SE  = 0.22;
  const eW  = 600  * SE;
  const eH  = 2650 * SE;
  const eSW = SL_W_MM * SE;
  const eSG = SL_G_MM * SE;
  const eSM = SL_MAR  * SE;

  const mx = 65, my = 42;
  const svgW = eW + mx + 160;
  const svgH = eH + my + 68;

  const seSlats = Array.from({ length: N_SL }, (_, i) => ({
    x:    eSM + i * (eSW + eSG),
    caraz: i % 2 === 0,
  }));

  return (
    <svg viewBox={`0 0 ${svgW} ${svgH}`} style={{ width: "100%", maxWidth: svgW, display: "block", margin: "0 auto" }}>
      <defs>
        <pattern id="wE" x="0" y="0" width="40" height="80" patternUnits="userSpaceOnUse">
          <rect width="40" height="80" fill={C.napoca} />
          <line x1="0" y1="10" x2="40" y2="12" stroke={C.napocaDk} strokeWidth="1.4" opacity="0.3"  />
          <line x1="0" y1="24" x2="40" y2="22" stroke={C.napocaDk} strokeWidth="1"   opacity="0.2"  />
          <line x1="0" y1="40" x2="40" y2="43" stroke={C.napocaDk} strokeWidth="1.3" opacity="0.22" />
          <line x1="0" y1="57" x2="40" y2="55" stroke={C.napocaDk} strokeWidth="0.9" opacity="0.18" />
          <line x1="0" y1="72" x2="40" y2="74" stroke={C.napocaDk} strokeWidth="1.1" opacity="0.2"  />
        </pattern>
      </defs>
      <rect width={svgW} height={svgH} fill="#1a1a26" />
      <g transform={`translate(${mx},${my})`}>

        <rect x={0} y={0} width={eW} height={eH} fill="#111" />
        {seSlats.map((sl, i) => (
          <rect key={i} x={sl.x} y={0} width={eSW} height={eH}
            fill={sl.caraz ? C.caraz : "url(#wE)"}
            stroke={sl.caraz ? C.carazDk : C.napocaDk} strokeWidth="0.3" />
        ))}
        <rect x={0} y={0} width={eW} height={eH} fill="none" stroke="#444" strokeWidth="1" />

        {/* Depth dimension */}
        <line x1={0} y1={eH+18} x2={eW} y2={eH+18} stroke="#555" strokeWidth="0.8" />
        <line x1={0} y1={eH+13} x2={0}  y2={eH+23} stroke="#555" strokeWidth="0.8" />
        <line x1={eW} y1={eH+13} x2={eW} y2={eH+23} stroke="#555" strokeWidth="0.8" />
        <text x={eW/2} y={eH+33} textAnchor="middle" fill="#888" fontSize="8.5" fontFamily="'DM Mono',monospace">600mm depth</text>

        {/* Height dimension */}
        <line x1={-20} y1={0} x2={-20} y2={eH} stroke="#555" strokeWidth="0.8" />
        <line x1={-25} y1={0} x2={-15} y2={0}  stroke="#555" strokeWidth="0.8" />
        <line x1={-25} y1={eH} x2={-15} y2={eH} stroke="#555" strokeWidth="0.8" />
        <text x={-34} y={eH/2} textAnchor="middle" fill="#888" fontSize="8.5" fontFamily="'DM Mono',monospace"
          transform={`rotate(-90,-34,${eH/2})`}>2650mm</text>

        {/* Slat callouts */}
        <line x1={seSlats[0].x+eSW/2} y1={0} x2={seSlats[0].x+eSW/2} y2={-14} stroke="#666" strokeWidth="0.7" />
        <text x={seSlats[0].x+eSW/2} y={-17} textAnchor="middle" fill={C.carazLt} fontSize="7.5" fontFamily="'DM Mono',monospace">30mm Caraz</text>

        <line x1={seSlats[1].x+eSW/2} y1={0} x2={seSlats[1].x+eSW/2} y2={-26} stroke="#666" strokeWidth="0.7" />
        <text x={seSlats[1].x+eSW/2} y={-29} textAnchor="middle" fill={C.napocaLt} fontSize="7.5" fontFamily="'DM Mono',monospace">30mm Napoca</text>

        {/* Gap callout */}
        <line x1={seSlats[0].x+eSW+eSG/2} y1={eH} x2={seSlats[0].x+eSW+eSG/2} y2={eH+11} stroke="#666" strokeWidth="0.7" />
        <text x={seSlats[0].x+eSW+eSG/2} y={eH+22} textAnchor="middle" fill="#555" fontSize="7" fontFamily="'DM Mono',monospace">13mm gap</text>

        <text x={eW/2} y={-40} textAnchor="middle" fill="#555" fontSize="8" fontFamily="'DM Mono',monospace">
          14 VERTICAL SLATS · 5.5mm MARGINS EACH SIDE
        </text>

        <g transform={`translate(0,${eH+50})`}>
          <rect x={0}   y={0} width={10} height={8} fill={C.caraz}  rx="1" />
          <text x={14}  y={7} fill={C.carazLt}  fontSize="7.5" fontFamily="'DM Mono',monospace">Caraz Matt  #74826e</text>
          <rect x={118} y={0} width={10} height={8} fill={C.napoca} rx="1" />
          <text x={132} y={7} fill={C.napocaLt} fontSize="7.5" fontFamily="'DM Mono',monospace">Napoca SupaTexture</text>
        </g>
      </g>
    </svg>
  );
}

/* ═══════════════════════════════════════════
   VIEW 4 — INTERIOR  (doors open, full height)
═══════════════════════════════════════════ */
function InteriorView() {
  const mx = 32, my = 38;
  const svgW = W + mx + 32;
  const svgH = intH + my + 68;

  // Bay 1: 5 shelves evenly across 2420mm
  const shelf1Y = Array.from({ length: 5 }, (_, i) => intH * (i+1) / 6);

  // Bay 2
  const dZoneH = mm(800);
  const dEach  = mm(200);
  const railH  = intH - dZoneH; // 1620mm rail zone

  // Helper: render hanger symbols on a rail
  const Hangers = ({ x, yRail }) =>
    [0.18, 0.32, 0.5, 0.68, 0.82].map((t, i) => (
      <g key={i}>
        <line x1={x+SW*t} y1={yRail+mm(4)} x2={x+SW*t} y2={yRail+mm(9)} stroke={C.carazDk} strokeWidth="0.8" />
        <path d={`M${x+SW*t-5},${yRail+mm(9)} Q${x+SW*t},${yRail+mm(7)} ${x+SW*t+5},${yRail+mm(9)}`} fill="none" stroke={C.carazDk} strokeWidth="0.8" />
      </g>
    ));

  return (
    <svg viewBox={`0 0 ${svgW} ${svgH}`} style={{ width: "100%", maxWidth: svgW, display: "block", margin: "0 auto" }}>
      <defs>
        <filter id="gl">
          <feGaussianBlur stdDeviation="1.8" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <rect width={svgW} height={svgH} fill="#1a1a26" />
      <text x={svgW/2} y={15} textAnchor="middle" fill="#555" fontSize="8" fontFamily="'DM Mono',monospace">INTERIOR LAYOUT — DOORS OPEN</text>
      <text x={svgW/2} y={27} textAnchor="middle" fill="#444" fontSize="7" fontFamily="'DM Mono',monospace">TOP BOX 620mm + BOTTOM BOX 1800mm = 2420mm full interior</text>

      <g transform={`translate(${mx},${my})`}>

        {[0,1,2].map(si => {
          const x = si * SW;
          return (
            <g key={si}>
              {/* Interior panel */}
              <rect x={x} y={0} width={SW} height={intH} fill={C.interior} stroke={C.carazDk} strokeWidth="0.8" />

              {/* Top box / bottom box boundary */}
              <line x1={x+4} y1={topH} x2={x+SW-4} y2={topH} stroke={C.carazDk} strokeWidth="0.7" strokeDasharray="3,3" opacity="0.4" />
              <text x={x+9} y={topH-3} fill="#999" fontSize="5.5" fontFamily="'DM Mono',monospace">TOP BOX 620mm</text>

              {/* LED */}
              <rect x={x+mm(12)} y={mm(10)} width={SW-mm(24)} height={mm(8)} fill={C.led} rx="1.5" filter="url(#gl)" opacity="0.9" />

              {/* BAY 1: 5 evenly spaced shelves */}
              {si===0 && shelf1Y.map((sy, i) => (
                <g key={i}>
                  <rect x={x+mm(6)} y={sy-mm(7)} width={SW-mm(12)} height={mm(14)} fill={C.caraz} stroke={C.carazDk} strokeWidth="0.5" />
                  <text x={x+SW-mm(10)} y={sy+mm(3)} textAnchor="end" fill="rgba(255,255,255,0.22)" fontSize="5.5" fontFamily="'DM Mono',monospace">shelf {i+1}</text>
                </g>
              ))}

              {/* BAY 2: hanging rail (top 1620mm) + 4 drawers (bottom 800mm) */}
              {si===1 && (() => {
                const rTop = mm(30);
                return (
                  <>
                    {/* Rail */}
                    <rect x={x+mm(14)} y={rTop} width={SW-mm(28)} height={mm(5)} fill={C.carazDk} rx="2.5" />
                    <Hangers x={x} yRail={rTop} />
                    <text x={x+SW/2} y={railH*0.48} textAnchor="middle" fill="#bbb" fontSize="7" fontFamily="'DM Mono',monospace">HANGING RAIL</text>
                    <text x={x+SW/2} y={railH*0.48+11} textAnchor="middle" fill="#888" fontSize="6.5" fontFamily="'DM Mono',monospace">1620mm</text>

                    {/* Divider */}
                    <line x1={x+2} y1={railH} x2={x+SW-2} y2={railH} stroke={C.carazDk} strokeWidth="1.2" />

                    {/* 4 Drawers */}
                    {[0,1,2,3].map(i => {
                      const dy = railH + i * dEach;
                      return (
                        <g key={i}>
                          <rect x={x+mm(8)} y={dy+mm(2)} width={SW-mm(16)} height={dEach-mm(5)} fill={C.carazLt} stroke={C.carazDk} strokeWidth="0.7" rx="1" />
                          <text x={x+SW/2} y={dy+dEach/2+3} textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="5.8" fontFamily="'DM Mono',monospace">DRAWER {i+1}  200mm</text>
                          <rect x={x+SW/2-12} y={dy+dEach-mm(7)} width={24} height={mm(4)} fill={C.carazDk} rx="2" opacity="0.65" />
                        </g>
                      );
                    })}
                    <text x={x+SW/2} y={intH+15} textAnchor="middle" fill="#666" fontSize="6.5" fontFamily="'DM Mono',monospace">4 × 200mm = 800mm</text>
                  </>
                );
              })()}

              {/* BAY 3: double hanging rail */}
              {si===2 && (() => {
                const r1y = mm(30);
                const r2y = intH * 0.52;
                return (
                  <>
                    <rect x={x+mm(14)} y={r1y} width={SW-mm(28)} height={mm(5)} fill={C.carazDk} rx="2.5" />
                    <Hangers x={x} yRail={r1y} />
                    <text x={x+SW/2} y={intH*0.27} textAnchor="middle" fill="#bbb" fontSize="7" fontFamily="'DM Mono',monospace">TOP RAIL</text>

                    <rect x={x+mm(14)} y={r2y} width={SW-mm(28)} height={mm(5)} fill={C.carazDk} rx="2.5" />
                    <Hangers x={x} yRail={r2y} />
                    <text x={x+SW/2} y={intH*0.76} textAnchor="middle" fill="#bbb" fontSize="7" fontFamily="'DM Mono',monospace">BOTTOM RAIL</text>
                    <text x={x+SW/2} y={intH*0.76+11} textAnchor="middle" fill="#888" fontSize="6.5" fontFamily="'DM Mono',monospace">DOUBLE HANGING</text>
                  </>
                );
              })()}
            </g>
          );
        })}

        {/* Section labels */}
        {["BAY 1 — 5 Shelves","BAY 2 — Rail + 4 Drawers","BAY 3 — Dbl Hanging Rail"].map((lbl, i) => (
          <text key={i} x={i*SW+SW/2} y={intH+30} textAnchor="middle" fill={C.carazLt} fontSize="7.5" fontFamily="'DM Mono',monospace">{lbl}</text>
        ))}

        {/* Dividers */}
        {[1,2].map(i => <line key={i} x1={i*SW} y1={0} x2={i*SW} y2={intH} stroke={C.carazDk} strokeWidth="1.4" />)}
        <rect x={0} y={0} width={W} height={intH} fill="none" stroke={C.carazDk} strokeWidth="1.5" />

        {/* Height annotations */}
        <line x1={-22} y1={0}    x2={-22} y2={topH}  stroke="#555" strokeWidth="0.7" />
        <line x1={-27} y1={0}    x2={-17} y2={0}     stroke="#555" strokeWidth="0.7" />
        <line x1={-27} y1={topH} x2={-17} y2={topH}  stroke="#555" strokeWidth="0.7" />
        <text x={-30} y={topH/2+3} textAnchor="middle" fill="#666" fontSize="7" fontFamily="'DM Mono',monospace" transform={`rotate(-90,-30,${topH/2})`}>620</text>

        <line x1={-22} y1={topH} x2={-22} y2={intH}  stroke="#555" strokeWidth="0.7" />
        <line x1={-27} y1={intH} x2={-17} y2={intH}  stroke="#555" strokeWidth="0.7" />
        <text x={-30} y={topH+botH/2+3} textAnchor="middle" fill="#666" fontSize="7" fontFamily="'DM Mono',monospace" transform={`rotate(-90,-30,${topH+botH/2})`}>1800</text>
      </g>
    </svg>
  );
}

/* ═══════════════════════════════════════════
   ROOT
═══════════════════════════════════════════ */
export default function CabinetRender() {
  const [view, setView] = useState("perspective");
  const [dims, setDims] = useState(true);

  const views = [
    { id:"perspective", label:"3D VIEW"   },
    { id:"front",       label:"ELEVATION" },
    { id:"end",         label:"SEEN END"  },
    { id:"interior",    label:"INTERIOR"  },
  ];

  const btn = active => ({
    padding:"7px 14px",
    background: active ? C.caraz : "rgba(255,255,255,0.04)",
    color: active ? "#fff" : "#666",
    border:`1px solid ${active ? C.carazDk : "rgba(255,255,255,0.08)"}`,
    borderRadius:"4px", cursor:"pointer",
    fontSize:"10px", fontFamily:"'DM Mono',monospace",
    letterSpacing:"1.5px", transition:"all 0.15s",
  });

  const specs = [
    ["OVERALL",    "3200W × 2650H × 600D mm"],
    ["CAPPING",    "130mm — Caraz Matt"],
    ["DOORS",      "6 full-height doors (2420mm)"],
    ["BASE",       "100mm — Caraz Matt"],
    ["BAY 1",      "5 evenly-spaced shelves + LED"],
    ["BAY 2",      "Rail 1620mm + 4×200mm drawers"],
    ["BAY 3",      "Double hanging rail + LED"],
    ["SEEN END",   "14 vertical 30mm slats / 13mm gaps"],
    ["MAIN MAT.",  "PG Bison Caraz Matt — #74826e"],
    ["ACCENT MAT.","PG Bison Napoca SupaTexture"],
  ];

  return (
    <div style={{ background:C.dark, minHeight:"100vh", padding:"20px 16px 28px", fontFamily:"'DM Mono','Courier New',monospace", color:"#ccc" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Playfair+Display:wght@600&display=swap');`}</style>

      <div style={{ textAlign:"center", marginBottom:"22px" }}>
        <div style={{ fontSize:"10px", color:C.carazLt, letterSpacing:"4px", marginBottom:"6px" }}>CLIENT PRESENTATION RENDER</div>
        <div style={{ fontSize:"22px", fontFamily:"'Playfair Display',serif", color:"#fff", letterSpacing:"1px" }}>Bedroom Wardrobe</div>
        <div style={{ fontSize:"10px", color:"#555", marginTop:"5px", letterSpacing:"2px" }}>PG BISON · CARAZ MATT · NAPOCA SUPATEXTURE · v2</div>
      </div>

      <div style={{ display:"flex", justifyContent:"center", gap:"7px", marginBottom:"16px", flexWrap:"wrap" }}>
        {views.map(v => <button key={v.id} onClick={() => setView(v.id)} style={btn(view===v.id)}>{v.label}</button>)}
        <button onClick={() => setDims(!dims)} style={btn(false)}>{dims ? "HIDE DIMS" : "SHOW DIMS"}</button>
      </div>

      <div style={{ background:view==="perspective" ? C.wall : "#1a1a26", borderRadius:"6px", padding:view==="perspective"?"0":"12px", overflow:"auto", border:"1px solid rgba(255,255,255,0.05)" }}>
        {view==="perspective" && <PerspectiveView dims={dims} />}
        {view==="front"       && <FrontElevation  dims={dims} />}
        {view==="end"         && <SeenEndView />}
        {view==="interior"    && <InteriorView />}
      </div>

      <div style={{ display:"flex", gap:"14px", justifyContent:"center", marginTop:"14px", flexWrap:"wrap" }}>
        {[
          { col:C.caraz,    label:"Caraz Matt",        sub:"PG Bison #74826e"    },
          { col:C.napoca,   label:"Napoca SupaTexture", sub:"PG Bison Wood Grain" },
          { col:C.led,      label:"LED Strip",          sub:"All bays"            },
          { col:C.interior, label:"Interior Carcass",   sub:"Cabinet body"        },
        ].map((m,i) => (
          <div key={i} style={{ display:"flex", alignItems:"center", gap:"8px" }}>
            <div style={{ width:"22px", height:"22px", background:m.col, borderRadius:"3px", border:"1px solid rgba(255,255,255,0.1)", flexShrink:0 }} />
            <div>
              <div style={{ color:"#ccc", fontSize:"10px" }}>{m.label}</div>
              <div style={{ color:"#555", fontSize:"8.5px" }}>{m.sub}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))", gap:"6px", marginTop:"14px" }}>
        {specs.map(([k,v],i) => (
          <div key={i} style={{ padding:"8px 10px", background:"rgba(255,255,255,0.03)", borderRadius:"4px", border:"1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ color:C.carazLt, fontSize:"8px", letterSpacing:"2px", marginBottom:"3px" }}>{k}</div>
            <div style={{ color:"#bbb", fontSize:"9.5px", lineHeight:1.45 }}>{v}</div>
          </div>
        ))}
      </div>

      <div style={{ textAlign:"center", marginTop:"16px", color:"#333", fontSize:"8px", letterSpacing:"1px" }}>
        COLOURS INDICATIVE ONLY — REFER TO PG BISON PHYSICAL SAMPLES FOR ACCURACY
      </div>
    </div>
  );
}
