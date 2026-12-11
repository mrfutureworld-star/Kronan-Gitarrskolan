const chords = {
  Em:{full:"E-moll",desc:"Ett av de enklaste ackorden att börja med.",fingers:[0,2,2,0,0,0],tip:"Långfinger på A-strängens andra band och ringfinger på D-strängens andra band. Spela alla strängar."},
  G:{full:"G-dur",desc:"Ett vanligt och användbart durackord.",fingers:[3,2,0,0,0,3],tip:"En vanlig nybörjarvariant: långfinger på tjocka E-strängens tredje band, pekfinger på A-strängens andra band och lillfinger på tunna E-strängens tredje band."},
  C:{full:"C-dur",desc:"Ett av de viktigaste öppna ackorden.",fingers:[0,3,2,0,1,0],tip:"Ringfinger på A-strängens tredje band, långfinger på D-strängens andra band och pekfinger på B-strängens första band. Undvik tjocka E-strängen."},
  D:{full:"D-dur",desc:"Ljust ackord som ofta följer efter G och A.",fingers:[-1,-1,0,2,3,2],tip:"Spela från D-strängen och nedåt. Forma en liten triangel med fingrarna."},
  A:{full:"A-dur",desc:"Ett centralt ackord i rock, pop och visor.",fingers:[-1,0,2,2,2,0],tip:"Tre fingrar bredvid varandra på andra bandet. Spela från A-strängen."},
  Am:{full:"A-moll",desc:"Ett lätt mollackord med mörkare klang.",fingers:[-1,0,2,2,1,0],tip:"Liknar E-dur-formen fast flyttad en sträng nedåt. Spela från A-strängen."},
  E:{full:"E-dur",desc:"Ett grundackord som passar i mängder av låtar.",fingers:[0,2,2,1,0,0],tip:"Spela alla sex strängar. Kontrollera att varje ton klingar tydligt."},
  Dm:{full:"D-moll",desc:"Ett uttrycksfullt mollackord.",fingers:[-1,-1,0,2,3,1],tip:"Spela från D-strängen. Pekfingret ligger på tunna E-strängens första band."},
  A5:{full:"A5 powerackord",desc:"Ett enkelt powerackord – perfekt för rock och metal.",fingers:[-1,0,2,2,-1,-1],tip:"Spela bara de två eller tre markerade strängarna. Dämpa strängarna du inte använder."}
};
function drawChord(key){
 const c=chords[key]; document.getElementById('chordName').textContent=key+' – '+c.full;
 document.getElementById('chordDesc').textContent=c.desc; document.getElementById('chordTip').textContent=c.tip;
 const W=160, left=25, top=28, dx=22, dy=29;
 let s=`<svg viewBox="0 0 160 190" role="img" aria-label="Ackorddiagram ${key}">`;
 for(let i=0;i<6;i++) s+=`<line x1="${left+i*dx}" y1="${top}" x2="${left+i*dx}" y2="${top+4*dy}" stroke="#bfc1c9" stroke-width="1.5"/>`;
 for(let j=0;j<5;j++) s+=`<line x1="${left}" y1="${top+j*dy}" x2="${left+5*dx}" y2="${top+j*dy}" stroke="${j===0?'#f3a43b':'#bfc1c9'}" stroke-width="${j===0?4:1.5}"/>`;
 c.fingers.forEach((v,i)=>{let x=left+i*dx;if(v===-1)s+=`<text x="${x}" y="17" fill="#ff9d8b" text-anchor="middle" font-size="13">×</text>`;else if(v===0)s+=`<circle cx="${x}" cy="14" r="4" fill="none" stroke="#f3a43b" stroke-width="1.5"/>`;else s+=`<circle cx="${x}" cy="${top+(v-.5)*dy}" r="7" fill="#f3a43b"/><text x="${x}" y="${top+(v-.5)*dy+3}" fill="#17191f" text-anchor="middle" font-size="8" font-weight="bold">${v}</text>`});
 s+='</svg>'; document.getElementById('chordDiagram').innerHTML=s;
}
const picker=document.getElementById('chordPicker');
Object.keys(chords).forEach((key,i)=>{let b=document.createElement('button');b.className='chord-choice'+(i===0?' active':'');b.innerHTML=`${key}<small>${chords[key].full}</small>`;b.onclick=()=>{document.querySelectorAll('.chord-choice').forEach(x=>x.classList.remove('active'));b.classList.add('active');drawChord(key)};picker.appendChild(b)});
drawChord('Em');

