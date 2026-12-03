const cellulosePrep = '<path class="shell" d="M17 17h66v59H17z"/><path class="liner" d="M26 24h48v44H26z"/><path class="fluid wave" d="M27 48q12-4 23 0t23 0v19H27z"/><path class="line" d="M25 28h50M17 37h-7m73 12h7"/>'+motor+stirrer+supports+bolts([[21,21],[79,21],[21,72],[79,72]]);
const xanthator = '<path class="shadow" d="M15 77h70l7 8H8z"/><path class="heavy" d="M20 68v10h8V68m44 0v10h8V68"/><path class="shell" d="M12 31q0-10 9-10h57q10 0 10 10v32q0 10-10 10H21q-9 0-9-10z"/><path class="liner" d="M19 28h59v38H19z"/><path class="fluid wave" d="M20 51q14-4 29 0t28 0v14H20z"/><path class="line" d="M17 47h66"/><g class="agitator"><path class="heavy" d="m35 47-5-11h10zm0 0-5 12h10zm29 0-5-11h10zm0 0-5 12h10z"/></g><ellipse class="metal" cx="82" cy="47" rx="7" ry="22"/><ellipse class="liner" cx="83" cy="47" rx="4.4" ry="15"/><path class="line" d="M26 21v-9m24 9v-9m24 9v-9"/>'+bolts([[19,27],[19,66],[80,29],[80,66]]);
const agingBin = '<path class="shadow" d="M18 89h65l9 7H8z"/><path class="heavy" d="M28 73v15h8V73m28 0v15h8V73"/><path class="shell" d="M27 19h46v56H27z"/><path class="metal" d="M27 19 33 12h44l-4 7zM73 19l4-7v57l-4 6z"/><path class="liner" d="M33 26h33v42H33z"/><path class="fluid" d="M35 45h29v21H35z"/><path class="stream fluid" d="M50 30v30"/><path class="line" d="M30 32h-6m6 31h-6m49-31h5m-5 31h5"/> '+bolts([[31,23],[69,23],[31,71],[69,71]]);
const vacuum = '<path class="shell" d="M16 22h68L60 65v16H40V65Z"/><ellipse class="metal" cx="50" cy="22" rx="34" ry="8"/><path class="liner" d="m23 27 20 36v14h14V63l20-36Z"/><path class="fluid wave" d="M33 44h34L56 65v12H44V65z"/><g class="vapor"><circle cx="44" cy="43" r="2"/><circle cx="53" cy="36" r="2"/><circle cx="50" cy="28" r="1.6"/></g><path class="line" d="M26 39H13V15h8m61 14h15M44 81v6h12v-6"/>';
const viscoseFilter = '<path class="shell" d="M22 21h56v41L57 83H43L22 62z"/><ellipse class="metal" cx="50" cy="21" rx="28" ry="9"/><path class="liner" d="M29 30h42v29L55 78H45L29 59z"/><path class="fluid" d="M30 40h40v12H30z"/><path class="line" d="M29 52h42m-39 7h36m-31 6h26m-20 7h14"/><path class="metal" d="M44 4h12v10H44zm1 79h10v11H45z"/>'+bolts([[25,29],[75,29],[25,58],[75,58]]);
const spinningBath = '<path class="shell" d="M8 53h84l-4 25H12z"/><path class="fluid wave" d="M12 60q12-3 22 0t28 0 27 0l-3 15H14z"/><path class="heavy" d="M17 78v8h8v-8m50 0v8h8v-8"/><path class="heavy" d="M12 37h76v6H12z"/><path class="metal" d="M17 27h66v10H17z"/><path class="line" d="M83 32h10M82 27v-5H20v5"/><g class="filament">'+[22,34,46,58,70,82].map(x=>`<path d="M${x} 43v17q0 4-4 4L9 50"/>`).join("")+'</g>'+bolts([[15,40],[85,40],[14,75],[86,75]]);
const squeezePress = rail+'<path class="shell" d="M16 16h68v61H16z"/><path class="liner" d="M22 22h56v48H22z"/><path class="fluid" d="M6 48h88v4H6z"/>'+wheel(50,36,13,"rotor")+wheel(50,64,13,"gear")+'<g class="drain"><circle cx="40" cy="68" r="2.2"/><circle cx="62" cy="71" r="1.7"/></g><path class="line" d="M28 76h44"/>'+bolts([[20,20],[80,20],[20,74],[80,74]]);
const drawStand = rail+'<path class="shell" d="M15 25h70v54H15z"/><path class="liner" d="M22 31h56v39H22z"/>'+wheel(29,54,10,"rotor")+wheel(51,43,10,"gear")+wheel(72,56,10,"rotor")+'<path class="filament" d="M97 50H78Q64 68 55 51L50 36Q43 34 35 52L27 62Q19 63 10 52H3"/>'+bolts([[19,29],[81,29],[19,76],[81,76]]);
const dryerWinder = rail+'<path class="shell" d="M13 28h47v46H13z"/><path class="liner" d="M19 34h35v33H19z"/><path class="stream" d="M26 65v-23m10 23v-23m10 23v-23"/><path class="line" d="M11 36h51m-51 32h51"/>'+wheel(76,53,14,"rotor")+'<path class="filament" d="M98 49H76Q64 61 55 50H7"/>'+bolts([[16,31],[57,31],[16,71],[57,71]]);
const pulpPipes = [
 {d:"M104 91V171",kind:"feed",stage:0},{d:"M155 91V171",kind:"feed",stage:0},
 {d:"M167 205H245",kind:"main",stage:0},{d:"M340 205H406",kind:"main",stage:0},
 {d:"M482 210H517V205H578",kind:"main",stage:0},{d:"M627 205H710",kind:"main",stage:0},
 {d:"M790 205H866",kind:"main",stage:1},
 {d:"M891 100V166",kind:"feed",stage:1},{d:"M935 100V166",kind:"feed",stage:1},{d:"M978 100V166",kind:"feed",stage:1},
 {d:"M1004 205H1111",kind:"main",stage:2},
 {d:"M1190 205H1300Q1318 205 1318 225V291",kind:"main",stage:2},
 {d:"M1318 358V462",kind:"main",stage:2},
 {d:"M1318 538V601H1179V381H1091",kind:"main",stage:2},
 {d:"M1042 423V468",kind:"main",stage:2},
 {d:"M1007 505H926V499H867",kind:"main",stage:3},
 {d:"M913 610V538H861",kind:"feed",stage:3},
 {d:"M708 518H627",kind:"main",stage:4},
 {d:"M530 520H491V488H465",kind:"main",stage:4},
 {d:"M363 488H332V517H300",kind:"main",stage:4},
 {d:"M196 518H102",kind:"main",stage:4}
];
diagrams.viscose = {
 label:"Вискоза талшығы", subtitle:"Целлюлозаны ерітіп, талшық күйінде қайта бөлу",
 view:[1400,660],
 formula:"Cell–ONa + CS₂ → Cell–OCS₂Na",
 stages:[
  {name:"Сілтімен өңдеу",text:"Целлюлоза NaOH ерітіндісінде ісінеді. Артық сілті сығылады, масса ұсақталады, ауада жетілдіріледі және салқындатылады.",param:"18% NaOH, шамамен 50 °C",focus:[35,54,784,272]},
  {name:"Ксантогендеу",text:"Салқындатылған сілтілік целлюлоза жабық аппаратта CS₂-мен әрекеттеседі. Сұйылтылған сілтіде еритін ксантогенат түзіледі.",param:"25–30 °C",focus:[685,49,402,253]},
  {name:"Еріту және сүзу",text:"Ксантогенатты сілтіде ерітіп араластырады. Ерітінді сүзгіден өтіп жетіледі, кейін вакууммен ауа көпіршіктерінен тазартылады.",param:"Вакуумдық деаэрация",focus:[968,122,419,506]},
  {name:"Иіру ваннасы",text:"Ерітінді фильераның ұсақ тесіктерінен қышқыл ваннаға өтеді. Ксантогенат ыдырап, целлюлоза жіпше күйінде қайта түзіледі.",param:"30–60 °C, H₂SO₄, Na₂SO₄, ZnSO₄",focus:[636,353,472,296]},
  {name:"Созу және жуу",text:"Жіпшелерді біліктер созады. Талшықты жуады, күкіртті қалдықтардан тазартады, кептіріп орайды.",param:"Дайын вискоза талшығы",focus:[18,425,648,185]}
 ],
 pipes:pulpPipes,
 units:[
  {x:77,y:153,w:108,h:104,stage:0,kind:"mixer",art:cellulosePrep,label:"Сілтіге салу"},
  {x:238,y:153,w:109,h:104,stage:0,kind:"roll",art:squeezePress,label:"Сығу"},
  {x:395,y:153,w:100,h:104,stage:0,kind:"cutter",label:"Ұсақтау"},
  {x:551,y:153,w:99,h:104,stage:0,kind:"tank",art:agingBin,label:"Алғашқы жетілу"},
  {x:699,y:153,w:101,h:104,stage:0,kind:"exchanger",label:"Салқындату"},
  {x:844,y:153,w:181,h:104,stage:1,kind:"reactor",art:xanthator,label:"Ксантогендеу"},
  {x:1090,y:153,w:121,h:104,stage:2,kind:"mixer",label:"Араластыру"},
  {x:1265,y:288,w:106,h:74,stage:2,kind:"filter",art:viscoseFilter,label:"Сүзу",labelX:1244,labelY:322,labelAlign:"end"},
  {x:1266,y:452,w:104,h:103,stage:2,kind:"tank",label:"Жетілу",labelX:1260,labelY:571,labelAlign:"end"},
  {x:989,y:360,w:105,h:72,stage:2,kind:"separator",art:vacuum,label:"Деаэрация",labelY:350},
  {x:990,y:459,w:102,h:92,stage:2,kind:"tank",label:"Иіру ерітіндісі"},
  {x:691,y:466,w:190,h:103,stage:3,kind:"vat",art:spinningBath,label:"Фильера және ванна"},
  {x:527,y:466,w:103,h:103,stage:4,kind:"roll",art:drawStand,label:"Созу"},
  {x:355,y:466,w:117,h:103,stage:4,kind:"vat",label:"Жуу, өңдеу"},
  {x:188,y:466,w:114,h:103,stage:4,kind:"winder",art:dryerWinder,label:"Кептіру, орау"},
  {x:25,y:466,w:92,h:103,stage:4,kind:"package",label:"Вискоза талшығы",labelX:89}
 ],
 labels:[
  {x:101,y:72,text:"Целлюлоза",align:"end",stage:0},
  {x:155,y:72,text:"NaOH",align:"start",stage:0},
  {x:891,y:85,text:"Сілті",align:"middle",stage:1},
  {x:935,y:85,text:"Су",align:"middle",stage:1},
  {x:978,y:85,text:"CS₂",align:"middle",stage:1},
  {x:913,y:633,text:"Қышқыл ванна",align:"middle",stage:3}
 ]
};
