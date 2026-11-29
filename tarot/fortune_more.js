// 설이네 점집 — 더하기 묶음: 연애 성향 테스트 · 전생 타로 · 이름 궁합 · 수호동물 · 설이와 대화 · 오늘의 질문
// · 업적 배지 · 설이 소품(옷장) · 설이 성장 · 결과 영상(스토리용) · 친구 초대 궁합
(function(){
const pad=n=>String(n).padStart(2,'0');
const kday=()=>new Date(Date.now()+9*36e5).toISOString().slice(0,10);

// ── 전생 타로: 첫 카드로 전생의 신분·직업
const PAST_MAJ=['떠돌이 이야기꾼','궁중 마술사','깊은 산 절의 여승','왕실의 안주인','변방을 지킨 장군','서원의 큰 스승','이름난 중매쟁이','천리마를 모는 파발꾼','맹수를 길들인 조련사','등불 든 은둔 선비','장터의 점쟁이','고을 원님','물속을 지킨 해녀','저승길을 안내한 사공','약초를 달이던 의녀','밤길의 노름꾼 대장','성을 쌓던 석공','별을 보던 관상감 관리','달빛 아래 시인','해 뜨는 마을 촌장','종을 치던 산사지기','세상을 떠돈 보부상'];
const PAST_SUIT={w:['대장장이','불꽃놀이 장인','무관','사냥꾼'],c:['가야금 연주자','주막 주인','시를 짓던 기생','강가 뱃사공'],s:['검객','암행어사','글 쓰는 사관','변호하던 송사꾼'],p:['비단 상인','인삼 농부','금은방 장인','곳간지기']};
function pastJob(c){if(c.arc==='major')return PAST_MAJ[c.num]||'떠돌이 나그네';const a=PAST_SUIT[c.suit.id]||['나그네'];return a[(c.num-1)%a.length]}
const PAST_LEAD={
 '전생의 나':(c,rev,core)=>`킁킁… 아주 먼 옛날, 당신은 「${pastJob(c)}」이었어요. ${core}${rev?' 그 삶에 아쉬움이 조금 남아 있어요.':' 그때의 재주가 지금도 손끝에 남아 있어요.'}`,
 '전생의 인연':(c,rev,core)=>`전생에 당신 곁에 있던 인연이에요. ${core} ${rev?'그때 못다 한 말이 이번 생으로 이어졌어요.':'이번 생에도 비슷한 눈빛의 사람을 알아볼 거예요.'}`,
 '이번 생의 숙제':(c,rev,core)=>`전생에서 넘겨받은 이번 생의 숙제예요. ${core} ${c.advice||''}`};

// ── 연애 성향 테스트(8유형)
const LT=[{k:'gold',e:'🦮',n:'골든 리트리버형',s:'다정하고 헌신적인 사랑꾼',d:'좋아하면 숨기지 못하고 다 퍼 주는 타입이에요. 상대의 작은 기분 변화도 먼저 알아채요.',g:'따뜻함과 꾸준함. 곁에 있으면 마음이 놓여요.',w:'내 마음을 뒤로 미루다 지칠 수 있어요. 서운한 건 그때그때 말해요.',b:'shiba'},
 {k:'shiba',e:'🐕',n:'시바견형',s:'겉은 쿨, 속은 뜨거운 츤데레',d:'관심 없는 척하지만 사실 다 기억하고 있어요. 한번 마음을 열면 깊고 오래가요.',g:'자기만의 기준이 분명하고 믿음직해요.',w:'표현을 너무 아끼면 상대가 오해해요. 하루 한 번은 솔직하게.',b:'gold'},
 {k:'border',e:'🐕‍🦺',n:'보더콜리형',s:'계획하고 이끄는 열정파',d:'데이트 코스도 미래 계획도 머릿속에 다 있어요. 함께 성장하는 연애를 좋아해요.',g:'추진력과 책임감. 약속은 꼭 지켜요.',w:'상대의 속도도 존중해 주세요. 쉬어 가는 날도 연애예요.',b:'bichon'},
 {k:'malti',e:'🐩',n:'말티즈형',s:'애교 많은 표현왕',d:'사랑한다는 말을 아끼지 않아요. 연락과 스킨십으로 마음을 확인하고 싶어 해요.',g:'솔직하고 사랑스러워서 관계에 온기가 돌아요.',w:'답장이 늦을 때 혼자 불안해하지 말아요. 내 시간도 소중히.',b:'corgi'},
 {k:'jindo',e:'🐺',n:'진돗개형',s:'한 사람만 보는 일편단심',d:'쉽게 마음을 주지 않지만, 정한 사람에겐 끝까지 의리를 지켜요.',g:'깊은 신뢰와 변치 않는 마음.',w:'상처를 혼자 삭이면 안 돼요. 믿는 만큼 기대도 해 보세요.',b:'malti'},
 {k:'bichon',e:'☁️',n:'비숑형',s:'자유로운 분위기 메이커',d:'함께 있으면 늘 웃음이 나요. 구속보다 서로의 자유를 존중하는 연애를 좋아해요.',g:'밝은 에너지와 유연함.',w:'가벼워 보일까 걱정된다면 진지한 대화 시간을 일부러 만들어요.',b:'border'},
 {k:'corgi',e:'🦊',n:'웰시코기형',s:'현실적이고 든든한 짝꿍',d:'말보다 행동으로 챙겨요. 맛집, 기념일, 생활 고민까지 척척 해결해요.',g:'생활력과 안정감. 오래 갈수록 진가가 보여요.',w:'가끔은 계산 없이 설레는 이벤트도 해 보세요.',b:'malti'},
 {k:'sigol',e:'🐶',n:'시고르자브종형',s:'편안하고 소탈한 동네 친구 같은 사랑',d:'설이랑 같은 유형! 꾸밈없이 있는 그대로를 좋아하고, 같이 있으면 마음이 편해지는 사람이에요.',g:'편안함과 넉넉한 마음.',w:'너무 편해서 설렘이 줄 수 있어요. 가끔 새로운 곳으로 산책 가요.',b:'jindo'}];
const LQ=[['좋아하는 사람이 생기면?',[['바로 티가 난다','gold malti'],['아무렇지 않은 척한다','shiba jindo'],['다가갈 계획부터 세운다','border corgi'],['일단 친구처럼 편하게','bichon sigol']]],
 ['연락 스타일은?',[['하루 종일 수다','malti gold'],['필요할 때만 짧게','shiba corgi'],['정해진 시간에 꼬박꼬박','border jindo'],['그때그때 기분 따라','bichon sigol']]],
 ['이상적인 데이트는?',[['집에서 영화와 배달 음식','sigol gold'],['새로 생긴 핫플 탐방','bichon malti'],['미리 짠 완벽한 코스','border'],['조용한 산책과 긴 대화','jindo shiba corgi']]],
 ['다툼이 생기면?',[['먼저 미안하다고 한다','gold malti'],['시간을 두고 생각한다','shiba jindo'],['문제를 정리해서 대화한다','border corgi'],['맛있는 거 먹고 푼다','bichon sigol']]],
 ['애인의 친구 모임에 초대되면?',[['신나서 간다','bichon malti'],['조금 어색해도 간다','gold sigol'],['미리 정보를 알아 둔다','border corgi'],['둘만 보는 게 좋다','jindo shiba']]],
 ['기념일엔?',[['손편지와 정성 선물','gold jindo'],['서프라이즈 이벤트','malti bichon'],['실용적인 선물','corgi border'],['맛있는 한 끼면 충분','sigol shiba']]],
 ['내가 끌리는 사람은?',[['다정한 사람','gold malti'],['자기 일 열심히 하는 사람','border corgi'],['유머 있는 사람','bichon sigol'],['진중한 사람','jindo shiba']]],
 ['연애할 때 제일 중요한 건?',[['신뢰','jindo corgi'],['설렘','malti bichon'],['편안함','sigol gold'],['함께 성장','border shiba']]],
 ['애인이 힘들어하면?',[['바로 달려간다','gold jindo'],['해결책을 찾아 준다','border corgi'],['웃게 해 준다','bichon malti'],['조용히 곁에 있어 준다','sigol shiba']]],
 ['헤어진 뒤 나는?',[['한동안 많이 운다','malti gold'],['아무렇지 않은 척, 사실 오래 간다','shiba jindo'],['일에 몰두한다','border corgi'],['친구들과 털어낸다','bichon sigol']]]];

// ── 이름 궁합(획수)
const CHO=[2,4,2,3,6,5,4,4,8,2,4,1,3,6,4,3,4,4,3],JUNG=[2,3,3,4,2,3,3,4,2,4,5,3,3,2,4,5,3,3,1,2,1],JONG=[0,2,4,4,2,5,5,3,5,7,9,9,7,9,9,8,4,4,6,2,4,1,3,4,3,4,4,3];
function strokes(ch){const c=ch.charCodeAt(0)-0xAC00;if(c<0||c>11171)return null;return CHO[Math.floor(c/588)]+JUNG[Math.floor(c%588/28)]+JONG[c%28]}
function nameScore(a,b){const A=[...a].map(strokes),B=[...b].map(strokes);const row=[];for(let i=0;i<Math.max(A.length,B.length);i++){if(A[i]!=null)row.push(A[i]);if(B[i]!=null)row.push(B[i])}
  const rows=[row.map(x=>x%10)];let r=rows[0];while(r.length>2){const n=[];for(let i=0;i<r.length-1;i++)n.push((r[i]+r[i+1])%10);rows.push(n);r=n}
  return {rows,score:r.length===2?r[0]*10+r[1]:r[0]*10}}

// ── 수호동물(태어난 달) · 수호색(날) · 탄생석(달)
const GUARD=[['🐅','백호','두려움 없이 앞으로 나아가게 지켜 줘요. 결정의 순간에 힘이 돼요.'],['🦢','학','흐트러진 마음을 가라앉히고 오래가는 복을 불러요.'],['🐢','거북','서두르지 않아도 결국 닿게 해 줘요. 건강한 기운과 꾸준함의 수호신.'],['🦌','사슴','다정한 인연을 이어 줘요. 사람 복이 따라와요.'],['🦅','봉황','귀한 기회를 알아보는 눈을 줘요. 큰일 앞에서 빛나요.'],['🦁','해태','억울한 일을 막고 옳은 길로 이끌어요. 시비를 가려 주는 수호신.'],['🐉','청룡','막힌 흐름을 뚫어 줘요. 새로운 시작에 기운을 보태요.'],['🐦','까치','반가운 소식을 물어 와요. 기다리던 연락이 잘 닿아요.'],['🦊','여우','눈치와 재치를 줘요. 사람 사이에서 길을 잘 찾아요.'],['🐻','곰','참고 기다린 만큼 돌려줘요. 끈기의 수호신.'],['🐇','달토끼','소원을 차곡차곡 빚어 줘요. 밤에 비는 소원이 잘 닿아요.'],['🐕','삽살개','나쁜 기운을 쫓고 집안을 지켜요. 설이의 먼 친척이에요, 멍!']];
const GCOL=[['다홍','#c8323a','열정과 용기'],['쪽빛','#2f4fa8','차분함과 지혜'],['연두','#7cbf4a','새 출발과 회복'],['금빛','#d4a43a','재물과 자신감'],['보라','#7b4fa8','직감과 영감'],['살구','#f2a47a','다정함과 인연'],['하양','#e9e6df','정화와 새로움']];
const STONE=['가넷','자수정','아쿠아마린','다이아몬드','에메랄드','진주','루비','페리도트','사파이어','오팔','토파즈','터키석'];

// ── 오늘의 질문(날마다 바뀜 · 한 장으로 예/반반/아니오)
const POLLQ=['오늘 기다리던 연락이 올까?','이번 주에 좋은 소식이 있을까?','지금 마음에 둔 사람도 나를 생각할까?','오늘 고백하면 잘 될까?','이번 달 돈 운이 좋아질까?','오늘 하는 일이 술술 풀릴까?','올해 안에 새 인연이 생길까?','지금 고민, 이번 주 안에 풀릴까?','오늘 먼저 연락해도 될까?','다이어트, 이번엔 성공할까?','이번 시험(면접) 잘 볼까?','오늘 운동 가면 좋은 일이 생길까?','이번 주말 약속이 즐거울까?','지금 회사(학교)에서 인정받을까?','오늘 산 복권이… 아니, 오늘 운이 좋을까?','헤어진 그 사람이 나를 그리워할까?','이번 달 안에 여행 갈 수 있을까?','오늘 새로운 걸 시작하면 잘 될까?','친구와의 오해가 풀릴까?','오늘 잠들기 전 좋은 일이 있을까?','짝사랑이 이루어질까?','이번 주 컨디션이 좋을까?','오늘 맛있는 걸 먹게 될까?','다음 달은 이번 달보다 나을까?','지금 하는 노력, 곧 보답받을까?','오늘 우연히 반가운 사람을 만날까?','이번 주 행운의 날이 있을까?','그 사람이 오늘 내 생각을 할까?','올겨울 좋은 일이 생길까?','내일은 오늘보다 좋을까?'];

// ── 업적 배지
const BADGE=[['first','🔰','첫 상담','타로를 처음 봤어요',s=>s.reads>=1],['r10','🃏','단골 손님','타로 10번',s=>s.reads>=10],['r30','🔮','타로 애호가','타로 30번(기록 기준)',s=>s.reads>=30],
 ['d10','📖','수집가','도감 10장',s=>s.dex>=10],['d39','📚','반쯤 왔어요','도감 39장',s=>s.dex>=39],['d78','🏆','도감 완성','78장 모두',s=>s.dex>=78],
 ['lv3','💕','설이 친구','친밀도 Lv.3',s=>s.lv>=3],['lv5','💞','설이 베프','친밀도 Lv.5',s=>s.lv>=5],['lv10','💖','설이의 가족','친밀도 Lv.10',s=>s.lv>=10],
 ['st7','📅','일주일 출석','7일 연속',s=>s.streak>=7],['st30','🗓️','한 달 출석','30일 연속',s=>s.streak>=30],
 ['owl','🦉','새벽 손님','새벽 2~4시에 상담',s=>s.owl],['all','🏮','점집 완주','점집 메뉴 전부 써 보기',s=>s.svc>=10],
 ['ev','🎉','축제 손님','기념일 특집 참여',s=>s.ev>=1],['adv','🎁','어드벤트 완주','12월 상자 25개',s=>s.adv>=25],
 ['test','🐾','나를 알아요','연애 성향 테스트',s=>s.used.lovetest],['chat','💬','속마음 친구','설이와 대화',s=>s.used.chat],['poll','❓','오늘의 질문','오늘의 질문 7번',s=>(s.polls||0)>=7],
 ['acc','🎩','멋쟁이 설이','설이 소품 사 주기',s=>s.acc>=1],['inv','💌','중매쟁이','궁합 초대장 보내기',s=>s.used.invite]];

// ── 설이 소품
const ACC=[['flower','🌸','꽃핀',2],['ribbon','🎀','리본',3],['santa','🎅','산타 모자',5],['gat','🎩','선비 갓',6],['crown','👑','왕관',10]];
// ── 성장(친밀도 칭호·대사)
const TITLE=['처음 온 손님','눈에 익은 손님','반가운 손님','단골 손님','설이 친구','설이 단짝','설이 베프','설이의 보호자','설이의 가족','설이의 영혼의 짝'];
const LV_MORE=['같이 있으면 시간이 순식간에 가요. 오늘 얘기 더 해 줘요!','설이 비밀 하나 알려 줄게요. 사실 카드보다 당신이 더 좋아요.','당신이 웃으면 설이 꼬리가 프로펠러가 돼요.','어디서든 당신 편이에요. 이건 카드가 아니라 설이 마음이에요.','우리 이제 가족이에요. 오래오래 같이 있어요, 멍!'];

function init(A){const {$,esc,say,toast,G,saveG,show,loadImg,drawBust,SEOL_BUST,saveBlob,wrapText,DECK}=A;const act=n=>{try{A.act(n)}catch(e){}};
 G.used=G.used||{};G.badges=G.badges||{};G.accOwn=G.accOwn||{};G.polls=G.polls||{};
 const use=k=>{if(!G.used[k]){G.used[k]=1;saveG()}};
 const back=`<button class="line back" data-hub>← 점집 메뉴</button>`;
 const open=html=>{['#hub','#setup','#result'].forEach(x=>show(x,false));show('#fortune',true);$('#fortIn').innerHTML=back+html;$('#fortune').scrollTop=0};
 const base=String(A.AI_URL||'').replace(/\/reading$/,'');

 // ── 결과 영상(스토리용 9:16 · 6초)
 async function clip(imgBlob,name){const im=await loadImg(URL.createObjectURL(imgBlob));if(!im||!window.MediaRecorder){toast('이 기기에선 영상 저장이 안 돼요. 그림으로 저장해 주세요');return}
  const W=720,H=1280,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
  const types=['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm'],type=types.find(t=>{try{return MediaRecorder.isTypeSupported(t)}catch(e){return false}});
  if(!type){toast('이 기기에선 영상 저장이 안 돼요');return}
  const st=cv.captureStream(30),rec=new MediaRecorder(st,{mimeType:type,videoBitsPerSecond:4e6}),parts=[];rec.ondataavailable=e=>e.data.size&&parts.push(e.data);
  toast('🎬 영상 만드는 중… 6초만 기다려 주세요',6500);const sp=[...Array(40)].map((_,i)=>({x:Math.random()*W,y:Math.random()*H,v:20+Math.random()*50,r:1+Math.random()*3,p:Math.random()*6}));
  const sc=Math.min(W/im.width,H/im.height),T0=performance.now(),D=6000;
  await new Promise(res=>{rec.onstop=res;rec.start();(function fr(){const t=(performance.now()-T0)/D;if(t>=1){rec.stop();return}
    g.fillStyle='#07080f';g.fillRect(0,0,W,H);const z=1.12-.12*Math.min(1,t*1.6),a=Math.min(1,t*4);g.globalAlpha=a;const w=im.width*sc*z,h=im.height*sc*z;g.drawImage(im,(W-w)/2,(H-h)/2,w,h);g.globalAlpha=1;
    sp.forEach(s=>{s.y-=s.v/30;if(s.y<0)s.y=H;g.globalAlpha=.4+.4*Math.sin(t*20+s.p);g.fillStyle='#f5d995';g.beginPath();g.arc(s.x,s.y,s.r,0,7);g.fill()});g.globalAlpha=1;
    if(t>.78){const k=Math.min(1,(t-.78)*6);g.fillStyle=`rgba(7,8,15,${.72*k})`;g.fillRect(0,H*.38,W,H*.24);g.globalAlpha=k;g.textAlign='center';g.fillStyle='#f5d995';g.font='bold 54px "Gowun Batang",serif';g.fillText('🏮 설이네 점집',W/2,H*.48);g.fillStyle='#f4ecdb';g.font='30px "Gowun Dodum",sans-serif';g.fillText('나도 보기 👉 tpl-studio.github.io/tarot',W/2,H*.55);g.globalAlpha=1}
    requestAnimationFrame(fr)})()});
  const ext=type.includes('mp4')?'mp4':'webm',blob=new Blob(parts,{type:type.split(';')[0]});saveVid(blob,`${name||'seol'}.${ext}`);act('happy')}
 function saveVid(blob,name){const u=URL.createObjectURL(blob);
  const o=document.createElement('div');o.id='holdSave';o.innerHTML=`<div class="hs"><p>${A.INAPP?'앱 안 브라우저에선 저장이 막혀요. <b>외부 브라우저</b>로 열어 주세요':'영상이 준비됐어요!'}</p><video src="${u}" controls playsinline autoplay muted loop style="width:100%;border-radius:12px;max-height:60vh"></video><button class="gold" id="vdl">💾 저장 · 공유</button><button class="line">닫기</button></div>`;
  o.onclick=async e=>{if(e.target===o||e.target.textContent==='닫기'){o.remove();URL.revokeObjectURL(u);return}
   if(e.target.id==='vdl'){if(A.INAPP){A.openOutside&&A.openOutside();return}
    try{const f=new File([blob],name,{type:blob.type});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(err){if(err&&err.name==='AbortError')return}
    const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove()}};document.body.appendChild(o)}

 // ── 공용: 결과 그림(1080×1920)
 async function card(title,sub,lines,dog,big){const W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
  const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#1d2350');bg.addColorStop(1,'#07080f');g.fillStyle=bg;g.fillRect(0,0,W,H);
  g.strokeStyle='rgba(226,184,102,.6)';g.lineWidth=4;g.strokeRect(40,40,W-80,H-80);g.textAlign='center';
  g.fillStyle='#e2b866';g.font='32px "Gowun Dodum",sans-serif';g.fillText('DOG FORTUNE HOUSE',W/2,150);g.fillStyle='#f4ecdb';g.font='bold 84px "Gowun Batang",serif';g.fillText('설이네 점집',W/2,250);
  g.fillStyle='#f5d995';g.font='bold 58px "Gowun Batang",serif';g.fillText(title,W/2,380);let y=450;
  if(big){g.font='bold 200px "Gowun Batang",serif';g.fillText(big,W/2,650);y=720}
  g.fillStyle='#b8b2c8';g.font='40px "Gowun Dodum",sans-serif';y=wrapText(g,sub,W/2,y,W-200,52,2)+40;
  g.textAlign='left';g.font='44px "Gowun Dodum",sans-serif';g.fillStyle='#f3ecdc';for(const l of lines){y=wrapText(g,'· '+l,110,y,W-220,64,4)+24;if(y>1380)break}
  const face=await loadImg(SEOL_BUST);const cy=1560,r=150;g.save();g.beginPath();g.arc(W/2,cy,r,0,7);g.fillStyle='#f4ecdb';g.fill();g.clip();if(face)drawBust(g,face,W/2,cy,r);g.restore();
  g.textAlign='center';g.fillStyle='#f4ecdb';g.font='36px "Gowun Batang",serif';wrapText(g,dog,W/2,1760,W-240,44,1);
  g.fillStyle='#e2b866';g.font='bold 34px "Gowun Dodum",sans-serif';g.fillText('나도 보기 👉 tpl-studio.github.io/tarot',W/2,1830);
  return new Promise(r=>c.toBlob(r,'image/png'))}
 const saveRow=id=>`<div class="row"><button class="gold" id="${id}Img">🖼️ 결과 그림 저장</button><button class="line" id="${id}Vid">🎬 스토리 영상</button></div>`;
 function wireSave(id,mk,name){const i=$('#'+id+'Img'),v=$('#'+id+'Vid');if(i)i.onclick=async()=>saveBlob(await mk(),name+'.png');if(v)v.onclick=async()=>clip(await mk(),name)}

 // ── 연애 성향 테스트
 function openLoveTest(){let i=0;const sc={};
  const q=()=>{const [t,opts]=LQ[i];open(`<h2>🐾 연애 성향 테스트</h2><p class="kw">${i+1} / ${LQ.length}</p><div class="bar2"><i style="width:${i/LQ.length*100}%"></i></div>
    <div class="sum"><b class="serif" style="font-size:20px">${esc(t)}</b></div><div class="evsp">${opts.map((o,k)=>`<button class="line" data-lt="${k}" style="text-align:left;padding:14px">${esc(o[0])}</button>`).join('')}</div>`);
    $('#fortIn').onclick=e=>{const b=e.target.closest('[data-lt]');if(!b)return;LQ[i][1][+b.dataset.lt][1].split(' ').forEach((k,j)=>sc[k]=(sc[k]||0)+(j?1:2));i++;act(i%2?'yes':'think');i<LQ.length?q():res()}};
  const res=()=>{const t=[...LT].sort((a,b)=>(sc[b.k]||0)-(sc[a.k]||0))[0],m=LT.find(x=>x.k===t.b);use('lovetest');G.loveType=t.k;saveG();
   open(`<h2>🐾 나의 연애 유형</h2><div class="sum" style="text-align:center"><div style="font-size:64px">${t.e}</div><b class="serif" style="font-size:24px;color:var(--gold2)">${t.n}</b><p>${t.s}</p></div>
    <div class="blk"><b>어떤 사람?</b><p>${t.d}</p></div><div class="blk"><b>💗 연애할 때 매력</b><p>${t.g}</p></div><div class="blk"><b>⚠️ 조심할 점</b><p>${t.w}</p></div>
    <div class="blk"><b>💞 찰떡궁합</b><p>${m.e} ${m.n} — ${m.s}</p></div><p class="dogsay">🐶 재미로 보는 테스트예요. 진짜 마음은 직접 나눠 봐요, 멍!</p>
    ${saveRow('lt')}<div class="row"><button class="line" id="ltAgain">다시 하기</button></div>`);
   wireSave('lt',()=>card('나의 연애 유형',`${t.n} · ${t.s}`,[t.d,'매력: '+t.g,'찰떡궁합: '+m.n],'친구는 무슨 유형일까? 같이 해 봐요!',t.e),'seol-lovetype');$('#ltAgain').onclick=openLoveTest;
   say(`당신은 ${t.n}! ${t.s}이에요.`,4);act('love');check()};
  q();say('연애할 때 나는 어떤 강아지일까요? 마음 가는 대로 골라요!',4)}

 // ── 이름 궁합
 function openName(){open(`<h2>✍️ 이름 궁합</h2><p class="kw">두 이름의 획수를 번갈아 더해 내려가는 옛날 이름점이에요. 이름은 저장하지 않아요.</p>
   <div class="bf"><input id="nA" maxlength="4" placeholder="내 이름 (한글)"><input id="nB" maxlength="4" placeholder="그 사람 이름 (한글)"><button class="gold" id="goBtn">이름 궁합 보기</button></div><div id="nOut"></div>`);
  $('#goBtn').onclick=()=>{const a=$('#nA').value.replace(/[^가-힣]/g,''),b=$('#nB').value.replace(/[^가-힣]/g,'');if(!a||!b){toast('한글 이름을 두 칸 다 적어 주세요');return}
   const R=nameScore(a,b),s=R.score,v=s>=90?['천생연분','이름부터 서로를 부르고 있어요!']:s>=75?['찰떡궁합','같이 있으면 일이 술술 풀려요.']:s>=55?['좋은 인연','서로 맞춰 가면 더 좋아져요.']:s>=35?['티격태격 친구','다르니까 더 재밌는 사이예요.']:['반전 궁합','숫자는 장난일 뿐! 진짜 궁합은 마음이에요.'];
   const lines=[...a,...b].length;const tri=R.rows.map(r=>`<div class="ntri">${r.map(x=>`<i>${x}</i>`).join('')}</div>`).join('');
   const mix=[];for(let i=0;i<Math.max(a.length,b.length);i++){if(a[i])mix.push(a[i]);if(b[i])mix.push(b[i])}
   $('#nOut').innerHTML=`<div class="sum" style="text-align:center"><div class="ntri nch">${mix.map(c=>`<i>${c}</i>`).join('')}</div>${tri}<div class="gscore">${s}<small>%</small></div><b class="serif" style="color:var(--gold2);font-size:20px">${v[0]}</b><p>${v[1]}</p></div>
    <p class="dogsay">🐶 재미로 보는 이름점이에요. 이름보다 마음이 먼저예요, 멍.</p>${saveRow('nm')}`;use('name');
   const mask=n=>n[0]+'○'.repeat(Math.max(0,n.length-1));wireSave('nm',()=>card('이름 궁합',`${mask(a)} ♥ ${mask(b)}`,[`${v[0]} · ${v[1]}`],'우리 이름 궁합도 봐 줘!',s+'%'),'seol-name');
   say(`두 분 이름 궁합은 ${s}점, ${v[0]}이에요!`,4);act(s>=75?'love':s>=55?'happy':'yes');check()};
  say('두 사람 이름을 적어 주세요. 획수로 궁합을 봐 드릴게요.',3.5)}

 // ── 수호동물
 function openGuard(){const p=A.prof?A.prof():null;const m0=p&&p.m||1,d0=p&&p.d||1;
  open(`<h2>🛡️ 나의 수호동물</h2><p class="kw">태어난 달로 수호동물과 탄생석, 날로 수호색을 찾아요.</p>
   <div class="bf"><div class="bfrow"><select id="gm">${Array.from({length:12},(_,i)=>`<option ${i+1===m0?'selected':''}>${i+1}</option>`).join('')}</select><span>월</span><select id="gd">${Array.from({length:31},(_,i)=>`<option ${i+1===d0?'selected':''}>${i+1}</option>`).join('')}</select><span>일</span></div><button class="gold" id="goBtn">수호동물 찾기</button></div><div id="gOut"></div>`);
  $('#goBtn').onclick=()=>{const m=+$('#gm').value,d=+$('#gd').value,a=GUARD[m-1],c=GCOL[(m*31+d)%7],n=(m*7+d*3)%45+1;use('guard');
   $('#gOut').innerHTML=`<div class="sum" style="text-align:center"><div style="font-size:72px">${a[0]}</div><b class="serif" style="font-size:24px;color:var(--gold2)">수호동물 ${a[1]}</b><p>${a[2]}</p></div>
    <div class="blk"><b>🎨 수호색</b><p><i style="display:inline-block;width:16px;height:16px;border-radius:50%;background:${c[1]};vertical-align:-2px"></i> ${c[0]} — ${c[2]}의 색이에요. 중요한 날 작은 소품으로 챙겨 보세요.</p></div>
    <div class="blk"><b>💎 탄생석</b><p>${m}월의 탄생석은 ${STONE[m-1]}이에요.</p></div><div class="blk"><b>🔢 행운 숫자</b><p>${n}</p></div>
    <p class="dogsay">🐶 재미로 보는 수호동물이에요. 오늘도 든든하게, 멍!</p>${saveRow('gd')}`;
   wireSave('gd',()=>card('나의 수호동물',`${a[1]} · 수호색 ${c[0]} · 탄생석 ${STONE[m-1]}`,[a[2],`수호색 ${c[0]}: ${c[2]}`,`행운 숫자 ${n}`],'너의 수호동물은 뭐야?',a[0]),'seol-guard');say(`당신의 수호동물은 ${a[1]}이에요!`,3.5);act('happy');check()};
  say('태어난 날을 알려 주세요. 수호동물을 찾아 드릴게요.',3.5)}

 // ── 설이와 대화(AI · 고민 위로)
 function openChat(){open(`<h2>💬 설이와 대화</h2><p class="kw">고민이나 오늘 있었던 일을 털어놔 보세요. 설이가 들어 줄게요. (AI · 하루 상담 횟수에 포함)</p>
   <div class="bf"><textarea id="cIn" maxlength="200" rows="4" placeholder="예) 요즘 일이 손에 안 잡혀요" style="width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:1px solid var(--line);background:rgba(255,255,255,.06);color:var(--cream);font:inherit"></textarea><button class="gold" id="goBtn">설이에게 말하기</button></div><div id="cOut"></div>
   <p class="fine">설이는 AI 강아지예요. 의료·법·돈 결정은 전문가와 상의하세요. 적은 말은 저장하지 않아요.</p>`);
  $('#goBtn').onclick=async()=>{const t=$('#cIn').value.trim();if(t.length<2)return;const out=$('#cOut');
   if(A.CRISIS&&A.CRISIS.test(t)){out.innerHTML=`<div class="sum"><p>많이 힘들었겠어요. 혼자 견디지 않았으면 해요. 지금 바로 이야기 나눌 수 있는 곳이 있어요.</p><p><b>📞 자살예방상담전화 109</b> (24시간)<br><b>📞 정신건강 위기상담 1577-0199</b><br>위급하면 <b>112 · 119</b></p><p>설이도 여기 있을게요.</p></div>`;act('worry');return}
   out.innerHTML='<div class="sum"><p class="wait">설이가 귀 기울여 듣는 중…</p></div>';act('think');$('#goBtn').disabled=true;
   try{const r=await fetch(base+'/reading',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind:'chat',facts:[t]})});const j=await r.json();
    if(!r.ok||!j.text)throw new Error(j.error||'x');out.innerHTML=`<div class="sum"><b class="serif" style="color:var(--gold2)">🐶 설이</b><p>${esc(j.text).replace(/\n+/g,'</p><p>')}</p></div>`;use('chat');act('happy');check()}
   catch(e){out.innerHTML=`<div class="sum"><p>${String(e.message)==='rate_limited'?'오늘 설이랑 많이 얘기했어요! 내일 또 와요.':'설이가 잠깐 졸았어요. 조금 뒤에 다시 말해 줘요.'}</p></div>`}
   $('#goBtn').disabled=false};
  say('무슨 일 있었어요? 설이한테 다 말해 봐요.',3.5)}

 // ── 오늘의 질문
 const pq=()=>{const d=kday(),n=Math.floor(new Date(d+'T00:00:00Z')/864e5);return {d,i:n%POLLQ.length,q:POLLQ[n%POLLQ.length]}};
 function pollBanner(){const p=pq(),done=G.polls[p.d];return `<button class="evb pollb" data-mo="poll"><b>❓</b><span>오늘의 질문${done?'':' <em>NEW</em>'}</span><small>${esc(p.q)}</small></button>`}
 async function openPoll(){const p=pq();open(`<h2>❓ 오늘의 질문</h2><div class="sum" style="text-align:center"><b class="serif" style="font-size:22px">${esc(p.q)}</b><p class="kw">카드 한 장으로 답을 보고, 오늘 다른 손님들 결과와 비교해 봐요.</p></div><div id="pOut"></div>`);
  const mine=G.polls[p.d];if(mine){showPoll(p,mine,null);return}
  $('#pOut').innerHTML=`<button class="gold" id="goBtn" style="width:100%">🃏 카드 한 장 뽑기</button>`;
  $('#goBtn').onclick=async()=>{const c=DECK[Math.floor(Math.random()*DECK.length)],rev=Math.random()<.3,y=rev?-1:c.yes,a=y>=1?'y':y===0?'m':'n';
   G.polls[p.d]={a,c:c.id,rev};G.pollN=(G.pollN||0)+1;saveG();let cnt=null;
   try{const r=await fetch(base+'/poll',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({d:p.d,a})});if(r.ok)cnt=await r.json()}catch(e){}
   showPoll(p,G.polls[p.d],cnt);check()}}
 async function showPoll(p,m,cnt){const c=DECK.find(x=>x.id===m.c)||DECK[0],lab={y:'예스 쪽 ⭕',m:'반반 🔺',n:'아직은 노 ❌'};
  if(!cnt){try{const r=await fetch(base+'/poll?d='+p.d);if(r.ok)cnt=await r.json()}catch(e){}}
  const tot=cnt?(cnt.y||0)+(cnt.m||0)+(cnt.n||0):0,bar=k=>{const v=tot?Math.round((cnt[k]||0)/tot*100):0;return `<div class="pbar"><span>${lab[k]}</span><div><i style="width:${v}%"></i></div><b>${v}%</b></div>`};
  $('#pOut').innerHTML=`<div class="sum"><p>내 카드: <b>${esc(c.name)}${m.rev?'(역)':''}</b></p><p style="font-size:20px" class="serif">설이의 답은… ${lab[m.a]}</p><p>${esc(m.rev?c.rev:c.up)}</p></div>
   ${tot?`<div class="sum"><b class="serif">오늘 손님 ${tot}명의 결과</b>${bar('y')}${bar('m')}${bar('n')}</div>`:'<p class="kw">다른 손님들 결과는 잠시 뒤에 다시 보면 나와요.</p>'}
   <p class="dogsay">🐶 내일은 새 질문이 와요. 재미로 보는 한 장이에요!</p>`;say('오늘의 답이 나왔어요!',3);act(m.a==='y'?'happy':m.a==='m'?'think':'worry')}

 // ── 업적 배지
 function stats(){let h=[];try{h=JSON.parse(localStorage.getItem('seoltarot')||'[]')}catch(e){}
  const owl=G.owl||h.some(r=>{const x=new Date(r.at).getHours();return x>=2&&x<4});
  return {reads:Math.max(h.length,G.readN||0),dex:Object.keys(G.cards||{}).length,lv:1+Math.floor((G.aff||0)/25),streak:A.streak?A.streak():0,owl,svc:Object.keys(G.used).filter(k=>k.startsWith('sv_')).length,
   ev:Object.keys(G.ev||{}).filter(k=>/^(read_|card_|tap_|sebae|trick_)/.test(k)).length,adv:Object.keys(G.ev||{}).filter(k=>/^adv\d+_/.test(k)).length,used:G.used,polls:G.pollN||0,acc:Object.keys(G.accOwn).length}}
 function check(){const s=stats();let fresh=[];BADGE.forEach(b=>{if(!G.badges[b[0]]&&b[4](s)){G.badges[b[0]]=kday();fresh.push(b)}});
  // 성장: 레벨 오를 때 간식 보상(한 번씩)
  G.lvSeen=G.lvSeen||1;if(s.lv>G.lvSeen){const n=s.lv-G.lvSeen;G.treats+=n*2;G.lvSeen=s.lv;setTimeout(()=>toast(`💕 Lv.${s.lv} 「${TITLE[Math.min(9,s.lv-1)]}」! 간식 +${n*2}`),1800)}
  if(fresh.length){saveG();fresh.forEach((b,i)=>setTimeout(()=>toast(`🏅 새 배지 「${b[2]}」 ${b[1]}`),2600+i*2200));A.paintMenus&&A.paintMenus()}else saveG()}
 function openBadges(){const n=Object.keys(G.badges).length;open(`<h2>🏅 업적 배지 <small style="color:var(--soft)">${n}/${BADGE.length}</small></h2><p class="kw">설이네 점집을 즐길수록 배지가 모여요.</p>
  <div class="bgrid">${BADGE.map(b=>`<div class="bdg${G.badges[b[0]]?' on':''}"><b>${G.badges[b[0]]?b[1]:'🔒'}</b><span>${b[2]}</span><small>${b[3]}</small></div>`).join('')}</div>`);G.seenBadge=n;saveG();A.paintMenus&&A.paintMenus()}

 // ── 설이 소품(3D 설이 머리에 씌움 · 진짜 영상이 나오는 동안엔 잠깐 숨음)
 const accTex={};function accTexture(k){if(accTex[k])return accTex[k];const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
  if(k==='santa'){g.fillStyle='#c62830';g.beginPath();g.moveTo(40,190);g.quadraticCurveTo(110,20,215,60);g.quadraticCurveTo(170,120,215,190);g.closePath();g.fill();g.fillStyle='#f5f1ea';g.beginPath();g.ellipse(128,195,104,30,0,0,7);g.fill();g.beginPath();g.arc(214,62,24,0,7);g.fill()}
  else if(k==='gat'){g.fillStyle='rgba(20,18,22,.88)';g.beginPath();g.ellipse(128,180,122,26,0,0,7);g.fill();g.fillStyle='rgba(20,18,22,.95)';g.beginPath();g.moveTo(84,178);g.lineTo(92,84);g.quadraticCurveTo(128,70,164,84);g.lineTo(172,178);g.closePath();g.fill();g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=3;g.beginPath();g.ellipse(128,180,110,20,0,Math.PI*1.05,Math.PI*1.95);g.stroke()}
  else{g.font='190px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText({flower:'🌸',ribbon:'🎀',crown:'👑'}[k],128,140)}
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return accTex[k]=t}
 let accSp=null;
 function wear(k){const m=A.master&&A.master();if(!m||!m.head||!window.THREE)return;const head=m.head;
  if(accSp){head.remove(accSp);accSp=null}if(!k)return;const HH=head.geometry.parameters.height,WW=head.geometry.parameters.width;
  const P={santa:[0,.56,.52],gat:[0,.55,.6],crown:[0,.6,.36],ribbon:[.2,.42,.24],flower:[-.19,.4,.2]}[k];
  accSp=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:accTexture(k),transparent:true,depthWrite:false}));accSp.renderOrder=25;
  accSp.scale.set(WW*P[2],WW*P[2],1);accSp.position.set(WW*P[0],HH*P[1],.02);if(k==='santa')accSp.rotation.z=.12;head.add(accSp)}
 function decoHtml(){return `<div class="lab" style="margin-top:14px">설이 소품 <small style="color:var(--soft)">간식으로 사요 · 🦴 ${G.treats}개</small></div><div class="opt">
   <button class="sw2" data-acc="" aria-pressed="${!G.acc}">없음</button>${ACC.map(a=>{const own=G.accOwn[a[0]];return `<button class="sw2" data-acc="${a[0]}" aria-pressed="${G.acc===a[0]}">${a[1]} ${a[2]}${own?'':`<small>🦴 ${a[3]}</small>`}</button>`}).join('')}</div>`}
 function decoClick(e){const b=e.target.closest('[data-acc]');if(!b)return false;const k=b.dataset.acc;
  if(k&&!G.accOwn[k]){const a=ACC.find(x=>x[0]===k);if(G.treats<a[3]){toast(`간식이 ${a[3]-G.treats}개 모자라요. 도감을 모으면 간식이 생겨요!`);return true}G.treats-=a[3];G.accOwn[k]=1;toast(`${a[1]} ${a[2]} 샀어요!`)}
  G.acc=k||'';saveG();wear(G.acc);act(k?'happy':'yes');check();return true}

 // ── 허브에 붙는 메뉴
 const SERV=[['lovetest','🐾','연애 성향 테스트','나는 어떤 강아지?'],['past','🌀','전생 타로','전생의 나·인연'],['name','✍️','이름 궁합','획수로 보는 %'],['guard','🛡️','수호동물','수호색·탄생석'],['chat','💬','설이와 대화','고민 털어놓기']];
 function go(sv){use('sv_'+sv);({lovetest:openLoveTest,name:openName,guard:openGuard,chat:openChat,poll:openPoll,badge:openBadges,past:()=>A.startEv('past')})[sv]&&({lovetest:openLoveTest,name:openName,guard:openGuard,chat:openChat,poll:openPoll,badge:openBadges,past:()=>A.startEv('past')})[sv]()}
 document.addEventListener('click',e=>{const b=e.target.closest('[data-mo]');if(b){go(b.dataset.mo)}});
 setTimeout(()=>{if(G.acc)wear(G.acc)},1500);
 return {SERV,go,use,check,clip,card,saveRow,wireSave,pollBanner,decoHtml,decoClick,wear,title:lv=>TITLE[Math.min(9,lv-1)],LV_MORE,badgeDot:()=>Object.keys(G.badges).length>(G.seenBadge||0)}}

window.SEOLMORE={init,PAST_LEAD,pastJob,nameScore,strokes};
// 전생 타로 자리 풀이를 기념일 풀이표에 함께 등록(카드 풀이 엔진이 같은 표를 씀)
if(window.SEOLEV)Object.assign(window.SEOLEV.LEAD,PAST_LEAD);
})();
