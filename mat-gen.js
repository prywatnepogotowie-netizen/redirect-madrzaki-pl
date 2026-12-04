// Generatory zadań z matematyki – klasy 4–8 (zgodnie z podstawą programową)
const R=MZ.rnd,P=MZ.pick,f=MZ.fmt;
const frac=(n,d)=>{const g=MZ.gcd(n,d);n/=g;d/=g;if(d<0){n=-n;d=-d}return d===1?String(n):n+'/'+d};
const MAT={
4:{name:'Klasa 4',topics:{
 'Działania pisemne':()=>{const t=P(['+','-','*']);let a,b,r;
   if(t==='+'){a=R(1200,9800);b=R(150,4999);r=a+b}else if(t==='-'){a=R(3000,9999);b=R(150,a-100);r=a-b}else{a=R(23,499);b=R(3,9);r=a*b}
   return{q:`${a} ${t==='*'?'·':t} ${b} = ?`,a:r,ex:t==='*'?`Mnożymy pisemnie: ${a} · ${b} = ${r}.`:`Licz pisemnie, kolumna pod kolumną: wynik ${r}.`}},
 'Kolejność działań':()=>{const a=R(2,9),b=R(2,9),c=R(2,9),d=R(1,20);const v=P([0,1,2]);
   if(v===0)return{q:`${d} + ${a} · ${b} = ?`,a:d+a*b,ex:`Najpierw mnożenie: ${a}·${b}=${a*b}, potem ${d}+${a*b}=${d+a*b}.`};
   if(v===1)return{q:`(${d} + ${a}) · ${b} = ?`,a:(d+a)*b,ex:`Najpierw nawias: ${d+a}, potem ·${b} = ${(d+a)*b}.`};
   return{q:`${a*b*c} : ${b} − ${c} = ?`,a:a*c-c,ex:`Najpierw dzielenie: ${a*b*c}:${b}=${a*c}, potem −${c} = ${a*c-c}.`}},
 'Dzielenie z resztą':()=>{const b=R(3,9),q=R(4,30),r=R(1,b-1),a=b*q+r;return{q:`Ile wynosi reszta z dzielenia ${a} : ${b}?`,a:r,ex:`${b}·${q}=${b*q}, ${a}−${b*q}=${r}.`}},
 'Obwód prostokąta':()=>{const a=R(3,25),b=R(2,20);return{q:`Prostokąt ma boki ${a} cm i ${b} cm. Jaki ma obwód (w cm)?`,a:2*(a+b),ex:`Obwód = 2·(${a}+${b}) = ${2*(a+b)} cm.`}},
 'Zegar i czas':()=>{const h=R(7,20),m=P([0,10,15,20,30,40,45,50]),d=P([25,35,45,50,75,90,105]);const t=h*60+m+d;
   const s=x=>Math.floor(x/60)+':'+String(x%60).padStart(2,'0');return{q:`Film zaczął się o ${s(h*60+m)} i trwał ${d} minut. O której się skończył? (wpisz np. 18:25)`,a:s(t),txt:1,ex:`${s(h*60+m)} + ${d} min = ${s(t)}.`}},
 'Rzymskie liczby':()=>{const n=R(4,39),rom=x=>{let s='';[[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']].forEach(([v,l])=>{while(x>=v){s+=l;x-=v}});return s};
   return{q:`Zapisz cyframi arabskimi: ${rom(n)}`,a:n,ex:`${rom(n)} = ${n}.`}},
}},
5:{name:'Klasa 5',topics:{
 'Skracanie ułamków':()=>{const d=R(3,12),n=R(1,d-1),k=R(2,6);return{q:`Skróć ułamek ${n*k}/${d*k} (wpisz np. 2/3)`,a:n/d,ex:`Dzielimy licznik i mianownik przez wspólny dzielnik → ${frac(n,d)}.`,hint:'Ułamek wpisz jako a/b.'}},
 'Dodawanie ułamków':()=>{const d=R(4,12),a=R(1,d-2),b=R(1,d-a-1);return{q:`${a}/${d} + ${b}/${d} = ?`,a:(a+b)/d,ex:`Ten sam mianownik: dodajemy liczniki → ${a+b}/${d}${MZ.gcd(a+b,d)>1?' = '+frac(a+b,d):''}.`,hint:'Wpisz jako a/b.'}},
 'Ułamki dziesiętne':()=>{const v=P([0,1,2]);const a=R(11,999)/100,b=R(11,499)/100;
   if(v===0)return{q:`${f(a)} + ${f(b)} = ?`,a:a+b,ex:`Przecinek pod przecinkiem: ${f(a+b)}.`};
   if(v===1){const x=Math.max(a,b),y=Math.min(a,b);return{q:`${f(x)} − ${f(y)} = ?`,a:x-y,ex:`Przecinek pod przecinkiem: ${f(x-y)}.`}}
   const c=R(2,9);return{q:`${f(a)} · ${c} = ?`,a:a*c,ex:`${f(a)}·${c} = ${f(a*c)}.`}},
 'Podzielność':()=>{const d=P([3,4,5,6,9]);const yes=Math.random()<.5;let n=R(100,999);if(yes)n=n-n%d;else if(n%d===0)n+=1;
   return{q:`Czy liczba ${n} jest podzielna przez ${d}?`,opts:['Tak','Nie'],a:n%d===0?0:1,ex:d===3||d===9?`Suma cyfr ${String(n).split('').reduce((s,x)=>s+ +x,0)} – sprawdź, czy dzieli się przez ${d}.`:`${n} : ${d} = ${f(n/d)}.`}},
 'Pole trójkąta':()=>{const a=R(3,20),h=R(2,16);return{q:`Trójkąt ma podstawę ${a} cm i wysokość ${h} cm. Pole (cm²)?`,a:a*h/2,ex:`P = a·h/2 = ${a}·${h}/2 = ${f(a*h/2)} cm².`}},
 'Kąty w trójkącie':()=>{const a=R(25,90),b=R(20,150-a);return{q:`Dwa kąty trójkąta mają ${a}° i ${b}°. Ile stopni ma trzeci kąt?`,a:180-a-b,ex:`Suma kątów = 180°: 180−${a}−${b} = ${180-a-b}°.`}},
}},
6:{name:'Klasa 6',topics:{
 'Ułamki – różne mianowniki':()=>{const b=R(2,6),d=R(2,7);if(b===d)return MAT[6].topics['Ułamki – różne mianowniki']();const a=R(1,b-1),c=R(1,d-1);const plus=Math.random()<.6;
   const n=plus?a*d+c*b:a*d-c*b,m=b*d;return{q:`${a}/${b} ${plus?'+':'−'} ${c}/${d} = ?`,a:n/m,ex:`Wspólny mianownik ${m}: ${a*d}/${m} ${plus?'+':'−'} ${c*b}/${m} = ${frac(n,m)}.`,hint:'Wpisz jako a/b (może być ujemny).'}},
 'Mnożenie i dzielenie ułamków':()=>{const a=R(1,5),b=R(2,7),c=R(1,5),d=R(2,7);const m=Math.random()<.5;
   return m?{q:`${a}/${b} · ${c}/${d} = ?`,a:a*c/(b*d),ex:`Licznik·licznik, mianownik·mianownik: ${a*c}/${b*d} = ${frac(a*c,b*d)}.`,hint:'Wpisz jako a/b.'}
    :{q:`${a}/${b} : ${c}/${d} = ?`,a:(a*d)/(b*c),ex:`Dzielenie = mnożenie przez odwrotność: ${a}/${b} · ${d}/${c} = ${frac(a*d,b*c)}.`,hint:'Wpisz jako a/b.'}},
 'Liczby ujemne':()=>{const a=R(-20,20),b=R(-20,20),t=P(['+','−','·']);const r=t==='+'?a+b:t==='−'?a-b:a*b;const p=x=>x<0?'('+x+')':x;
   return{q:`${p(a)} ${t} ${p(b)} = ?`,a:r,ex:t==='·'?'Minus razy minus daje plus, plus razy minus daje minus.':`Wynik: ${r}.`}},
 'Droga, prędkość, czas':()=>{const v=P([40,50,60,70,80,90,100,120]),t=P([0.5,1.5,2,2.5,3,4]);const k=P([0,1]);
   return k===0?{q:`Samochód jedzie ${v} km/h przez ${f(t)} h. Ile km przejedzie?`,a:v*t,ex:`s = v·t = ${v}·${f(t)} = ${f(v*t)} km.`}
    :{q:`Pociąg przejechał ${f(v*t)} km w ${f(t)} h. Jaka była średnia prędkość (km/h)?`,a:v,ex:`v = s/t = ${f(v*t)}/${f(t)} = ${v} km/h.`}},
 'Wyrażenia algebraiczne':()=>{const a=R(2,9),b=R(1,15),x=R(-5,9);return{q:`Oblicz wartość wyrażenia ${a}x + ${b} dla x = ${x}.`,a:a*x+b,ex:`${a}·${x<0?'('+x+')':x} + ${b} = ${a*x+b}.`}},
 'Objętość prostopadłościanu':()=>{const a=R(2,12),b=R(2,10),c=R(2,9);return{q:`Prostopadłościan ma wymiary ${a} cm × ${b} cm × ${c} cm. Objętość (cm³)?`,a:a*b*c,ex:`V = a·b·c = ${a*b*c} cm³.`}},
}},
7:{name:'Klasa 7',topics:{
 'Procenty':()=>{const v=P([0,1,2]);const p=P([5,10,12,15,20,25,30,40,50,75]),n=R(2,40)*20;
   if(v===0)return{q:`Ile to jest ${p}% z ${n}?`,a:n*p/100,ex:`${p}% = ${f(p/100)}, więc ${f(p/100)}·${n} = ${f(n*p/100)}.`};
   if(v===1)return{q:`Kurtka kosztowała ${n} zł. Cenę obniżono o ${p}%. Ile kosztuje teraz (zł)?`,a:n*(1-p/100),ex:`${n} − ${p}% z ${n} = ${n} − ${f(n*p/100)} = ${f(n*(1-p/100))} zł.`};
   const a=n*p/100;return{q:`Jakim procentem liczby ${n} jest ${f(a)}?`,a:p,ex:`${f(a)}/${n}·100% = ${p}%.`}},
 'Potęgi':()=>{const v=P([0,1,2]);if(v===0){const a=R(2,9),n=R(2,a<5?4:3);return{q:`${a}^${n} = ? (${a} do potęgi ${n})`,a:a**n,ex:`${Array(n).fill(a).join('·')} = ${a**n}.`}}
   if(v===1){const a=P([2,3,5,10]),m=R(2,6),n=R(2,6);return{q:`${a}^${m} · ${a}^${n} = ${a}^? (podaj wykładnik)`,a:m+n,ex:`Mnożąc potęgi o tej samej podstawie, dodajemy wykładniki: ${m}+${n}=${m+n}.`}}
   const a=P([2,3,5,7]),m=R(6,12),n=R(2,5);return{q:`${a}^${m} : ${a}^${n} = ${a}^? (podaj wykładnik)`,a:m-n,ex:`Dzieląc, odejmujemy wykładniki: ${m}−${n}=${m-n}.`}},
 'Pierwiastki':()=>{const v=Math.random()<.7;if(v){const a=R(2,15);return{q:`√${a*a} = ?`,a:a,ex:`${a}·${a} = ${a*a}.`}}const a=R(2,6);return{q:`∛${a**3} = ?`,a:a,ex:`${a}·${a}·${a} = ${a**3}.`}},
 'Równania':()=>{const x=R(-9,12),a=R(2,9),b=R(-15,15),c=a*x+b;const v=P([0,1]);
   if(v===0)return{q:`Rozwiąż: ${a}x ${b<0?'−':'+'} ${Math.abs(b)} = ${c}`,a:x,ex:`${a}x = ${c} ${b<0?'+':'−'} ${Math.abs(b)} = ${a*x} → x = ${x}.`};
   const d=R(1,a-1);const e=c-d*x;const sg=v=>(v<0?'− ':'+ ')+Math.abs(v);return{q:`Rozwiąż: ${a}x ${sg(b)} = ${d===1?'':d}x ${sg(e)}`,a:x,ex:`Przenosimy x na lewo: ${a-d}x = ${e-b} → x = ${x}.`}},
 'Proporcje':()=>{const a=R(2,9),b=R(2,9),k=R(2,8);return{q:`${a} zeszyty kosztują ${a*b} zł. Ile kosztuje ${a*k} zeszytów (zł)?`,a:b*a*k,ex:`1 zeszyt = ${b} zł, więc ${a*k}·${b} = ${a*b*k} zł.`}},
 'Notacja wykładnicza':()=>{const m=R(11,99)/10,n=R(3,8);return{q:`Zapisz ${f(m)} · 10^${n} jako zwykłą liczbę.`,a:Math.round(m*10**n),ex:`Przesuwamy przecinek o ${n} miejsc w prawo: ${Math.round(m*10**n)}.`}},
}},
8:{name:'Klasa 8',topics:{
 'Twierdzenie Pitagorasa':()=>{const t=P([[3,4,5],[5,12,13],[6,8,10],[8,15,17],[9,12,15],[7,24,25],[12,16,20]]);const v=Math.random()<.5;
   return v?{q:`Przyprostokątne trójkąta prostokątnego mają ${t[0]} i ${t[1]}. Ile ma przeciwprostokątna?`,a:t[2],ex:`c² = ${t[0]}² + ${t[1]}² = ${t[0]**2+t[1]**2} → c = ${t[2]}.`}
    :{q:`Przeciwprostokątna ma ${t[2]}, jedna przyprostokątna ${t[0]}. Ile ma druga?`,a:t[1],ex:`b² = ${t[2]}² − ${t[0]}² = ${t[1]**2} → b = ${t[1]}.`}},
 'Koło i okrąg':()=>{const r=R(2,12);const v=Math.random()<.5;return v?{q:`Pole koła o promieniu ${r} (przyjmij π ≈ 3,14). Podaj wynik.`,a:3.14*r*r,tol:.01,ex:`P = πr² = 3,14·${r*r} = ${f(3.14*r*r)}.`}
   :{q:`Obwód okręgu o promieniu ${r} (π ≈ 3,14)?`,a:2*3.14*r,tol:.01,ex:`L = 2πr = 2·3,14·${r} = ${f(6.28*r)}.`}},
 'Średnia i mediana':()=>{const n=P([5,5,6,7]);const a=Array.from({length:n},()=>R(1,6));const v=Math.random()<.5;const s=a.reduce((x,y)=>x+y,0);
   if(v)return{q:`Oceny Kuby: ${a.join(', ')}. Jaka jest średnia?`,a:s/n,tol:.01,ex:`Suma ${s} : ${n} = ${f(s/n)}.`,hint:'Podaj z dokładnością do 0,01 lub jako ułamek.'};
   const b=a.slice().sort((x,y)=>x-y),m=n%2?b[(n-1)/2]:(b[n/2-1]+b[n/2])/2;return{q:`Dane: ${a.join(', ')}. Jaka jest mediana?`,a:m,ex:`Po uporządkowaniu: ${b.join(', ')} → mediana ${f(m)}.`}},
 'Prawdopodobieństwo':()=>{const v=P([0,1,2]);
   if(v===0){const k=P([[1,'szóstkę',1],[2,'liczbę parzystą',3],[3,'liczbę większą niż 4',2],[4,'liczbę pierwszą',3]]);return{q:`Rzucamy kostką. Jakie jest prawdopodobieństwo, że wypadnie ${k[1]}?`,a:k[2]/6,ex:`${k[2]} korzystne z 6 możliwych → ${frac(k[2],6)}.`,hint:'Wpisz jako ułamek a/b.'}}
   const c=R(2,6),z=R(1,6),n=R(1,5);return{q:`W woreczku jest ${c} czerwonych, ${z} zielonych i ${n} niebieskich kul. Jakie jest prawdopodobieństwo wylosowania zielonej?`,a:z/(c+z+n),ex:`${z} z ${c+z+n} → ${frac(z,c+z+n)}.`,hint:'Wpisz jako ułamek a/b.'}},
 'Układ współrzędnych':()=>{const x1=R(-6,6),y1=R(-6,6),x2=R(-6,6),y2=R(-6,6);return{q:`Środek odcinka AB, gdzie A=(${x1}, ${y1}), B=(${x2}, ${y2}). Podaj pierwszą współrzędną (x).`,a:(x1+x2)/2,ex:`x = (${x1} + ${x2})/2 = ${f((x1+x2)/2)}.`}},
 'Graniastosłupy':()=>{const a=R(2,10),h=R(3,15);return{q:`Graniastosłup prawidłowy czworokątny: krawędź podstawy ${a}, wysokość ${h}. Objętość?`,a:a*a*h,ex:`V = Pp·h = ${a}²·${h} = ${a*a*h}.`}},
}}};
// zamiana zadania otwartego na zamknięte ABCD (egzamin)
function toMC(t){if(t.opts)return t;const a=t.a;let o=new Set();const good=typeof a==='string'?a:f(Math.abs(a-Math.round(a))>1e-9&&Math.abs(a*12-Math.round(a*12))<1e-9&&!t.tol?fr(a):a);
 o.add(good);let k=0;while(o.size<4&&k++<50){let d;if(typeof a==='string'){const [h,m]=a.split(':').map(Number);const x=h*60+m+P([-15,-10,10,15,30,-30,60]);d=Math.floor(x/60)+':'+String(x%60).padStart(2,'0')}
  else{const s=Math.abs(a)<5?P([1,-1,2,-2,0.5,-0.5]):Math.round(a*P([0.1,0.2,-0.1,-0.2,0.5]))||P([1,-1,2]);const v=a+s;d=good.includes('/')?fr(v):f(v)}o.add(d)}
 const opts=MZ.shuf([...o]);return{q:t.q.replace(/\s*\(wpisz[^)]*\)/,''),opts,a:opts.indexOf(good),ex:t.ex}}
function fr(x){for(let d=1;d<=60;d++){const n=Math.round(x*d);if(Math.abs(n/d-x)<1e-9)return frac(n,d)}return f(x)}