const lessons=[
["Gitarrens delar och strängar","Lär dig känna igen kropp, hals, greppbräda, band, stall och stämskruvar. Memorera strängarna E–A–D–G–B–E från tjockast till tunnast.","Hitta varje sträng och säg tonnamnet högt. Stäm gitarren innan du börjar."],
["Så får du rena toner","Sätt fingertoppen nära bandet utan att ligga på själva metallbandet. Tryck bara så hårt som behövs och plocka strängen separat.","Spela varje sträng på första, andra och tredje bandet. Lyssna efter skrap och rassel."],
["Dina första ackord: Em, G, C och D","Öva ett ackord i taget. Bygg upp formen långsamt och kontrollera att alla avsedda strängar klingar.","Byt Em–G–C–D. Stanna mellan ackorden om det behövs. Kvalitet före hastighet."],
["Byt ackord utan paus","Förbered fingrarna för nästa ackord innan du slår an strängarna. Hitta gemensamma fingerrörelser.","Sätt en timer på två minuter och byt mellan G och D i lugnt tempo."],
["Rytm och komp","Räkna jämnt: 1–2–3–4. Börja med ett nedslag per slag och lägg till uppslag när det känns stabilt.","Spela fyra nedslag per ackord. Prova sedan ned–ned–upp–upp–ned–upp."],
["Powerackord för rock och metal","Powerackord består ofta av grundton och kvint. De är flyttbara former och fungerar bra med distorsion.","Prova A5: A-strängens öppna ton och D-strängens andra band. Dämpa övriga strängar."],
["Tabulatur – läs gitarrens karta","Tabulaturens sex linjer motsvarar strängarna. En siffra visar vilket band du ska trycka på. 0 betyder lös sträng.","Läs: e|--0--1--3--|. Spela den tunna E-strängen lös, första bandet och tredje bandet."],
["Palm muting och tajming","Vila kanten av plockhanden lätt nära stallet för ett kortare, dovare ljud. Justera tills tonen fortfarande hörs.","Växla mellan öppna powerackord och dämpade toner i långsamt tempo."]
];
const lessonList=document.getElementById('lessonList');
lessons.forEach((l,i)=>{let d=document.createElement('details');d.className='lesson';d.innerHTML=`<summary><span>LEKTION ${String(i+1).padStart(2,'0')}</span>${l[0]}</summary><div class="lesson-content"><p>${l[1]}</p><strong>Övning:</strong> ${l[2]}</div>`;lessonList.appendChild(d)});

