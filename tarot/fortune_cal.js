// 설이네 점집 — 달력 계산(만세력): 절기 · 합삭(초하루) · 음력 · 사주 네 기둥
// 천문 계산은 Meeus「Astronomical Algorithms」의 저정밀 공식(태양 황경 ±0.01°, 합삭 ±수 분). 한국 시간(UTC+9) 기준.
const CAL=(()=>{
  const R=Math.PI/180,sin=x=>Math.sin(x*R),cos=x=>Math.cos(x*R),norm=a=>((a%360)+360)%360;
  // 양력 ↔ 율리우스 일수(정오 기준 JDN)
  function jdn(y,m,d){const a=Math.floor((14-m)/12),yy=y+4800-a,mm=m+12*a-3;return d+Math.floor((153*mm+2)/5)+365*yy+Math.floor(yy/4)-Math.floor(yy/100)+Math.floor(yy/400)-32045}
  function ymd(j){const a=j+32044,b=Math.floor((4*a+3)/146097),c=a-Math.floor(146097*b/4),d=Math.floor((4*c+3)/1461),e=c-Math.floor(1461*d/4),m=Math.floor((5*e+2)/153);
    return {y:100*b+d-4800+Math.floor(m/10),m:m+3-12*Math.floor(m/10),d:e-Math.floor((153*m+2)/5)+1}}
  // 태양 겉보기 황경(도), jd = 율리우스일(UT 근사)
  function sunLon(jd){const T=(jd-2451545)/36525,L0=280.46646+36000.76983*T+.0003032*T*T,M=357.52911+35999.05029*T-.0001537*T*T,
    C=(1.914602-.004817*T-.000014*T*T)*sin(M)+(.019993-.000101*T)*sin(2*M)+.000289*sin(3*M),O=125.04-1934.136*T;return norm(L0+C-.00569-.00478*sin(O))}
  // 태양 황경이 target(도)이 되는 순간(jd) — 근처 jd0에서 뉴턴법
  function sunAt(target,jd0){let jd=jd0;for(let i=0;i<12;i++){let d=target-sunLon(jd);d=((d+540)%360)-180;jd+=d*365.2422/360;if(Math.abs(d)<1e-6)break}return jd}
  const kstDay=jd=>Math.floor(jd+.5+9/24);                 // 한국 날짜(JDN)
  const kstMid=j=>j-.5-9/24;                                 // 그 날 한국 0시의 jd
  // 합삭(초하루) — k=0 은 2000-01-06
  function newMoon(k){const T=k/1236.85,T2=T*T,T3=T2*T,T4=T3*T;
    let jde=2451550.09766+29.530588861*k+.00015437*T2-.00000015*T3+.00000000073*T4;
    const E=1-.002516*T-.0000074*T2,M=2.5534+29.1053567*k-.0000014*T2-.00000011*T3,Mp=201.5643+385.81693528*k+.0107582*T2+.00001238*T3-.000000058*T4,
      F=160.7108+390.67050284*k-.0016118*T2-.00000227*T3+.000000011*T4,Om=124.7746-1.56375588*k+.0020672*T2+.00000215*T3;
    jde+=-.4072*sin(Mp)+.17241*E*sin(M)+.01608*sin(2*Mp)+.01039*sin(2*F)+.00739*E*sin(Mp-M)-.00514*E*sin(Mp+M)+.00208*E*E*sin(2*M)-.00111*sin(Mp-2*F)
      -.00057*sin(Mp+2*F)+.00056*E*sin(2*Mp+M)-.00042*sin(3*Mp)+.00042*E*sin(M+2*F)+.00038*E*sin(M-2*F)-.00024*E*sin(2*Mp-M)-.00017*sin(Om)-.00007*sin(Mp+2*M)
      +.00004*sin(2*Mp-2*F)+.00004*sin(3*M)+.00003*sin(Mp+M-2*F)+.00003*sin(2*Mp+2*F)-.00003*sin(Mp+M+2*F)+.00003*sin(Mp-M+2*F)-.00002*sin(Mp-M-2*F)
      -.00002*sin(3*Mp+M)+.00002*sin(4*Mp);
    const A=[299.77+.107408*k-.009173*T2,251.88+.016321*k,251.83+26.651886*k,349.42+36.412478*k,84.66+18.206239*k,141.74+53.303771*k,207.14+2.453732*k,
      154.84+7.30686*k,34.52+27.261239*k,207.19+.121824*k,291.34+1.844379*k,161.72+24.198154*k,239.56+25.513099*k,331.55+3.592518*k],
      W=[325,165,164,126,110,62,60,56,47,42,40,37,35,23];
    A.forEach((a,i)=>{jde+=W[i]*1e-6*sin(a)});
    return jde-69/86400}                                     // TT → UT(ΔT≈69초)
  const nmDay=k=>kstDay(newMoon(k));
  function nmOnOrBefore(j){let k=Math.floor((j-2451550.1)/29.530588861);while(nmDay(k)>j)k--;while(nmDay(k+1)<=j)k++;return k}
  const wsDay=y=>kstDay(sunAt(270,jdn(y,12,21)-.5));        // 동지(한국 날짜)
  const hasZhongqi=(a,b)=>Math.floor(sunLon(kstMid(a))/30)!==Math.floor(sunLon(kstMid(b))/30);
  // 동지가 든 달(11월)부터 다음 11월 전까지 달 목록
  function span(y){const ka=nmOnOrBefore(wsDay(y)),kb=nmOnOrBefore(wsDay(y+1)),n=kb-ka,out=[];let num=11,leapUsed=false;
    for(let i=0;i<n;i++){const s=nmDay(ka+i),e=nmDay(ka+i+1);let leap=false;
      if(i>0){if(n===13&&!leapUsed&&!hasZhongqi(s,e)){leap=true;leapUsed=true}else num=num%12+1}
      out.push({s,e,len:e-s,m:num,leap})}
    return out}
  // 양력 → 음력 {y,m,d,leap,len}. span(y)는 음력 y년 11월부터 시작 → 11·12월은 y년, 1월부터는 y+1년
  function toLunar(y,m,d){const j=jdn(y,m,d);
    for(const sy of [y,y-1,y-2]){const sp=span(sy);if(j<sp[0].s)continue;const i=sp.findIndex(x=>j>=x.s&&j<x.e);if(i<0)continue;
      const first=sp.findIndex(x=>x.m===1&&!x.leap),mo=sp[i];return {y:(first>=0&&i>=first)?sy+1:sy,m:mo.m,d:j-mo.s+1,leap:mo.leap,len:mo.len,start:mo.s}}
    return null}
  // 음력 Y년의 달 목록(1월~12월, 윤달 포함)
  function lunarYear(Y){const a=span(Y-1),b=span(Y),fa=a.findIndex(x=>x.m===1&&!x.leap),fb=b.findIndex(x=>x.m===1&&!x.leap);
    return a.slice(fa).concat(b.slice(0,fb<0?b.length:fb))}
  // 음력 → 양력 jdn
  function fromLunar(Y,m,d,leap=false){const mo=lunarYear(Y).find(x=>x.m===m&&!!x.leap===!!leap)||lunarYear(Y).find(x=>x.m===m);if(!mo)return null;return mo.s+Math.min(d,mo.len)-1}
  // ---- 사주
  const GAN='갑을병정무기경신임계',JI='자축인묘진사오미신유술해',GANH='甲乙丙丁戊己庚辛壬癸',JIH='子丑寅卯辰巳午未申酉戌亥';
  const dayIdx=j=>((j+49)%60+60)%60;                         // 0 = 갑자
  const pillar=i=>({g:i%10,j:i%12,i});
  function idxOf(g,j){for(let i=0;i<60;i++)if(i%10===g&&i%12===j)return i;return 0}
  // 생년월일시(양력, 한국 시간) → 네 기둥. hour: 0~23.99 또는 null(모름)
  function saju(y,m,d,hour){const j0=jdn(y,m,d),hh=hour==null?12:hour,jd=kstMid(j0)+hh/24;
    const lon=sunLon(jd);
    // 해: 입춘(315°) 기준
    const ipchun=sunAt(315,jdn(y,2,4)-.5),yy=jd>=ipchun?y:y-1,yi=((yy-4)%60+60)%60;
    // 달: 절(입춘 315°부터 30°마다), 인월=0
    const mi=Math.floor(norm(lon-315)/30),yS=yi%10,mS=(((yS%5)*2+2)+mi)%10,mJ=(2+mi)%12;
    // 날: 자시(23:30 이후)는 다음 날로
    let dj=j0;if(hour!=null&&hour>=23.5)dj++;const di=dayIdx(dj);
    let hp=null;if(hour!=null){const hj=Math.floor(((hour+.5)%24)/2)%12,hs=((di%10)%5*2+hj)%10;hp=pillar(idxOf(hs,hj))}
    return {year:pillar(yi),month:pillar(idxOf(mS,mJ)),day:pillar(di),hour:hp,yy}}
  return {jdn,ymd,sunLon,sunAt,newMoon,nmDay,toLunar,fromLunar,lunarYear,saju,dayIdx,pillar,idxOf,GAN,JI,GANH,JIH,kstDay,kstMid}
})();
if(typeof module!=='undefined')module.exports=CAL;
