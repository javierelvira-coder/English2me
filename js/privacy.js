// Privacidad y créditos: el texto, la aceptación del registro y la ventana que lo abre sin salir del formulario.
import {L} from './i18n.js';
// Versión del texto. Súbela solo si cambia lo que se guarda, para qué o quién lo ve: todos los usuarios tendrán que aceptarlo de nuevo.
export const TERMS='2026-12-29';
// Fecha que se enseña al pie. Cambia con cualquier retoque del texto y no pide aceptarlo de nuevo.
const DATE='2027-01-01';
// Persona responsable de los datos. La ley pide identificarla: no valen las iniciales.
const OWNER='Javier Elvira Camara';
export const MAIL='support@untidydesk.com';
const mail=`<a href="mailto:${MAIL}">${MAIL}</a>`,ul=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const day=()=>new Date(DATE+'T12:00').toLocaleDateString(L('es','en-GB'),{day:'numeric',month:'long',year:'numeric'});
const privacy=()=>`<p><b>${L('Untidy English es una app personal, gratuita y sin ánimo de lucro.','Untidy English is a personal, free, non-profit app.')}</b> ${L('El registro es solo por invitación y para mayores de 14 años.','Sign-up is by invitation only and for people aged 14 or over.')}</p>
 <p>${L('Tus datos no se venden, no se ceden ni se explotan. No hay publicidad, ni perfiles comerciales, ni herramientas de análisis o seguimiento. Solo se guarda lo necesario para que la app funcione.','Your data is not sold, shared or exploited. There is no advertising, no commercial profiling and no analytics or tracking tools. Only what the app needs to work is stored.')}</p>
 <h3>${L('Responsable','Who is responsible')}</h3><p>${OWNER}. ${L('Para consultas sobre tus datos','For questions about your data')}: ${mail}. ${L('Los problemas de la app se reportan desde Perfil.','Problems with the app are reported from Profile.')}</p>
 <h3>${L('Qué se guarda','What is stored')}</h3>${ul([
  L('Tu nickname, que ven los demás usuarios.','Your nickname, which other users can see.'),
  L('Tu PIN, que gestiona Firebase y nadie puede ver.','Your PIN, which Firebase manages and nobody can see.'),
  L('Tu progreso, puntos, racha, retos y último día de uso.','Your progress, points, streak, duels and last day of use.'),
  L('Los problemas que reportes, con el ejercicio, tu respuesta y el tipo de dispositivo y navegador.','The problems you report, with the exercise, your answer and the type of device and browser.'),
  L('La fecha en que aceptaste este texto y, si el administrador limita tu usuario, ese bloqueo.','The date you accepted this text and, if the administrator restricts your user, that restriction.'),
  L('La dirección IP al registrarte o entrar, que Google anota por seguridad.','The IP address when you sign up or log in, which Google records for security.')])}
 <p>${L('No se piden tu nombre, tu correo ni tu fecha de nacimiento.','Your name, email and date of birth are not requested.')}</p>
 <h3>${L('Para qué y con qué permiso','Why, and on what basis')}</h3><p>${L('Para que puedas practicar, seguir tu avance y competir con otros usuarios. Se hace con tu consentimiento, que puedes retirar cuando quieras eliminando tu usuario en Perfil.','So that you can practise, follow your progress and compete with other users. It is done with your consent, which you can withdraw at any time by deleting your user in Profile.')}</p>
 <h3>${L('Quién lo ve','Who can see it')}</h3><p>${L('Los demás usuarios ven tu nickname, puntos, racha, actividad reciente y retos. El administrador ve también tus reportes.','Other users see your nickname, points, streak, recent activity and duels. The administrator also sees your reports.')}</p>
 <h3>${L('Dónde se guarda','Where it is stored')}</h3><p>${L('En Firebase, de Google, que puede tratar los datos en Estados Unidos dentro del Marco de Privacidad de Datos UE-EE. UU. La web se publica en GitHub Pages y, si entras por untidydesk.com, pasa también por Cloudflare, que puede tratar los datos en Estados Unidos dentro del mismo marco. Los dos registran la IP de quien la visita. En tu dispositivo se guardan la sesión, tu progreso y tus ajustes, solo para que la app funcione.','In Firebase, by Google, which may process the data in the United States under the EU-US Data Privacy Framework. The website is hosted on GitHub Pages and, if you visit it at untidydesk.com, it also goes through Cloudflare, which may process the data in the United States under the same framework. Both log the IP address of their visitors. Your session, progress and settings are kept on your device, only so that the app works.')}</p>
 <p>${L('Los vídeos se cargan desde Vimeo o YouTube solo si pulsas «Ver vídeo». Entonces se aplican sus condiciones.','Videos load from Vimeo or YouTube only if you press “Watch the video”. Their terms then apply.')}</p>
 <h3>${L('Cuánto tiempo','How long')}</h3><p>${L('Hasta que elimines tu usuario. Los retos se borran antes, pasados unos 30 días. Si jugaste un reto, tu nickname puede seguir unos días en el historial privado de tu rival. Google puede tardar hasta 180 días en eliminar sus copias.','Until you delete your user. Duels are deleted earlier, after about 30 days. If you played a duel, your nickname may stay for a few days in the private history of your rival. Google may take up to 180 days to remove its copies.')}</p>
 <h3>${L('Tus derechos','Your rights')}</h3><p>${L('Puedes pedir acceso, corrección, borrado, limitación o una copia de tus datos en','You can ask for access, correction, deletion, restriction or a copy of your data at')} ${mail}. ${L('También puedes reclamar ante la','You can also complain to the')} <a href="https://www.aepd.es" target="_blank" rel="noopener">${L('Agencia Española de Protección de Datos','Spanish Data Protection Agency')}</a>.</p>
 <p class="muted small">${L('Versión del','Version of')} ${day()}.</p>`;
