(() => {
  // Ports belong to the apparatus silhouettes. All external SVG paths land on these ports.
  const steel = 'fill="var(--steel, #dce9ef)" stroke="#233f55" stroke-width="1.5"';
  const light = 'fill="#f4f9fb" stroke="#233f55" stroke-width="1.5"';
  const dark = 'fill="#89a9bd" stroke="#233f55" stroke-width="1.5"';
  const line = 'fill="none" stroke="#233f55" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
  const accent = 'fill="var(--accent, #197d85)" fill-opacity=".42" stroke="#233f55" stroke-width="1.25"';
  const channel = 'fill="none" stroke="var(--accent, #197d85)" stroke-width="2.1" stroke-linecap="round"';
  const u = (x, y, w, h, stage, kind, label, art) => ({ x, y, w, h, stage, kind, label, art });
  const p = (d, stage, kind = 'main') => ({ d, stage, kind });
  const t = (x, y, text, stage, align = 'start') => ({ x, y, text, stage, align });
  const foot = `<path ${dark} d="M22 89h9v7H18v-4zm47 0h9v7H65v-4z"/>`;
  const bolts = (positions) => positions.map(([x,y]) => `<circle cx="${x}" cy="${y}" r="1.45" fill="#233f55"/>`).join('');

  // A four-leg closed loop. The flow uses one continuous circuit, distinct from the liquid recycle.
  const loopPath = 'M12 92V19Q12 10 21 10H28Q37 10 37 19V74Q37 83 46 83H55Q64 83 64 74V19Q64 10 73 10H79Q88 10 88 19V81Q88 92 77 92Z';
  const loopArt = `
    <path ${dark} d="M3 98h94v-4H3z"/>
    <path ${line} d="M17 88v6M37 88v6M67 88v6M84 88v6"/>
    <path d="${loopPath}" fill="none" stroke="#233f55" stroke-width="9" stroke-linejoin="round"/>
    <path d="${loopPath}" fill="none" stroke="#a7bfce" stroke-width="6.8" stroke-linejoin="round"/>
    <path d="${loopPath}" fill="none" stroke="#e8f4f8" stroke-width="3" stroke-linejoin="round"/>
    ${[12,37,64,88].map(x => `<rect ${steel} x="${x-5.7}" y="27" width="11.4" height="42" rx="2"/>
      <path d="M${x-5.2} 30h10.4m-10.4 36h10.4M${x-2.7} 33v30" fill="none" stroke="#f5fbfc" stroke-width="1.5"/>`).join('')}
    <path ${line} d="M0 48h12M0 82h12M88 53h12"/>
    <path d="${loopPath}" class="stream" ${channel} stroke-dasharray="4 5"/>
    <rect ${dark} x="21" y="84" width="12" height="14" rx="3"/>
    <circle ${light} cx="27" cy="91" r="4"/>
    <path class="rotor" ${line} d="M24 91h6m-3-3v6"/>
    ${bolts([[11,28],[37,28],[64,28],[87,28],[11,68],[37,68],[64,68],[87,68]])}`;

  const columnArt = (type) => {
    const bands = type === 'vk' ? [29,45,61,76] : type === 'wash' ? [35,53,71] : [29,46,63,77];
    const movement = type === 'vk'
      ? `<path ${channel} class="stream" stroke-dasharray="3 6" d="M50 19v68"/>`
      : type === 'wash'
        ? `<path ${channel} class="stream" stroke-dasharray="3 5" d="M41 19v62M60 81V20"/>`
        : `<path ${channel} class="stream" stroke-dasharray="3 5" d="M57 80V22"/>`;
    return `
      <path ${dark} d="M29 74h8v20H23v-4h6zm35 0h8v16h6v4H64z"/>
      <path ${steel} d="M18 19Q20 10 50 9Q80 10 82 19v55l-23 16v6H41v-6L18 74z"/>
      <path ${dark} d="M71 17q10 0 11 4v53L59 90v6h-6V86l18-13z"/>
      <path ${light} d="M26 23h42v47L54 83h-8L26 70z"/>
      <path ${accent} d="M27 54h40v15L53 81h-6L27 69z"/>
      <ellipse ${light} cx="50" cy="19" rx="31" ry="8"/>
      <path ${line} d="M50 0v12m0 84v4"/>
      <path ${line} d="M18 25H5v5H0m82 35h13v5h5"/>
      ${bands.map(y => `<path ${light} d="M27 ${y}h40v3H27z"/>${bolts([[30,y+1.5],[64,y+1.5]])}`).join('')}
      ${movement}
      <path d="M21 30v36" fill="none" stroke="#fff" stroke-width="2" opacity=".8"/>
      ${bolts([[23,21],[76,21],[45,96],[56,96]])}`;
  };

  const mixArt = `
    ${foot}<path ${steel} d="M16 25Q22 13 50 13t34 12v49q-1 15-34 16T16 74z"/>
    <path ${dark} d="M72 25q12 3 12 0v49q-1 12-16 15l4-14z"/>
    <path ${light} d="M24 30h48v42q-3 9-24 10-23-1-24-10z"/>
    <path ${accent} class="wave" d="M25 57q9-5 20 0t26 0v15q-4 8-23 9-20-1-23-9z"/>
    <ellipse ${light} cx="50" cy="25" rx="34" ry="8"/>
    <path ${line} d="M0 48h16m68 9h16M50 20v44"/>
    <path ${dark} d="M39 1h22v17H39zM44 18h12v5H44z"/>
    <path class="agitator" ${dark} d="M32 64q4-6 18 0 11-6 18 0-9 7-18 1-13 6-18-1z"/>
    <path d="M20 33v34" stroke="#fff" stroke-width="2"/>
    ${bolts([[20,27],[80,27],[43,4],[57,4]])}`;

  const tubeArt = `
    <path ${dark} d="M14 75h10v17H10v-4h4zm62 0h10v13h4v4H76z"/>
    <path ${steel} d="M12 26h76q8 0 8 16v15q-1 17-8 18H12Q4 75 4 57V42q1-16 8-16z"/>
    <path ${light} d="M14 36h69v29H14z"/>
    <path ${line} d="M0 50h14m69 0h17"/>
    <path ${accent} d="M14 47h69v7H14z"/>
    ${[31,53,75].map(x => `<rect ${dark} x="${x}" y="24" width="3.6" height="53" rx="1"/>
      <path ${line} d="M${x+2} 78v9m-7 0h14"/>`).join('')}
    <path ${channel} class="stream" d="M14 50h69" stroke-dasharray="5 5"/>
    <path ${line} d="M52 26V0"/>
    ${bolts([[10,32],[10,69],[90,32],[90,69]])}`;

  const flashArt = `
    <path ${dark} d="M25 79h7v15H20v-4h5zm43 0h7v11h5v4H68z"/>
    <path ${steel} d="M14 25q3-12 36-12 31 0 36 12v36L58 91v4H42v-4L14 61z"/>
    <path ${dark} d="M74 25q10 0 12 1v35L58 91v4h-6v-9l21-25z"/>
    <path ${light} d="M22 28h48v31L50 80 22 58z"/>
    <path ${accent} d="M23 53q12-4 27 0t19 0v6L50 78 23 57z"/>
    <path ${line} d="M50 0v13m0 82v5M0 44h27m-13-7v14"/>
    <path ${line} d="M70 37h30"/>
    <g class="vapor" fill="none" stroke="#7193a7" stroke-width="1.6">
      <path d="M36 49q-6-6 0-10t0-9m12 18q-6-6 0-10t0-9m11 21q-6-6 0-10t0-9" fill="none"/>
    </g>
    ${bolts([[19,25],[80,25],[19,57],[79,57]])}`;

  const paFlasherArt = `
    <path ${dark} d="M55 81h7v10H51v-4h4zm29 0h7v6h4v4H84z"/>
    <path ${steel} d="M58 24h28q11 1 12 16v25q0 13-12 14H58q-9 0-10-14V40q0-15 10-16z"/>
    <path ${accent} d="M53 51q9-5 20 0t20 0v14q-1 9-8 9H59q-6 0-6-9z"/>
    <path ${line} d="M100 44H70q-9 0-9 6t8 6h12q8 0 8 5t-8 5H57V44H45"/>
    <path ${channel} class="stream" d="M100 44H70q-9 0-9 6t8 6h12q8 0 8 5t-8 5H57V44H45"/>
    <path ${steel} d="M12 22q1-8 17-8t17 8v43L31 84h-4L12 65z"/>
    <path ${dark} d="M39 22h7v43L31 84h-4l12-20z"/>
    <path ${light} d="M17 27h20v34l-8 14-12-15z"/>
    <path ${accent} d="M17 54h20v7l-8 14-12-15z"/>
    <ellipse ${light} cx="29" cy="22" rx="17" ry="6"/>
    <path ${line} d="M29 16V7h21V0M29 84v7h21v9"/>
    <path class="vapor" d="M21 48q4-5 0-9m7 8q4-5 0-9m7 10q4-5 0-9" fill="none" stroke="#6b8fa3" stroke-width="1.25"/>
    ${bolts([[15,25],[43,25],[51,32],[93,32],[51,70],[94,70]])}`;

  const finisherArt = `
    ${foot}
    <path ${steel} d="M12 31q2-11 38-11t38 11v31L62 75v17H38V75L12 62z"/>
    <path ${dark} d="M75 31h13v31L62 75v17h-8V74l21-13z"/>
    <path ${light} d="M22 33h51v25L54 72v14H45V72L22 57z"/>
    <path ${accent} class="wave" d="M23 51q8-3 21 0t28 0v6L53 72H45L23 57z"/>
    <ellipse ${light} cx="50" cy="31" rx="38" ry="9"/>
    <path ${line} d="M50 0v8H31v14m19 10v27m38-29h12M50 92v8"/>
    <path ${dark} d="M41 17h18v17H41z"/>
    <path ${dark} class="agitator" d="M29 57q9-7 21 0 12-7 21 0-10 6-21 1-12 5-21-1z"/>
    <path ${channel} class="stream" d="M50 66v25"/>
    ${bolts([[16,34],[84,34],[40,87],[60,87]])}`;

  const condenserArt = `
    <path ${dark} d="M22 72h9v15H16v-4h6zm46 0h9v11h7v4H68z"/>
    <path ${steel} d="M18 25h64q11 2 11 14v23q-1 14-11 14H18Q8 74 8 62V39q0-12 10-14z"/>
    <path ${light} d="M21 32h58v36H21z"/>
    <path ${line} d="M0 50h20m60 0h20M36 25v-9h-9m36 60v9h9"/>
    <path ${channel} class="stream" stroke-dasharray="3 4" d="M20 50h10V39h10v20h11V39h11v20h10v-9h8"/>
    <path ${line} d="M18 26v49m64-49v49"/>
    ${bolts([[14,39],[14,62],[86,39],[86,62]])}`;

  const receiverArt = `
    ${foot}<path ${steel} d="M23 19q0-10 27-10t27 10v61q0 9-27 9t-27-9z"/>
    <path ${dark} d="M66 19h11v61q0 7-15 8z"/>
    <path ${light} d="M31 30h31v45q-3 3-15 3t-16-3z"/>
    <path ${accent} class="wave" d="M31 54q7-4 14 0t17 0v21q-3 3-15 3t-16-3z"/>
    <ellipse ${light} cx="50" cy="19" rx="27" ry="9"/>
    <path ${line} d="M0 33h23m54 20h23M50 89v11"/>
    <path ${line} d="M21 30v6m58 14v6M42 96h16"/>
    ${bolts([[27,20],[72,20],[25,80],[75,80]])}`;

  const bedsArt = `
    <path ${dark} d="M7 90h86v6H7z"/>
    ${[28,72].map(x => `<path ${steel} d="M${x-13} 27q2-10 13-10t13 10v48q-2 9-13 9t-13-9z"/>
      <ellipse ${light} cx="${x}" cy="26" rx="13" ry="6"/>
      <path ${light} d="M${x-7} 35h14v37h-14z"/>
      <path ${line} d="M${x-7} 41h14m-14 7h14m-14 7h14m-14 7h14m-14 7h14"/>
      <path ${channel} class="stream" d="M${x} 36v35"/>
      <path ${line} d="M${x} 17V8m0 76v6"/>`).join('')}
    <path ${line} d="M0 50h8V8h64m0 76h20V50h8M22 15h12m32 0h12"/>
    ${bolts([[11,93],[89,93],[18,26],[38,26],[62,26],[82,26]])}`;

  const gearPumpArt = `
    <path ${dark} d="M11 85h78v8H11zm18-12h7v12h-7zm35 0h7v12h-7z"/>
    <path ${steel} d="M15 23h69v49H15z"/>
    <path ${light} d="M23 30h53v35H23z"/>
    <path ${line} d="M0 50h23m53 0h24M9 43v14m81-14v14"/>
    <circle ${dark} cx="39" cy="47" r="11"/><circle ${dark} cx="61" cy="47" r="11"/>
    <path class="rotor" ${line} d="M39 37v20M29 47h20m-17-7 14 14m0-14L32 54"/>
    <path class="gear" ${line} d="M61 37v20M51 47h20m-17-7 14 14m0-14L54 54"/>
    ${bolts([[19,27],[80,27],[19,68],[80,68]])}`;

  const dryerArt = (gasInlet = 'right') => `
    <path ${dark} d="M24 76h7v18H18v-4h6zm46 0h7v14h6v4H70z"/>
    <path ${steel} d="M21 22Q23 12 50 11q27 1 29 11v47L56 90v6H44v-6L21 69z"/>
    <path ${dark} d="M67 21h12v48L56 90v6h-6v-9l17-20z"/>
    <path ${light} d="M29 26h35v40L50 83 29 66z"/>
    <path ${accent} d="M29 55h35v11L50 83 29 66z"/>
    <ellipse ${light} cx="50" cy="22" rx="29" ry="9"/>
    <path ${line} d="M50 0v14m0 82v4M79 32h21M${gasInlet === 'left' ? '21 64H0' : '79 64h21'}"/>
    <path ${line} d="M30 51h33m-33 8h33m-33 8h33"/>
    <path ${channel} class="stream" stroke-dasharray="2 4" d="M53 77V31"/>
    <path ${line} d="M21 39H0"/>
    ${bolts([[27,23],[73,23],[30,58],[62,58]])}`;

  const pelletizerArt = `
    <path ${dark} d="M3 87h94v6H3zm9-18h8v18h-8zm61 0h8v18h-8z"/>
    <path ${dark} d="M9 40h14v28H9l-5-4V45z"/>
    <path ${steel} d="M22 45h49v19H22zM31 13h20l-4 17-5 6v9h-7v-9l-4-6z"/>
    <path ${light} d="M29 49h38v11H29z"/>
    <path ${channel} class="stream" stroke-dasharray="3 3" d="M28 55h41"/>
    <path ${line} d="M50 0v12m21 43h7m18 0h4"/>
    <path ${dark} d="M69 43h5v22h-5z"/>
    <rect ${steel} x="78" y="41" width="18" height="29" rx="6"/>
    <circle ${light} cx="87" cy="56" r="7"/>
    <path class="rotor" ${line} d="M82 56h10m-5-5v10"/>
    ${bolts([[24,47],[24,63],[76,46],[86,76],[7,88],[91,88]])}`;

  const quenchArt = `
    <path ${steel} d="M11 43h48v34H11z"/>
    <path ${light} d="M11 43l12-9h49l-13 9z"/>
    <path ${dark} d="M59 43l13-9v34l-13 9z"/>
    <path ${accent} class="wave" d="M14 53q13-3 25 0t18 0v21H14z"/>
    <path ${line} d="M0 52h19q10 0 14 11t14 0l13-11h20m13 0h7"/>
    <path ${channel} class="stream" stroke-dasharray="3 4" d="M0 52h19q10 0 14 11t14 0l13-11h20"/>
    <path ${dark} d="M9 76h55v6H9z"/>
    <path ${steel} d="M76 39h16q6 0 6 8v12q0 7-6 8H76z"/>
    <circle ${light} cx="85" cy="53" r="7"/>
    <path class="rotor" ${line} d="M80 53h10m-5-5v10"/>
    ${bolts([[12,79],[61,79],[78,42],[94,63]])}`;

  const spinnerArt = `
    <path ${dark} d="M8 94h83v4H8zm9-57h4v57h-4zm58 0h4v57h-4z"/>
    <path ${steel} d="M21 20h56v12H21zm-3 11h62v9H18z"/>
    <path ${light} d="M28 42h42v24H28z"/>
    <path ${line} d="M49 0v20M0 54h10V26h11m48 44h11"/>
    <path class="stream" ${channel} d="M35 40v33l27 10 13-5m-31-38v30l21 10m-12-40v27l17 10m-9-37v24l13 10"/>
    <circle ${dark} cx="66" cy="83" r="7"/><circle ${dark} cx="81" cy="77" r="7"/>
    <path class="rotor" ${line} d="M62 83h8m-4-4v8m11-10h8m-4-4v8"/>
    <path ${channel} d="M86 76h14M8 76h10"/>
    ${bolts([[21,34],[76,34],[17,95],[80,95],[20,23],[75,23]])}`;

  const winderArt = `
    <path ${dark} d="M6 88h87v7H6zm14-5h9v5h-9zm46 0h9v5h-9z"/>
    <path ${steel} d="M22 47h49v38H22z"/>
    <path ${line} d="M0 46h20l17 17"/>
    <ellipse ${dark} cx="60" cy="60" rx="15" ry="23"/>
    <path ${accent} d="M45 39h16q7 4 7 21t-7 21H45z"/>
    <ellipse ${light} cx="44" cy="60" rx="12" ry="21"/>
    <path ${line} d="M38 49h7m-9 7h9m-9 7h9m-7 7h7"/>
    <circle ${dark} cx="44" cy="60" r="5"/>
    <path class="rotor" ${line} d="M41 60h6m-3-3v6"/>
    <path ${channel} d="M70 61h30"/>
    ${bolts([[25,82],[68,82],[9,92],[88,92]])}`;

  Object.assign(diagrams, {
    hdpe: {
      label: 'Полиэтилен',
      subtitle: 'HDPE. Сұйық изобутандағы суспензиялық полимерлену',
      formula: 'n CH₂=CH₂ → [–CH₂–CH₂–]ₙ',
      view: [1400, 690],
      stages: [
        { name: 'Шикізатты тазарту', text: 'Этилен мен изобутан кептіріліп, су мен оттек іздерінен тазартылады. Филлипс катализаторы изобутанмен араластырылып, реакторға бөлек мөлшерленеді.', param: 'Этилен · изобутан · CrOₓ/SiO₂', focus: [15, 239, 455, 390] },
        { name: 'Ілмекті реактор', text: 'Сорғы суспензияны тұйық құбырмен айналдырады. Этилен катализатор бетінде қосылып, қатты полиэтилен бөлшектерін түзеді. Салқындату қаптамасы реакция жылуын әкетеді.', param: '90–110 °C · 3–4,5 МПа', focus: [277, 214, 423, 370] },
        { name: 'Буландырып бөлу', text: 'Қысым төмендегенде изобутан мен әрекеттеспеген этилен газ фазасына өтеді. Қатты полимер төмен шығады. Бөлінген булардың жарамды бөлігі конденсацияланып, желіге қайтарылады.', param: 'Булану → конденсация → қайтару', focus: [548, 77, 679, 435] },
        { name: 'Кептіру', text: 'Үрлеу колоннасында азот ұнтақта қалған ұшқыш көмірсутектерді әкетеді. Құрғақ ұнтақ экструзияға түседі.', param: 'N₂ ағыны', focus: [723, 295, 385, 335] },
        { name: 'Түйіршіктеу', text: 'Экструдердің бұрандасы ұнтақты балқытады. Қалыптан шыққан жолақтар салқындатылады және біркелкі түйіршікке кесіледі.', param: 'Дайын өнім — HDPE түйіршігі', focus: [972, 422, 411, 230] },
      ],
      pipes: [
        p('M31 325H75',0,'feed'), p('M167 325H321V345H335',0),
        p('M32 473H85',0,'feed'), p('M205 485H285V433H335',0),
        p('M585 358H637',1), p('M729 359H749V343H767',2),
        p('M827 249V150H867',2,'return'), p('M997 150H1050',2,'return'),
        p('M1115 230V251H1205V65H299V299H321V325',2,'return'),
        p('M827 462V482H914V319H999V346',3),
        p('M913 513H931V468H941',3,'feed'), p('M1057 407H1155',3,'out'),
        p('M999 536V555H1067V429H1165V467',3),
        p('M1257 530H1368',4,'out'),
      ],
      units: [
        u(75, 270, 92, 110, 0, 'filter', 'Кірісті тазарту', bedsArt),
        u(85, 411, 120, 130, 0, 'mixer', 'Катализатор\nыдысы', mixArt),
        u(335, 220, 250, 260, 1, 'loop', 'Ілмек және\nсалқындату қаптамасы', loopArt),
        u(637, 319, 92, 80, 2, 'exchanger', 'Әкету желісін\nқыздыру', condenserArt),
        u(767, 249, 120, 213, 2, 'separator', '', flashArt),
        u(867, 111, 130, 78, 2, 'exchanger', 'Конденсатор', condenserArt),
        u(1050, 111, 130, 119, 2, 'tank', '', receiverArt),
        u(941, 346, 116, 190, 3, 'dryer', '', dryerArt('left')),
        u(1073, 467, 184, 114, 4, 'extruder', 'Экструзия және кесу', pelletizerArt),
      ],
      labels: [
        t(30, 251, 'Этилен + изобутан', 0),
        t(33, 451, 'CrOₓ/SiO₂', 0),
        t(620, 48, 'Изобутанның қайтуы', 2, 'middle'),
        t(828, 225, 'Флэш-сепаратор', 2, 'middle'),
        t(1107, 277, 'Қайтарма изобутан ыдысы', 2, 'middle'),
        t(1000, 300, 'Үрлеу колоннасы', 3, 'middle'),
        t(913, 502, 'N₂', 3, 'end'),
        t(1155, 392, 'Газды өңдеуге', 3, 'end'),
        t(1369, 506, 'HDPE түйіршігі', 4, 'end'),
      ],
    },
    nylon: {
      label: 'Нейлон-6,6',
      subtitle: 'Тұз ерітіндісінің үздіксіз поликонденсациясы',
      formula: '–COOH + H₂N– → –CO–NH– + H₂O',
      view: [1400, 690],
      stages: [
        { name: 'Нейлон тұзын дайындау', text: 'Гексаметилендиамин мен адипин қышқылы тең мольдік мөлшерде араласады. Суда гексаметилендиаммоний адипатының біртекті ерітіндісі алынады.', param: 'Диамин : адипин қышқылы = 1 : 1', focus: [12, 132, 407, 259] },
        { name: 'Ерітіндіні қоюлату', text: 'Қоюлатқышта еріткіш судың бір бөлігі буланады. Тұз мөлшері шамамен 52%-дан 72%-ға дейін өседі. Алдын ала қыздырғыш ерітіндіні реакторға дайындайды.', param: 'Қоюлатқышта ≈110 °C', focus: [310, 42, 509, 336] },
        { name: 'Құбырлы реактор', text: 'Үш қыздыру аймағында амидтік байланыстар түзіліп, тізбектер ұзарады. Реакция суы бу түрінде әкетіледі. Қосымша катализатор міндетті емес.', param: '212–250 °C · ≈1,8 МПа', focus: [750, 48, 563, 351] },
        { name: 'Бу бөлу және аяқтау', text: 'Флэшерде қысым түсіріліп, бу балқымадан бөлінеді. Соңғы аппарат қалдық суды әкетіп, қажетті тұтқырлық пен молекула массасына жеткізеді.', param: 'Флэшер 280 °C · ≈0,10 МПа · финишер 285 °C', focus: [587, 365, 782, 270] },
        { name: 'Балқымадан иіру', text: 'Балқыма фильераның ұсақ тесіктерінен өтеді. Жіпшелер салқындатылып, жылдамдығы әртүрлі біліктермен созылады да, оралады.', param: 'Бағытталған PA 66 жібі', focus: [15, 401, 587, 253] },
      ],
      pipes: [
        p('M31 216H115V267H154',0,'feed'), p('M31 267H115',0,'feed'),
        p('M302 281H344V252H379',1), p('M437 177V99H512',1,'out'),
        p('M437 347V367H544V257H576',1), p('M705 257H806',2),
        p('M959 186V99H1257',2,'out'), p('M1100 257H1151',2),
        p('M1213 257H1326V469H1242',3),
        p('M1156 554V581H968V461H917',3),
        p('M859 410V370H1034',3,'out'),
        p('M1156 402V363H1252',3,'out'),
        p('M859 581H717V497H672',4),
        p('M609 497H545',4), p('M391 533H343V509H300',4), p('M160 530H36',4,'out'),
      ],
      units: [
        u(154, 191, 148, 158, 0, 'mixer', 'Тұз дайындау', mixArt),
        u(379, 177, 116, 170, 1, 'separator', '', flashArt),
        u(576, 216, 129, 82, 1, 'exchanger', 'Алдын ала\nқыздырғыш', condenserArt),
        u(806, 186, 294, 142, 2, 'reactor', 'Үш аймақты құбырлы реактор', tubeArt),
        u(1151, 224, 62, 66, 2, 'pump', 'Тісті сорғы', gearPumpArt),
        u(1070, 402, 172, 152, 3, 'separator', '', paFlasherArt),
        u(801, 410, 116, 171, 3, 'reactor', 'Финишер', finisherArt),
        u(609, 466, 63, 62, 4, 'pump', 'Балқыма сорғысы', gearPumpArt),
        u(391, 408, 154, 165, 4, 'spinner', 'Фильера және созу', `<g transform="translate(100 0) scale(-1 1)">${spinnerArt}</g>`),
        u(160, 442, 140, 145, 4, 'winder', 'Орау', `<g transform="translate(100 0) scale(-1 1)">${winderArt}</g>`),
      ],
      labels: [
        t(31, 203, 'Диамин', 0), t(31, 237, 'Адипин\nқышқылы', 0),
        t(433, 153, 'Қоюлатқыш', 1, 'middle'),
        t(520, 105, 'Еріткіш суының буы', 1),
        t(1253, 84, 'Реакция буын конденсациялау', 2, 'end'),
        t(953, 393, 'Қалдық буды әкету', 3, 'middle'),
        t(1250, 350, 'Флэш буы', 3, 'end'),
        t(1171, 394, 'Флэшер және бу бөлгіш', 3, 'middle'),
        t(37, 505, 'PA 66 талшығы', 4),
      ],
    },
    capron: {
      label: 'Капрон',
      subtitle: 'ε-Капролактамның бір сатылы гидролитикалық полимерленуі',
      formula: 'n ε-капролактам → [–NH–(CH₂)₅–CO–]ₙ',
      view: [1400, 690],
      stages: [
        { name: 'Балқыту және су қосу', text: 'Капролактам балқытылады, аз мөлшерде деминералданған су қосылады. Су лактам сақинасының ашылуын бастайды. Кейбір желілерде тізбек ұзындығы реттеледі.', param: 'ε-капролактам + H₂O', focus: [15, 116, 420, 297] },
        { name: 'Бір сатылы VK-реактор', text: 'Қоспа қыздырылған тік колоннаға жоғарыдан беріледі. Төмен қозғалған сайын лактам сақиналары ашылып, PA 6 тізбегі өседі. Балқыма колоннаның түбінен шығады.', param: '220–270 °C · ≈0,10 МПа · 15–20 сағ', focus: [249, 82, 359, 431] },
        { name: 'Түйіршіктеу', text: 'Балқыма жіңішке жолақтарға қалыпталады. Жолақтар су ваннасында салқындап, механикалық кескіште түйіршікке айналады.', param: 'Балқыма → жолақтар → түйіршік', focus: [374, 363, 388, 270] },
        { name: 'Ыстық сумен жуу', text: 'Түйіршік пен ыстық су колоннада қарама-қарсы қозғалады. Қалдық капролактам мен олигомерлер суға өтеді. Өңделген жуу суынан капролактам қайта алынады.', param: 'Шамамен 89–90% полимерленеді', focus: [508, 47, 432, 494] },
        { name: 'Кептіру және иіру', text: 'Жуылған түйіршіктер жылы азот ағынында кептіріледі. Құрғақ PA 6 кейінгі иіру желісінде қайта балқытылып, фильерадан өтеді. Салқын жіпшелер созылып, оралады.', param: 'N₂ кептіру · PA 6 талшығы', focus: [933, 192, 451, 461] },
      ],
      pipes: [
        p('M31 273H119',0,'feed'), p('M31 311H83V273',0,'feed'),
        p('M255 285H326V170H404V198',1),
        p('M404 455V509H491V522H514',2),
        p('M663 522H709V205H785V241',3),
        p('M881 377H833',3,'feed'),
        p('M737 299H705V119H663',3,'return'),
        p('M542 119H220V209',3,'return'),
        p('M785 435V458H927V204H1000V238',4),
        p('M1103 355H1048',4,'feed'),
        p('M1000 421V486H1102V497',4),
        p('M1165 609H1189V574H1209',4),
        p('M1317 592H1370',4,'out'),
      ],
      units: [
        u(119, 209, 136, 134, 0, 'mixer', 'Балқыту және\nараластыру', `${mixArt}<path ${line} d="M74 0v19"/>`),
        u(350, 198, 108, 257, 1, 'reactor', '', columnArt('vk')),
        u(514, 468, 149, 104, 2, 'cutter', 'Салқындату\nжәне кесу', quenchArt),
        u(737, 241, 96, 194, 3, 'column', '', columnArt('wash')),
        u(542, 75, 121, 88, 3, 'exchanger', 'Капролактамды\nқалпына келтіру', condenserArt),
        u(952, 238, 96, 183, 4, 'dryer', '', dryerArt()),
        u(1039, 497, 126, 147, 4, 'spinner', '', spinnerArt),
        u(1209, 520, 108, 118, 4, 'winder', 'Созу және орау', winderArt),
      ],
      labels: [
        t(32, 245, 'Капролактам', 0), t(32, 331, 'H₂O', 0),
        t(391, 474, 'Тік VK-реактор', 1, 'end'),
        t(370, 103, 'Қалпына келтірілген капролактам', 3, 'middle'),
        t(843, 274, 'Экстрактор', 3),
        t(879, 363, 'Ыстық су', 3, 'middle'),
        t(1102, 342, 'Жылы N₂', 4),
        t(1050, 401, 'N₂ кептіргіші', 4),
        t(1099, 476, 'Кейінгі балқыту және иіру', 4, 'middle'),
        t(1370, 566, 'PA 6 жібі', 4, 'end'),
      ],
    },
  });
})();
