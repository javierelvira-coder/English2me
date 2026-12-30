// Paths de aprendizaje: fichas, títulos de todas las unidades y reglas que ve el usuario. Las cuentas están en store.js.
// units: [título, tema en español, tema en inglés, identificador]. Sin identificador, la unidad sale como «Próximamente».
// extra: opcionales, que se abren al superar el path. rank ordena la dificultad. ask: preguntas de ejemplo [frase, opciones].
import {L} from './i18n.js';
const P=(id,group,rank,next,name,desc,level,note,units,extra,ask)=>({id,group,rank,next,units,extra,ask,get name(){return L(...name)},get desc(){return L(...desc)},get level(){return L(...level)},get note(){return L(...note)}});
const NOWRITE=['No incluye writing ni speaking.','Writing and speaking are not included.'],CLASS=['Sigue el temario de clase.','It follows the school syllabus.'];
export const GROUPS=()=>({gen:L('Inglés general','General English'),cole:L('ESO y Bachillerato','ESO and Bachillerato'),pro:L('Trabajo','Work')});
export const PATHS=[
P('a2','gen',1,['b1'],['Básico (A1-A2)','Elementary (A1–A2)'],['Aprende a presentarte, comprar, viajar y contar lo que haces cada día.','Learn to introduce yourself, shop, travel and talk about your day.'],['No necesitas saber inglés.','You do not need any English.'],['Explicaciones en español y audios lentos.','Explanations in Spanish and slow recordings.'],[
 ['Nice to meet you','Be, pronombres y artículos','Be, pronouns and articles','u16'],
 ['My people',"Have got, posesivos y genitivo 's","Have got, possessives and 's",'u17'],
 ['Every day','Present simple y adverbios de frecuencia','Present simple and adverbs of frequency','u18'],
 ['Around the corner','There is, there are y preposiciones de lugar','There is, there are and prepositions of place','u19'],
 ['Turn left!','Can, imperativo y pronombres de objeto','Can, imperatives and object pronouns','u20'],
 ['How much is it?','Some, any, much y many','Some, any, much and many','u21'],
 ['Right now','Present continuous y present simple','Present continuous and present simple','u49'],
 ['Last weekend','Past simple: be y verbos regulares','Past simple: be and regular verbs','u50'],
 ['Where did you go?','Past simple: irregulares y preguntas','Past simple: irregular verbs and questions','u51'],
 ['Bigger and better','Comparativos y superlativos','Comparatives and superlatives','u52'],
 ['See you on Saturday?','Going to y will','Going to and will','u53'],
 ['Look after yourself','Should, must y have to','Should, must and have to','u54']],[
 ['My story so far','Reto: mezclar presente, pasado y futuro','Challenge: mix present, past and future','u93'],
 ['From airport to hotel','Situación: llegar y resolver un problema con la reserva','Situation: arrive and solve a booking problem','u94']],
 [['My name ___ Laura.','is / are'],['She ___ coffee every morning.','drinks / drink'],['How ___ is this T-shirt?','much / many']]),
P('b1','gen',2,['b2','bach1'],['Intermedio (B1)','Intermediate (B1)'],['Gana soltura en situaciones cotidianas y prepárate para un examen B1.','Become more fluent in everyday situations and prepare for a B1 exam.'],['Te defiendes con frases sencillas (A2).','You can manage with simple sentences (A2).'],NOWRITE,[
 ['My kind of weekend','Presentes y verbos de estado','Present tenses and state verbs','u8'],
 ["You won't believe this",'Past simple y past continuous','Past simple and past continuous','u9'],
 ['Been there, done that','Present perfect','Present perfect','u10'],
 ['If all goes well','Futuros y primer condicional','Future forms and first conditional','u11'],
 ['Take my advice','Modales de consejo, obligación y posibilidad','Modals of advice, obligation and possibility','u27'],
 ['Good value?','Comparar, too y enough','Comparing, too and enough','u60'],
 ['The person who helped me','Relativas con who, which y that','Relative clauses with who, which and that','u61'],
 ['What would you do?','Segundo condicional','Second conditional','u62'],
 ["How it's made",'Pasiva en presente y pasado','Present and past passive','u63'],
 ['She said what?','Estilo indirecto básico y phrasal verbs','Basic reported speech and phrasal verbs','u64']],[
 ['Against the clock','Reto: práctica mixta con tiempo','Challenge: mixed practice against the clock','u95'],
 ["Something's gone wrong",'Situación: perder la cartera, ir al médico y reclamar','Situation: lose your wallet, see a doctor and complain','u96']],
 [['I ___ this game! It\'s great.','love / am loving'],['While I ___ home, I saw a fox.','was walking / walked'],['I\'ve lived here ___ 2020.','since / for']]),
P('b2','gen',3,['c1','pro'],['Intermedio alto (B2)','Upper intermediate (B2)'],['Entiende textos y conversaciones reales, defiende tu opinión y prepárate para un examen B2.','Understand real texts and conversations, defend your opinion and prepare for a B2 exam.'],['Tienes un B1.','You have a B1 level.'],NOWRITE,[
 ['A trip to remember','Tiempos narrativos','Narrative tenses','u33'],
 ['Getting used to it','Perfectos y used to, be used to, get used to','Perfect tenses and used to, be used to, get used to','u34'],
 ['Ten years from now','Futuros avanzados','Advanced future forms','u35'],
 ['Unless you ask','Condicionales, wish y alternativas a if','Conditionals, wish and alternatives to if','u36'],
 ['Get it fixed','Pasiva y have something done','Passive and have something done','u37'],
 ['So they claim','Estilo indirecto y verbos para citar','Reported speech and reporting verbs','u73'],
 ["It can't be true",'Modales de deducción y especulación','Modals of deduction and speculation','u74'],
 ['Easy to talk to','Gerundio, infinitivo y phrasal verbs','Gerund, infinitive and phrasal verbs','u75'],
 ['Which is why…','Relativas, conectores y énfasis','Relative clauses, linkers and emphasis','u76'],
 ['Word by word','Formación de palabras y colocaciones','Word formation and collocations','u77']],[
 ['One step from C1','Reto: primeras inversiones y condicionales mixtos','Challenge: first inversions and mixed conditionals','u97'],
 ['Flat hunting','Situación: buscar piso, negociar y convivir','Situation: find a flat, negotiate and live together','u98']],
 [['I\'m not used to ___ so early.','getting up / get up'],['We ___ our car repaired last week.','had / did'],['He denied ___ the window.','breaking / to break']]),
P('c1','gen',4,['pro'],['Avanzado (C1)','Advanced (C1)'],['Domina los matices del inglés y prepárate para el Cambridge C1 Advanced.','Master the finer points of English and prepare for Cambridge C1 Advanced.'],['Tienes un B2.','You have a B2 level.'],NOWRITE,[
 ['Looking back on it','Tiempos narrativos y perfectos avanzados','Narrative tenses and advanced perfect forms','u12'],
 ['Rarely do we agree','Inversión enfática','Emphatic inversion','u13'],
 ['Had I known','Condicionales mixtos e invertidos','Mixed and inverted conditionals','u14'],
 ['What really sells','Oraciones escindidas y énfasis','Cleft sentences and emphasis','u15'],
 ['Thought to be lost','Pasiva impersonal y have something done','Impersonal passive and have something done','u48'],
 ['Seen from afar','Participios y nominalización','Participles and nominalisation','u88'],
 ['They must have known','Modales en pasado y especulación','Past modals and speculation','u89'],
 ['Unthinkable','Formación de palabras','Word formation','u90'],
 ['Strong evidence','Colocaciones y preposiciones dependientes','Collocations and dependent prepositions','u91'],
 ['Choose your words','Registro, matices e idioms','Register, nuance and idioms','u92']],[
 ['Say it without saying it','Reto: ironía y sobrentendidos','Challenge: irony and hidden meanings','u99'],
 ['The panel discussion','Situación: seguir una mesa redonda','Situation: follow a panel discussion','u100']],
 [['Rarely ___ such a clear explanation.','have I heard / I have heard'],['___ for your help, I would have failed.','But / Except'],['It was the first time she ___ snow.','had seen / has seen']]),
P('eso1','cole',1,['eso3'],['1º y 2º de ESO','Years 1 and 2 of ESO'],['Refuerza lo que ves en clase, con la teoría a mano para tus exámenes.','Practise what you see in class, with the theory at hand for your exams.'],['Estás en 1º o 2º de ESO.','You are in year 1 or 2 of ESO.'],CLASS,[
 ['A new school year','Be, have got y posesivos','Be, have got and possessives','u22'],
 ['A day in my life','Present simple y adverbios de frecuencia','Present simple and adverbs of frequency','u23'],
 ['My town','There is, there are, can y preposiciones','There is, there are, can and prepositions','u24'],
 ["What's for lunch?",'Contables, incontables, some, any y how much','Countable, uncountable, some, any and how much','u25'],
 ['Then and now','Present continuous e introducción al pasado','Present continuous and introduction to the past','u26'],
 ['Online, offline','Present simple y continuous','Present simple and continuous','u55'],
 ['Once upon a time','Past simple y past continuous','Past simple and past continuous','u56'],
 ['Wild world','Comparativos, superlativos y cantidad','Comparatives, superlatives and quantity','u57'],
 ['Rules of the game','Must, have to, should y can','Must, have to, should and can','u58'],
 ['The world of tomorrow','Will, be going to y primer condicional','Will, be going to and first conditional','u59']],[
 ['Mystery at school','Reto: un caso que mezcla los tiempos verbales','Challenge: a case that mixes the tenses','u101'],
 ['A week in Dublin','Situación: vivir una semana con una familia irlandesa','Situation: spend a week with an Irish family','u102']],
 [['There ___ two parks in my town.','are / is'],['We ___ football yesterday.','played / play'],['An elephant is ___ than a lion.','bigger / more big']]),
P('eso3','cole',2,['bach1','b1'],['3º y 4º de ESO','Years 3 and 4 of ESO'],['Afianza la gramática de la ESO y llega con buena base a Bachillerato.','Consolidate ESO grammar and reach Bachillerato well prepared.'],['Estás en 3º o 4º de ESO.','You are in year 3 or 4 of ESO.'],CLASS,[
 ['Have you ever…?','Present perfect y past simple','Present perfect and past simple','u28'],
 ['House rules','Modales de obligación, consejo y permiso','Modals of obligation, advice and permission','u29'],
 ['One planet','Primer y segundo condicional','First and second conditional','u30'],
 ['Lights, camera, action','Relativas y pronombres indefinidos','Relative clauses and indefinite pronouns','u31'],
 ['Who invented it?','Pasiva en presente y pasado','Present and past passive','u32'],
 ['Before they were famous','Past perfect y used to','Past perfect and used to','u65'],
 ['At the crossroads','Los tres condicionales','The three conditionals','u66'],
 ['Could it be true?','Modales de deducción','Modals of deduction','u67'],
 ['Breaking news','Estilo indirecto','Reported speech','u68'],
 ['Next stop: the future','Gerundio, infinitivo y conectores','Gerund, infinitive and linkers','u69']],[
 ['Ready for Bachillerato?','Reto: nivel de entrada a Bachillerato','Challenge: Bachillerato entry level','u103'],
 ['The exchange student','Situación: recibir a un estudiante de intercambio','Situation: welcome an exchange student','u104']],
 [['Have you ever ___ sushi?','eaten / ate'],['If I ___ rich, I would travel.','were / am'],['The phone ___ invented in 1876.','was / is']]),
P('bach1','cole',3,['bach2'],['1º de Bachillerato','1st year of Bachillerato'],['Repasa la gramática del curso y gana vocabulario para subir nota.','Review the grammar of the year and learn vocabulary to improve your marks.'],['Has terminado 4º de ESO.','You have finished ESO.'],CLASS,[
 ['Time to look back','Pasados y present perfect','Past tenses and present perfect','u1'],
 ['What if…?','Condicionales y wish','Conditionals and wish','u2'],
 ['It is said that…','Pasiva y estilo indirecto','Passive and reported speech','u3'],
 ['Whoever did it…','Relativas y modales de deducción','Relative clauses and modals of deduction','u4'],
 ['What happens next?','Futuros y modales de obligación','Future forms and modals of obligation','u5'],
 ['Worth trying','Gerundio, infinitivo y phrasal verbs','Gerund, infinitive and phrasal verbs','u6'],
 ['The more, the better','Comparar, cuantificar y conectar ideas','Comparing, quantifying and linking ideas','u7'],
 ['Building words','Formación de palabras y vocabulario académico','Word formation and academic vocabulary','u70'],
 ['Do you mind if I ask?','Preguntas indirectas, question tags y respuestas cortas','Indirect questions, question tags and short answers','u71'],
 ['Putting it all together','Repaso mixto con textos más largos','Mixed review with longer texts','u72']],[
 ['Aiming higher','Reto: condicionales mixtos y transformaciones difíciles','Challenge: mixed conditionals and hard transformations','u105'],
 ['A summer abroad','Situación: solicitar un campamento y organizar el viaje','Situation: apply for a summer camp and plan the trip','u106']],
 [['We ___ each other since primary school.','have known / know'],['I wish I ___ more time.','had / have'],['He asked me where ___.','I lived / did I live']]),
P('bach2','cole',3.5,['c1','pro'],['2º de Bachillerato','2nd year of Bachillerato'],['Combina toda la gramática y llega con seguridad a la prueba de acceso a la universidad.','Combine all the grammar and feel confident in the university entrance exam.'],['Has terminado 1º de Bachillerato.','You have finished the 1st year of Bachillerato.'],['Textos más largos y ejercicios de transformación.','Longer texts and transformation exercises.'],[
 ['Growing up today','Repaso mixto de tiempos verbales','Mixed review of verb tenses','u38'],
 ["As long as you're well",'Condicionales, wish y alternativas a if','Conditionals, wish and alternatives to if','u39'],
 ['Given a chance','Pasiva con dos objetos e impersonal','Passive with two objects and impersonal passive','u40'],
 ['Fact or fake?','Verbos para citar y estilo indirecto avanzado','Reporting verbs and advanced reported speech','u41'],
 ['Far from home','Relativas reducidas y participios','Reduced relative clauses and participles','u42'],
 ['It could have been different','Modales perfectos','Perfect modals','u78'],
 ['On top of that','Conectores y cohesión','Linkers and cohesion','u79'],
 ['Not only that','Énfasis e introducción a la inversión','Emphasis and introduction to inversion','u80'],
 ['The next step','Transformaciones y formación de palabras','Transformations and word formation','u81'],
 ['Ready for the exam','Práctica con el formato de la prueba de acceso','Practice with the entrance exam format','u82']],[
 ['Beyond the exam','Reto: textos de divulgación cercanos al C1','Challenge: popular science texts close to C1','u107'],
 ['First week at university','Situación: matrícula, piso y primeras clases','Situation: enrolment, flat and first classes','u108']],
 [['You ___ have told me! I was worried.','should / must'],['She was ___ a second chance.','given / giving'],['___ the rain, we went out.','Despite / Although']]),
P('pro','pro',4,['c1'],['Profesional (B2-C1)','Professional (B2–C1)'],['Desenvuélvete en reuniones, correos, presentaciones y negociaciones.','Handle meetings, emails, presentations and negotiations.'],['Tienes un B2, o un B1 muy sólido.','You have a B2 level, or a very solid B1.'],['Situaciones de trabajo, no temario escolar.','Work situations, not a school syllabus.'],[
 ['Small talk, big contacts','Presentarse y hacer contactos','Introductions and networking','u43'],
 ['Kind regards','Correos y mensajes','Emails and messages','u44'],
 ['Can I come in here?','Reuniones: intervenir, discrepar y resumir','Meetings: joining in, disagreeing and summing up','u45'],
 ["You're on mute",'Llamadas y videollamadas','Phone and video calls','u46'],
 ['Moving on to…','Presentaciones','Presentations','u47'],
 ['What the numbers say','Datos e informes','Data and reports','u83'],
 ['On time, on budget','Proyectos y plazos','Projects and deadlines','u84'],
 ['Meet me halfway','Ofertas y negociación','Offers and negotiation','u85'],
 ['Let me look into it','Clientes e incidencias','Clients and problems','u86'],
 ['Room for improvement','Entrevistas, equipo y feedback','Interviews, teams and feedback','u87']],[
 ['Crisis meeting','Reto: gestionar una incidencia grave','Challenge: manage a serious incident','u109'],
 ['The business trip','Situación: viaje, visita al cliente y comida de trabajo','Situation: trip, client visit and business lunch','u110']],
 [['I\'m writing with ___ to your offer.','regard / respect'],['Could we ___ the meeting to Friday?','postpone / delay'],['Sales have risen ___ 5 %.','by / in']])];
