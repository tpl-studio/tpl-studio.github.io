// 설이네 점집 — 기념일 특집: 날짜(한국 시간)에 맞춰 자동으로 열리고 닫힌다.
// 크리스마스(어드벤트 캘린더) · 동지 · 새해 · 입춘 · 설날 · 발렌타인 · 정월대보름 · 화이트데이 · 만우절 · 블랙데이 · 로즈데이
// 합격 기원 · 칠석 · 13일의 금요일 · 추석 · 할로윈 · 빼빼로데이 · 수능 응원
(function(){
const pad=n=>String(n).padStart(2,'0');
function todayKST(){try{const q=new URLSearchParams(location.search).get('evday');if(q&&/^\d{4}-\d{2}-\d{2}$/.test(q))return q}catch(e){}
  return new Date(Date.now()+9*36e5).toISOString().slice(0,10)}
const add=(s,n)=>{const d=new Date(s+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
const diff=(a,b)=>Math.round((new Date(b+'T00:00:00Z')-new Date(a+'T00:00:00Z'))/864e5);
const lunar=(y,m,d)=>{try{const C=(typeof CAL!=='undefined'?CAL:window.CAL),r=C.ymd(C.fromLunar(y,m,d,false));return `${r.y}-${pad(r.m)}-${pad(r.d)}`}catch(e){return null}};

// 자리별 첫마디(카드 풀이 앞에 붙는다)
const LEAD={
 '산타가 주는 선물':'설이가 산타 자루를 킁킁 뒤져 봤어요. 올해 당신 몫의 선물은요…',
 '올해 고마운 것':'올해 당신을 지켜 준 고마운 기운이에요.',
 '새해로 가져갈 것':'이건 꼭 새해로 챙겨 가세요.',
 '그 사람의 크리스마스 마음':'크리스마스를 앞둔 그 사람 마음엔요…',
 '둘의 크리스마스':'두 사람의 크리스마스 풍경이 보여요.',
 '크리스마스 이후':'트리를 치운 뒤, 두 사람은요…',
 '털어낼 묵은 기운':'팥죽 한 숟갈로 털어낼 묵은 기운이에요.',
 '지켜 줄 부적':'긴 밤 동안 당신을 지켜 줄 부적 같은 카드예요.',
 '새로 들어올 복':'밤이 짧아지면서 새로 들어올 복이에요.',
 '두고 갈 것':'지난해에 두고 가도 괜찮은 거예요.',
 '찾아올 것':'새해에 당신을 찾아올 기운이에요.',
 '새해 다짐':'설이가 권하는 새해 다짐이에요.',
 '봄과 함께 오는 기회':'입춘 바람을 타고 들어오는 기회예요.',
 '조심할 것':'봄이 오기 전에 살짝 조심할 거예요.',
 '입춘에 비는 소원':'입춘에 빌면 잘 닿는 소원이에요.',
 '나의 새해':'설날 아침, 당신의 새해는요…',
 '가족과의 기운':'가족 사이에 흐르는 기운이에요.',
 '올해 들어올 복':'올해 대문으로 들어올 복이에요.',
 '초콜릿을 받은 그 사람':'초콜릿을 받은 그 사람 마음은요…',
 '고백 타이밍':'마음을 전하기 좋은 때는요…',
 '두 사람의 다음 장면':'두 사람의 다음 장면이 보여요.',
 '달님께 비는 소원':'보름달에 비친 당신의 소원이에요.',
 '소원을 막는 것':'소원 앞을 가리는 구름이에요.',
 '소원이 이루어지는 길':'달빛이 비추는 길이에요.',
 '그 사람이 준비한 마음':'그 사람이 몰래 준비한 마음은요…',
 '답이 오는 때':'답이 돌아오는 흐름은요…',
 '달콤한 결말':'이야기의 끝 맛은요…',
 '농담 속 그 사람의 진심':'오늘은 농담이 허락되는 날이지만, 카드는 진심만 말해요. 그 사람 속마음은요…',
 '내가 숨긴 진심':'당신이 웃으며 감춘 진심이에요.',
 '들켜도 괜찮은 이유':'진심이 들켜도 괜찮은 이유예요.',
 '지금 나의 매력':'지금 당신에게서 빛나는 매력이에요.',
 '인연이 오는 길':'인연이 걸어오는 길이에요.',
 '다가올 인연':'곧 마주칠 인연의 모습이에요.',
 '피어나는 마음':'지금 피어나는 마음이에요.',
 '가시처럼 걸리는 것':'장미 가시처럼 마음에 걸리는 거예요.',
 '꽃이 피는 날':'두 사람 사이에 꽃이 피는 날은요…',
 '지금 나의 준비':'지금까지 쌓아 온 준비는요…',
 '시험장의 기운':'그날 시험장에 흐를 기운이에요.',
 '합격으로 가는 길':'합격으로 가는 길에 놓인 카드예요.',
 '멀어진 이유':'견우와 직녀처럼 멀어진 이유예요.',
 '오작교가 놓이는 곳':'까치와 까마귀가 다리를 놓는 곳이에요.',
 '다시 만나는 장면':'다시 마주하는 장면이 보여요.',
 '오늘 피할 것':'오늘은 이것만 피하세요.',
 '나를 지켜 줄 행운':'불운을 막아 줄 행운이에요.',
 '바꿀 수 있는 것':'운은 정해진 게 아니에요. 당신이 바꿀 수 있는 거예요.',
 '보름달이 비추는 나':'한가위 보름달이 비추는 당신이에요.',
 '남은 한 해의 복':'올해 남은 날들에 깃들 복이에요.',
 '내가 쓴 가면':'당신이 요즘 쓰고 있는 가면이에요.',
 '가면 뒤 진짜 나':'가면을 살짝 들추면 보이는 진짜 당신이에요.',
 '가면을 벗으면 찾아올 것':'가면을 벗으면 찾아올 거예요.',
 '빼빼로를 건넬 그 사람':'빼빼로를 건넬 그 사람 마음은요…',
 '마음이 닿는 순간':'마음이 닿는 순간은요…',
 '둘의 다음 이야기':'두 사람의 다음 이야기예요.'};

const LOVEQ=['그 사람도 나를 좋아할까요?','지금 고백해도 될까요?','우리 사이 어떻게 될까요?'];
function build(Y){const L=[];const P=(o)=>{if(o.day)L.push(o)};const N=Y+1;
 P({id:'xmas',e:'🎄',n:'크리스마스 특집',day:`${Y}-12-25`,from:`${Y}-12-01`,to:`${Y}-12-26`,theme:'snow',
   hi:'메리 크리스마스! 설이네 점집에도 눈이 와요. 매일 선물 상자 하나씩 열어 보세요.',sub:'어드벤트 캘린더 · 선물 타로 · 카드 만들기',
   spreads:[{id:'xmas',n:'🎄 크리스마스 선물 타로',d:'산타의 선물 · 고마운 것 · 새해로',cat:'all',pos:['산타가 주는 선물','올해 고마운 것','새해로 가져갈 것'],q:['올해 크리스마스 선물은 뭘까요?','나에게 필요한 선물은?']},
     {id:'xmasl',n:'💝 크리스마스 연애 타로',d:'그 사람 마음 · 둘의 크리스마스',cat:'love',pos:['그 사람의 크리스마스 마음','둘의 크리스마스','크리스마스 이후'],q:['크리스마스에 같이 있을 수 있을까요?','크리스마스에 고백해도 될까요?']}],
   yes:['크리스마스에 그 사람한테 연락 올까요?','크리스마스에 고백하면 받아 줄까요?','올해 크리스마스는 솔로 탈출?'],
   extra:['advent','card'],card:{t:'Merry Christmas',bg:['#0f3b2c','#5a1420'],ink:'#f6e7c1',snow:1,w:['메리 크리스마스! 올해도 고마웠어요.','당신의 겨울이 따뜻하길 바라요.','산타보다 먼저 행운이 찾아가길.','함께여서 행복한 크리스마스.','내년에도 잘 부탁해요!']}});
 P({id:'dongji',e:'🥣',n:'동지 특집',day:`${Y}-12-22`,from:`${Y}-12-20`,to:`${Y}-12-23`,theme:'snow',
   hi:'동지는 밤이 가장 긴 날이에요. 옛사람들은 팥죽으로 나쁜 기운을 쫓았대요.',sub:'팥 뿌리기 액막이 · 액막이 타로',
   spreads:[{id:'dongji',n:'🥣 동지 액막이 타로',d:'털어낼 것 · 부적 · 들어올 복',cat:'all',pos:['털어낼 묵은 기운','지켜 줄 부적','새로 들어올 복'],q:['올해 묵은 기운을 털어낼 수 있을까요?','새해엔 어떤 복이 들어올까요?']}],
   extra:['tap'],tap:{e:'🫘',t:'팥 뿌리기',n:7,go:'팥을 뿌려 나쁜 기운을 쫓아요',done:'액막이 끝! 묵은 기운이 다 달아났어요. 긴 밤 지나면 해가 길어져요.'}});
 P({id:'newyear',e:'🎍',n:`${N} 새해 특집`,day:`${N}-01-01`,from:`${Y}-12-27`,to:`${N}-01-03`,theme:'snow',
   hi:`${N}년이 다가와요. 두고 갈 것과 가져갈 것을 설이가 골라 드릴게요.`,sub:'새해 첫 타로 · 신년 신수 · 월별 운세',
   spreads:[{id:'newyear',n:'🎍 새해 첫 타로',d:'두고 갈 것 · 찾아올 것 · 다짐',cat:'all',pos:['두고 갈 것','찾아올 것','새해 다짐'],q:[`${N}년엔 어떤 일이 생길까요?`,'새해에 무엇을 시작할까요?']}],
   links:[['tojeong','🐉 신년 신수'],['m:year','🎍 월별 운세 12장']],extra:['card'],
   card:{t:'Happy New Year',bg:['#1a2350','#08091a'],ink:'#f5d995',w:['새해 복 많이 받으세요!','새해엔 바라는 일 모두 이루길.','올해도 건강하고 행복하세요.','좋은 일만 가득한 한 해 되세요.']}});
 const ip=`${N}-02-04`;
 P({id:'ipchun',e:'🌱',n:'입춘 특집',day:ip,from:add(ip,-2),to:add(ip,1),theme:'blossom',
   hi:'입춘부터 사주의 새해가 시작돼요. 띠도 오늘부터 바뀌어요.',sub:'입춘대길 타로 · 입춘첩 만들기',
   spreads:[{id:'ipchun',n:'🌱 입춘대길 타로',d:'오는 기회 · 조심할 것 · 소원',cat:'all',pos:['봄과 함께 오는 기회','조심할 것','입춘에 비는 소원'],q:['올봄에 좋은 일이 생길까요?','올해 무엇을 시작하면 좋을까요?']}],
   links:[['saju','📜 사주 보기']],extra:['card'],card:{t:'立春大吉',bg:['#f6efe0','#e8d9b8'],ink:'#a3242c',w:['입춘대길 건양다경','봄의 기운이 크게 들어오길.','따뜻한 경사가 가득하길.']}});
 const sl=lunar(N,1,1);
 if(sl)P({id:'seol',e:'🧧',n:'설날 특집',day:sl,from:add(sl,-4),to:add(sl,2),theme:'blossom',
   hi:'새해 복 많이 받으세요! 설이에게 세배하면 세뱃돈을 줘요.',sub:'설이에게 세배 · 가족 운세 · 새해 카드',
   spreads:[{id:'seol',n:'🧧 설날 가족 운세',d:'나의 새해 · 가족 · 들어올 복',cat:'all',pos:['나의 새해','가족과의 기운','올해 들어올 복'],q:['올해 우리 가족 운은 어떨까요?','올해 나에게 들어올 복은?']}],
   links:[['tojeong','🐉 신년 신수']],extra:['sebae','card'],
   card:{t:'새해 복 많이 받으세요',bg:['#8c1d24','#3a0a10'],ink:'#f5d995',w:['새해 복 많이 받으세요!','건강하고 행복한 한 해 되세요.','올해는 하는 일마다 술술 풀리길.','세뱃돈 대신 행운을 드려요.']}});
 P({id:'valentine',e:'💝',n:'발렌타인 특집',day:`${N}-02-14`,from:`${N}-02-11`,to:`${N}-02-14`,theme:'blossom',
   hi:'초콜릿처럼 달콤한 날이에요. 그 사람 마음, 설이가 살짝 봐 드릴게요.',sub:'고백 타로 · 마음 카드',
   spreads:[{id:'valentine',n:'💝 발렌타인 고백 타로',d:'그 사람 마음 · 타이밍 · 다음 장면',cat:'love',pos:['초콜릿을 받은 그 사람','고백 타이밍','두 사람의 다음 장면'],q:['초콜릿 줘도 될까요?',...LOVEQ]}],
   yes:['초콜릿 주면 받아 줄까요?'],extra:['card'],card:{t:'Happy Valentine',bg:['#7a1a3c','#2a0a18'],ink:'#ffd9e6',w:['당신 덕분에 매일이 달콤해요.','초콜릿보다 당신이 좋아요.','내 마음 받아 줄래요?']}});
 const bo=lunar(N,1,15);
 if(bo)P({id:'boreum',e:'🌕',n:'정월대보름',day:bo,from:add(bo,-2),to:bo,theme:'moon',
   hi:'정월대보름이에요. 부럼 깨고 달님께 소원 빌어요.',sub:'부럼 깨기 · 달님 소원 타로',
   spreads:[{id:'boreum',n:'🌕 달님 소원 타로',d:'소원 · 막는 것 · 이루는 길',cat:'all',pos:['달님께 비는 소원','소원을 막는 것','소원이 이루어지는 길'],q:['올해 소원이 이루어질까요?','소원을 이루려면 무엇을 해야 할까요?']}],
   extra:['tap','card'],tap:{e:'🥜',t:'부럼 깨기',n:5,go:'딱! 부럼을 깨서 한 해 부스럼을 막아요',done:'부럼 다 깼어요! 올해는 탈 없이 튼튼할 거예요.'},
   card:{t:'정월대보름',bg:['#14204a','#05070f'],ink:'#f3e3a3',moon:1,w:['보름달처럼 꽉 찬 한 해 되세요.','소원 모두 이루어지길.','부럼 깨고 올해도 튼튼하게!']}});
 P({id:'white',e:'🍬',n:'화이트데이',day:`${N}-03-14`,from:`${N}-03-12`,to:`${N}-03-14`,theme:'blossom',
   hi:'화이트데이예요. 사탕보다 달콤한 답이 올까요?',sub:'답장 타로',
   spreads:[{id:'white',n:'🍬 화이트데이 답장 타로',d:'준비한 마음 · 답이 오는 때 · 결말',cat:'love',pos:['그 사람이 준비한 마음','답이 오는 때','달콤한 결말'],q:LOVEQ}],yes:['화이트데이에 사탕 받을 수 있을까요?']});
 P({id:'fool',e:'🃏',n:'만우절',day:`${N}-04-01`,from:`${N}-04-01`,to:`${N}-04-01`,
   hi:'오늘은 거짓말해도 되는 날! 그래도 설이 카드는 진심만 말해요.',sub:'진심 타로',
   spreads:[{id:'fool',n:'🃏 만우절 진심 타로',d:'농담 속 진심 · 숨긴 진심',cat:'heart',pos:['농담 속 그 사람의 진심','내가 숨긴 진심','들켜도 괜찮은 이유'],q:['그 사람의 장난 속 진심은?','내 마음을 고백해도 될까요?']}]});
 P({id:'black',e:'🖤',n:'블랙데이',day:`${N}-04-14`,from:`${N}-04-12`,to:`${N}-04-14`,
   hi:'블랙데이엔 짜장면! 솔로 탈출 길, 설이가 찾아 드릴게요.',sub:'솔로 탈출 타로',
   spreads:[{id:'black',n:'🖤 솔로 탈출 타로',d:'나의 매력 · 인연의 길',cat:'love',pos:['지금 나의 매력','인연이 오는 길','다가올 인연'],q:['올해 안에 인연이 생길까요?','어디서 인연을 만날까요?']}]});
 P({id:'rose',e:'🌹',n:'로즈데이',day:`${N}-05-14`,from:`${N}-05-12`,to:`${N}-05-14`,theme:'blossom',
   hi:'장미꽃 피는 로즈데이예요.',sub:'로즈데이 연애 타로',
   spreads:[{id:'rose',n:'🌹 로즈데이 연애 타로',d:'피는 마음 · 가시 · 꽃 피는 날',cat:'love',pos:['피어나는 마음','가시처럼 걸리는 것','꽃이 피는 날'],q:LOVEQ}]});
 const examS={n:'📚 합격운 타로',d:'준비 · 시험장 · 합격 길',cat:'work',pos:['지금 나의 준비','시험장의 기운','합격으로 가는 길'],q:['이번 시험 붙을 수 있을까요?','남은 기간 무엇에 집중할까요?']};
 P({id:'exam',e:'📚',n:'합격 기원 특집',day:`${N}-07-03`,from:`${N}-06-24`,to:`${N}-07-03`,
   hi:'시험 앞둔 분들 모두 힘내요! 설이가 합격 기운 보내 드릴게요.',sub:'합격운 타로 · 합격 부적',spreads:[{id:'exam',...examS}],links:[['o:charm','🧧 오늘의 부적']]});
 const ch=lunar(N,7,7);
 if(ch)P({id:'chilseok',e:'🌌',n:'칠석 특집',day:ch,from:add(ch,-3),to:ch,theme:'firefly',
   hi:'칠석은 견우와 직녀가 1년에 한 번 만나는 날이에요.',sub:'견우직녀 재회 타로',
   spreads:[{id:'chilseok',n:'🌌 견우직녀 재회 타로',d:'멀어진 이유 · 오작교 · 다시 만남',cat:'again',pos:['멀어진 이유','오작교가 놓이는 곳','다시 만나는 장면'],q:['그 사람과 다시 만날 수 있을까요?','먼저 연락해도 될까요?']}],yes:['칠석에 그 사람한테 연락 올까요?']});
 for(let m=1;m<=12;m++){const d=`${N}-${pad(m)}-13`;if(new Date(d+'T00:00:00Z').getUTCDay()===5)
   P({id:'fri13',e:'🔮',n:'13일의 금요일',day:d,from:d,to:d,theme:'moon',hi:'오늘은 13일의 금요일… 걱정 마요, 설이가 불운을 막아 드릴게요.',sub:'불운 막기 타로',
     spreads:[{id:'fri13',n:'🔮 불운 막기 타로',d:'피할 것 · 행운 · 바꿀 것',cat:'today',pos:['오늘 피할 것','나를 지켜 줄 행운','바꿀 수 있는 것'],q:['오늘 무엇을 조심해야 할까요?','오늘 나를 지켜 줄 행운은?']}],links:[['o:charm','🧧 오늘의 부적']]})}
 const cs=lunar(N,8,15);
 if(cs)P({id:'chuseok',e:'🌕',n:'추석 특집',day:cs,from:add(cs,-3),to:add(cs,2),theme:'moon',
   hi:'풍성한 한가위 보내세요! 보름달에 소원 빌어요.',sub:'한가위 소원 타로 · 추석 카드',
   spreads:[{id:'chuseok',n:'🌕 한가위 소원 타로',d:'나 · 가족 · 남은 한 해',cat:'all',pos:['보름달이 비추는 나','가족과의 기운','남은 한 해의 복'],q:['남은 한 해 운은 어떨까요?','이번 명절 가족과 잘 지낼 수 있을까요?']}],
   extra:['card'],card:{t:'풍성한 한가위',bg:['#1b2a5a','#070a18'],ink:'#f3e3a3',moon:1,w:['더도 말고 덜도 말고 한가위만 같아라.','보름달처럼 넉넉한 추석 보내세요.','가족과 따뜻한 명절 되세요.']}});
 P({id:'halloween',e:'🎃',n:'할로윈 특집',day:`${N}-10-31`,from:`${N}-10-24`,to:`${N}-10-31`,theme:'halloween',
   hi:'해피 할로윈! 트릭 오어 트릿? 설이한테 사탕 받아 가세요.',sub:'트릭 오어 트릿 · 가면 타로',
   spreads:[{id:'halloween',n:'🎃 할로윈 가면 타로',d:'가면 · 진짜 나 · 벗으면',cat:'all',pos:['내가 쓴 가면','가면 뒤 진짜 나','가면을 벗으면 찾아올 것'],q:['요즘 나는 어떤 가면을 쓰고 있을까요?','진짜 나답게 살려면?']}],extra:['trick']});
 P({id:'pepero',e:'🍫',n:'빼빼로데이',day:`${N}-11-11`,from:`${N}-11-09`,to:`${N}-11-11`,theme:'blossom',
   hi:'빼빼로데이예요! 마음 전할 사람 있어요?',sub:'빼빼로 고백 타로 · 마음 카드',
   spreads:[{id:'pepero',n:'🍫 빼빼로 고백 타로',d:'그 사람 · 닿는 순간 · 다음',cat:'love',pos:['빼빼로를 건넬 그 사람','마음이 닿는 순간','둘의 다음 이야기'],q:LOVEQ}],
   yes:['빼빼로 주면 좋아할까요?'],extra:['card'],card:{t:'Pepero Day',bg:['#5a2a14','#1e0c06'],ink:'#ffe2b8',w:['오늘은 당신 생각하며 빼빼로 하나.','길게 길게 같이 가요.','달콤한 하루 보내요!']}});
 P({id:'suneung',e:'📝',n:'수능 응원',day:`${N}-11-18`,from:`${N}-11-10`,to:`${N}-11-18`,
   hi:'수험생 여러분, 설이가 꼬리 흔들며 응원해요! 찍은 것도 다 맞길.',sub:'합격운 타로 · 합격 부적',spreads:[{id:'suneung',...examS}],links:[['o:charm','🧧 오늘의 부적']]});
 return L}
const ALL=[...build(2025),...build(2026),...build(2027),...build(2028)];
const active=(d=todayKST())=>ALL.filter(e=>e.from<=d&&d<=e.to);
const next=(d=todayKST())=>ALL.filter(e=>e.from>d).sort((a,b)=>a.from<b.from?-1:1)[0];
// 지금 열린 특집의 타로를 상담 방식으로
function modes(d){const out=[];active(d).forEach(e=>(e.spreads||[]).forEach(s=>out.push({id:'ev_'+s.id,hot:1,ev:e.id,n:s.n,d:s.d,count:s.pos.length,cat:s.cat,pos:s.pos,q:s.q})));return out}
function theme(d){const e=active(d).find(x=>x.theme);return e?e.theme:null}

// 어드벤트 캘린더 25칸(12/1~25)
const ADV=['첫눈 같은 소식이 하나 찾아와요. 오늘은 휴대폰 알림을 반갑게 확인해 보세요.','따뜻한 음료 한 잔이 오늘의 행운 열쇠예요.','미뤄 둔 연락 하나, 오늘 하면 반갑게 돌아와요.','작은 정리가 큰 여유를 불러요. 책상 한 칸만 치워 보세요.','오늘 칭찬 하나를 건네면 두 배로 돌아와요.','주말엔 좋아하는 노래가 기운을 올려 줘요.','오늘은 쉬어도 되는 날이에요. 설이도 낮잠 자요.','생각지 못한 곳에서 도움이 와요. 부탁해도 괜찮아요.','오늘의 행운은 빨간색이에요. 작은 소품 하나 챙겨요.','기다리던 답이 천천히 다가오고 있어요.','오늘 산책하면 좋은 생각이 떠올라요.','올해 수고한 나에게 작은 선물을 해 주세요.','만나고 싶은 사람 이름을 떠올려 보세요. 그 사람도 당신 생각 중이에요.','허그데이예요. 고마운 사람에게 마음을 전해요.','오늘은 결정을 내려도 좋은 날이에요.','별것 아닌 농담이 하루를 살려요. 많이 웃어요.','돈 흐름이 살짝 좋아져요. 영수증 한 번 챙겨 봐요.','오늘 꾼 꿈은 기억해 두세요. 좋은 신호일 수 있어요.','오래된 사진 속에 미소가 숨어 있어요.','지금 하는 고민, 생각보다 금방 풀려요.','오늘은 일찍 자면 내일 운이 두 배예요.','동지예요. 팥죽 한 그릇이면 액운은 훨훨 날아가요.','크리스마스 약속, 먼저 물어보면 잘 돼요.','크리스마스이브예요. 오늘 밤 소원을 빌면 산타가 들어요.','메리 크리스마스! 올 한 해 와 줘서 고마워요. 설이가 제일 큰 선물을 준비했어요.'];
const ADV_ITEM=['목도리','핫초코','손난로','빨간 양말','캔들','귤','털장갑','머그컵','별 모양 키링','눈사람 스티커','트리 전구','쿠키'];

function init(A){const {$,esc,say,toast,G,saveG,show,loadImg,drawBust,SEOL_BUST,saveBlob,wrapText}=A;const act=n=>{try{A.act(n)}catch(e){}};
 const T=()=>todayKST();const yr=()=>T().slice(0,4);
 G.ev=G.ev||{};const mark=(k)=>{if(G.ev[k])return false;G.ev[k]=1;saveG();return true};
 const back=`<button class="line back" data-hub>← 점집 메뉴</button>`;
 function dlabel(e){const t=T(),n=diff(t,e.day);return n===0?'오늘!':n>0?`D-${n}`:'진행 중'}
 function advDot(){const t=T();return t.slice(5,7)==='12'&&+t.slice(8)<=25&&!G.ev[`adv${t.slice(0,4)}_${+t.slice(8)}`]}
 function banner(){const a=active();let h='';
  a.forEach(e=>{const dot=e.id==='xmas'&&advDot()?'<span class="dot"></span>':'';h+=`<button class="evb" data-ev="${e.id}"><b>${e.e}</b><span>${esc(e.n)} <em>${dlabel(e)}</em>${dot}</span><small>${esc(e.sub)}</small></button>`});
  if(!a.length){const n=next();if(n)h=`<div class="evn">다음 특집 ${n.e} ${esc(n.n)} · D-${diff(T(),n.from)}</div>`}
  return h?`<div class="evw">${h}</div>`:''}
 let greeted=false;function greet(){if(greeted)return null;const e=active()[0];if(!e)return null;greeted=true;return e.hi}
 function find(id){return active().find(e=>e.id===id)}
 function open(id){const e=find(id);if(!e){A.openHub();return}show('#hub',false);show('#fortune',true);paint(e);say(e.hi,4.5);act('happy')}
 function paint(e,extraHtml){const sp=(e.spreads||[]).map(s=>`<button class="gold evs" data-evm="ev_${s.id}">${esc(s.n)}<small>${esc(s.d)}</small></button>`).join('');
  const yes=(e.yes||[]).map(q=>`<button class="chip" data-evy="${esc(q)}">⭕ ${esc(q)}</button>`).join('');
  const links=(e.links||[]).map(l=>l[0].startsWith('m:')?`<button class="line" data-evm="${l[0].slice(2)}">${l[1]}</button>`:l[0].startsWith('o:')?`<button class="line" data-evo="${l[0].slice(2)}">${l[1]}</button>`:`<button class="line" data-sv="${l[0]}">${l[1]}</button>`).join('');
  const ex=e.extra||[];
  $('#fortIn').innerHTML=`${back}<h2>${e.e} ${esc(e.n)} <em class="evd">${dlabel(e)}</em></h2><p class="kw">${esc(e.hi)}</p>
   ${ex.includes('advent')&&T().slice(5,7)==='12'?advHtml():''}
   ${ex.includes('tap')?`<div class="sum evtap" id="evTap"><b class="serif">${e.tap.e} ${esc(e.tap.t)}</b><p id="evTapMsg">${esc(e.tap.go)}</p><div class="evbowl" id="evBowl"></div><button class="gold" id="evTapBtn">${e.tap.e} ${esc(e.tap.t)} (0/${e.tap.n})</button></div>`:''}
   ${ex.includes('sebae')?`<div class="sum"><b class="serif">🙇 설이에게 세배하기</b><p id="evSbMsg">설이에게 큰절하면 세뱃돈(간식)을 줘요. 한 해 한 번!</p><button class="gold" id="evSb">새해 복 많이 받으세요 🙇</button></div>`:''}
   ${ex.includes('trick')?`<div class="sum"><b class="serif">🍬 트릭 오어 트릿!</b><p id="evTrMsg">하루 한 번, 설이에게 사탕을 달라고 해 보세요.</p><button class="gold" id="evTr">트릭 오어 트릿! 🎃</button></div>`:''}
   <div class="evsp">${sp}</div>${yes?`<p class="kw" style="margin-top:12px">한 장으로 바로 묻기</p><div class="chips">${yes}</div>`:''}
   ${links?`<div class="row">${links}</div>`:''}
   ${ex.includes('card')?cardHtml(e):''}${extraHtml||''}`;
  bind(e)}
 // 어드벤트 캘린더
 function advHtml(){const y=yr(),d=+T().slice(8);let cells='';for(let i=1;i<=25;i++){const op=G.ev[`adv${y}_${i}`],can=i<=d;cells+=`<button class="adv${op?' op':''}${i===d?' td':''}" data-adv="${i}" ${can?'':'disabled'}>${op?'🎁':can?'<b>'+i+'</b>':'🔒'}${op?'<small>'+i+'</small>':''}</button>`}
  const n=Object.keys(G.ev).filter(k=>k.startsWith(`adv${y}_`)).length;
  return `<div class="sum"><b class="serif">🎁 설이의 어드벤트 캘린더 <small class="advc" style="color:var(--soft)">${n}/25</small></b><p>12월 1일부터 25일까지 하루 한 칸! 놓친 날도 열 수 있어요.</p><div class="advg">${cells}</div><div id="advOut"></div></div>`}
 function openAdv(i){const y=yr(),k=`adv${y}_${i}`,first=mark(k);const msg=ADV[i-1],item=ADV_ITEM[(i*7+3)%ADV_ITEM.length],num=((i*13)%45)+1;
  let gift='';if(first){const t=i===25?5:i===24?2:1;G.treats+=t;saveG();gift=`🦴 간식 +${t}`}
  if(i===25&&first){G.ev[`xmasBadge${y}`]=1;saveG()}
  const out=$('#advOut');if(out)out.innerHTML=`<div class="advo"><b class="serif">12월 ${i}일의 선물</b><p>${esc(msg)}</p><p class="kw">행운 소품 ${item} · 행운 숫자 ${num}${gift?' · '+gift:''}</p>${i===25?'<p>🎄 크리스마스 배지를 받았어요! 내년에도 같이 놀아요.</p>':''}</div>`;
  say(msg,5);act(i>=24?'dance':'happy');if(gift)toast(`🎁 ${i}일 상자 열기! ${gift}`);
  const cnt=document.querySelector('.advc');if(cnt)cnt.textContent=Object.keys(G.ev).filter(k=>k.startsWith(`adv${y}_`)).length+'/25';
  const b=document.querySelector(`[data-adv="${i}"]`);if(b){b.classList.add('op');b.innerHTML=`🎁<small>${i}</small>`}}
 // 카드 만들기
 function cardHtml(e){return `<div class="sum" id="evCard"><b class="serif">💌 설이 ${esc(e.n.replace(/ 특집$/,''))} 카드 만들기</b><p>문구를 고르거나 직접 써서 보내고 싶은 사람에게 전하세요.</p>
   <div class="chips" id="evCw">${e.card.w.map((w,i)=>`<button class="chip" data-cw="${i}" aria-pressed="${i===0}">${esc(w)}</button>`).join('')}</div>
   <textarea id="evCt" maxlength="40" rows="2" placeholder="직접 쓰기 (40자)">${esc(e.card.w[0])}</textarea>
   <div class="row"><input id="evTo" maxlength="8" placeholder="받는 사람 (선택)"><input id="evFrom" maxlength="8" placeholder="보내는 사람 (선택)"></div>
   <button class="gold" id="evMake" style="width:100%">🖼️ 카드 만들기</button><div id="evPrev"></div></div>`}
 async function makeCard(e){const c=e.card,W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
  const cl=s=>String(s||'').replace(/[<>"'`{}]/g,'').trim();const msg=cl($('#evCt').value).slice(0,40)||c.w[0],to=cl($('#evTo').value).slice(0,8),fr=cl($('#evFrom').value).slice(0,8);
  const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,c.bg[0]);bg.addColorStop(1,c.bg[1]);g.fillStyle=bg;g.fillRect(0,0,W,H);
  let s=7;const r=()=>{s=(s*16807)%2147483647;return s/2147483647};
  if(c.snow){g.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<140;i++){g.beginPath();g.arc(r()*W,r()*H,1.5+r()*5,0,7);g.fill()}}
  if(c.moon){const mg=g.createRadialGradient(880,560,10,880,560,130);mg.addColorStop(0,'#fff6d0');mg.addColorStop(.6,'#f3e3a3');mg.addColorStop(1,'rgba(243,227,163,0)');g.fillStyle=mg;g.beginPath();g.arc(880,560,130,0,7);g.fill()}
  if(e.id==='valentine'||e.id==='pepero'){g.fillStyle='rgba(255,180,200,.25)';g.font='60px sans-serif';for(let i=0;i<14;i++)g.fillText('♥',r()*W,r()*H)}
  g.strokeStyle=c.ink;g.globalAlpha=.7;g.lineWidth=4;g.strokeRect(36,36,W-72,H-72);g.lineWidth=1.5;g.strokeRect(52,52,W-104,H-104);g.globalAlpha=1;
  g.textAlign='center';g.fillStyle=c.ink;const tf=/[A-Za-z]/.test(c.t)?'bold 92px "Gowun Batang",serif':'bold 96px "Gowun Batang",serif';g.font=c.t.length>9?'bold 78px "Gowun Batang",serif':tf;g.fillText(c.t,W/2,220);
  const face=await loadImg(SEOL_BUST);const cy=520,rr=190;g.save();g.beginPath();g.arc(W/2,cy,rr,0,7);g.fillStyle='#f4ecdb';g.fill();g.clip();if(face)drawBust(g,face,W/2,cy,rr);g.restore();
  g.strokeStyle=c.ink;g.lineWidth=5;g.beginPath();g.arc(W/2,cy,rr,0,7);g.stroke();
  if(e.id==='xmas'){g.font='120px sans-serif';g.fillText('🎅',W/2+150,cy-130)}
  g.fillStyle=c.ink;g.font='bold 58px "Gowun Batang",serif';let y=820;if(to){g.font='44px "Gowun Dodum",sans-serif';g.fillText(`To. ${to}`,W/2,y);y+=90;g.font='bold 58px "Gowun Batang",serif'}
  {const ws=msg.split(' '),ls=[];let ln='';for(const w of ws){const t=ln?ln+' '+w:w;if(g.measureText(t).width>W-220&&ln){ls.push(ln);ln=w}else ln=t}if(ln)ls.push(ln);
   ls.slice(0,3).forEach(l=>{g.fillText(l,W/2,y);y+=80});y+=10}if(fr){g.font='44px "Gowun Dodum",sans-serif';g.fillText(`From. ${fr}`,W/2,Math.max(y+20,1110))}
  g.globalAlpha=.8;g.font='32px "Gowun Dodum",sans-serif';g.fillText('🏮 설이네 점집 · tpl-studio.github.io/tarot',W/2,H-90);g.globalAlpha=1;
  const blob=await new Promise(res=>cv.toBlob(res,'image/png'));const u=URL.createObjectURL(blob);
  $('#evPrev').innerHTML=`<img src="${u}" alt="${esc(e.n)} 카드" style="width:100%;border-radius:14px;margin-top:10px"><button class="gold" id="evSave" style="width:100%;margin-top:8px">💾 저장하기</button>`;
  $('#evSave').onclick=()=>saveBlob(blob,`seol-${e.id}-card.png`);
  if(mark(`card_${e.id}${yr()}`)){G.treats++;saveG();toast('💌 첫 카드 기념! 간식 +1')}say('예쁘게 나왔어요! 소중한 사람에게 보내 주세요.',3.5);act('love')}
 function bind(e){const root=$('#fortIn');
  root.onclick=ev=>{const t=ev.target;
   const m=t.closest('[data-evm]');if(m){A.startEv(m.dataset.evm);return}
   const y=t.closest('[data-evy]');if(y){A.startEv('yesno',y.dataset.evy);return}
   const o=t.closest('[data-evo]');if(o){A.openPanel&&A.openPanel(o.dataset.evo);return}
   const a=t.closest('[data-adv]');if(a&&!a.disabled){openAdv(+a.dataset.adv);return}
   const w=t.closest('[data-cw]');if(w){$('#evCt').value=e.card.w[+w.dataset.cw];root.querySelectorAll('[data-cw]').forEach(b=>b.setAttribute('aria-pressed',String(b===w)));return}
   if(t.closest('#evMake')){makeCard(e);return}
   if(t.closest('#evTapBtn'))tap(e);
   if(t.closest('#evSb'))sebae();
   if(t.closest('#evTr'))trick()}}
 let taps=0;function tap(e){const tp=e.tap,k=`tap_${e.id}_${T()}`;if(taps>=tp.n)return;taps++;
  const bowl=$('#evBowl');if(bowl){const s=document.createElement('span');s.textContent=tp.e;s.style.left=(10+Math.random()*80)+'%';bowl.appendChild(s)}
  try{navigator.vibrate&&navigator.vibrate(15)}catch(err){}act(taps%2?'yes':'happy');
  $('#evTapBtn').textContent=`${tp.e} ${tp.t} (${taps}/${tp.n})`;
  if(taps>=tp.n){$('#evTapMsg').textContent=tp.done;$('#evTapBtn').disabled=true;say(tp.done,4);act('dance');if(mark(k)){G.treats++;saveG();toast('🦴 오늘의 액막이 완료! 간식 +1')}}}
 function sebae(){const k=`sebae${yr()}`;act('greet');if(mark(k)){G.treats+=2;saveG();$('#evSbMsg').textContent='설이가 꼬리를 흔들며 세뱃돈으로 간식 2개를 줬어요! 올해 복 많이 받으세요.';toast('🧧 세뱃돈! 간식 +2');say('새해 복 많이 받으세요! 세뱃돈 여기 있어요, 멍!',4);setTimeout(()=>act('happy'),1200)}
  else{$('#evSbMsg').textContent='세뱃돈은 한 해 한 번이에요. 마음은 잘 받았어요!';say('벌써 세배했잖아요, 헤헤.',3)}}
 function trick(){const k=`trick_${T()}`;if(G.ev[k]){$('#evTrMsg').textContent='오늘은 이미 받았어요! 내일 또 와요.';say('사탕은 하루에 하나예요!',3);return}
  mark(k);if(Math.random()<.7){G.treats++;saveG();$('#evTrMsg').textContent='🍬 트릿! 설이가 사탕 대신 간식을 줬어요. 간식 +1';toast('🍬 트릿! 간식 +1');say('여기 사탕이요! 해피 할로윈!',3);act('happy')}
  else{$('#evTrMsg').textContent='👻 트릭! 설이가 장난쳤어요. 대신 내일은 꼭 줄게요.';say('왕! 놀랐죠? 헤헤, 장난이에요.',3);act('surprise')}}
 // 특집 타로를 끝내면 첫 회 기념 간식
 function done(modeId){const e=active().find(x=>(x.spreads||[]).some(s=>'ev_'+s.id===modeId));if(!e)return;if(mark(`read_${e.id}${yr()}`)){G.treats++;saveG();setTimeout(()=>toast(`${e.e} ${e.n} 타로 첫 상담! 간식 +1`),3200)}}
 document.addEventListener('click',ev=>{const b=ev.target.closest('[data-ev]');if(b)open(b.dataset.ev)});
 return {banner,greet,open,done,advDot}}
window.SEOLEV={today:todayKST,active,next,modes,theme,init,LEAD,ALL};
})();
