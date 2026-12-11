/**
 * Bespoke engineering visuals for the hero 3D simulation canvas,
 * showcase media panels (used until real Blender renders / videos are added),
 * and skill-grid SVG icons.
 */
window.VISUALS = {
  /**
   * Renders a clean media slot: if `item.media` points to a real image or video,
   * renders that media; otherwise renders a bespoke technical schematic.
   */
  mediaPanel(key, mediaPath, altText) {
    if (mediaPath) {
      const lower = mediaPath.toLowerCase();
      if (lower.endsWith(".mp4") || lower.endsWith(".webm")) {
        return `<video class="showcase-media-el" src="${mediaPath}" autoplay loop muted playsinline></video>`;
      }
      return `<img class="showcase-media-el" src="${mediaPath}" alt="${altText}" loading="lazy" />`;
    }
    const fn = this.diagrams[key] || this.diagrams.cadPipeline;
    return fn();
  },

  diagrams: {
    cadPipeline() {
      return `
        <svg class="schematic" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CAD to Multi-Simulator Pipeline">
          <defs>
            <linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#0b1220"/>
              <stop offset="100%" stop-color="#111c33"/>
            </linearGradient>
            <pattern id="g1" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M28 0H0V28" fill="none" stroke="rgba(148,163,184,0.08)" stroke-width="1"/>
            </pattern>
          </defs>
          <rect width="640" height="400" fill="url(#bg1)"/>
          <rect width="640" height="400" fill="url(#g1)"/>

          <text x="28" y="34" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.4">PIPELINE // SINGLE SOURCE TO 4 TARGETS</text>

          <!-- Source CAD -->
          <rect x="28" y="136" width="128" height="128" rx="14" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>
          <g transform="translate(92,188)" fill="none" stroke="#38bdf8" stroke-width="1.6">
            <polygon points="0,-28 28,-13 0,2 -28,-13"/>
            <polygon points="-28,-13 0,2 0,30 -28,15" fill="rgba(56,189,248,0.12)"/>
            <polygon points="28,-13 0,2 0,30 28,15" fill="rgba(56,189,248,0.22)"/>
          </g>
          <text x="92" y="246" text-anchor="middle" fill="#e2e8f0" font-family="Montserrat, sans-serif" font-size="12" font-weight="700">Raw CAD</text>
          <text x="92" y="260" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="9">.STEP / .BLEND</text>

          <!-- Arrow 1 -->
          <line x1="156" y1="200" x2="206" y2="200" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="4 4"/>
          <polygon points="206,195 216,200 206,205" fill="#38bdf8"/>

          <!-- Blender + Validator -->
          <rect x="218" y="110" width="166" height="180" rx="16" fill="#132038" stroke="#f97316" stroke-width="1.6"/>
          <text x="301" y="140" text-anchor="middle" fill="#fb923c" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600">BLENDER (bpy)</text>
          <text x="301" y="160" text-anchor="middle" fill="#f8fafc" font-family="Montserrat, sans-serif" font-size="13" font-weight="700">SimReady Prep</text>
          <g font-family="JetBrains Mono, monospace" font-size="10" fill="#cbd5e1">
            <text x="236" y="190">✓ Mesh &amp; PBR UV</text>
            <text x="236" y="212">✓ Convex Colliders</text>
            <text x="236" y="234">✓ Mass / Inertia PD</text>
            <text x="236" y="256">✓ Joint Limits QA</text>
          </g>
          <rect x="236" y="268" width="130" height="12" rx="6" fill="#0f172a"/>
          <rect x="236" y="268" width="118" height="12" rx="6" fill="#10b981"/>

          <!-- Fan-out connectors -->
          <g fill="none" stroke="#64748b" stroke-width="1.5">
            <path d="M384 156 C418 156, 418 88, 452 88"/>
            <path d="M384 184 C418 184, 418 162, 452 162"/>
            <path d="M384 216 C418 216, 418 238, 452 238"/>
            <path d="M384 244 C418 244, 418 312, 452 312"/>
          </g>

          <!-- 4 Target Formats -->
          <g font-family="Montserrat, sans-serif">
            <rect x="454" y="62" width="158" height="52" rx="12" fill="#0f172a" stroke="#10b981" stroke-width="1.4"/>
            <text x="470" y="84" fill="#34d399" font-size="12" font-weight="700">MJCF</text>
            <text x="470" y="102" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">MuJoCo Physics</text>

            <rect x="454" y="136" width="158" height="52" rx="12" fill="#0f172a" stroke="#f59e0b" stroke-width="1.4"/>
            <text x="470" y="158" fill="#fbbf24" font-size="12" font-weight="700">SDF</text>
            <text x="470" y="176" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">Gazebo Worlds</text>

            <rect x="454" y="212" width="158" height="52" rx="12" fill="#0f172a" stroke="#38bdf8" stroke-width="1.4"/>
            <text x="470" y="234" fill="#38bdf8" font-size="12" font-weight="700">URDF / Xacro</text>
            <text x="470" y="252" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">ROS 2 / MoveIt 2</text>

            <rect x="454" y="286" width="158" height="52" rx="12" fill="#0f172a" stroke="#a78bfa" stroke-width="1.4"/>
            <text x="470" y="308" fill="#c4b5fd" font-size="12" font-weight="700">OpenUSD</text>
            <text x="470" y="326" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">Layered SimReady</text>
          </g>

          <text x="28" y="376" fill="#475569" font-family="JetBrains Mono, monospace" font-size="10">JOINT TRACKING DELTA &lt; 0.5° · ZERO REST-POSE SELF-COLLISIONS</text>
        </svg>`;
    },

    blenderMujoco() {
      return `
        <svg class="schematic" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Decoupled MuJoCo Physics and Blender Rendering Pipeline">
          <defs>
            <linearGradient id="bg2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#0b1120"/>
              <stop offset="100%" stop-color="#172038"/>
            </linearGradient>
          </defs>
          <rect width="640" height="400" fill="url(#bg2)"/>
          <text x="28" y="34" fill="#64748b" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.4">DECOUPLED ARCHITECTURE // PHYSICS ↔ RENDERING</text>

          <!-- Left pane: MuJoCo Physics -->
          <rect x="28" y="58" width="268" height="256" rx="16" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>
          <rect x="28" y="58" width="268" height="34" rx="16" fill="rgba(56,189,248,0.12)"/>
          <text x="46" y="80" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">MUJOCO // PHYSICS ENGINE</text>

          <!-- Wireframe factory / robot kinematics -->
          <g transform="translate(162,216)" stroke="#38bdf8" stroke-width="1.6" fill="none">
            <ellipse cx="0" cy="48" rx="88" ry="22" stroke="rgba(56,189,248,0.35)"/>
            <line x1="-64" y1="48" x2="64" y2="48" stroke="rgba(56,189,248,0.28)"/>
            <rect x="-18" y="28" width="36" height="20" rx="4" fill="rgba(56,189,248,0.18)"/>
            <line x1="0" y1="28" x2="-34" y2="-24" stroke-width="4" stroke-linecap="round"/>
            <line x1="-34" y1="-24" x2="26" y2="-66" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="26" y1="-66" x2="60" y2="-32" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="0" cy="28" r="6" fill="#0b1120"/>
            <circle cx="-34" cy="-24" r="6" fill="#0b1120"/>
            <circle cx="26" cy="-66" r="5.5" fill="#0b1120"/>
            <circle cx="60" cy="-32" r="4" fill="#34d399" stroke="#34d399"/>
            <!-- Contact force vector -->
            <line x1="60" y1="-32" x2="60" y2="-4" stroke="#34d399" stroke-width="2" stroke-dasharray="3 2"/>
            <rect x="44" y="-4" width="32" height="22" rx="3" stroke="#34d399" fill="rgba(52,211,153,0.15)"/>
          </g>
          <text x="46" y="298" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">500 Hz Contacts · Joint qpos / qvel</text>

          <!-- Sync bridge -->
          <line x1="296" y1="186" x2="342" y2="186" stroke="#fb923c" stroke-width="2" stroke-dasharray="5 3"/>
          <polygon points="340,180 352,186 340,192" fill="#fb923c"/>
          <rect x="298" y="152" width="48" height="20" rx="6" fill="#1e293b" stroke="#fb923c" stroke-width="1"/>
          <text x="322" y="166" text-anchor="middle" fill="#fdba74" font-family="JetBrains Mono, monospace" font-size="9.5">bpy</text>

          <!-- Right pane: Blender Render -->
          <rect x="352" y="58" width="260" height="256" rx="16" fill="#0f172a" stroke="#fb923c" stroke-width="1.5"/>
          <rect x="352" y="58" width="260" height="34" rx="16" fill="rgba(251,146,60,0.14)"/>
          <text x="370" y="80" fill="#fb923c" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">BLENDER // RENDER ENGINE</text>

          <!-- Stylized lit factory bay -->
          <g transform="translate(372,110)">
            <rect width="220" height="156" rx="10" fill="#141e30" stroke="rgba(251,146,60,0.28)"/>
            <!-- Overhead softbox glow -->
            <polygon points="48,0 172,0 205,120 15,120" fill="rgba(251,146,60,0.08)"/>
            <rect x="64" y="6" width="92" height="5" rx="2.5" fill="#fde68a"/>
            <!-- Factory conveyor + robot silhouette -->
            <rect x="18" y="114" width="184" height="14" rx="4" fill="#334155"/>
            <rect x="32" y="96" width="28" height="18" rx="3" fill="#f97316"/>
            <rect x="74" y="96" width="28" height="18" rx="3" fill="#fb923c"/>
            <path d="M150 114 L150 74 L122 50 L96 76" fill="none" stroke="#e2e8f0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="150" cy="74" r="6" fill="#fb923c"/>
            <circle cx="122" cy="50" r="5" fill="#fb923c"/>
            <text x="12" y="146" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="9.5">Cycles / Eevee · PBR · 60 FPS Demo</text>
          </g>
          <text x="370" y="298" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">Factory Lighting · Animation · RGB-D</text>

          <!-- Bottom Handoff Bar -->
          <rect x="28" y="330" width="584" height="44" rx="12" fill="rgba(16,185,129,0.1)" stroke="rgba(16,185,129,0.4)"/>
          <text x="320" y="357" text-anchor="middle" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="11">SURVEY → BLENDER SCENE → MUJOCO / GAZEBO PHYSICS → ROS 2 ALGORITHM HANDOFF</text>
        </svg>`;
    },

    multiphysics() {
      return `
        <svg class="schematic" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Multiphysics Thermal and Actuator Virtual Sensing">
          <defs>
            <linearGradient id="bg3" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#0b1220"/>
              <stop offset="100%" stop-color="#19162b"/>
            </linearGradient>
            <linearGradient id="tempFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="rgba(249,115,22,0.42)"/>
              <stop offset="100%" stop-color="rgba(249,115,22,0.02)"/>
            </linearGradient>
          </defs>
          <rect width="640" height="400" fill="url(#bg3)"/>
          <text x="28" y="34" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.4">MULTIPHYSICS // MECH · ELEC · THERMAL · VIRTUAL SENSING</text>

          <!-- Top Equation Pills -->
          <g font-family="JetBrains Mono, monospace" font-size="10.5">
            <rect x="28" y="52" width="186" height="34" rx="10" fill="#131c31" stroke="#38bdf8"/>
            <text x="121" y="73" text-anchor="middle" fill="#7dd3fc">V = I·R + Ke·ω</text>
            <rect x="228" y="52" width="192" height="34" rx="10" fill="#131c31" stroke="#fb923c"/>
            <text x="324" y="73" text-anchor="middle" fill="#fdba74">Cth·dT/dt = I²R - ΔT/Rth</text>
            <rect x="434" y="52" width="178" height="34" rx="10" fill="#131c31" stroke="#34d399"/>
            <text x="523" y="73" text-anchor="middle" fill="#6ee7b7">Wrench &amp; Impact Est.</text>
          </g>

          <!-- Chart area -->
          <rect x="28" y="102" width="584" height="214" rx="14" fill="#0f172a" stroke="rgba(148,163,184,0.22)"/>
          <g stroke="rgba(148,163,184,0.12)" stroke-width="1">
            <line x1="68" y1="146" x2="588" y2="146"/>
            <line x1="68" y1="192" x2="588" y2="192"/>
            <line x1="68" y1="238" x2="588" y2="238"/>
            <line x1="68" y1="284" x2="588" y2="284"/>
          </g>
          <!-- Thermal derating threshold -->
          <line x1="68" y1="158" x2="588" y2="158" stroke="#f43f5e" stroke-width="1.4" stroke-dasharray="6 4"/>
          <text x="448" y="150" fill="#fda4af" font-family="JetBrains Mono, monospace" font-size="10">THERMAL DERATING 85°C</text>

          <!-- Winding temperature curve -->
          <path d="M68 276 C140 264, 210 236, 290 202 C360 172, 430 158, 510 159 L588 164 L588 284 L68 284 Z" fill="url(#tempFill)"/>
          <path d="M68 276 C140 264, 210 236, 290 202 C360 172, 430 158, 510 159 L588 164" fill="none" stroke="#fb923c" stroke-width="2.6"/>

          <!-- Impact / contact spike trace -->
          <path d="M68 268 L112 268 L120 198 L128 266 L186 266 L194 176 L202 265 L270 265 L278 205 L286 266 L360 266 L368 184 L376 266 L464 266 L472 214 L480 266 L588 266" fill="none" stroke="#38bdf8" stroke-width="1.8"/>

          <!-- Legend -->
          <g font-family="JetBrains Mono, monospace" font-size="10">
            <circle cx="80" cy="126" r="4" fill="#fb923c"/>
            <text x="90" y="130" fill="#e2e8f0">Joint Winding Temp (°C)</text>
            <circle cx="268" cy="126" r="4" fill="#38bdf8"/>
            <text x="278" y="130" fill="#e2e8f0">Contact Impact Peak (N)</text>
          </g>

          <!-- Bottom KPI tiles -->
          <g font-family="JetBrains Mono, monospace">
            <rect x="28" y="330" width="184" height="46" rx="10" fill="#131c31" stroke="rgba(148,163,184,0.2)"/>
            <text x="42" y="348" fill="#94a3b8" font-size="9.5">PEAK IMPACT LOAD</text>
            <text x="42" y="366" fill="#38bdf8" font-size="13" font-weight="600">Virtual Sensor</text>

            <rect x="228" y="330" width="184" height="46" rx="10" fill="#131c31" stroke="rgba(148,163,184,0.2)"/>
            <text x="242" y="348" fill="#94a3b8" font-size="9.5">THERMAL MARGIN</text>
            <text x="242" y="366" fill="#fb923c" font-size="13" font-weight="600">Auto-Derating</text>

            <rect x="428" y="330" width="184" height="46" rx="10" fill="#131c31" stroke="rgba(148,163,184,0.2)"/>
            <text x="442" y="348" fill="#94a3b8" font-size="9.5">DURABILITY REPORT</text>
            <text x="442" y="366" fill="#34d399" font-size="13" font-weight="600">RMS Joint Stress</text>
          </g>
        </svg>`;
    },

    simToSim() {
      return `
        <svg class="schematic" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sim-to-Sim System Identification Correlation">
          <rect width="640" height="400" fill="#0b1220"/>
          <text x="28" y="34" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.4">SIM-TO-SIM // SYSTEM ID &amp; SOLVER CORRELATION</text>

          <rect x="28" y="56" width="584" height="248" rx="16" fill="#0f172a" stroke="rgba(148,163,184,0.22)"/>
          <g stroke="rgba(148,163,184,0.11)" stroke-width="1">
            <line x1="66" y1="114" x2="588" y2="114"/>
            <line x1="66" y1="168" x2="588" y2="168"/>
            <line x1="66" y1="222" x2="588" y2="222"/>
            <line x1="66" y1="276" x2="588" y2="276"/>
          </g>

          <!-- Uncalibrated drift (dashed red) -->
          <path d="M66 250 C140 242, 180 124, 260 144 C340 164, 410 232, 480 182 C520 154, 558 188, 588 196" fill="none" stroke="rgba(244,63,94,0.65)" stroke-width="2" stroke-dasharray="6 5"/>
          <!-- Source solver (cyan) -->
          <path d="M66 250 C140 246, 195 148, 272 152 C350 156, 412 204, 486 164 C526 142, 560 150, 588 152" fill="none" stroke="#38bdf8" stroke-width="2.6"/>
          <!-- Calibrated MuJoCo (emerald) -->
          <path d="M66 250 C142 245, 198 153, 274 156 C352 159, 414 201, 488 167 C528 146, 560 153, 588 155" fill="none" stroke="#34d399" stroke-width="2.4"/>

          <g font-family="JetBrains Mono, monospace" font-size="10.5">
            <line x1="76" y1="84" x2="98" y2="84" stroke="#38bdf8" stroke-width="2.6"/>
            <text x="106" y="88" fill="#e2e8f0">Isaac Lab (PhysX)</text>
            <line x1="252" y1="84" x2="274" y2="84" stroke="#34d399" stroke-width="2.6"/>
            <text x="282" y="88" fill="#e2e8f0">MuJoCo (After SysID)</text>
            <line x1="446" y1="84" x2="468" y2="84" stroke="#f43f5e" stroke-width="2" stroke-dasharray="5 4"/>
            <text x="476" y="88" fill="#fda4af">Before SysID</text>
          </g>

          <!-- Baseline badge -->
          <rect x="28" y="322" width="584" height="52" rx="12" fill="rgba(56,189,248,0.09)" stroke="rgba(56,189,248,0.35)"/>
          <text x="46" y="344" fill="#7dd3fc" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600">BASELINE REPO: franka_isaaclab (Reach · Lift · Stack)</text>
          <text x="46" y="363" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="10">SysID Parameters: Friction · Armature · Joint Damping · Actuator Latency</text>
        </svg>`;
    },

    faultHeatmap() {
      const cells = [];
      const palette = [
        "#10b981", "#10b981", "#10b981", "#10b981", "#34d399", "#fbbf24", "#f97316", "#f43f5e",
        "#10b981", "#10b981", "#10b981", "#34d399", "#fbbf24", "#fbbf24", "#f97316", "#f43f5e",
        "#10b981", "#10b981", "#34d399", "#34d399", "#fbbf24", "#f97316", "#f43f5e", "#f43f5e",
        "#10b981", "#34d399", "#34d399", "#fbbf24", "#f97316", "#f43f5e", "#f43f5e", "#be123c",
      ];
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 8; c++) {
          const x = 114 + c * 58;
          const y = 104 + r * 44;
          const fill = palette[r * 8 + c];
          cells.push(`<rect x="${x}" y="${y}" width="50" height="36" rx="6" fill="${fill}" fill-opacity="0.82"/>`);
        }
      }
      return `
        <svg class="schematic" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Parallel Fault Injection and Release Gate Heatmap">
          <rect width="640" height="400" fill="#0b1220"/>
          <text x="28" y="34" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.4">PARALLEL SIL CI // 200+ SWEEPS &amp; FAULT INJECTION</text>

          <rect x="28" y="54" width="584" height="260" rx="16" fill="#0f172a" stroke="rgba(148,163,184,0.22)"/>
          <text x="114" y="86" fill="#e2e8f0" font-family="JetBrains Mono, monospace" font-size="10.5">ROBUSTNESS MATRIX · FRICTION / PAYLOAD / TORQUE DERATING</text>

          <g font-family="JetBrains Mono, monospace" font-size="9.5" fill="#94a3b8" text-anchor="end">
            <text x="102" y="126">Nominal</text>
            <text x="102" y="170">IMU Drift</text>
            <text x="102" y="214">-30% Torque</text>
            <text x="102" y="258">Push + Lag</text>
          </g>
          ${cells.join("")}
          <g font-family="JetBrains Mono, monospace" font-size="9.5" fill="#94a3b8">
            <text x="114" y="298">Low Perturbation →</text>
            <text x="470" y="298">Extreme Edge Case</text>
          </g>

          <!-- Release Gate Footer -->
          <rect x="28" y="330" width="380" height="46" rx="10" fill="rgba(16,185,129,0.12)" stroke="rgba(16,185,129,0.45)"/>
          <text x="46" y="357" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">CI GATE: PASS ≥ 95% · DOCKER HEADLESS</text>
          <rect x="422" y="330" width="190" height="46" rx="10" fill="#131c31" stroke="rgba(56,189,248,0.4)"/>
          <text x="517" y="357" text-anchor="middle" fill="#7dd3fc" font-family="JetBrains Mono, monospace" font-size="10.5">SEED + MCAP REPLAY</text>
        </svg>`;
    },

    mujocoRgbd() {
      return `
        <svg class="schematic" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MuJoCo RGB-D Plugin and Blender Digital Twin">
          <rect width="640" height="400" fill="#0b1220"/>
          <text x="28" y="34" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.4">MUJOCO RGB-D PLUGIN // MULTI-CAMERA SYNTHETIC DATA</text>

          <!-- 3 Stream Panels: RGB, Depth, Segmentation -->
          <g font-family="JetBrains Mono, monospace">
            <rect x="28" y="56" width="184" height="196" rx="14" fill="#0f172a" stroke="#38bdf8" stroke-width="1.4"/>
            <text x="42" y="80" fill="#38bdf8" font-size="10.5" font-weight="600">RGB STREAM</text>
            <rect x="42" y="96" width="156" height="114" rx="8" fill="#17253d"/>
            <rect x="64" y="138" width="44" height="44" rx="6" fill="#f97316"/>
            <circle cx="144" cy="154" r="22" fill="#38bdf8"/>
            <text x="42" y="234" fill="#94a3b8" font-size="9.5">Calibrated Intrinsics</text>

            <rect x="228" y="56" width="184" height="196" rx="14" fill="#0f172a" stroke="#a78bfa" stroke-width="1.4"/>
            <text x="242" y="80" fill="#c4b5fd" font-size="10.5" font-weight="600">DEPTH MAP (m)</text>
            <rect x="242" y="96" width="156" height="114" rx="8" fill="#1a1430"/>
            <rect x="264" y="138" width="44" height="44" rx="6" fill="#c4b5fd" fill-opacity="0.85"/>
            <circle cx="344" cy="154" r="22" fill="#818cf8" fill-opacity="0.55"/>
            <text x="242" y="234" fill="#94a3b8" font-size="9.5">Metric Depth + Pose Sync</text>

            <rect x="428" y="56" width="184" height="196" rx="14" fill="#0f172a" stroke="#34d399" stroke-width="1.4"/>
            <text x="442" y="80" fill="#6ee7b7" font-size="10.5" font-weight="600">SEGMENTATION</text>
            <rect x="442" y="96" width="156" height="114" rx="8" fill="#0e2220"/>
            <rect x="464" y="138" width="44" height="44" rx="6" fill="#10b981"/>
            <circle cx="544" cy="154" r="22" fill="#fbbf24"/>
            <text x="442" y="234" fill="#94a3b8" font-size="9.5">Instance &amp; Semantic Masks</text>
          </g>

          <!-- Bottom pipeline bar -->
          <rect x="28" y="272" width="584" height="100" rx="14" fill="#111c33" stroke="rgba(251,146,60,0.4)"/>
          <text x="46" y="302" fill="#fb923c" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">BLENDER 3D TWIN + FIELD SURVEY → MECHANICAL CAD → HARDWARE BRINGUP</text>
          <text x="46" y="328" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="10">TF Frame Alignment (Optical ↔ World) · Multi-Camera Rig · FreeCAD Verification</text>
          <text x="46" y="352" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="10">Production Inspection · Dual-Arm Mobile Manipulation · AI Vision Datasets</text>
        </svg>`;
    },

    teleopBridge() {
      return `
        <svg class="schematic" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="LeRobot SO-101 Remote Network Teleoperation">
          <rect width="640" height="400" fill="#0b1220"/>
          <text x="28" y="34" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.4">LEROBOT SO-101 // PHYSICAL LEADER ↔ REMOTE SIM BRIDGE</text>

          <!-- Physical Leader Arm -->
          <rect x="28" y="76" width="212" height="220" rx="16" fill="#0f172a" stroke="#fb923c" stroke-width="1.6"/>
          <text x="134" y="106" text-anchor="middle" fill="#fb923c" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">PHYSICAL LEADER ARM</text>
          <g transform="translate(134,218)" stroke="#fdba74" stroke-width="4" fill="none" stroke-linecap="round">
            <rect x="-24" y="16" width="48" height="14" rx="4" fill="#1e293b" stroke-width="1.5"/>
            <line x1="0" y1="16" x2="-28" y2="-32"/>
            <line x1="-28" y1="-32" x2="24" y2="-66"/>
            <line x1="24" y1="-66" x2="48" y2="-40"/>
            <circle cx="0" cy="16" r="5" fill="#fb923c" stroke="none"/>
            <circle cx="-28" cy="-32" r="5" fill="#fb923c" stroke="none"/>
            <circle cx="24" cy="-66" r="5" fill="#fb923c" stroke="none"/>
          </g>
          <text x="134" y="276" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="9.5">SO-101 Hardware · Joint Encoders</text>

          <!-- Network Bridge -->
          <rect x="262" y="144" width="116" height="84" rx="14" fill="#132038" stroke="#38bdf8" stroke-width="1.5"/>
          <text x="320" y="176" text-anchor="middle" fill="#38bdf8" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="600">NET BRIDGE</text>
          <text x="320" y="198" text-anchor="middle" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="9.5">Cloud / VPN</text>
          <text x="320" y="214" text-anchor="middle" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="9">Low Latency</text>
          <line x1="240" y1="186" x2="262" y2="186" stroke="#38bdf8" stroke-width="2"/>
          <line x1="378" y1="186" x2="400" y2="186" stroke="#38bdf8" stroke-width="2"/>

          <!-- Remote Sim Follower -->
          <rect x="400" y="76" width="212" height="220" rx="16" fill="#0f172a" stroke="#34d399" stroke-width="1.6"/>
          <text x="506" y="106" text-anchor="middle" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">SIM FOLLOWER + RL/IL</text>
          <g transform="translate(506,218)" stroke="#6ee7b7" stroke-width="4" fill="none" stroke-linecap="round">
            <rect x="-24" y="16" width="48" height="14" rx="4" fill="#1e293b" stroke-width="1.5"/>
            <line x1="0" y1="16" x2="-28" y2="-32"/>
            <line x1="-28" y1="-32" x2="24" y2="-66"/>
            <line x1="24" y1="-66" x2="48" y2="-40"/>
            <circle cx="0" cy="16" r="5" fill="#34d399" stroke="none"/>
            <circle cx="-28" cy="-32" r="5" fill="#34d399" stroke="none"/>
            <circle cx="24" cy="-66" r="5" fill="#34d399" stroke="none"/>
          </g>
          <text x="506" y="276" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="9.5">Isaac Lab · Demo Recording</text>

          <rect x="28" y="320" width="584" height="48" rx="12" fill="rgba(56,189,248,0.09)" stroke="rgba(56,189,248,0.35)"/>
          <text x="320" y="349" text-anchor="middle" fill="#7dd3fc" font-family="JetBrains Mono, monospace" font-size="10.5">REMOTE LEADER SERVER ↔ CLIENT · ROS 2 · LIVE DEMO VIDEO AVAILABLE</text>
        </svg>`;
    },

    lidarNav() {
      return `
        <svg class="schematic" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Indoor LiDAR SLAM Navigation Robot">
          <rect width="640" height="400" fill="#0b1220"/>
          <text x="28" y="34" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.4">INDOOR LIDAR SLAM // GAZEBO SIM ↔ JETSON NANO HARDWARE</text>

          <!-- Occupancy map frame -->
          <rect x="28" y="54" width="584" height="258" rx="16" fill="#0f172a" stroke="rgba(148,163,184,0.24)"/>
          <!-- Walls & Obstacles -->
          <g fill="rgba(148,163,184,0.16)" stroke="#64748b" stroke-width="1.5">
            <rect x="54" y="76" width="532" height="214" rx="8" fill="none"/>
            <rect x="176" y="76" width="22" height="118" rx="3"/>
            <rect x="336" y="168" width="24" height="122" rx="3"/>
            <rect x="448" y="102" width="76" height="46" rx="4"/>
          </g>
          <!-- Planned path -->
          <path d="M112 246 C142 238, 184 236, 224 220 C268 202, 270 124, 326 116 C382 108, 412 184, 466 218 C498 238, 526 236, 548 228" fill="none" stroke="#34d399" stroke-width="3" stroke-dasharray="7 5"/>
          <!-- Robot + LiDAR rays -->
          <g transform="translate(112,246)">
            <circle cx="0" cy="0" r="46" fill="rgba(56,189,248,0.12)" stroke="rgba(56,189,248,0.4)" stroke-dasharray="3 3"/>
            <line x1="0" y1="0" x2="36" y2="-28" stroke="#38bdf8" stroke-width="1.2"/>
            <line x1="0" y1="0" x2="46" y2="0" stroke="#38bdf8" stroke-width="1.2"/>
            <line x1="0" y1="0" x2="28" y2="34" stroke="#38bdf8" stroke-width="1.2"/>
            <circle cx="0" cy="0" r="11" fill="#2563eb" stroke="#bae6fd" stroke-width="2"/>
          </g>
          <!-- Goal marker -->
          <circle cx="548" cy="228" r="9" fill="rgba(251,146,60,0.25)" stroke="#fb923c" stroke-width="2"/>
          <circle cx="548" cy="228" r="3.5" fill="#fb923c"/>

          <rect x="28" y="328" width="584" height="46" rx="12" fill="rgba(16,185,129,0.1)" stroke="rgba(16,185,129,0.4)"/>
          <text x="320" y="356" text-anchor="middle" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="10.5">ROS SLAM · AMCL · DYNAMIC OBSTACLE AVOIDANCE · BACHELOR'S THESIS (GOOD)</text>
        </svg>`;
    },
  },

  skillIcons: {
    simulators: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
    assets: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
    multiphysics: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`,
    twins: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="8" height="8" rx="2"/><rect x="14" y="13" width="8" height="8" rx="2"/><path d="M10 7h5a3 3 0 0 1 3 3v3"/><path d="M14 17H9a3 3 0 0 1-3-3v-3"/></svg>`,
    testing: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
    software: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  },

  /**
   * Subtle animated 3D perspective robotics / digital-twin grid canvas for the hero backdrop.
   */
  mountHeroCanvas(canvas) {
    if (!canvas) return () => {};
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let width = 0;
    let height = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize);

    function draw(timeMs) {
      const t = (timeMs || 0) * 0.00055;
      ctx.clearRect(0, 0, width, height);

      // Subtle perspective floor grid
      const horizonY = height * 0.44;
      const cx = width * 0.5;

      ctx.strokeStyle = "rgba(56, 189, 248, 0.14)";
      ctx.lineWidth = 1;

      const cols = 18;
      for (let i = -cols; i <= cols; i++) {
        const topX = cx + i * (width / 26);
        const botX = cx + i * (width / 5.2);
        ctx.beginPath();
        ctx.moveTo(topX, horizonY);
        ctx.lineTo(botX, height + 40);
        ctx.stroke();
      }

      const rows = 14;
      const offset = (t * 0.65) % 1;
      for (let r = 0; r < rows; r++) {
        const p = (r + offset) / rows;
        const y = horizonY + Math.pow(p, 2.05) * (height - horizonY + 40);
        ctx.strokeStyle = `rgba(56, 189, 248, ${(0.04 + p * 0.14).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Floating kinematic nodes + trajectories in upper canvas
      const nodes = 16;
      const pts = [];
      for (let i = 0; i < nodes; i++) {
        const angle = (i / nodes) * Math.PI * 2 + t * 0.35;
        const rx = width * (0.28 + 0.12 * Math.sin(i * 1.7));
        const ry = height * (0.18 + 0.08 * Math.cos(i * 1.3));
        const x = cx + Math.cos(angle) * rx;
        const y = height * 0.36 + Math.sin(angle * 1.2 + i) * ry;
        pts.push({ x, y });
      }

      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 220) {
            const alpha = (1 - dist / 220) * 0.22;
            ctx.strokeStyle = `rgba(96, 165, 250, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }

      pts.forEach((p, idx) => {
        ctx.fillStyle = idx % 3 === 0 ? "rgba(251, 146, 60, 0.72)" : "rgba(56, 189, 248, 0.75)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, idx % 3 === 0 ? 3.2 : 2.3, 0, Math.PI * 2);
        ctx.fill();
      });

      if (!reduced) {
        raf = window.requestAnimationFrame(draw);
      }
    }

    draw(0);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  },
};
