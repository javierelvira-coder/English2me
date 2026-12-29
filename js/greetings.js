// Saludos de Hoy. Siempre en inglés, sea cual sea el idioma de la app. No toca la pantalla ni la red.
// En cada frase: {,n} pone «, Nick» y {n,} «Nick, » (sin usuario desaparecen); {r} es un rival;
// {u1.0:hit the books} es una expresión de la unidad 1, posición 0, que al tocarla muestra su significado.
// pri 1 es lo que no puede esperar y pri 2 lo importante; el resto se turna. duel añade un enlace para retar a {r}.
const G=(id,es,pri,when,lines,o={})=>({id,es,pri,when,lines,...o});
export const GREETINGS=[
G('first','Primer día',1,c=>c.first,['Welcome{,n}. Let\'s {u1.2:learn the ropes} with something short.','Good to have you here{,n}. Your first exercise takes a minute.','Hello{,n}. One step at a time: the first ones are easy.']),
G('newyear','Año Nuevo',1,c=>c.md=='01-01',['Happy New Year{,n}. First session of {y}?','{y} starts here{,n}. {u5.10:The sky\'s the limit}.']),
G('received','Te han retado',1,c=>c.inc,['{r} has challenged you{,n}. Are you in?','{n,}there\'s a new duel from {r}. Don\'t {u5.7:get cold feet}.','{r} wants to test you{,n}. The clock starts when you accept.']),
G('closingAhead','Reto a punto de acabar, ganas',1,c=>c.duel?.min<60&&c.duel.diff>0,['{m} min left and you\'re ahead of {r}{,n}. {u5.3:Stick to the plan}.','{n,}you lead by {k} with {m} min to go. Don\'t {u2.3:take it for granted}.']),
G('closingBehind','Reto a punto de acabar, no ganas',1,c=>c.duel?.min<60&&c.duel.diff<=0,['{m} min left against {r}{,n}. It\'s now or never.','{n,}you can still beat {r} {u5.6:in the nick of time}: {m} min to go.']),
G('won','Acabas de ganar un reto',1,c=>c.result?.w=='w'&&!c.today,['{n,}you beat {r}. Well played.','{r} will want a rematch{,n}. Enjoy the win.','One more duel in the bag{,n}. {r} fought hard.']),
G('lost','Acabas de perder un reto',1,c=>c.result?.w=='l'&&!c.today,['{r} won this time{,n}. Ask for a rematch?','{n,}losing to {r} may be {u2.5:a blessing in disguise}: now you know what to practise.','{r} took that one{,n}. The next one is {u5.2:up in the air}.'],{duel:1}),
G('tie','Acabas de empatar un reto',1,c=>c.result?.w=='t'&&!c.today,['{n,}you and {r} finished level. Time to settle it?','A tie with {r}{,n}. Neither of you gave an inch.'],{duel:1}),
G('ahead','Reto en curso, ganas',2,c=>c.duel?.diff>0,['{n,}you\'re {k} points ahead of {r}. Keep it that way.','{r} is {k} points behind you{,n}. {u4.6:Keep an eye on} the clock.','Ahead by {k}{,n}. {u5.3:Stick to the plan}.']),
G('behind','Reto en curso, pierdes',2,c=>c.duel?.diff<0,['{r} leads by {k}{,n}. Time to {u6.10:catch up}.','Don\'t {u6.2:give up}{,n}. {r} has {k} points more, and hard exercises are worth 30.','{n,}you\'re {k} points down against {r}. There\'s still time.']),
G('level','Reto en curso, empatados',2,c=>c.duel?.diff===0,['{n,}you and {r} are tied. The next exercise counts.','All square with {r}{,n}. {u5.1:Only time will tell}.']),
G('away2','2 o 3 días sin practicar',2,c=>c.away>=2&&c.away<=3,['Good to see you again{,n}. Let\'s {u6.7:get on with} it.','It\'s been {d} days{,n}. Ten minutes is enough to {u6.10:catch up}.','There you are{,n}. We kept your place.']),
G('away4','De 4 a 7 días sin practicar',2,c=>c.away>=4&&c.away<=7,['{d} days off{,n}. A short review and you\'re back.','Welcome back{,n}. Only {d} days: nothing is lost.','It\'s been {d} days{,n}. {u6.11:Carry on} where you left off.']),
G('away8','De 8 a 29 días sin practicar',2,c=>c.away>=8&&c.away<=29,['It\'s been a while{,n}. Start small today: one review.','Well, this is {u4.3:out of the blue}{,n}. Good to have you back.','{d} days isn\'t forever{,n}. You still know more than you think.']),
G('away30','Un mes o más sin practicar',2,c=>c.away>=30,['Long time no see{,n}. You\'ve {u1.8:come a long way}, so don\'t stop now.','Welcome back{,n}. No need to start {u1.3:from scratch}: your progress is still here.','{n,}it was worth coming back. Shall we begin with a review?']),
G('streakLate','Racha en juego, ya de noche',2,c=>c.streak>=2&&c.today<30&&c.hour>=19,['Your {s}-day streak ends tonight{,n}. {x} XP will save it.','{n,}there\'s still time to make it {s1} days. {x} XP is enough.','Don\'t {u5.4:leave it to the last minute}{,n}. Your {s}-day streak needs {x} XP.']),
G('milestone','Racha de 3, 7, 14, 30, 50 o 100 días',2,c=>[3,7,14,30,50,100].includes(c.streak)&&c.today>=30,['{s} days in a row{,n}. That\'s a habit now.','A {s}-day streak{,n}. {u5.10:The sky\'s the limit}.','{s} days without a break{,n}. It shows.']),
G('streak','Racha en juego',3,c=>c.streak>=2&&c.today<30&&c.hour<19,['{s} days in a row{,n}. Practise today and make it {s1}.','Day {s1} starts now{,n}. {x} XP keeps your streak going.','Your streak is {s} days long{,n}. One short session and it grows.']),
G('goalDone','Objetivo del día cumplido',3,c=>c.today>=100,['Goal reached{,n}. You can {u5.9:call it a day}.','{t} XP today{,n}. Nicely done.','That\'s today\'s goal done{,n}. Want to {u2.10:go the extra mile}?']),
G('goalNear','Cerca del objetivo del día',3,c=>c.today>=60&&c.today<100,['Only {g} XP to today\'s goal{,n}.','Almost there{,n}. {g} XP and you\'re done.','{n,}you\'re {g} XP from the goal. Don\'t {u6.1:put off} the last bit.']),
G('started','Has empezado hoy',3,c=>c.today>0&&c.today<60,['Good start{,n}. {t} XP so far.','You\'re {u1.9:making headway}{,n}. Keep going.','{t} XP already{,n}. {u6.11:Carry on}.']),
G('due','Muchos repasos pendientes',3,c=>c.due>=10,['You have {q} reviews today{,n}. Don\'t {u6.9:fall behind}.','{q} reviews{,n}. Your memory will thank you {u1.5:in the long run}.','{n,}{q} exercises are ready to see you again.']),
G('levelNear','Cerca del siguiente nivel',3,c=>c.lvLeft>0&&c.lvLeft<=60,['Level {l} is {v} XP away{,n}.','{v} XP more and you reach level {l}{,n}.','Level {l} is {u5.0:on the horizon}{,n}. {v} XP to go.']),
G('starOne','A un ejercicio de una estrella',3,c=>c.star?.k==1,['One more exercise and you earn a star in unit {su}{,n}.','{n,}you\'re one correct answer from a star in unit {su}.']),
G('starNear','A 2 o 3 ejercicios de una estrella',3,c=>c.star?.k>=2,['{sk} exercises to a new star in unit {su}{,n}.','A star is within reach in unit {su}{,n}. You need {sk} more exercises.']),
G('dailyRival','Alguien ya ha hecho el reto del día',3,c=>c.daily&&!c.dailyDone,['{r} got {dk} out of 10 in today\'s challenge{,n}. Your turn.','Today\'s challenge{,n}: {r} scored {dk}. What about you?']),
G('daily','Reto del día sin hacer',3,c=>!c.daily&&!c.dailyDone&&!c.first,['Today\'s challenge is open{,n}. Ten questions.','Have you tried today\'s challenge{,n}?','Ten questions, ten minutes{,n}. Today\'s challenge is waiting.']),
G('chase','Alguien va justo por delante',3,c=>c.up&&!c.busy,['{r} is {ug} XP ahead of you this week{,n}. Fancy a duel?','{n,}you could overtake {r} this week. It\'s only {ug} XP.','{r} is just ahead{,n}: {ug} XP. Time to {u6.10:catch up}.'],{duel:1}),
G('chased','Alguien va justo por detrás',3,c=>c.down&&!c.busy,['{r} is right behind you{,n}: {ug} XP.','{u4.6:Keep an eye on} {r}{,n}. Only {ug} XP between you.'],{duel:1}),
G('suggest','Sugerir un reto',3,c=>c.rival&&!c.busy,['How about a duel with {r}{,n}?','Time to {u2.6:bite the bullet}{,n}. Challenge {r}.','{r} is free for a duel{,n}. One hour, six, or a whole day?','{n,}you and {r} haven\'t played this week. Who would win?'],{duel:1}),
G('lead','Vas en cabeza esta semana',3,c=>c.lead,['You\'re leading the week{,n}. Hold on to it.','Top of the ranking{,n}. Everyone wants your place.','First place{,n}. You\'re {u7.1:second to none} this week.']),
G('monday','Lunes',3,c=>c.dow==1&&!c.today,['New week, new ranking{,n}. Everyone starts from zero.','Happy Monday{,n}. Let\'s start well.']),
G('friday','Viernes',3,c=>c.dow==5&&!c.today,['It\'s Friday{,n}. One last session before the weekend?','Friday at last{,n}. Ten minutes and you\'re free.']),
G('weekend','Fin de semana',3,c=>(c.dow==0||c.dow==6)&&!c.today,['Enjoy your weekend{,n}. Ten minutes won\'t hurt.','A weekend session{,n}? That\'s {u2.10:going the extra mile}.']),
G('morning','Por la mañana',3,c=>c.hour>=5&&c.hour<12&&!c.today,['Morning{,n}. Ready to {u1.0:hit the books}?','Good morning{,n}. Ten minutes now and it\'s done.','Good morning{,n}. A little English with breakfast?']),
G('afternoon','Por la tarde',3,c=>c.hour>=12&&c.hour<20&&!c.today,['Good afternoon{,n}. Time for a short session?','Hi{,n}. What shall we practise today?','Afternoon{,n}. It\'s easy to {u1.11:lose track of time}, so let\'s begin.']),
G('evening','Por la noche',3,c=>c.hour>=20&&c.hour<23&&!c.today,['Good evening{,n}. Ten minutes before you {u5.9:call it a day}?','Evening{,n}. A quiet moment for some reading?']),
G('late','De madrugada',2,c=>c.hour>=23||c.hour<5,['Still up{,n}? No need to {u1.1:pull an all-nighter}.','It\'s late{,n}. One quick review, then get some sleep.']),
G('any','Cualquier día, con una expresión',3,c=>!c.first&&c.today<100,['Let\'s {u2.4:play it by ear} today{,n}. One step, and then we\'ll see.','Reading, listening or grammar{,n}? {u5.11:Make up your mind}.','Small steps{,n}. They all add up {u7.3:at the end of the day}.','If a word doesn\'t {u4.0:ring a bell} today, it will tomorrow{,n}.','No plan for today{,n}? {u6.4:Figure out} what you got wrong last time.'])
];
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
// El mismo saludo se mantiene durante cada tramo del día; al cambiar la situación, cambia.
export const choose=(c,seed)=>{const ok=GREETINGS.filter(g=>g.when(c)),p=Math.min(...ok.map(g=>g.pri)),a=ok.filter(g=>g.pri==p),g=a[hash(seed+'s')%a.length];return g&&{g,line:g.lines[hash(seed+g.id)%g.lines.length]}};
// Cada situación habla de su propio rival.
const rivalOf=(g,c)=>({received:c.inc,won:c.result,lost:c.result,tie:c.result,dailyRival:c.daily,chase:c.up,chased:c.down,suggest:c.rival}[g.id]||c.duel);
export const fill=(line,g,c,esc,gloss)=>{const r=rivalOf(g,c),n=c.n&&esc(c.n),v={r:r?.nick&&esc(r.nick),k:Math.abs(c.duel?.diff||0),m:Math.max(1,c.duel?.min||0),d:c.away,s:c.streak,s1:c.streak+1,x:30-c.today,t:c.today,g:100-c.today,q:c.due,l:c.level+1,v:c.lvLeft,su:c.star?.u,sk:c.star?.k,dk:c.daily?.k,ug:r?.gap,y:c.y};
 let s=line.replace('{,n}',n?', '+n:'').replace('{n,}',n?n+', ':'').replace(/\{(u\d)\.(\d+):([^}]+)\}/g,(_,u,i,t)=>gloss(u,+i,t)).replace(/\{(\w+)\}/g,(_,k)=>v[k]??'');
 return{html:line.startsWith('{n,}')&&!n?s.replace(/^\w/,x=>x.toUpperCase()):s,rival:g.duel&&r?.s?r:null}};
