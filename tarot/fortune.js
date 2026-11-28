// 설이네 점집 — 오늘의 운세(띠·별자리) · 사주 · 2027 신수(토정비결식) · 꿈해몽
// 계산은 fortune_cal.js(CAL). 풀이 글은 설이네가 새로 쓴 것. 재미로 보는 운세.
function initFortune(A){const {$,esc,say,toast,G,saveG,today,show,openSetup,paintMenus,loadImg,drawBust,SEOL_BUST,saveBlob,cap,wrapText,ST}=A;
const C=CAL;
// ---------- 공통 ----------
function hash(s){let h=2166136261;for(const ch of String(s)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){let x=hash(seed)||1;return()=>{x^=x<<13;x>>>=0;x^=x>>17;x^=x<<5;x>>>=0;return x/4294967296}}
const pick=(r,a)=>a[Math.floor(r()*a.length)];
const stars=n=>'★'.repeat(n)+'☆'.repeat(5-n);
const jos=(w,a,b)=>{const c=String(w).charCodeAt(String(w).length-1);return w+((c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28)?a:b)};
const EL=['목','화','토','금','수'],ELH=['木','火','土','金','水'],ELC=['#4caf7d','#e8604c','#d9a441','#c9ccd6','#4a7fd6'];
const GAN_EL=[0,0,1,1,2,2,3,3,4,4],JI_EL=[4,2,0,0,2,1,1,2,3,3,2,4];
const ANIMAL=['쥐','소','호랑이','토끼','용','뱀','말','양','원숭이','닭','개','돼지'],ANIMAL_E=['🐭','🐮','🐯','🐰','🐲','🐍','🐴','🐑','🐵','🐔','🐶','🐷'];
const LUCK_COLOR=[['초록','#4caf7d'],['빨강','#e8604c'],['노랑','#e0b040'],['흰색','#e9ecf2'],['남색','#3a5bb8']],LUCK_DIR=['동쪽','남쪽','가운데(집 근처)','서쪽','북쪽'];
const LUCK_FOOD=['나물 비빔밥','매콤한 떡볶이','고구마·단호박','하얀 두부 요리','시원한 미역국'];

// ---------- 오늘의 운세 ----------
const ZODIAC=[['양자리','♈','3.21~4.19'],['황소자리','♉','4.20~5.20'],['쌍둥이자리','♊','5.21~6.21'],['게자리','♋','6.22~7.22'],['사자자리','♌','7.23~8.22'],['처녀자리','♍','8.23~9.22'],
  ['천칭자리','♎','9.23~10.22'],['전갈자리','♏','10.23~11.22'],['사수자리','♐','11.23~12.21'],['염소자리','♑','12.22~1.19'],['물병자리','♒','1.20~2.18'],['물고기자리','♓','2.19~3.20']];
const TRAIT_DDI=['눈치 빠르고 알뜰한','묵묵하고 성실한','용감하고 당당한','다정하고 섬세한','큰 꿈을 품은','지혜롭고 신중한','활발하고 자유로운','온순하고 따뜻한','재치 있고 영리한','부지런하고 꼼꼼한','의리 있고 정직한','넉넉하고 복 많은'];
const TRAIT_ZOD=['시작이 빠른','끈기 있는','호기심 많은','정 많은','빛나는','꼼꼼한','균형 잡힌','깊이 있는','모험을 즐기는','책임감 강한','독창적인','감성 풍부한'];
const DAY={
 total:{5:['막혔던 일이 술술 풀리는 날이에요. 미뤄 둔 일을 오늘 시작하세요.','운이 활짝 열렸어요. 먼저 손을 내밀면 좋은 답이 돌아와요.','작은 행운이 연달아 찾아와요. 오늘은 "예"라고 말하는 날이에요.','당신 쪽으로 바람이 불어요. 망설이던 일, 지금이 타이밍이에요.'],
  4:['흐름이 좋아요. 무리하지 않아도 일이 제 속도로 굴러가요.','기분 좋은 소식이 들려올 수 있어요. 연락을 잘 챙기세요.','차분히 하던 일을 이어 가면 오후에 보상이 와요.','주변 사람이 힘이 되어 주는 날이에요. 도움을 받아도 괜찮아요.'],
  3:['큰 변화는 없지만 무난한 날이에요. 기본에 충실하면 충분해요.','오전엔 조금 답답해도 오후엔 풀려요. 서두르지 마세요.','평소처럼 지내면 좋은 날이에요. 작은 정리가 운을 불러요.','특별한 일 없이 지나가는 날이 오히려 복이에요. 쉬어 가세요.'],
  2:['오늘은 한 박자 쉬어 가세요. 큰 결정은 내일로 미루는 게 좋아요.','말 한마디가 오해를 부를 수 있어요. 부드럽게 말해 보세요.','계획대로 안 돼도 괜찮아요. 돌아가는 길에 배울 게 있어요.','기운이 조금 낮아요. 일찍 자고 따뜻한 걸 드세요.'],
  1:['조심조심 걷는 날이에요. 서명·계약·큰 지출은 한 번 더 확인하세요.','마음이 흔들리는 날이에요. 혼자 끙끙 앓지 말고 털어놓으세요.','오늘은 지키는 게 이기는 거예요. 새로 벌이지 말고 정리만 하세요.']},
 love:{5:['설레는 신호가 와요. 먼저 웃어 주면 마음이 통해요.','연인과는 더 가까워지고, 혼자라면 새 인연의 문이 열려요.','고백·연락 운 최고예요. 용기 내 보세요.'],
  4:['따뜻한 말 한마디가 사이를 단단하게 해요.','오래 연락 안 한 사람에게서 소식이 올 수 있어요.','함께 맛있는 걸 먹으면 마음이 풀려요.'],
  3:['잔잔한 하루예요. 상대의 이야기를 들어 주는 게 최고의 데이트예요.','밀당보다 솔직함이 통하는 날이에요.','특별한 이벤트보다 작은 배려가 좋아요.'],
  2:['서운함이 쌓이기 쉬워요. 기대를 조금 내려놓으세요.','오해가 생기면 문자 말고 목소리로 풀어 보세요.','오늘은 연애보다 나를 챙기는 날이에요.'],
  1:['감정이 앞서기 쉬워요. 화난 채로 답장하지 마세요.','지난 인연에 마음이 흔들려도, 오늘은 결정하지 마세요.']},
 money:{5:['뜻밖의 돈이 들어오거나 좋은 기회가 보여요.','아껴 둔 게 빛을 보는 날이에요. 작은 이득이 쏠쏠해요.','물건 운이 좋아요. 필요하던 걸 좋은 값에 구해요.'],
  4:['씀씀이가 알맞아 마음이 편한 날이에요.','작은 부수입이나 할인 운이 있어요.','돈 관련 정리를 하면 새는 돈이 보여요.'],
  3:['큰 들어옴도 나감도 없는 날이에요. 가계부 한 줄이 행운을 불러요.','충동구매만 참으면 무난해요.','오늘의 절약이 다음 주의 여유가 돼요.'],
  2:['지갑이 쉽게 열려요. 장바구니는 내일 다시 보세요.','빌려주고 빌리는 돈은 오늘 피하세요.','계산할 때 한 번 더 확인하세요.'],
  1:['큰돈이 오가는 결정은 미루세요. 오늘은 지키는 날이에요.','"지금 아니면 안 돼"라는 말은 조심하세요.']},
 work:{5:['노력이 눈에 띄는 날이에요. 발표·면접·시험에 강해요.','머리가 맑아요. 어려운 공부나 일을 오늘 끝내세요.','윗사람에게 인정받는 기운이 있어요.'],
  4:['꾸준함이 빛나는 날이에요. 하던 대로만 해도 충분해요.','협업이 잘 풀려요. 도움을 주고받으세요.','계획을 세우면 그대로 굴러가요.'],
  3:['평범하지만 성실한 하루가 쌓여요.','집중이 오래가진 않아요. 50분 하고 10분 쉬세요.','미뤄 둔 작은 일부터 처리하면 탄력이 붙어요.'],
  2:['실수가 생기기 쉬워요. 보내기 전에 한 번 더 확인하세요.','하기 싫은 마음이 커요. 딱 15분만 시작해 보세요.','남과 비교하지 말고 어제의 나와 비교하세요.'],
  1:['일이 꼬이기 쉬운 날이에요. 무리한 약속은 하지 마세요.','오늘은 정리·복습이 최고예요. 새 일은 내일로.']},
 dog:['오늘은 산책 한 바퀴가 행운을 불러요. 멍!','설이가 꼬리 흔들며 응원할게요.','간식은 나눠 먹을수록 복이 와요.','킁킁… 오늘 당신 주변에 좋은 냄새가 나요.','힘들면 잠깐 하늘을 보세요. 설이도 그래요.','오늘 만나는 강아지에게 인사해 보세요. 복이 옮아요.']};
const ITEMS=['손수건','따뜻한 차','이어폰','작은 거울','향기 좋은 핸드크림','동전 하나','파란 펜','열쇠고리','사탕','책갈피','양말','머리끈'];
function daily(kind,idx,dateStr){const key=`${dateStr}|${kind}|${idx}`,r=rng(key);
  const lv=()=>{const x=r();return x<.12?1:x<.32?2:x<.62?3:x<.87?4:5};
  const o={total:lv(),love:lv(),money:lv(),work:lv()};const out={};for(const k in o)out[k]={lv:o[k],t:pick(r,DAY[k][o[k]])};
  const ci=Math.floor(r()*5);out.lucky={color:LUCK_COLOR[ci],num:1+Math.floor(r()*9),dir:pick(r,['동','서','남','북','동남','동북','서남','서북'])+'쪽',item:pick(r,ITEMS)};
  out.dog=pick(r,DAY.dog);out.score=Math.round((o.total*2+o.love+o.money+o.work)/5*20);
  if(kind==='ddi'){const now=+dateStr.slice(0,4),years=[];for(let y=now-6;y>=1936;y--)if(((y-4)%12+12)%12===idx)years.push(y);
    out.years=years.slice(0,6).map(y=>{const rr=rng(key+y);return {y,t:pick(rr,[].concat(DAY.total[3],DAY.total[4],DAY.total[o.total]))}})}
  return out}

// ---------- 사주 ----------
const ILGAN=[
 {n:'큰 나무',e:'🌳',s:'곧게 뻗어 오르는 큰 나무처럼 바르고 듬직해요. 한번 정한 길은 끝까지 가는 리더형이에요.',g:'추진력·책임감·정의감',w:'자존심이 강해 굽히기보다 부러지기 쉬워요. 가끔은 바람 따라 흔들려도 괜찮아요.',l:'표현은 서툴러도 한결같이 지켜 주는 사랑을 해요.',j:'기획·개척·교육처럼 새 길을 여는 일'},
 {n:'풀과 꽃',e:'🌿',s:'바람에 휘어도 꺾이지 않는 풀꽃처럼 부드럽고 끈질겨요. 어디서든 잘 어울리는 적응력이 무기예요.',g:'친화력·유연함·생활력',w:'남 눈치를 많이 봐서 속으로 지칠 수 있어요. 싫은 건 싫다고 말해도 돼요.',l:'다정하고 세심한 연애를 해요. 기대고 싶은 마음도 커요.',j:'협업·디자인·서비스처럼 사람과 감각을 쓰는 일'},
 {n:'태양',e:'☀️',s:'세상을 비추는 태양처럼 밝고 뜨거워요. 있는 곳마다 분위기를 살리는 사람이에요.',g:'열정·솔직함·표현력',w:'불처럼 빨리 타오르고 빨리 식을 수 있어요. 끝까지 가는 힘을 길러 보세요.',l:'좋으면 숨기지 못하는 화끈한 사랑을 해요.',j:'발표·영업·방송·콘텐츠처럼 드러나는 일'},
 {n:'촛불',e:'🕯️',s:'어둠을 밝히는 촛불처럼 섬세하고 따뜻해요. 한 가지에 깊이 몰입하는 힘이 있어요.',g:'집중력·배려·통찰',w:'마음이 여려 상처를 오래 품어요. 작은 일에 너무 애태우지 마세요.',l:'은근하지만 깊고, 한번 마음 주면 끝까지 헌신해요.',j:'연구·교육·상담·기술처럼 깊이가 필요한 일'},
 {n:'큰 산',e:'⛰️',s:'흔들리지 않는 산처럼 묵직하고 믿음직해요. 사람들이 기대고 싶어 하는 중심이에요.',g:'신뢰·포용력·인내',w:'느리고 고집스러워 보일 수 있어요. 변화에 마음을 조금 열어 보세요.',l:'말보다 행동으로 오래오래 지키는 사랑을 해요.',j:'관리·중재·부동산·공공처럼 안정이 중요한 일'},
 {n:'기름진 땅',e:'🌾',s:'씨앗을 품어 키우는 밭처럼 실속 있고 꼼꼼해요. 남을 챙기는 데 진심이에요.',g:'성실·현실감각·보살핌',w:'걱정이 많아 생각에 갇히기 쉬워요. 할 수 있는 것부터 하나씩 하면 돼요.',l:'세심하게 챙겨 주는 엄마 같은 사랑을 해요.',j:'실무·재무·행정·요리처럼 꼼꼼함이 빛나는 일'},
 {n:'바위와 쇠',e:'⚔️',s:'단단한 쇠처럼 결단력 있고 의리가 있어요. 맺고 끊음이 분명한 사람이에요.',g:'결단력·의리·실행력',w:'말이 직설적이라 의도와 다르게 상처를 줄 수 있어요. 한 번 둥글게 다듬어 말해 보세요.',l:'좋아하면 확실하게, 지켜 주는 든든한 사랑을 해요.',j:'운영·기술·군·공무처럼 원칙과 실행이 필요한 일'},
 {n:'보석',e:'💎',s:'갈고닦은 보석처럼 깔끔하고 감각이 뛰어나요. 남다른 안목과 품격이 있어요.',g:'섬세함·미적 감각·완벽주의',w:'스스로에게 엄격해 쉽게 지쳐요. 80점도 충분히 빛나요.',l:'로맨틱하지만 기준이 높아요. 마음에 들면 아낌없이 아껴 줘요.',j:'디자인·전문직·금융·뷰티처럼 정교함이 필요한 일'},
 {n:'큰 바다',e:'🌊',s:'모든 물을 품는 바다처럼 스케일이 크고 지혜로워요. 자유롭게 흐를 때 가장 빛나요.',g:'통찰력·포용력·기획력',w:'관심사가 넓어 한 곳에 머물기 어려워요. 큰 그림에 작은 마침표를 찍어 보세요.',l:'넓은 마음으로 상대를 이해해요. 구속은 싫어해요.',j:'기획·IT·무역·여행처럼 넓게 보는 일'},
 {n:'이슬비',e:'💧',s:'조용히 스며드는 이슬비처럼 차분하고 직관이 뛰어나요. 사람의 마음을 잘 읽어요.',g:'공감·직관·창의력',w:'생각이 많아 결정을 미루기 쉬워요. 첫 느낌을 믿어 보세요.',l:'섬세하게 마음을 읽어 주는 사랑을 해요.',j:'연구·창작·상담·의료처럼 마음과 지혜를 쓰는 일'}];
const SIP={비견:'나와 같은 기운',겁재:'경쟁하는 기운',식신:'재능을 펼치는 기운',상관:'말과 끼가 터지는 기운',편재:'큰돈이 움직이는 기운',정재:'차곡차곡 쌓는 재물 기운',편관:'책임과 압박의 기운',정관:'인정과 명예의 기운',편인:'특별한 공부의 기운',정인:'도움과 문서의 기운'};
const YEAR2027={
 비견:'내 힘으로 서는 해예요. 독립·창업·새 도전에 좋아요. 동료와 협력하면 두 배가 돼요. 다만 고집으로 사람을 잃지 않게 조심하세요.',
 겁재:'경쟁이 치열한 해예요. 승부욕이 빛나지만 돈이 사람 때문에 새기 쉬워요. 보증·동업·큰 빌려주기는 피하세요.',
 식신:'재능이 꽃피는 해예요. 만들고 표현하고 즐기는 일에 복이 따라요. 콘텐츠·창작·요리처럼 손으로 하는 일이 잘 풀려요.',
 상관:'말과 끼가 터지는 해예요. 새 아이디어가 쏟아지지만 윗사람과 부딪히기 쉬워요. 하고 싶은 말은 한 번 걸러서 하세요.',
 편재:'큰돈이 움직이는 해예요. 활동 범위가 넓어지고 기회가 많아요. 다만 투자·투기는 반만 하세요.',
 정재:'성실함이 재물로 돌아오는 해예요. 저축·월급·안정된 수입이 늘어요. 꾸준히 모으면 연말에 웃어요.',
 편관:'책임이 커지는 해예요. 압박이 와도 버티면 한 단계 성장해요. 무리하면 몸이 먼저 신호를 보내니 쉬어 가며 가세요.',
 정관:'인정받는 해예요. 합격·승진·자리 잡기에 좋은 기운이에요. 규칙을 지키고 성실하게 가면 명예가 따라와요.',
 편인:'특별한 공부의 해예요. 자격증·기술·남다른 지식을 얻기 좋아요. 생각이 많아지니 결정은 빠르게 하세요.',
 정인:'도움받는 해예요. 어른·스승의 도움, 문서·계약·합격운이 좋아요. 배움에 투자하면 크게 돌아와요.'};
function sipsung(dayG,otherG){const de=GAN_EL[dayG],oe=GAN_EL[otherG],same=(dayG%2)===(otherG%2);
  if(de===oe)return same?'비견':'겁재';if((de+1)%5===oe)return same?'식신':'상관';if((de+2)%5===oe)return same?'편재':'정재';
  if((oe+2)%5===de)return same?'편관':'정관';return same?'편인':'정인'}
const JI_MAIN=[9,5,0,1,4,2,3,5,6,7,4,8];                     // 지지의 본기 천간
function sajuRead(p){const ps=[p.year,p.month,p.day,p.hour].filter(Boolean),cnt=[0,0,0,0,0];
  ps.forEach(x=>{cnt[GAN_EL[x.g]]++;cnt[JI_EL[x.j]]++});
  const dg=p.day.g,de=GAN_EL[dg],help=cnt[de]+cnt[(de+4)%5],tot=ps.length*2,strong=help/tot;
  const maxE=cnt.indexOf(Math.max(...cnt)),minE=cnt.indexOf(Math.min(...cnt));
  const sipCnt={};ps.forEach((x,i)=>{if(x!==p.day){const a=sipsung(dg,x.g);sipCnt[a]=(sipCnt[a]||0)+1}const b=sipsung(dg,JI_MAIN[x.j]);sipCnt[b]=(sipCnt[b]||0)+1});
  const y1=sipsung(dg,3),y2=sipsung(dg,JI_MAIN[7]);           // 2027 정미(丁未)
  const groups={재:(sipCnt.편재||0)+(sipCnt.정재||0),관:(sipCnt.편관||0)+(sipCnt.정관||0),인:(sipCnt.편인||0)+(sipCnt.정인||0),식:(sipCnt.식신||0)+(sipCnt.상관||0),비:(sipCnt.비견||0)+(sipCnt.겁재||0)};
  const love=groups.관+groups.재>=3?'인연 기운이 많은 사주예요. 사람이 잘 따르니, 고를 때 신중하면 돼요.':groups.관+groups.재===0?'연애는 천천히 오는 편이에요. 일상 속 오래 본 사람에게서 인연이 와요.':'자연스럽게 다가오는 인연을 잘 잡는 사주예요.';
  const money=groups.재>=3?'재물 기운이 강해요. 돈 감각이 좋으니 관리만 잘하면 크게 모아요.':groups.재===0?'돈보다 실력·명예로 먼저 크는 사주예요. 실력이 쌓이면 돈은 따라와요.':groups.식>=2?'재능이 돈이 되는 사주예요. 잘하는 걸 팔 수 있는 길을 찾으세요.':'꾸준히 모으면 안정적으로 쌓이는 재물운이에요.';
  const work=groups.관>=2?'조직에서 인정받는 기운이 있어요. 시험·공무·큰 회사와 잘 맞아요.':groups.인>=2?'배움과 자격이 무기가 되는 사주예요. 공부한 만큼 자리가 생겨요.':groups.식>=2?'표현하고 만드는 일에서 빛나요. 내 것을 만드는 일이 잘 맞아요.':groups.비>=3?'혼자 힘으로 일어서는 사주예요. 독립·프리랜서도 잘 맞아요.':'꾸준히 실력을 쌓아 가는 일에서 오래 빛나요.';
  return {cnt,strong,maxE,minE,dg,de,sipCnt,y1,y2,love,money,work,il:ILGAN[dg]}}

// ---------- 2027 신수(토정비결식) ----------
const GN=[9,8,7,6,5,9,8,7,6,5],JN=[9,8,7,6,5,4,9,8,7,6,5,4];   // 천간수·지지수
const SANG=[
 ['봄바람에 꽃이 핀다','막혔던 일이 풀리고 새 출발에 좋은 한 해예요. 상반기에 씨를 뿌리면 가을에 거둬요.'],
 ['구름 걷혀 달이 뜬다','초반엔 답답해도 여름부터 길이 환해져요. 기다린 만큼 보답이 와요.'],
 ['잔잔한 물에 배 띄운다','큰 풍파 없이 순탄한 해예요. 하던 일을 꾸준히 이어 가면 복이 쌓여요.'],
 ['높은 산을 오른다','힘은 들지만 오를수록 시야가 넓어지는 해예요. 땀 흘린 만큼 자리가 생겨요.'],
 ['귀인이 문을 두드린다','도와주는 사람이 나타나는 해예요. 인연을 소중히 하면 길이 열려요.'],
 ['곳간에 곡식이 쌓인다','재물 흐름이 좋은 해예요. 새는 돈만 막으면 연말에 넉넉해요.'],
 ['바람 앞의 등불이다','변화가 많은 해예요. 욕심을 줄이고 지키는 데 힘쓰면 무사히 지나가요.'],
 ['물고기가 용문에 오른다','시험·도전·승진에 큰 기운이 있는 해예요. 한 번 크게 뛰어오를 기회가 와요.']];
const JUNG=['사람 사이가 부드러워 협력할 일이 많아요.','집안에 기쁜 소식이 들어와요.','이동·이사·여행 운이 있어 바깥에서 기회를 만나요.','말 한마디가 복도 되고 화도 되니 말을 아끼세요.','건강을 챙기면 모든 일이 순조로워요.','문서·계약 운이 좋으니 중요한 서류는 이 해에 정리하세요.'];
const HA=['끝맺음이 좋아 연말에 웃어요.','시작보다 마무리에 공을 들이면 한 해가 빛나요.','작은 것을 지키면 큰 것이 따라와요.'];
const MONTH_TXT={
 g:['반가운 소식이 들려요.','하는 일마다 순조로워요.','뜻밖의 도움이 생겨요.','재물이 조금씩 쌓여요.','좋은 인연을 만나요.','노력이 인정받아요.','마음먹은 일을 시작하기 좋아요.','멀리서 기쁜 일이 와요.'],
 n:['무리하지 않으면 무난해요.','하던 일을 지키면 편안해요.','작은 정리가 복을 불러요.','가족과 시간을 보내면 좋아요.','기다리면 때가 와요.','계획을 다시 점검하기 좋아요.'],
 c:['돈 거래는 조심하세요.','말다툼을 피하세요.','서두르면 손해예요.','건강을 먼저 챙기세요.','남의 말에 휩쓸리지 마세요.','큰 결정은 다음 달로 미루세요.']};
function tojeong(luY,luM,luD,age){
  const ly=C.lunarYear(2027),mo=ly.find(x=>x.m===luM&&!x.leap)||ly.find(x=>x.m===luM),yS=3,yJ=7;          // 2027 정미
  const mS=(((yS%5)*2+2)+luM-1)%10,mJ=(2+luM-1)%12,dj=mo.s+Math.min(luD,mo.len)-1,di=C.dayIdx(dj);
  const sang=((age+GN[yS]+JN[yJ])%8)||8,jung=((mo.len+GN[mS]+JN[mJ])%6)||6,ha=((luD+GN[di%10]+JN[di%12])%3)||3;
  const r=rng(`tj${sang}${jung}${ha}`),months=[];
  const pg=[.45,.38,.4,.36,.46,.44,.26,.42][sang-1]+(jung===5||jung===6?.04:0),pc=sang===7?.34:.18;
  for(let m=1;m<=12;m++){const x=rng(`tjm${sang}${jung}${ha}-${m}`)(),tone=x<pg?'g':x<1-pc?'n':'c';const pool=MONTH_TXT[tone].filter(t=>!months.some(o=>o.t===t));months.push({m,tone,t:pick(r,pool.length?pool:MONTH_TXT[tone])})}
  return {sang,jung,ha,code:`${sang}${jung}${ha}`,title:SANG[sang-1][0],sum:SANG[sang-1][1],mid:JUNG[jung-1],end:HA[ha-1],months}}

// ---------- 꿈해몽 ----------
// [찾는 말들, 길흉(1 길몽 · 0 보통 · -1 주의), 풀이, 설이의 조언]
const DREAMS=[
 ['돼지',1,'재물과 복이 들어오는 대표 길몽이에요.','오늘은 작은 복권 한 장보다, 미뤄 둔 돈 정리를 해 보세요.'],
 ['똥|대변|변기',1,'뜻밖의 재물이 들어오는 꿈이에요. 많이 묻을수록 좋다고 해요.','들어온 복은 나눌수록 커져요.'],
 ['용',1,'큰 성공·승진·합격을 뜻하는 귀한 꿈이에요.','큰 목표에 도전하기 좋은 때예요.'],
 ['이빨|이가 빠|치아',-1,'걱정이나 가까운 사람에 대한 근심을 뜻해요. 실제로는 스트레스 신호인 경우가 많아요.','요즘 마음 쓰이는 사람에게 안부 한 통 해 보세요.'],
 ['뱀',1,'재물·태몽·강한 인연을 뜻해요. 뱀이 몸을 감으면 좋은 인연이 와요.','새로 다가오는 사람을 눈여겨보세요.'],
 ['시험',0,'평가받는 상황에 대한 부담을 뜻해요. 준비가 잘되고 있다는 뜻이기도 해요.','불안은 준비하라는 신호예요. 오늘 한 장만 더 보세요.'],
 ['쫓기|쫓겼|쫓아|도망',-1,'피하고 싶은 일이나 부담이 마음을 누르고 있다는 뜻이에요.','미뤄 둔 일 하나를 정면으로 마주하면 꿈도 멈춰요.'],
 ['전남친|전여친|전 애인|헤어진|옛 연인|전애인',0,'그 사람보다 그때의 내 감정을 정리하는 꿈이에요. 다시 만난다는 뜻은 아니에요.','지난 마음을 고이 접어 두면 새 인연이 와요.'],
 ['물|바다|강|호수',1,'맑은 물은 재물과 좋은 흐름을 뜻해요. 흙탕물이면 마음이 복잡하다는 뜻이에요.','흐름을 타되, 맑은 쪽으로 가세요.'],
 ['불|화재|타는',1,'불이 활활 타면 일이 크게 번창한다는 길몽이에요.','열정을 쏟을 일을 찾으세요.'],
 ['죽었|죽는|죽을|죽이|사망|장례',1,'꿈속 죽음은 끝이 아니라 새 시작을 뜻하는 길몽이에요.','정리할 건 정리하고 새로 시작하세요.'],
 ['하늘을 나|날아|날았|날개',1,'자유와 성공, 지위가 오르는 꿈이에요.','하고 싶었던 일을 시작해 보세요.'],
 ['떨어지|떨어졌|떨어져|추락',-1,'자신감이 흔들리거나 불안한 마음을 뜻해요.','발 딛고 설 작은 일부터 차근차근 하세요.'],
 ['임신|아기|출산',1,'새 일·새 계획이 생겨난다는 뜻이에요. 태몽인 경우도 있어요.','새로 시작한 일을 아기처럼 아껴 주세요.'],
 ['돈|지폐|동전|금',0,'꿈에서 돈을 받으면 오히려 지출, 주면 들어온다는 해석이 많아요.','이번 주엔 지갑을 단단히 잡으세요.'],
 ['강아지|개',1,'충직한 친구와 도움을 뜻해요. 강아지가 반기면 좋은 사람이 와요.','설이처럼 반겨 주는 사람을 아끼세요. 멍!'],
 ['고양이',0,'예민함·독립심을 뜻해요. 누군가 속마음을 숨기고 있을 수 있어요.','오늘은 말보다 행동을 보세요.'],
 ['호랑이',1,'권력·승진·귀한 자식을 뜻하는 큰 길몽이에요.','당당하게 나서면 인정받아요.'],
 ['조상|할머니|할아버지|돌아가신',1,'조상이 나타나면 보호와 도움을 받는다는 뜻이에요. 무언가 주시면 더 좋아요.','감사한 마음으로 하루를 시작하세요.'],
 ['결혼|웨딩|신부|신랑',0,'변화나 새 계약을 뜻해요. 실제 결혼보다는 새로운 결합이에요.','새 약속을 할 때 조건을 꼼꼼히 보세요.'],
 ['집|이사',0,'집은 나 자신을 뜻해요. 새집은 새 출발, 낡은 집은 쉬어야 한다는 신호예요.','내 공간을 정리하면 마음도 정리돼요.'],
 ['피',1,'피를 보는 꿈은 재물이 들어온다는 길몽으로 많이 풀어요.','들어온 기회를 놓치지 마세요.'],
 ['머리카락|머리를 자르',-1,'자르면 무언가를 잃거나 정리한다는 뜻이에요.','버릴 건 버리면 가벼워져요.'],
 ['신발',0,'신발은 일과 인연을 뜻해요. 잃어버리면 관계 변화, 새 신발은 새 일이에요.','발에 맞는 자리를 찾으세요.'],
 ['길을 잃|헤매|헤맸',-1,'방향을 고민하고 있다는 뜻이에요.','목표를 한 줄로 적어 보세요. 길이 보여요.'],
 ['연예인|아이돌|유명인',1,'인기·주목을 받는다는 길몽이에요.','오늘은 자신을 드러내도 좋은 날이에요.'],
 ['눈|눈이 내리',1,'하얀 눈은 깨끗한 새 출발과 재물을 뜻해요.','묵은 일을 털고 새로 시작하세요.'],
 ['비|비가 오|비가 내',0,'비는 정화와 감정을 뜻해요. 단비면 막힌 일이 풀려요.','울고 싶으면 울어도 괜찮아요.'],
 ['꽃',1,'꽃이 피면 좋은 인연·기쁜 일이 생겨요.','오늘 만나는 사람에게 웃어 주세요.'],
 ['과일|사과|복숭아|감',1,'열매는 결실과 태몽을 뜻해요. 탐스러울수록 좋아요.','노력의 열매를 거둘 때예요.'],
 ['물고기|잉어|생선',1,'재물과 태몽을 뜻하는 길몽이에요. 큰 물고기를 잡으면 더 좋아요.','들어오는 기회를 꽉 잡으세요.'],
 ['거미|벌레',-1,'자잘한 걱정이나 귀찮은 사람을 뜻해요.','작은 걱정은 메모하고 잊으세요.'],
 ['쥐',-1,'작은 손해나 뒷말을 조심하라는 뜻이에요.','이번 주엔 비밀을 아끼세요.'],
 ['자동차|차를|운전',0,'내 삶의 방향과 통제력을 뜻해요. 잘 달리면 순조로워요.','속도보다 방향을 보세요.'],
 ['교통사고|사고',-1,'급하게 가고 있다는 경고예요.','오늘은 한 박자 천천히 가세요.'],
 ['화장실',0,'참아 온 감정을 털어내고 싶다는 뜻이에요.','털어놓을 사람을 만나 보세요.'],
 ['싸우|싸웠|싸움|때리|때렸',0,'답답한 마음을 풀고 싶은 꿈이에요. 이기면 일이 잘 풀려요.','마음속 할 말을 정리해 보세요.'],
 ['울었|우는|울고|펑펑|눈물',1,'꿈에서 펑펑 울면 근심이 풀리는 길몽이에요.','곧 마음이 가벼워져요.'],
 ['웃었|웃는|웃고|웃음',0,'꿈속 큰 웃음은 오히려 작은 다툼을 조심하라는 뜻이기도 해요.','오늘은 농담을 아끼세요.'],
 ['학교|교실|선생님',0,'배움과 평가, 과거의 숙제를 뜻해요.','다시 배우고 싶은 걸 시작해 보세요.'],
 ['군대|군인',0,'규칙과 책임, 버텨야 할 일을 뜻해요.','루틴을 지키면 힘이 붙어요.'],
 ['비행기|공항',1,'큰 도약·이동·새 기회를 뜻해요.','먼 곳의 기회에 귀 기울이세요.'],
 ['엘리베이터|계단',0,'올라가면 상승운, 내려가면 쉬어 가라는 뜻이에요.','지금 위치를 점검해 보세요.'],
 ['산|등산',1,'산에 오르면 목표를 이룬다는 뜻이에요.','정상은 생각보다 가까워요.'],
 ['해|태양',1,'명예와 큰 성공을 뜻하는 귀한 꿈이에요.','당당하게 빛나세요.'],
 ['달|보름달',1,'소원 성취와 좋은 인연을 뜻해요.','오늘 밤 소원 하나 빌어 보세요.'],
 ['별',1,'희망과 합격, 이름을 알리는 꿈이에요.','작은 목표를 하나 정해 보세요.'],
 ['반지|목걸이|보석',1,'약속·인연·재물을 뜻해요.','소중한 약속을 지키세요.'],
 ['지갑',0,'지갑을 잃으면 재물 조심, 주우면 기회가 와요.','이번 주 지출을 점검하세요.'],
 ['핸드폰|휴대폰|전화',0,'연락과 소통을 뜻해요. 안 되면 마음이 안 닿는다는 뜻이에요.','먼저 연락해 보세요.'],
 ['물에 빠|익사',-1,'감정에 휩쓸리고 있다는 뜻이에요.','감정과 사실을 나눠 적어 보세요.'],
 ['귀신|유령',-1,'풀리지 않은 걱정이 있다는 뜻이에요.','불을 켜듯, 걱정을 말로 꺼내 보세요.'],
 ['감옥|갇히',-1,'답답함과 구속감을 뜻해요.','작은 자유 시간을 꼭 만드세요.'],
 ['청소|정리',1,'근심이 사라지고 새 운이 들어오는 꿈이에요.','실제로 방 한 칸만 정리해 보세요.'],
 ['선물',1,'뜻밖의 기쁨과 인연을 뜻해요.','받은 만큼 마음을 표현해 보세요.'],
 ['음식|밥|먹었|먹는|먹고',1,'맛있게 먹으면 재물·복이 들어와요.','오늘은 좋아하는 음식을 드세요.'],
 ['옷|새 옷',1,'새 옷은 새 역할과 좋은 평판을 뜻해요.','새로운 모습을 보여 줄 때예요.'],
 ['벗고|벗은|벗었|알몸',0,'드러나는 게 두렵다는 뜻이에요. 솔직해져도 괜찮다는 신호이기도 해요.','숨기던 마음을 조금 꺼내 보세요.'],
 ['곰',1,'태몽이나 든든한 후원자를 뜻해요.','믿을 만한 사람에게 기대 보세요.'],
 ['말|말을 타',1,'성공과 출세, 빠른 진행을 뜻해요.','기회가 오면 바로 올라타세요.'],
 ['소',1,'근면과 재물, 집안의 복을 뜻해요.','꾸준함이 곧 재산이에요.'],
 ['닭',0,'새 소식·알림을 뜻해요. 우는 닭은 기쁜 소식이에요.','연락을 잘 챙기세요.'],
 ['새|까치',1,'반가운 손님과 좋은 소식을 뜻해요.','곧 기쁜 연락이 와요.'],
 ['까마귀',-1,'근심이나 불편한 소식을 조심하라는 뜻이에요.','오늘은 말을 아끼세요.'],
 ['거북',1,'장수와 꾸준한 성공을 뜻해요.','천천히 가도 이겨요.'],
 ['나무',1,'성장과 가문의 번창을 뜻해요.','뿌리를 단단히 하세요.'],
 ['무지개',1,'소원 성취와 희망을 뜻하는 꿈이에요.','기다리던 일이 곧 이루어져요.'],
 ['지진|무너지',-1,'큰 변화에 대한 불안을 뜻해요.','기본을 다지면 흔들리지 않아요.'],
 ['좀비|괴물',-1,'버거운 스트레스를 뜻해요.','오늘은 일찍 자고 쉬세요.'],
 ['로또|복권|당첨',0,'기대와 욕심이 큰 상태예요. 꿈 자체는 작은 행운 정도예요.','큰 기대보다 작은 기쁨을 찾으세요.']];
// 한 글자 상징(해·말·물·새…)은 낱말 경계와 조사를 확인해 '해요·말했어요·물건·새로운'에 걸리지 않게
const JOSA='(?=(이|가|을|를|은|는|에|도|만|랑|과|와|의|꿈|들|처럼|까지|한테|\\s|$|[^가-힣]))';
function findKey(t,k){if(k.length>1){const i=t.indexOf(k);return i}const m=new RegExp('(^|[^가-힣])'+k+JOSA).exec(t);return m?m.index+m[1].length:-1}
const LABEL={'쫓기':'쫓기는 꿈','전남친':'전 애인','하늘을 나':'하늘을 나는 꿈','떨어지':'떨어지는 꿈','죽었':'죽음','울었':'우는 꿈','웃었':'웃는 꿈','벗고':'알몸','먹었':'먹는 꿈','길을 잃':'길 잃는 꿈','물에 빠':'물에 빠지는 꿈','갇히':'갇히는 꿈','머리카락':'머리카락','싸우':'싸우는 꿈','말':'말(馬)','엘리베이터':'엘리베이터·계단','교통사고':'사고','로또':'복권','이빨':'이빨'};
function dreamRead(text){const t=String(text||'').replace(/\s+/g,' ');const hits=[];
  DREAMS.forEach(d=>{let best=-1,bk='';d[0].split('|').forEach(x=>{const i=findKey(t,x);if(i>=0&&(best<0||i<best)){best=i;bk=x}});if(best>=0)hits.push({k:LABEL[d[0].split('|')[0]]||d[0].split('|')[0],type:d[1],m:d[2],a:d[3],pos:best})});
  hits.sort((a,b)=>a.pos-b.pos);const top=hits.slice(0,3);const score=top.reduce((s,x)=>s+x.type,0);
  const verdict=!top.length?null:score>=1?['길몽','🌟 좋은 꿈이에요']:score<=-1?['조심몽','🌙 마음을 돌보라는 꿈이에요']:['보통 꿈','🌤️ 마음을 비춰 주는 꿈이에요'];
  return {top,verdict}}
const DREAM_HOT=['돼지꿈','똥꿈','이빨 빠지는 꿈','뱀꿈','전 애인 꿈','쫓기는 꿈','시험 보는 꿈','하늘을 나는 꿈','죽는 꿈','물꿈','불꿈','임신꿈'];

// ---------- 화면 ----------
const P=()=>{try{return JSON.parse(localStorage.getItem('seol_prof')||'null')}catch(e){return null}};
const saveP=p=>{try{p?localStorage.setItem('seol_prof',JSON.stringify(p)):localStorage.removeItem('seol_prof')}catch(e){}};
const HOURS=[['모름',''],['자시 · 밤 11:30~12:00',23.75],['자시 · 밤 12:00~새벽 1:30',.5],['축시 · 1:30~3:30',2.5],['인시 · 3:30~5:30',4.5],['묘시 · 5:30~7:30',6.5],['진시 · 7:30~9:30',8.5],
  ['사시 · 9:30~11:30',10.5],['오시 · 11:30~1:30',12.5],['미시 · 1:30~3:30',14.5],['신시 · 3:30~5:30',16.5],['유시 · 5:30~7:30',18.5],['술시 · 7:30~9:30',20.5],['해시 · 9:30~11:30',22.5]];
let last=null,lastKind='';
function birthForm(btn){const p=P()||{};const y=p.y||1998,m=p.m||1,d=p.d||1;
  return `<div class="bf"><div class="chips" id="calSel"><button class="chip" data-cal="solar" aria-pressed="${p.cal!=='lunar'}">양력</button><button class="chip" data-cal="lunar" aria-pressed="${p.cal==='lunar'}">음력</button>
    <label class="lp" ${p.cal==='lunar'?'':'hidden'}><input type="checkbox" id="leapIn" ${p.leap?'checked':''}> 윤달</label></div>
    <div class="bfrow"><select id="byIn">${Array.from({length:91},(_,i)=>2015-i).map(v=>`<option ${v===y?'selected':''}>${v}</option>`).join('')}</select><span>년</span>
    <select id="bmIn">${Array.from({length:12},(_,i)=>i+1).map(v=>`<option ${v===m?'selected':''}>${v}</option>`).join('')}</select><span>월</span>
    <select id="bdIn">${Array.from({length:31},(_,i)=>i+1).map(v=>`<option ${v===d?'selected':''}>${v}</option>`).join('')}</select><span>일</span></div>
    <select id="bhIn" class="wide">${HOURS.map(([n,v])=>`<option value="${v}" ${String(p.h??'')===String(v)?'selected':''}>태어난 시간: ${n}</option>`).join('')}</select>
    <label class="rem"><input type="checkbox" id="remIn" ${p.y?'checked':''}> 이 폰에 기억하기 (밖으로 보내지 않아요)</label>
    <button class="gold" id="goBtn">${btn}</button></div>`}
function wireBirth(){const sel=$('#calSel');sel.onclick=e=>{const b=e.target.closest('[data-cal]');if(!b)return;sel.querySelectorAll('[data-cal]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));sel.querySelector('.lp').hidden=b.dataset.cal!=='lunar'}}
function readBirth(){const cal=$('#calSel [aria-pressed=true]').dataset.cal,y=+$('#byIn').value,m=+$('#bmIn').value,d=+$('#bdIn').value,hv=$('#bhIn').value,h=hv===''?null:+hv,leap=cal==='lunar'&&$('#leapIn').checked;
  const p={cal,y,m,d,h,leap};if($('#remIn').checked)saveP(p);else saveP(null);
  let sy=y,sm=m,sd=d;if(cal==='lunar'){const j=C.fromLunar(y,m,d,leap);if(j==null)return null;const t=C.ymd(j);sy=t.y;sm=t.m;sd=t.d}
  else{const t=C.ymd(C.jdn(y,m,d));if(t.m!==m){toast('없는 날짜예요. 날짜를 다시 골라 주세요');return null}}
  return {...p,sy,sm,sd}}
const back=`<button class="line back" data-hub>← 점집 메뉴</button>`;
function render(html){$('#fortIn').innerHTML=html+`<div class="row"><button class="gold" id="fSave">🖼️ 결과 이미지 저장</button><button class="line" id="fCopy">결과 복사</button></div>
   <p class="fine">재미로 보는 운세예요. 중요한 결정은 스스로, 건강·돈·법 문제는 전문가와 상의하세요.</p>`;$('#fortune').scrollTop=0;wireOut()}

// 오늘의 운세
function openToday(kind,idx){const p=P();kind=kind||G.zkind||'ddi';
  if(idx==null)idx=kind==='ddi'?(G.ddi??(p?((p.y-4)%12+12)%12:null)):(G.zod??null);
  const list=kind==='ddi'?ANIMAL.map((a,i)=>[ANIMAL_E[i],a+'띠']):ZODIAC.map(z=>[z[1],z[0]]);
  let html=`${back}<h2>⭐ 오늘의 운세</h2><div class="tabs" id="zTabs"><button data-k="ddi" aria-pressed="${kind==='ddi'}">띠별</button><button data-k="zod" aria-pressed="${kind==='zod'}">별자리</button></div>
    <div class="zgrid" id="zGrid">${list.map((x,i)=>`<button data-i="${i}" aria-pressed="${i===idx}"><b>${x[0]}</b>${x[1]}</button>`).join('')}</div>`;
  if(idx==null){$('#fortIn').innerHTML=html+`<p class="kw" style="text-align:center;margin-top:10px">내 ${kind==='ddi'?'띠':'별자리'}를 골라 주세요</p>`;wireToday(kind);return}
  if(kind==='ddi')G.ddi=idx;else G.zod=idx;G.zkind=kind;saveG();
  const dt=today(),o=daily(kind,idx,dt),name=list[idx][1],trait=kind==='ddi'?TRAIT_DDI[idx]:TRAIT_ZOD[idx];
  const cat=[['total','총운'],['love','애정'],['money','금전'],['work','일·공부']];
  html+=`<div class="sum fcard"><div class="fhead"><span class="big">${list[idx][0]}</span><div><b class="serif">${dt.replace(/-/g,'.')} ${esc(name)}</b><div class="kw">${esc(trait)} ${esc(name)} · 오늘 점수 <b style="color:var(--gold2)">${o.score}점</b></div></div></div>
    ${cat.map(([k,n])=>`<div class="frow"><span class="fl">${n}</span><span class="st">${stars(o[k].lv)}</span><p>${esc(o[k].t)}</p></div>`).join('')}
    <div class="lucky"><span><i style="background:${o.lucky.color[1]}"></i>${o.lucky.color[0]}</span><span>숫자 ${o.lucky.num}</span><span>${o.lucky.dir}</span><span>${esc(o.lucky.item)}</span></div>
    <p class="dogsay">🐶 ${esc(o.dog)}</p></div>`;
  if(o.years)html+=`<div class="blk"><b>${esc(name)} 나이별 한 줄</b>${o.years.map(x=>`<p class="yl"><b>${x.y}년생</b> ${esc(x.t)}</p>`).join('')}</div>`;
  last={title:`오늘의 운세 · ${name}`,sub:dt.replace(/-/g,'.'),lines:[`오늘 점수 ${o.score}점`,...cat.map(([k,n])=>`${n} ${stars(o[k].lv)} ${o[k].t}`),`행운: ${o.lucky.color[0]} · ${o.lucky.num} · ${o.lucky.dir}`],dog:o.dog,
    text:`[설이네 점집] 오늘의 운세 · ${name} (${dt})\n점수 ${o.score}점\n${cat.map(([k,n])=>`${n} ${stars(o[k].lv)} ${o[k].t}`).join('\n')}\n행운: ${o.lucky.color[0]}, ${o.lucky.num}, ${o.lucky.dir}, ${o.lucky.item}\n🐶 ${o.dog}`};
  render(html);wireToday(kind);say(`오늘의 ${name} 운세예요. ${o.total.t}`,4)}
function wireToday(kind){$('#zTabs').onclick=e=>{const b=e.target.closest('[data-k]');if(b)openToday(b.dataset.k,null)};
  $('#zGrid').onclick=e=>{const b=e.target.closest('[data-i]');if(b)openToday(kind,+b.dataset.i)}}
function wireOut(){$('#fSave')&&($('#fSave').onclick=()=>shareImg());$('#fCopy')&&($('#fCopy').onclick=async e=>{try{await navigator.clipboard.writeText(last.text);e.target.textContent='복사했어요'}catch(err){}})}

// 사주
function openSaju(){$('#fortIn').innerHTML=`${back}<h2>📜 사주 풀이</h2><p class="kw">태어난 날로 타고난 기운과 2027년 흐름을 봐 드려요. 시간을 모르면 "모름"으로 두셔도 돼요.</p>${birthForm('설이 도사에게 사주 보기')}`;
  wireBirth();$('#goBtn').onclick=()=>{const b=readBirth();if(!b)return;showSaju(b)};say('태어난 날을 알려 주시면, 타고난 기운을 읽어 드릴게요.',4)}
function pillarHtml(p,lab){if(!p)return `<div class="pl"><span class="pk">${lab}</span><b class="nil">?</b><b class="nil">?</b><span class="pe">모름</span></div>`;
  return `<div class="pl"><span class="pk">${lab}</span><b style="color:${ELC[GAN_EL[p.g]]}">${C.GANH[p.g]}<small>${C.GAN[p.g]}</small></b><b style="color:${ELC[JI_EL[p.j]]}">${C.JIH[p.j]}<small>${C.JI[p.j]}</small></b><span class="pe">${EL[GAN_EL[p.g]]}·${EL[JI_EL[p.j]]}</span></div>`}
function showSaju(b){const p=C.saju(b.sy,b.sm,b.sd,b.h),R=sajuRead(p),il=R.il,max=Math.max(...R.cnt);
  const strongTxt=R.strong>=.5?'기운이 강한 편이에요(신강). 스스로 밀고 나가는 힘이 좋아요.':'기운이 섬세한 편이에요(신약). 좋은 사람·환경과 함께할 때 크게 빛나요.';
  const lc=LUCK_COLOR[R.minE];
  const html=`${back}<h2>📜 사주 풀이</h2><p class="kw">${b.cal==='lunar'?`음력 ${b.y}.${b.leap?'윤':''}${b.m}.${b.d} (양력 ${b.sy}.${b.sm}.${b.sd})`:`양력 ${b.sy}.${b.sm}.${b.sd}`} · ${b.h==null?'시간 모름':HOURS.find(x=>String(x[1])===String(b.h))[0]}</p>
   <div class="pillars">${pillarHtml(p.hour,'시')}${pillarHtml(p.day,'일')}${pillarHtml(p.month,'월')}${pillarHtml(p.year,'년')}</div>
   <div class="sum"><b class="serif" style="color:var(--gold2)">${il.e} 당신은 「${C.GAN[R.dg]}${EL[R.de]}」, ${il.n}의 사람</b><p>${esc(il.s)}</p>
    <p class="kw">강점 · ${esc(il.g)}</p></div>
   <div class="blk"><b>오행 균형</b>${R.cnt.map((n,i)=>`<div class="ob"><span>${EL[i]}(${ELH[i]})</span><i><em style="width:${max?n/max*100:0}%;background:${ELC[i]}"></em></i><b>${n}</b></div>`).join('')}
    <p>${EL[R.maxE]} 기운이 가장 많고, ${EL[R.minE]} 기운이 ${R.cnt[R.minE]?'적어요':'비어 있어요'}. ${strongTxt}</p></div>
   <div class="blk"><b>🌱 조심할 점</b><p>${esc(il.w)}</p></div>
   <div class="blk"><b>💗 연애</b><p>${esc(il.l)} ${esc(R.love)}</p></div>
   <div class="blk"><b>💼 일·적성</b><p>잘 맞는 일: ${esc(il.j)}. ${esc(R.work)}</p></div>
   <div class="blk"><b>💰 재물</b><p>${esc(R.money)}</p></div>
   <div class="sum"><b class="serif" style="color:var(--gold2)">🐑 2027년 정미(丁未)년 흐름</b><p><b>${R.y1}</b> · ${SIP[R.y1]}: ${esc(YEAR2027[R.y1])}</p>${R.y2!==R.y1?`<p class="kw">땅의 기운은 ${R.y2}(${SIP[R.y2]})이라, ${esc(YEAR2027[R.y2].split('.')[0])}.</p>`:''}</div>
   <div class="blk"><b>🍀 기운을 채워 주는 것</b><div class="lucky"><span><i style="background:${lc[1]}"></i>${lc[0]}</span><span>${LUCK_DIR[R.minE]}</span><span>${LUCK_FOOD[R.minE]}</span></div></div>
   <p class="dogsay">🐶 사주는 정해진 운명이 아니라 타고난 지도예요. 길은 당신이 걸어요. 멍.</p>`;
  last={title:'사주 풀이',sub:`${il.e} ${C.GAN[R.dg]}${EL[R.de]} · ${il.n}의 사람`,lines:[il.s,`강점: ${il.g}`,`2027년 ${R.y1}: ${YEAR2027[R.y1].split('.')[0]}.`,`행운: ${lc[0]} · ${LUCK_DIR[R.minE]}`],dog:'사주는 타고난 지도예요. 길은 당신이 걸어요.',
    text:`[설이네 점집] 사주 풀이\n${[p.year,p.month,p.day,p.hour].map((x,i)=>x?`${'년월일시'[i]} ${C.GAN[x.g]}${C.JI[x.j]}`:`${'년월일시'[i]} 모름`).join(' · ')}\n${il.e} ${il.n}의 사람: ${il.s}\n연애: ${il.l}\n일: ${il.j}\n재물: ${R.money}\n2027년(${R.y1}): ${YEAR2027[R.y1]}`};
  render(html);say(`당신은 ${il.n}의 기운을 타고났어요. ${YEAR2027[R.y1].split('.')[0]}.`,5)}

// 2027 신수
function openTojeong(){$('#fortIn').innerHTML=`${back}<h2>🐉 2027 신년 신수</h2><p class="kw">토정비결 계산법으로 당신의 괘를 뽑고, 설이 도사가 한 해와 달마다 풀어 드려요. 음력 생일을 모르면 양력으로 넣어도 돼요.</p>${birthForm('2027년 신수 보기')}`;
  wireBirth();$('#bhIn').hidden=true;$('#goBtn').onclick=()=>{const b=readBirth();if(!b)return;showTojeong(b)};say('새해 운을 미리 봐 드릴게요. 생일을 알려 주세요.',4)}
function showTojeong(b){const L=b.cal==='lunar'?{y:b.y,m:b.m,d:b.d}:C.toLunar(b.sy,b.sm,b.sd);const age=2027-L.y+1,T=tojeong(L.y,L.m,L.d,age);
  const tc={g:'#7fd49a',n:'#e2c37a',c:'#f08a8a'},tn={g:'좋음',n:'보통',c:'조심'};
  const html=`${back}<h2>🐉 2027 신년 신수</h2><p class="kw">음력 ${L.y}.${L.m}.${L.d}생 · 2027년 ${age}세 · 괘 ${T.code}</p>
   <div class="sum"><b class="serif" style="color:var(--gold2);font-size:20px">「${esc(T.title)}」</b><p>${esc(T.sum)} ${esc(T.mid)} ${esc(T.end)}</p></div>
   <div class="blk"><b>달마다 보는 2027년</b><div class="mgrid">${T.months.map(x=>`<div class="mo"><b>${x.m}월</b><span style="color:${tc[x.tone]}">${tn[x.tone]}</span><p>${esc(x.t)}</p></div>`).join('')}</div></div>
   <p class="kw">※ 괘는 토정비결 계산법(나이·태세수, 월건수, 일진수)으로 뽑았고, 풀이 글은 설이네가 새로 썼어요.</p>
   <p class="dogsay">🐶 좋은 달엔 힘껏, 조심할 달엔 쉬어 가요. 설이가 1년 내내 응원할게요.</p>`;
  const good=T.months.filter(x=>x.tone==='g').map(x=>x.m+'월').join('·')||'없음';
  last={title:'2027 신년 신수',sub:`「${T.title}」`,lines:[T.sum,T.mid,T.end,`좋은 달: ${good}`],dog:'좋은 달엔 힘껏, 조심할 달엔 쉬어 가요.',
    text:`[설이네 점집] 2027 신년 신수 「${T.title}」\n${T.sum} ${T.mid} ${T.end}\n${T.months.map(x=>`${x.m}월(${tn[x.tone]}) ${x.t}`).join('\n')}`};
  render(html);say(`당신의 2027년은 ${T.title}. ${T.sum.split('.')[0]}.`,5)}

// 꿈해몽
function openDream(q){$('#fortIn').innerHTML=`${back}<h2>💭 꿈해몽</h2><p class="kw">꿈 내용을 편하게 적어 주세요. 예) 돼지가 집에 들어왔어요</p>
   <textarea id="dreamIn" maxlength="200" rows="3" placeholder="어젯밤 어떤 꿈을 꾸셨나요?">${esc(q||'')}</textarea>
   <div class="chips" id="dreamHot">${DREAM_HOT.map(x=>`<button class="chip" data-d="${x}">${x}</button>`).join('')}</div>
   <button class="gold" id="goBtn" style="margin-top:10px">설이 도사에게 꿈 풀이 받기</button>`;
  $('#dreamHot').onclick=e=>{const b=e.target.closest('[data-d]');if(b){$('#dreamIn').value=b.dataset.d.replace(/꿈$/,' 꿈을 꿨어요');showDream($('#dreamIn').value)}};
  $('#goBtn').onclick=()=>{const v=$('#dreamIn').value.trim();if(!v){toast('꿈 내용을 적어 주세요');return}showDream(v)};say('어젯밤 무슨 꿈을 꾸셨어요? 킁킁, 냄새로 풀어 드릴게요.',4)}
function showDream(text){const R=dreamRead(text);
  const body=!R.top.length?`<div class="sum"><b class="serif" style="color:var(--gold2)">🌙 설이가 아는 상징이 아직 없어요</b><p>꿈은 요즘 마음을 비추는 거울이에요. 꿈에서 가장 또렷했던 물건이나 동물 하나를 다시 적어 주시면 더 정확히 풀어 드릴게요.</p></div>`
   :`<div class="sum"><b class="serif" style="color:var(--gold2);font-size:19px">${R.verdict[1]}</b><p class="kw">${esc(R.verdict[0])} · 찾은 상징: ${R.top.map(x=>esc(x.k)).join(', ')}</p></div>
     ${R.top.map(x=>`<div class="blk"><b>${x.type>0?'🌟':x.type<0?'🌙':'🌤️'} ${esc(x.k)}</b><p>${esc(x.m)}</p><p class="kw">설이의 조언 · ${esc(x.a)}</p></div>`).join('')}`;
  const html=`${back}<h2>💭 꿈해몽</h2><p class="q">"${esc(text)}"</p>${body}<p class="dogsay">🐶 꿈은 미래를 정하지 않아요. 좋은 꿈은 믿고, 나쁜 꿈은 털어 버려요. 멍!</p>
   <button class="line" id="againDream" style="width:100%;margin-top:8px">다른 꿈 풀기</button>`;
  last={title:'꿈해몽',sub:R.verdict?R.verdict[1]:'마음을 비추는 꿈',lines:R.top.length?R.top.map(x=>`${x.k}: ${x.m}`):['꿈은 요즘 마음을 비추는 거울이에요.'],dog:R.top[0]?R.top[0].a:'좋은 꿈은 믿고, 나쁜 꿈은 털어 버려요.',
    text:`[설이네 점집] 꿈해몽\n"${text}"\n${R.verdict?R.verdict[1]+'\n':''}${R.top.map(x=>`· ${x.k}: ${x.m} (${x.a})`).join('\n')}`};
  render(html);$('#againDream').onclick=()=>openDream('');
  say(R.top.length?`${R.verdict[1]}. ${R.top[0].m}`:'꿈은 마음을 비추는 거울이에요.',5)}

// 공유 이미지(설이 흉상 · 이름·생일은 넣지 않음)
async function shareImg(){if(!last)return;const W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
  const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#1d2350');bg.addColorStop(1,'#07080f');g.fillStyle=bg;g.fillRect(0,0,W,H);
  g.strokeStyle='rgba(226,184,102,.6)';g.lineWidth=4;g.strokeRect(40,40,W-80,H-80);g.textAlign='center';
  g.fillStyle='#e2b866';g.font='32px "Gowun Dodum",sans-serif';g.fillText('DOG FORTUNE HOUSE',W/2,150);
  g.fillStyle='#f4ecdb';g.font='bold 84px "Gowun Batang",serif';g.fillText('설이네 점집',W/2,250);
  g.fillStyle='#f5d995';g.font='bold 58px "Gowun Batang",serif';g.fillText(last.title,W/2,370);
  g.fillStyle='#b8b2c8';g.font='38px "Gowun Dodum",sans-serif';wrapText(g,last.sub,W/2,440,W-200,48,2);
  g.textAlign='left';const fs=last.lines.join('').length>160?40:46,lh=Math.round(fs*1.45);g.font=`${fs}px "Gowun Dodum",sans-serif`;
  const tmp=document.createElement('canvas').getContext('2d');tmp.font=g.font;let h=0;for(const l of last.lines)h=wrapText(tmp,'· '+l,0,h,W-220,lh,4)+22;
  let y=Math.max(540,540+(1380-540-h)/2);
  for(const l of last.lines){g.fillStyle='#f3ecdc';y=wrapText(g,'· '+l,110,y,W-220,lh,4)+22;if(y>1400)break}
  const face=await loadImg(SEOL_BUST);const cy=1560,r=150;g.save();g.beginPath();g.arc(W/2,cy,r,0,7);g.fillStyle='#f4ecdb';g.fill();g.clip();if(face)drawBust(g,face,W/2,cy,r);g.restore();
  g.beginPath();g.arc(W/2,cy,r,0,7);g.strokeStyle='#e2b866';g.lineWidth=8;g.stroke();
  g.textAlign='center';g.fillStyle='#f4ecdb';g.font='36px "Gowun Batang",serif';wrapText(g,last.dog,W/2,1760,W-240,44,1);
  g.fillStyle='#e2b866';g.font='bold 34px "Gowun Dodum",sans-serif';g.fillText('나도 보기 👉 tpl-studio.github.io/tarot',W/2,1830);
  const blob=await new Promise(r=>c.toBlob(r,'image/png'));const dl=window.claude?await cap('downloads'):null;
  if(dl){try{await dl.save({filename:'seol-fortune.png',data:blob});toast('저장했어요')}catch(e){}}else saveBlob(blob,'seol-fortune.png')}

// 점집 메뉴(허브)
const SERV=[['tarot','🔮','타로','속마음·재회·궁합'],['today','⭐','오늘의 운세','띠별·별자리'],['saju','📜','사주','타고난 기운·2027'],['tojeong','🐉','2027 신년 신수','토정비결식'],['dream','💭','꿈해몽','어젯밤 그 꿈']];
function paintHub(){$('#hubIn').innerHTML=`<h2>🏮 설이네 점집</h2><p class="kw">설이 도사가 무엇을 봐 드릴까요?</p>
   <div class="hubg">${SERV.map(s=>`<button data-sv="${s[0]}"><b>${s[1]}</b><span>${s[2]}</span><small>${s[3]}</small></button>`).join('')}</div>
   <div class="menu" id="menuHub" style="margin-top:12px"></div>`;if(typeof paintMenus==='function')paintMenus()}
function go(sv){show('#hub',false);if(sv==='tarot'){openSetup();return}show('#fortune',true);({today:()=>openToday(),saju:openSaju,tojeong:openTojeong,dream:()=>openDream('')})[sv]()}
function openHub(){['#setup','#result','#history','#fortune'].forEach(x=>show(x,false));ST.phase='hub';paintHub();show('#hub',true);$('#topbtn').style.display='block';say('어서 오세요, 설이네 점집이에요. 무엇이 궁금하신가요?',4)}
document.addEventListener('click',e=>{const s=e.target.closest('[data-sv]');if(s){go(s.dataset.sv);return}if(e.target.closest('[data-hub]'))openHub()});
return {openHub,go,daily,sajuRead,tojeong,dreamRead,sipsung,DREAMS}
}