const by=`<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>`;
const credits=()=>ul([
  `<b>${L('Vídeos','Videos')}:</b> <a href="https://elllo.org" target="_blank" rel="noopener">elllo.org</a>. ${L('Se ven en el reproductor de Vimeo o YouTube y pertenecen a sus autores.','They play in the Vimeo or YouTube player and belong to their authors.')}`,
  `<b>${L('Voces','Voices')}:</b> ${L('sintéticas, creadas con Piper a partir de grabaciones de Alba y del corpus VCTK 0.92, de la Universidad de Edimburgo','synthetic, made with Piper from the Alba recordings and the VCTK 0.92 corpus, by the University of Edinburgh')} (${by}), ${L('y de Cori, de LibriVox (dominio público). Las del vocabulario, con Kokoro-82M (licencia Apache 2.0).','and from Cori, by LibriVox (public domain). Vocabulary words, with Kokoro-82M (Apache 2.0 licence).')}`,
  `<b>${L('Imágenes','Images')}:</b> ${L('las fotos de Vietnam y Escocia están creadas con inteligencia artificial.','the photos of Vietnam and Scotland were made with artificial intelligence.')}`,
  `<b>${L('Tipografías','Typefaces')}:</b> Schibsted Grotesk ${L('y','and')} Source Serif 4 (SIL Open Font License).`,
  `<b>Software:</b> Firebase, ${L('de','by')} Google (Apache 2.0).`])+
 `<p>${L('Untidy English no tiene relación con Cambridge ni con Trinity College London, ni cuenta con su aprobación. Sus nombres solo indican el nivel o el examen.','Untidy English is not affiliated with or endorsed by Cambridge or Trinity College London. Their names only indicate the level or the exam.')}</p>`;
export const page=()=>`<h1>${L('Privacidad y créditos','Privacy and credits')}</h1><div class="legal">${privacy()}<h2>${L('Créditos','Credits')}</h2>${credits()}</div>`;
// Las dos casillas del registro. Nunca salen marcadas.
export const boxes=()=>`<label class="tick"><input type="checkbox" id="age" required><span>${L('Tengo 14 años o más.','I am 14 or over.')}</span></label><label class="tick"><input type="checkbox" id="agree" required><span>${L('He leído la','I have read the')} <a href="#privacidad" data-privacy>${L('información de privacidad','privacy information')}</a> ${L('y acepto que se usen mis datos como se explica en ella.','and agree to my data being used as it explains.')}</span></label>`;
// El texto se abre encima del formulario, para no perder lo escrito.
let box;
export const close=()=>box?.open&&box.close();
document.addEventListener('click',e=>{if(!e.target.closest?.('[data-privacy]'))return;e.preventDefault();e.stopPropagation();
 if(!box){box=document.createElement('dialog');box.className='report';box.setAttribute('aria-labelledby','privacy-t');document.body.append(box);box.addEventListener('click',e=>{if(e.target==box||e.target.closest('[data-shut]')){e.stopPropagation();close()}})}
 box.innerHTML=`<h2 id="privacy-t" tabindex="-1">${L('Privacidad','Privacy')}</h2><div class="legal">${privacy()}</div><button class="primary" data-shut>${L('Cerrar','Close')}</button>`;box.showModal();box.scrollTop=0;box.querySelector('h2').focus({preventScroll:true})},true);
