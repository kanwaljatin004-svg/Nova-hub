const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
let toastTimer;
function toast(message){const t=$('#toast');t.textContent=message;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2200)}
$('#year').textContent=new Date().getFullYear();
$('#menuBtn').addEventListener('click',()=>$('#mainNav').classList.toggle('open'));
$$('.nav a').forEach(a=>a.addEventListener('click',()=>$('#mainNav').classList.remove('open')));
$('#themeToggle').addEventListener('click',()=>{document.body.classList.toggle('light');toast(document.body.classList.contains('light')?'Light mode':'Dark mode')});

const challenges=['Design a logo for a brand that does not exist.','Write a six-word story with a surprising ending.','Take a photo of something ordinary from a new angle.','Invent a new sport and explain one rule.','Create a playlist title for your current mood.','Draw a tiny map of an imaginary island.','Describe your dream app in one sentence.','Make a meme about a normal everyday moment.'];
$('#challengeBtn').addEventListener('click',()=>$('#challengeText').textContent=challenges[Math.floor(Math.random()*challenges.length)]);

const canvas=$('#imageCanvas'),ctx=canvas.getContext('2d');let currentImage=null;
function blankCanvas(){ctx.fillStyle='#090d1b';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#66708f';ctx.font='16px sans-serif';ctx.textAlign='center';ctx.fillText('Your image preview appears here',canvas.width/2,canvas.height/2)}
blankCanvas();
$('#imageUpload').addEventListener('change',e=>{const file=e.target.files[0];if(!file)return;if(!file.type.startsWith('image/'))return toast('Please choose an image file.');const url=URL.createObjectURL(file);const img=new Image();img.onload=()=>{currentImage=img;drawImage();URL.revokeObjectURL(url)};img.src=url});
function drawImage(){if(!currentImage)return;const scale=Math.min(canvas.width/currentImage.width,canvas.height/currentImage.height);const w=currentImage.width*scale,h=currentImage.height*scale;ctx.clearRect(0,0,canvas.width,canvas.height);ctx.save();ctx.filter=$('#imageFilter').value;ctx.drawImage(currentImage,(canvas.width-w)/2,(canvas.height-h)/2,w,h);ctx.restore()}
$('#imageFilter').addEventListener('change',drawImage);
$('#downloadImage').addEventListener('click',()=>{if(!currentImage)return toast('Choose an image first.');const a=document.createElement('a');a.download='nova-edited-image.png';a.href=canvas.toDataURL('image/png');a.click()});

const captionTemplates={
Cool:['{topic}, no extra explanation needed. ✦','A little moment, a whole mood: {topic}.','Keeping it simple. Keeping it {topic}.'],
Funny:['Came for the {topic}, stayed because I forgot why. 😂','Current status: professionally enjoying {topic}.','If {topic} had a fan club, I would be the admin.'],
Motivational:['Small steps, big energy. Today is about {topic}.','Keep showing up. Let {topic} be the reminder.','Progress starts when you give {topic} a chance.'],
Aesthetic:['Somewhere between a thought and a dream — {topic}.','Soft moments, loud memories. {topic}.','A frame full of feeling: {topic}.']};
$('#captionBtn').addEventListener('click',()=>{const topic=$('#captionTopic').value.trim()||'this moment';const mood=$('#captionMood').value;const arr=captionTemplates[mood];$('#captionOutput').textContent=arr[Math.floor(Math.random()*arr.length)].replaceAll('{topic}',topic)});
$$('[data-copy-target]').forEach(b=>b.addEventListener('click',async()=>{const txt=$('#'+b.dataset.copyTarget).textContent;if(!txt||txt==='Your caption will appear here.')return toast('Generate a caption first.');try{await navigator.clipboard.writeText(txt);toast('Copied to clipboard')}catch{toast('Copy is not available in this browser.')}}));

let memorySeq='',memoryLevel=0;
$('#memoryStart').addEventListener('click',()=>{memoryLevel=1;memorySeq=String(Math.floor(Math.random()*9)+1);$('#memoryPlay').classList.add('active');$('#memoryDigits').textContent=memorySeq;$('#memoryStatus').textContent='Memorise the number, then type it below.';$('#memoryAnswer').value='';$('#memoryAnswer').focus()});
$('#memoryCheck').addEventListener('click',()=>{const v=$('#memoryAnswer').value.trim();if(!memorySeq)return;if(v===memorySeq){memoryLevel++;memorySeq+=String(Math.floor(Math.random()*9)+1);$('#memoryDigits').textContent=memorySeq;$('#memoryStatus').textContent='Correct! Remember the longer sequence.';$('#memoryAnswer').value=''}else{$('#memoryStatus').textContent=`Not quite — you reached level ${memoryLevel}. Press Start to try again.`;$('#memoryDigits').textContent='';memorySeq=''}});
let reactionTimeout=null,reactionStart=0,reactionState='idle';
$('#reactionStart').addEventListener('click',()=>{clearTimeout(reactionTimeout);reactionState='waiting';const pad=$('#reactionPad');pad.className='reaction-pad active waiting';pad.textContent='Wait for green...';$('#reactionResult').textContent='';reactionTimeout=setTimeout(()=>{reactionState='ready';reactionStart=performance.now();pad.className='reaction-pad active ready';pad.textContent='TAP NOW!'},1200+Math.random()*2600)});
$('#reactionPad').addEventListener('click',()=>{if(reactionState==='waiting'){clearTimeout(reactionTimeout);reactionState='idle';$('#reactionPad').className='reaction-pad active';$('#reactionPad').textContent='Too soon — try again.';$('#reactionResult').textContent='Wait until the pad turns green.'}else if(reactionState==='ready'){const ms=Math.round(performance.now()-reactionStart);reactionState='idle';$('#reactionPad').className='reaction-pad active';$('#reactionPad').textContent='Done!';$('#reactionResult').textContent=`Your reaction time: ${ms} ms`}});

const quiz=[{q:'Which planet is known as the Red Planet?',o:['Venus','Mars','Jupiter'],a:1},{q:'How many sides does a hexagon have?',o:['Five','Six','Eight'],a:1},{q:'Which is the largest ocean?',o:['Atlantic','Indian','Pacific'],a:2},{q:'What do bees collect from flowers?',o:['Nectar','Sand','Dew'],a:0},{q:'Which gas do plants absorb?',o:['Oxygen','Carbon dioxide','Helium'],a:1}];let qi=0,qscore=0;
function showQuiz(){const q=quiz[qi];$('#quizQuestion').textContent=q.q;$('#quizOptions').innerHTML='';q.o.forEach((v,i)=>{const b=document.createElement('button');b.textContent=v;b.addEventListener('click',()=>{if(i===q.a)qscore++;qi++;if(qi>=quiz.length){$('#quizQuestion').textContent=`Round complete — ${qscore}/${quiz.length} correct!`;$('#quizOptions').innerHTML='';$('#quizScore').textContent='Press Start quiz to play again.'}else showQuiz()});$('#quizOptions').appendChild(b)})}
$('#quizStart').addEventListener('click',()=>{qi=0;qscore=0;$('#quizPlay').classList.add('active');$('#quizScore').textContent='';showQuiz()});

const wyr=['Explore the deepest ocean or travel to the Moon?','Have a pause button for time or a rewind button for mistakes?','Be able to speak every language or play every instrument?','Live in a treehouse or on a houseboat?','Visit the past for one day or the future for one day?'];
const stories=['A message arrives from a city that does not exist...','You find a key labelled “Tomorrow” under your desk...','Every photo in the gallery shows the same unknown person...','A tiny door appears in the wall after midnight...','Your reflection waves before you do...'];
const facts=['Octopuses have three hearts.','A day on Venus is longer than its year.','Honey never spoils when stored properly.','Wombat droppings are cube-shaped.','Sharks existed before trees.'];
function rotateText(id,arr){$(id).textContent=arr[Math.floor(Math.random()*arr.length)]}
$('#wyrBtn').addEventListener('click',()=>rotateText('#wyrQuestion',wyr));
$('#storyBtn').addEventListener('click',()=>rotateText('#storyPrompt',stories));
$('#factBtn').addEventListener('click',()=>rotateText('#factText',facts));

let audioCtx=null,osc=null;
$('#toneRange').addEventListener('input',e=>$('#freqValue').textContent=e.target.value+' Hz');
$('#toneStart').addEventListener('click',()=>{try{audioCtx=audioCtx||new(window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')audioCtx.resume();if(osc)osc.stop();osc=audioCtx.createOscillator();const gain=audioCtx.createGain();gain.gain.value=.045;osc.frequency.value=Number($('#toneRange').value);osc.type='sine';osc.connect(gain);gain.connect(audioCtx.destination);osc.start();toast('Tone playing')}catch{toast('Audio is not supported in this browser.')}});
$('#toneStop').addEventListener('click',()=>{if(osc){try{osc.stop()}catch{}osc=null}toast('Tone stopped')});

$('#wordInput').addEventListener('input',e=>{const s=e.target.value.trim();$('#wordCount').textContent=(s?s.split(/\s+/).length:0)+' words';$('#charCount').textContent=e.target.value.length+' characters'});
$('#qrBtn').addEventListener('click',()=>{const value=$('#qrText').value.trim();if(!value)return toast('Enter text or a URL first.');const img=document.createElement('img');img.alt='Generated QR code';img.src='https://api.qrserver.com/v1/create-qr-code/?size=160x160&data='+encodeURIComponent(value);img.onerror=()=>{$('#qrArea').textContent='Could not load QR service. Check your connection.'};$('#qrArea').replaceChildren(img)});
let calc='0';function renderCalc(){$('#calcDisplay').value=calc}
$('#calcKeys').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const v=b.textContent;if(v==='C'){calc='0'}else if('0123456789.'.includes(v)&&v.length===1){calc=calc==='0'?v:calc+v}else{const map={'÷':'/','×':'*','−':'-','+':'+'};if(map[v])calc+=map[v]}renderCalc()});
$('#calcClear').addEventListener('click',()=>{calc='0';renderCalc()});
$('#calcEquals').addEventListener('click',()=>{try{if(!/^[0-9+\-*/.() ]+$/.test(calc))throw Error();const result=Function('"use strict";return ('+calc+')')();calc=Number.isFinite(result)?String(Number(result.toFixed(8))):'Error'}catch{calc='Error'}renderCalc()});
let timerRemaining=300,timerInterval=null;
function renderTimer(){$('#timerDisplay').textContent=String(Math.floor(timerRemaining/60)).padStart(2,'0')+':'+String(timerRemaining%60).padStart(2,'0')}
$('#timerStart').addEventListener('click',()=>{if(timerInterval){clearInterval(timerInterval);timerInterval=null;$('#timerStart').textContent='Resume';return}$('#timerStart').textContent='Pause';timerInterval=setInterval(()=>{timerRemaining--;renderTimer();if(timerRemaining<=0){clearInterval(timerInterval);timerInterval=null;$('#timerStart').textContent='Start';toast('Five-minute focus session complete!')}},1000)});
$('#timerReset').addEventListener('click',()=>{clearInterval(timerInterval);timerInterval=null;timerRemaining=300;renderTimer();$('#timerStart').textContent='Start'});

const discoveries=[['Why do we see stars twinkle?',"Earth's moving atmosphere bends starlight, making stars appear to shimmer. Planets usually twinkle less because they look like tiny discs rather than points of light."],['How do fingerprints form?','The tiny ridges on your fingertips develop before birth and are influenced by both genes and the environment.'],['Why is the sky blue?','Air molecules scatter shorter blue wavelengths of sunlight more strongly than longer red wavelengths.'],['Can plants communicate?','Plants can send chemical signals through the air and through underground networks involving fungi.'],['Why does the Moon look bigger near the horizon?','It is a visual illusion: the Moon is not actually larger near the horizon.']];
$('#discoverBtn').addEventListener('click',()=>{const d=discoveries[Math.floor(Math.random()*discoveries.length)];$('#discoverTitle').textContent=d[0];$('#discoverBody').textContent=d[1]});