export const PATH=Object.fromEntries(PATHS.map(p=>[p.id,p]));
export const RULES=()=>[
 [L('Tú eliges.','You choose.'),L('Empieza por el path que prefieras y cambia cuando quieras. Si dejas uno a medias, podrás retomarlo donde lo dejaste.','Start with the path you prefer and change whenever you like. If you leave one halfway, you can pick it up where you left off.')],
 [L('Paso a paso.','Step by step.'),L('Los ejercicios van en orden y no se pueden saltar. Si no sabes uno, pulsa «No lo sé» y sigue.','Exercises come in order and cannot be skipped. If you do not know one, tap “I don\'t know” and carry on.')],
 [L('Fallar no te frena.','Mistakes do not stop you.'),L('Verás la solución, y ese ejercicio volverá más adelante para que lo recuperes.','You will see the answer, and that exercise will come back later so that you can get it right.')],
 [L('80 % para avanzar.','80% to move on.'),L('La siguiente unidad se abre cuando has hecho todos los ejercicios y tienes bien al menos el 80 %. El vídeo es voluntario.','The next unit opens when you have done every exercise and got at least 80% right. The video is optional.')],
 [L('Un poco de todo.','A bit of everything.'),L('Para superar el path necesitas además un 60 % en gramática, reading, listening y expresiones.','To pass the path you also need 60% in grammar, reading, listening and expressions.')],
 [L('Sin exámenes.','No exams.'),L('Cuenta lo que vas resolviendo, no una prueba final.','What counts is what you solve along the way, not a final test.')],
 [L('Los puntos son para competir.','Points are for competing.'),L('Suben tu nivel y tu puesto en el ranking, pero no sirven para superar el path.','They raise your level and your place in the ranking, but they do not help you pass the path.')],
 [L('¿Y después?','And then?'),L('Al superar un path se abren sus unidades opcionales y te propondremos el siguiente. También podrás repasarlo.','When you pass a path, its optional units open and we suggest the next one. You can also review it.')]];
