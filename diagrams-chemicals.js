// Process geometry follows the individual figures recorded in diagrams-chemicals-sources.md.
{
  const ported = (kind, ports) => `<path class="line" d="${ports}" style="stroke-width:2.8px"/>${machineArt[kind]()}`;
  const recuperator = (outlet) => `
    <path class="metal" d="M23 79h10v15H23zM67 79h10v15H67zM16 94h68v4H16z"/>
    <path class="shell" d="M14 30Q14 23 25 23h50q11 0 11 7v40q0 8-11 8H25q-11 0-11-8Z"/>
    <path class="metal" d="M10 32h7v40h-7zm73 0h7v40h-7z"/>
    <rect x="24" y="32" width="52" height="37" rx="4" fill="#e1ecec" stroke="#5d7984" stroke-width="1.3"/>
    <path class="line" style="stroke-width:2.8px" d="M0 50h14m72 0h14M50 78v22${outlet==='left'?'M0 78h20v-9':'M50 23V0'}"/>
    <path d="M25 43h50m-50 7h50m-50 7h50" stroke="#357388" stroke-width="2" opacity=".78"/>
    <path class="stream" d="M25 50h50"/>
    <path d="M29 64h42M29 39h42" stroke="#a36f38" stroke-width="2.2" stroke-dasharray="3 3"/>
    <path d="M31 27h39" stroke="#fff" stroke-width="2" opacity=".8"/>
  `;
  const compressor = (hasTopInlet) => `
    <path class="metal" d="M20 78h60v11H20zM13 89h74v5H13z"/>
    <path class="line" style="stroke-width:3px" d="M0 50h24m52 0h24${hasTopInlet?'M50 0v22':''}"/>
    <path class="shell" d="M24 44c1-14 11-23 26-23s26 10 26 24v13q0 17-26 17T24 58Z"/>
    <path class="metal" d="M19 38h8v24h-8Zm53 0h9v24h-9Z"/>
    <circle class="liner" cx="50" cy="49" r="19"/>
    <g transform="translate(50 49)">
      <g class="rotor" style="transform-box:fill-box;transform-origin:center">
        <path class="heavy" d="M0-15q9 5 5 10L15 0q-5 9-10 5L0 15q-9-5-5-10L-15 0q5-9 10-5Z"/>
        <circle class="bolt" r="4"/>
      </g>
    </g>
    <path d="M31 39a22 22 0 0 1 21-11" stroke="#fff" stroke-width="2" fill="none"/>
  `;
  const column = `
    <path class="metal" d="M26 85h48v10H26zM18 95h64v5H18z"/>
    <path class="shell" d="M23 17Q23 5 50 5t27 12v62q0 11-27 11T23 79Z"/>
    <path class="metal" d="M23 19q27 9 54 0M23 76q27 9 54 0" fill="none"/>
    <path class="metal" d="M49 5V0m0 91v9M0 50h23m54 0h23M77 33h23" fill="none"/>
    <rect x="29" y="28" width="42" height="44" rx="3" fill="#e9f1f3" stroke="#697f8d" stroke-width="1.4"/>
    <path d="M30 37h40m-40 10h40m-40 10h40m-40 10h40M40 37v10m19 0v10m-19 0v10" fill="none" stroke="#6c8391" stroke-width="1.65"/>
    <path class="vapor" d="M49 63V33m-5 6 5-6 5 6" fill="none" stroke="#b97030" stroke-width="2.5"/>
    <path class="fluid" d="M31 70h38v8q-19 5-38 0Z"/>
    <path d="M31 24v51" stroke="#fff" stroke-width="2" opacity=".75"/>
  `;
  const copperConverter = `
    <path class="metal" d="M20 87h11v10H20zM69 87h11v10H69zM14 97h72v3H14z"/>
    <path class="shell" d="M18 15Q18 4 50 4t32 11v69q0 11-32 11T18 84Z"/>
    <path class="metal" d="M18 17q32 11 64 0M18 82q32 11 64 0M50 4V0m0 95v5M82 55h18M0 55h18" fill="none"/>
    <rect x="25" y="28" width="50" height="48" rx="4" fill="#f5eadc" stroke="#697f8d" stroke-width="1.6"/>
    <path d="M32 32v39m9-39v39m9-39v39m9-39v39m9-39v39" stroke="#a45b30" stroke-width="3"/>
    <path d="M32 32v39m9-39v39m9-39v39m9-39v39m9-39v39" stroke="#f8d3ac" stroke-width="1.7" stroke-dasharray="1.5 3"/>
    <path class="stream" d="M32 31v42m18-42v42m18-42v42" stroke="#447e9a" stroke-width="2" fill="none" stroke-dasharray="3 5"/>
    <path d="M25 34h50m-50 33h50" stroke="#b67f5f" opacity=".6"/>
    <path d="M22 25v48" stroke="#fff" stroke-width="2" opacity=".8"/>
  `;
  const acidReactor = `
    <path class="metal" d="M22 81h12v15H22zM66 81h12v15H66zM17 96h66v4H17zM34 19v-8h32v8Z"/>
    <rect class="shell" x="38" y="3" width="24" height="11" rx="3"/>
    <path class="shell" d="M17 31Q17 20 50 20t33 11v43q0 10-33 10T17 74Z"/>
    <path class="metal" d="M17 33q33 10 66 0M17 70q33 9 66 0M0 42h17M0 61h17m66-9h17M50 84v16M42 20V0M57 20V0" fill="none"/>
    <path class="fluid" d="M22 53q14 4 27 0t29 0v18q0 7-28 7t-28-7Z"/>
    <path class="wave" d="M23 53q13 5 27 0t28 0" stroke="#287a79" stroke-width="1.6" fill="none"/>
    <path d="M50 34v37" stroke="#536979" stroke-width="2.4"/>
    <g class="agitator">
      <path class="metal" d="M50 67c-18-9-18 6-3 3l3-3c18 9 18-6 3-3Z"/>
      <circle cx="50" cy="67" r="2.5" fill="#b4c2c9" stroke="#45616e"/>
    </g>
    <path d="M22 38v12" stroke="#fff" stroke-width="2" opacity=".75"/>
  `;
  const flasher = `
    <path class="metal" d="M25 82h9v16h-9ZM66 82h9v16h-9ZM18 98h64v2H18Z"/>
    <path class="shell" d="M19 26Q19 12 50 12t31 14v47q0 12-31 12T19 73Z"/>
    <path class="metal" d="M19 26q31 11 62 0M19 69q31 11 62 0M50 12V0m0 85v15M0 52h19" fill="none"/>
    <path class="fluid" d="M25 63q12 4 25 0t25 0v10q0 7-25 7t-25-7Z"/>
    <g class="bubbles" fill="none" stroke="#2e8c87" stroke-width="1.6">
      <circle cx="42" cy="59" r="2.6"/><circle cx="56" cy="54" r="2"/><circle cx="66" cy="58" r="2.3"/>
    </g>
    <path class="vapor" d="M50 55V34m-5 6 5-6 5 6" stroke="#956e39" stroke-width="2" fill="none"/>
    <path d="M24 35v24" stroke="#fff" stroke-width="2" opacity=".72"/>
  `;
  const polishingBed = `
    <path class="metal" d="M21 87h10v10H21zM69 87h10v10H69zM15 97h70v3H15z"/>
    <path class="shell" d="M18 17Q18 6 50 6t32 11v64q0 11-32 11T18 81Z"/>
    <path class="metal" d="M18 18q32 13 64 0M18 80q32 13 64 0M0 49h18m64 0h18" fill="none"/>
    <rect x="27" y="33" width="46" height="34" rx="2" fill="#e2e0ef" stroke="#7a759f" stroke-width="1.5"/>
    <path d="M29 36h42m-42 6h42m-42 6h42m-42 6h42m-42 6h42m-42 6h42" fill="none" stroke="#9086ad" stroke-width="2.2" stroke-dasharray="2 3"/>
    <path class="stream" d="M29 51h42" stroke="#4b858e" stroke-width="2" stroke-dasharray="3 4" fill="none"/>
  `;

  const hydrationBed = `
    <path class="metal" d="M25 84h11v14H25zM64 84h11v14H64zM18 98h64v2H18z"/>
    <path class="shell" d="M18 20Q18 6 50 6t32 14v59q0 13-32 13T18 79Z"/>
    <path class="metal" d="M18 21q32 10 64 0M18 78q32 10 64 0M50 6V0m0 92v8M82 41h18M82 78h18" fill="none"/>
    <rect x="25" y="32" width="50" height="39" rx="4" fill="#eadbcc" stroke="#8b6953" stroke-width="1.8"/>
    <path d="M28 37h44m-44 7h44m-44 7h44m-44 7h44m-44 7h44" stroke="#ac7650" stroke-width="2.5" stroke-dasharray="3 4"/>
    <path class="stream" d="M38 26v50m12-50v50m12-50v50" stroke="#397f98" stroke-width="2" fill="none" stroke-dasharray="4 5"/>
    <path d="M23 31v40" stroke="#fff" stroke-width="2" opacity=".77"/>
  `;
  const firedHeater = `
    <path class="metal" d="M22 89h11v10H22zM69 89h11v10H69zM15 98h71v2H15z"/>
    <path class="shell" d="M15 27Q15 13 50 13t35 14v60H15Z"/>
    <path class="metal" d="M43 13V4h14v9M0 35h15M50 87v13" fill="none"/>
    <path d="M20 35H74q6 0 6 5t-6 5H27q-6 0-6 5t6 5h44q6 0 6 5t-6 5H50v22" fill="none" stroke="#a97144" stroke-width="3.4"/>
    <path class="pulse" d="M27 83q-5-9 0-13 2 5 5 6 5 4 1 7Zm16 0q-5-11 1-15 1 5 4 8 4 4 0 7Zm17 0q-5-9 1-13 2 5 4 7 3 3 0 6Z" fill="#bd7442" opacity=".55"/>
    <path d="M21 30v54" stroke="#fff" stroke-width="2" opacity=".78"/>
  `;
  const steamStripper = column.replace('stroke="#b97030"', 'stroke="#497a92"');

  Object.assign(diagrams, {
    ethanol: {
      label: "Этанол",
      subtitle: "Этиленді тікелей гидратациялау",
      formula: "CH₂=CH₂ + H₂O ⇌ CH₃CH₂OH",
      view: [1400, 690],
      stages: [
        {name: "Араластыру және қыздыру", text: "Тазартылған этиленді сығады. Жаңа және қайтарылған газға су қосып, жылу алмастырғышта реактордан шыққан ыстық ағынмен жылытады.", focus: [25, 55, 555, 309]},
        {name: "Гидратация", text: "Су буы этиленнің қос байланысына қосылады. Қозғалмайтын қабаттағы фосфор қышқылы реакцияны жылдамдатады. Айналым қыздырғышы жылуды толықтырады.", param: "Сұлбадағы мысал · 300 °C · ≈6,9 МПа", focus: [504, 91, 387, 252]},
        {name: "Салқындату", text: "Реактордың ыстық ағыны шикізатқа жылуын береді. Салқындағанда этанол мен судың бір бөлігі сұйылады. Этиленнің негізгі бөлігі газ күйінде қалады.", focus: [293, 170, 545, 246]},
        {name: "Газ бен сұйықты бөлу", text: "Сепаратор сұйықты ажыратады. Газ су скрубберінде жуылып, этиленге бай бөлігі компрессорға қайтады. Газдың аз бөлігі айналымнан шығарылады.", focus: [910, 45, 460, 346]},
        {name: "Ректификация және тазарту", text: "Бу колоннасы спиртті судан бөледі. Ағын гидрлеу және сұйықтандыру сатыларынан өтеді. Соңғы екі колонна жеңіл және ауыр қоспаларды әкетеді.", focus: [25, 380, 1240, 286]}
      ],
      units: [
        {x: 154, y: 188, w: 100, h: 72, stage: 0, kind: "compressor", label: "Компрессор", art: compressor(true)},
        {x: 340, y: 171, w: 115, h: 103, stage: 2, also: [0], kind: "exchanger", label: "Жылу алмастырғыш", labelX: 414, labelY: 299, labelAlign: "start", art: recuperator("left")},
        {x: 592, y: 125, w: 115, h: 173, stage: 1, kind: "reactor", label: "", art: hydrationBed},
        {x: 756, y: 133, w: 105, h: 167, stage: 1, kind: "exchanger", label: "", art: firedHeater},
        {x: 936, y: 128, w: 103, h: 160, stage: 3, also: [4], kind: "separator", label: "Сепаратор", art: ported("separator","M0 61h25M50 0v18m0 63v19")},
        {x: 1137, y: 128, w: 103, h: 160, stage: 3, kind: "column", label: "Су скруббері", art: column},
        {x: 1043, y: 449, w: 100, h: 146, stage: 4, kind: "column", label: "Бу колоннасы", art: steamStripper},
        {x: 952, y: 385, w: 66, h: 44, stage: 4, kind: "exchanger", label: "", art: ported("exchanger","M0 50h14m72 0h14")},
        {x: 836, y: 446, w: 108, h: 149, stage: 4, kind: "reactor", label: "Гидрлеу", art: hydrationBed.replace("M82 41h18M82 78h18","M0 51h18M0 67h18")},
        {x: 637, y: 449, w: 102, h: 146, stage: 4, kind: "separator", label: "Сұйықтандыру\nжәне бөлу", art: ported("separator","M77 50h23M50 81v19")},
        {x: 451, y: 449, w: 102, h: 146, stage: 4, kind: "column", label: "Жеңіл қоспаларды\nбөлу", art: column},
        {x: 250, y: 449, w: 103, h: 146, stage: 4, kind: "column", label: "Ректификация", art: column},
        {x: 128, y: 387, w: 64, h: 43, stage: 4, kind: "exchanger", label: "", art: ported("exchanger","M0 49h14m72 0h14")}
      ],
      pipes: [
        {d: "M37 224 H154", stage: 0, kind: "feed"},
        {d: "M254 224 H340", stage: 0, kind: "main"},
        {d: "M288 349 V224", stage: 0, kind: "feed"},
        {d: "M455 223 H510 V105 H649 V125", stage: 1, kind: "main"},
        {d: "M707 260 H735 V318 H808 V300", stage: 1, kind: "main"},
        {d: "M756 191 H735 V196 H707", stage: 1, kind: "return"},
        {d: "M649 298 V347 H398 V274", stage: 2, kind: "main"},
        {d: "M340 251 H317 V384 H915 V226 H936", stage: 2, kind: "main"},
        {d: "M988 128 V104 H1082 V208 H1137", stage: 3, kind: "main"},
        {d: "M1188 128 V59 H204 V188", stage: 3, kind: "return"},
        {d: "M1188 59 H1358", stage: 3, kind: "out"},
        {d: "M1350 208 H1240", stage: 3, kind: "feed"},
        {d: "M988 288 V359 H1168 V497 H1143", stage: 4, kind: "main"},
        {d: "M1188 288 V359 H1168", stage: 4, kind: "main"},
        {d: "M1093 449 V407 H1018", stage: 4, kind: "main"},
        {d: "M952 407 H890 V446", stage: 4, kind: "main"},
        {d: "M770 546 H836", stage: 4, kind: "feed"},
        {d: "M836 522 H739", stage: 4, kind: "main"},
        {d: "M688 595 V647 H596 V522 H553", stage: 4, kind: "main"},
        {d: "M502 595 V647 H398 V522 H353", stage: 4, kind: "main"},
        {d: "M502 449 V418 H418", stage: 4, kind: "out"},
        {d: "M301 449 V408 H192", stage: 4, kind: "main"},
        {d: "M128 408 H39", stage: 4, kind: "out"},
        {d: "M301 595 V647 H221", stage: 4, kind: "out"},
        {d: "M1093 595 V647 H1230", stage: 4, kind: "out"}
      ],
      labels: [
        {x: 38, y: 206, text: "Этилен", align: "start", stage: 0},
        {x: 272, y: 353, text: "Су", align: "end", stage: 0},
        {x: 694, y: 108, text: "Гидратация реакторы", stage: 1},
        {x: 806, y: 341, text: "Қыздырғыш", align: "middle", stage: 1},
        {x: 1107, y: 45, text: "Этиленнің қайтарымы", align: "end", stage: 3},
        {x: 1355, y: 43, text: "Айналымнан шығару", align: "end", stage: 3},
        {x: 1348, y: 192, text: "Жуу суы", align: "end", stage: 3},
        {x: 43, y: 393, text: "Этанол", align: "start", stage: 4},
        {x: 431, y: 404, text: "Жеңіл фракция", stage: 4},
        {x: 216, y: 653, text: "Ауыр фракция", align: "end", stage: 4},
        {x: 1260, y: 653, text: "Ағын су", align: "start", stage: 4},
        {x: 780, y: 565, text: "H₂", align: "start", stage: 4}
      ]
    },
    methanol: {
      label: "Метанол",
      subtitle: "Синтез-газды каталитикалық гидрлеу",
      formula: "CO + 2H₂ ⇌ CH₃OH  CO₂ + 3H₂ ⇌ CH₃OH + H₂O",
      view: [1400, 690],
      stages: [
        {name: "Газды сығу", text: "Тазартылған синтез-газ айналымдағы газбен қосылады. Компрессор қоспаны көтеріңкі қысымға дейін сығады, жылу алмастырғыш оны реакторға дейін қыздырады.", param: "Шамамен 5,1 МПа артық қысым", focus: [26, 66, 520, 257]},
        {name: "Синтез реакторы", text: "Мыс негізіндегі катализатордың қатысында CO және CO₂ сутекпен әрекеттесіп, метанол түзеді. Реакция жылуы түтіктерді қоршаған суға беріледі, бу бөлек әкетіледі.", param: "Сызбадағы кіріс температурасы 225 °C", focus: [493, 94, 319, 247]},
        {name: "Конденсация", text: "Ыстық өнім кіретін газға жылуын береді. Кейін салқындатқышта метанол мен су конденсацияланады, әрекеттеспеген газ сұйыққа өтпейді.", focus: [383, 86, 594, 285]},
        {name: "Газ бен сұйықты бөлу", text: "Сепаратор газ фазасын шикі метанолдан бөледі. Газ қайтадан компрессорға барады, ал сұйық айдау желісіне өтеді.", focus: [895, 65, 343, 360]},
        {name: "Ректификация", text: "Шикі метанолдан еріген газ әкетіледі. Үш колоннада жеңіл қоспалар мен су бөлінеді. Соңғы екі колоннаның дистилляты өнім желісіне қосылады.", param: "Сызбадағы өнім 99,9 масс.% CH₃OH", focus: [86, 383, 1258, 292]}
      ],
      units: [
        {x: 220, y: 191, w: 100, h: 68, stage: 0, kind: "compressor", label: "Компрессор", art: compressor(false)},
        {x: 400, y: 182, w: 126, h: 85, stage: 2, also: [0], kind: "exchanger", label: "Жылу алмасу", labelX: 430, labelY: 291, labelAlign: "end", art: recuperator("top")},
        {x: 606, y: 125, w: 117, h: 195, stage: 1, kind: "reactor", label: "", art: copperConverter},
        {x: 760, y: 185, w: 64, h: 48, stage: 1, kind: "separator", label: "Бу барабаны", labelY: 249, art: ported("separator","M0 50h24M50 0v18")},
        {x: 838, y: 198, w: 102, h: 62, stage: 2, kind: "exchanger", label: "Салқындатқыш", art: ported("exchanger","M61 0v28m25 22h14")},
        {x: 1060, y: 145, w: 102, h: 168, stage: 3, also: [4], kind: "separator", label: "", art: ported("separator","M0 50h25M50 0v18m0 63v19")},
        {x: 121, y: 473, w: 128, h: 57, stage: 4, kind: "separator", label: "Газсыздандыру", art: ported("separator","M50 0v18m0 63v19M77 42h23")},
        {x: 361, y: 468, w: 105, h: 135, stage: 4, kind: "column", label: "Жеңіл қоспалар", art: column},
        {x: 573, y: 468, w: 105, h: 135, stage: 4, kind: "column", label: "Бірінші айдау", art: column},
        {x: 802, y: 468, w: 105, h: 135, stage: 4, kind: "column", label: "Соңғы айдау", art: column}
      ],
      pipes: [
        {d: "M42 225 H220", stage: 0, kind: "feed"},
        {d: "M320 225 H400", stage: 0, kind: "main"},
        {d: "M526 225 H557 V116 H664 V125", stage: 1, kind: "main"},
        {d: "M664 320 V349 H463 V267", stage: 2, kind: "main"},
        {d: "M463 182 V105 H886 Q900 105 900 119 V198", stage: 2, kind: "main"},
        {d: "M940 229 H1060", stage: 3, kind: "main"},
        {d: "M1111 145 V67 H185 V225", stage: 3, kind: "return"},
        {d: "M723 232 H740 V209 H760", stage: 1, kind: "out"},
        {d: "M792 185 V155 H826", stage: 1, kind: "out"},
        {d: "M1111 313 V381 H185 V473", stage: 4, kind: "main"},
        {d: "M249 497 H279 V440 H511", stage: 4, kind: "out"},
        {d: "M185 530 V596 H299 V535 H361", stage: 4, kind: "main"},
        {d: "M413 603 V645 H512 V535 H573", stage: 4, kind: "main"},
        {d: "M625 603 V645 H744 V535 H802", stage: 4, kind: "main"},
        {d: "M413 468 V440", stage: 4, kind: "out"},
        {d: "M625 468 V426 H1280", stage: 4, kind: "out"},
        {d: "M854 468 V426", stage: 4, kind: "main"},
        {d: "M854 603 V649 H999", stage: 4, kind: "out"}
      ],
      labels: [
        {x: 40, y: 207, text: "Таза синтез-газ", align: "start", stage: 0},
        {x: 40, y: 256, text: "H₂ + CO + CO₂", align: "start", stage: 0},
        {x: 1095, y: 53, text: "Әрекеттеспеген газ қайтады", align: "end", stage: 3},
        {x: 658, y: 342, text: "Синтез реакторы", align: "end", stage: 1},
        {x: 842, y: 160, text: "Бу", align: "start", stage: 1},
        {x: 1180, y: 221, text: "Сепаратор", align: "start", stage: 3},
        {x: 964, y: 366, text: "Шикі метанол", align: "end", stage: 4},
        {x: 504, y: 424, text: "Қалдық газ", align: "end", stage: 4},
        {x: 1269, y: 410, text: "Таза метанол", align: "end", stage: 4},
        {x: 1019, y: 656, text: "Сулы қалдық", align: "start", stage: 4}
      ]
    },
    acetic: {
      label: "Сірке қышқылы",
      subtitle: "Метанолды родий катализаторымен карбонилдеу",
      formula: "CH₃OH + CO → CH₃COOH",
      view: [1400, 690],
      stages: [
        {name: "Шикізатты беру", text: "Сорғы сұйық метанолды реакторға береді. Көміртек монооксиді жеке газ желісімен кіреді. Реакциялық ортада су және йодты компоненттер бар.", focus: [31, 230, 424, 230]},
        {name: "Карбонилдеу", text: "Араластырылатын сұйық ортада еріген родий кешені метилйодидтің CO-мен реакциясын катализдейді. Ацетилйодид гидролизінен сірке қышқылы түзіледі.", param: "Классикалық Monsanto мысалы · 150–200 °C · 3–6 МПа", focus: [240, 103, 302, 389]},
        {name: "Флэш-бөлу", text: "Қысым түскенде қышқыл және ұшқыш компоненттер буға өтеді. Родий кешені сұйық қалдықта сақталып, реакторға қайтарылады.", focus: [334, 194, 435, 405]},
        {name: "Жеңіл фракцияларды бөлу", text: "Колоннаның үстінен метилйодид, метилацетат және су буы шығады. Конденсат жиналып, бір бөлігі колоннаға, қалғаны реакторға қайтады.", focus: [699, 61, 356, 452]},
        {name: "Сусыздандыру", text: "Сусыздандыру колоннасында қалдық су әкетіледі. Осы желіде құрғақ қышқыл йодид іздерін ұстайтын шайыр қабатынан өтіп, өнімге жіберіледі.", focus: [937, 61, 401, 457]}
      ],
      units: [
        {x: 156, y: 282, w: 71, h: 56, stage: 0, kind: "pump", label: "Метанол сорғысы", labelY: 275, art: ported("pump","M0 50h14m77 0h9")},
        {x: 330, y: 216, w: 127, h: 226, stage: 1, kind: "reactor", label: "", art: acidReactor},
        {x: 541, y: 268, w: 119, h: 169, stage: 2, kind: "separator", label: "", art: flasher},
        {x: 740, y: 212, w: 124, h: 226, stage: 3, kind: "column", label: "Жеңіл фракциялар", art: column},
        {x: 747, y: 105, w: 110, h: 48, stage: 3, kind: "separator", label: "", art: ported("separator","M0 50h24m53 0h23M50 0v18")},
        {x: 983, y: 212, w: 124, h: 226, stage: 4, kind: "column", label: "Сусыздандыру", art: column},
        {x: 990, y: 105, w: 110, h: 48, stage: 4, kind: "separator", label: "", art: ported("separator","M0 50h24m53 0h23M50 0v18")},
        {x: 1188, y: 333, w: 90, h: 119, stage: 4, kind: "filter", label: "Шайыр қабаты", art: polishingBed}
      ],
      pipes: [
        {d: "M37 310 H156", stage: 0, kind: "feed"},
        {d: "M227 310 H330", stage: 0, kind: "feed"},
        {d: "M38 354 H330", stage: 0, kind: "feed"},
        {d: "M383 216 V162 H269", stage: 1, kind: "out"},
        {d: "M457 334 H507 V356 H541", stage: 2, kind: "main"},
        {d: "M601 268 V189 H702 Q714 189 714 201 V325 H740", stage: 3, kind: "main"},
        {d: "M601 437 V538 H394 V442", stage: 2, kind: "return"},
        {d: "M802 212 V181 H722 V129 H747", stage: 3, kind: "main"},
        {d: "M857 129 H899 V287 H864", stage: 3, kind: "return"},
        {d: "M802 105 V63 H403 V216", stage: 3, kind: "return"},
        {d: "M864 325 H983", stage: 4, kind: "main"},
        {d: "M1045 212 V181 H964 V129 H990", stage: 4, kind: "main"},
        {d: "M1100 129 H1141 V287 H1107", stage: 4, kind: "return"},
        {d: "M1045 105 V63 H802", stage: 4, kind: "return"},
        {d: "M1045 438 V484 H1152 V391 H1188", stage: 4, kind: "main"},
        {d: "M1278 391 H1365", stage: 4, kind: "out"}
      ],
      labels: [
        {x: 39, y: 292, text: "Метанол", align: "start", stage: 0},
        {x: 39, y: 380, text: "Көміртек монооксиді", align: "start", stage: 0},
        {x: 266, y: 147, text: "Газды ұстауға", align: "end", stage: 1},
        {x: 378, y: 473, text: "Карбонилдеу реакторы", align: "end", stage: 1},
        {x: 618, y: 464, text: "Флэш-аппарат", align: "start", stage: 2},
        {x: 500, y: 566, text: "Родийлі ерітінді қайтады", align: "middle", stage: 2},
        {x: 784, y: 48, text: "Колонналардан реакторға қайтарым", align: "middle", stage: 3},
        {x: 816, y: 177, text: "Конденсат", align: "middle", stage: 3},
        {x: 1067, y: 177, text: "Сулы конденсат", align: "middle", stage: 4},
        {x: 1364, y: 369, text: "CH₃COOH", align: "end", stage: 4}
      ]
    }
  });
}