const songs=[
 {title:"Amazing Grace",artist:"Traditionell",genre:"Folk",level:"Nybörjare",chords:"G · C · D",kind:"Traditionell sång",note:"Traditionell melodi. En enkel ackordversion kan övas med G, C och D."},
 {title:"When the Saints Go Marching In",artist:"Traditionell",genre:"Folk",level:"Nybörjare",chords:"C · F · G",kind:"Traditionell sång",note:"Bra för att öva jämna ackordbyten och enkel blueskänsla."},
 {title:"Scarborough Fair",artist:"Traditionell",genre:"Folk",level:"Medel",chords:"Am · G · C",kind:"Traditionell sång",note:"Öva lugnt fingerspel och jämn puls."},
 {title:"Greensleeves",artist:"Traditionell",genre:"Folk",level:"Medel",chords:"Am · G · E",kind:"Traditionell melodi",note:"Passar för att träna melodispel och arpeggion."},
 {title:"12-bar blues i A",artist:"Gitarrskolan",genre:"Blues",level:"Nybörjare",chords:"A7 · D7 · E7",kind:"Egen övningslåt",note:"Spela fyra takter A7, två D7, två A7, en E7, en D7 och två A7."},
 {title:"Första rockriffet",artist:"Gitarrskolan",genre:"Rock",level:"Nybörjare",chords:"E5 · G5 · A5",kind:"Eget riff",note:"Spela powerackorden med jämna nedslag. Börja utan distorsion."},
 {title:"Mörkare riff",artist:"Gitarrskolan",genre:"Metal",level:"Nybörjare",chords:"E5 · D5 · C5",kind:"Eget riff",note:"Dämpa med handflatan och håll rytmen stadig. Börja långsamt."},
 {title:"Popkomp",artist:"Gitarrskolan",genre:"Pop",level:"Nybörjare",chords:"G · D · Em · C",kind:"Egen övningslåt",note:"Spela ett ackord per takt. Prova sedan ett enkelt ned–ned–upp–upp–ned–upp-komp."},
 {title:"Lugn visa",artist:"Gitarrskolan",genre:"Visa",level:"Nybörjare",chords:"C · Am · F · G",kind:"Egen övningslåt",note:"Spela långsamt med ett mjukt nedslag eller enkelt fingerspel."},
 {title:"Countryvända",artist:"Gitarrskolan",genre:"Country",level:"Nybörjare",chords:"G · C · D7",kind:"Egen övningsövning",note:"Växla basnot och ackordslag för ett enkelt countrykomp."}
];
const songGrid=document.getElementById('songGrid');
function renderSongs(){
 const q=document.getElementById('songSearch').value.toLowerCase(),g=document.getElementById('genreFilter').value,l=document.getElementById('levelFilter').value;
 const found=songs.filter(s=>(!q||[s.title,s.artist,s.genre,s.chords].join(' ').toLowerCase().includes(q))&&(!g||s.genre===g)&&(!l||s.level===l));
 document.getElementById('songCount').textContent=`Visar ${found.length} av ${songs.length} låtar och övningar i startbiblioteket.`;
 songGrid.innerHTML='';
 found.forEach(s=>{let a=document.createElement('article');a.className='song';a.innerHTML=`<h3>${s.title}</h3><div class="meta">${s.artist} · ${s.genre}</div><span class="tag">${s.level}</span><span class="tag">${s.kind}</span><p class="chords">${s.chords}</p><p>${s.note}</p>`;songGrid.appendChild(a)});
 if(!found.length)songGrid.innerHTML='<p>Inga träffar. Prova ett annat sökord eller filter.</p>';
}
['songSearch','genreFilter','levelFilter'].forEach(id=>document.getElementById(id).addEventListener(id==='songSearch'?'input':'change',renderSongs));renderSongs();

document.getElementById('menuButton').onclick=()=>document.getElementById('nav').classList.toggle('open');
document.querySelectorAll('#nav a').forEach(a=>a.onclick=()=>document.getElementById('nav').classList.remove('open'));

let timer=null,beat=0,lastTap=0,taps=[];
const slider=document.getElementById('tempoSlider'),bpm=document.getElementById('bpm'),toggle=document.getElementById('metroToggle'),status=document.getElementById('metroStatus');
function setTempo(v){slider.value=v;bpm.textContent=v;if(timer){stopMetro();startMetro()}}
slider.oninput=()=>setTempo(slider.value);
function clickBeat(){const audio=new (window.AudioContext||window.webkitAudioContext)();const osc=audio.createOscillator(),gain=audio.createGain();osc.frequency.value=beat===0?1000:700;gain.gain.setValueAtTime(.18,audio.currentTime);gain.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.06);osc.connect(gain);gain.connect(audio.destination);osc.start();osc.stop(audio.currentTime+.07);beat=(beat+1)%4}
function startMetro(){if(timer)return;beat=0;clickBeat();timer=setInterval(clickBeat,60000/Number(slider.value));toggle.textContent='Stoppa metronom';status.textContent='Metronomen är igång – följ pulsen.'}
function stopMetro(){clearInterval(timer);timer=null;toggle.textContent='Starta metronom';status.textContent='Metronomen är pausad.'}
toggle.onclick=()=>timer?stopMetro():startMetro();
document.getElementById('tapButton').onclick=()=>{let now=Date.now();if(lastTap){let gap=now-lastTap;if(gap>250&&gap<2000){taps.push(60000/gap);if(taps.length>4)taps.shift();setTempo(Math.round(taps.reduce((a,b)=>a+b,0)/taps.length));status.textContent='Tempo uppskattat från dina knackningar.'}}lastTap=now};
