(function () {
'use strict';

// Idioma: valencià per defecte; ?lang=es en enllaços compartits. No es guarda res al mòbil.
var LANG = /[?&]lang=es(&|$)/.test(location.search) ? 'es' : 'va';
var BASE = location.origin + location.pathname;

// ---------- textos de la interfície ----------
var T = {
  va: {
    lema: "Què falta a Muro? Digues-ho ací, sense donar el teu nom.",
    carregant: "Carregant…", tornar: "Tornar", compartir: "Compartir per WhatsApp",
    errXarxa: "No s'ha pogut connectar. Comprova la connexió i torna-ho a provar.",
    enquestes: "Enquestes", propostes: "Propostes",
    formacio: "Informació", formacioSub: "Com funciona l'Ajuntament, en imatges curtes",
    grups: "Grups", grupsSub: "Seguix el treball fet",
    programa: "Programa", programaSub: "D'on ix cada mesura",
    preguntes: "Pregunta com funciona", preguntesSub: "Respostes clares",
    ple: "El ple, en clar", pleSub: "Què s'ha votat",
    mapa: "Mapa", mapaSub: "Propostes per llocs",
    novetats: "Novetats", novTipus: { enquesta: "Enquesta nova", formacio: "Informació nova", grup: "Proposta d'un grup", ple: "El ple, en clar" }, parts: "parts", totesNovetats: "Veure totes les novetats", capNovetats: "Encara no hi ha novetats.",
    mesos: ["gen.", "febr.", "març", "abr.", "maig", "juny", "jul.", "ag.", "set.", "oct.", "nov.", "des."],
    oberta: "Enquesta oberta", contestar: "Contestar",
    // portada per nivells (23 nov., fase 2)
    enqActives: "Enquestes actives", enqSub: "Contesta en un minut", propSub: "Sense donar el teu nom",
    guardaMobil: "Guarda-la al mòbil", guardaPC: "Guarda-la a l'ordinador", guardaTit: "Tin-la a mà amb un accés directe",
    guardaIos1: "Toca el botó Compartir", guardaIos1b: "(el quadrat amb la fletxa, a la barra de Safari)", guardaIos2: "Baixa i toca «Afegeix a la pantalla d'inici»",
    guardaIos3: "Toca «Afegeix». Ja tens la icona al mòbil.", guardaIosObri: "Obri este enllaç a Safari: dins d'altres apps no apareix el botó Compartir.",
    guardaApp: "Estàs dins d'una altra app (WhatsApp, Instagram, Facebook). Obri l'enllaç al navegador del mòbil (menú ⋮ o «Obrir al navegador») i torna a tocar este botó.",
    guardaAnd: "Obri el menú del navegador (⋮) i toca «Instal·la l'aplicació» o «Afegeix a la pantalla d'inici».", guardaPCtxt: "Busca «Instal·la Muro Participa» a la barra d'adreces o al menú del navegador.",
    comVols: "Com vols participar?", nivellsNota: "Tu tries fins on vols arribar. Sense pressions. Sense judicis.",
    nv1: "Estar informat", nv1s: "Novetats, el ple i el treball dels grups",
    nv1t: "Seguix què passa a Muro i el treball de cada grup, sense cap compromís. Ningú no sabrà que ens segueixes si no vols.",
    nv2: "Participar anònimament", nv2s: "Enquestes i propostes",
    nv2t: "Contesta enquestes i fes propostes. No et demanem el nom ni cap dada.",
    nv3: "Pertànyer a un grup de treball", nv3s: "Treballa un tema del poble, amb formació",
    nv3t: "Cada grup treballa un tema del poble i en trau propostes per al programa. Per a entrar cal que sapiguem qui eres.",
    nv3passos: ["Partim del que ens vau dir a les enquestes.", "Estudiem el tema amb formació i amb els documents de l'Ajuntament.",
                "Fem propostes i triem les més importants.", "L'assemblea les vota i les aprovades passen al programa."],
    nv3conf: "El grup treballa per WhatsApp i videoconferència. El que es parla al grup es queda al grup.",
    nv4: "Membre de l'assemblea", nv4s: "Vota les propostes dels grups",
    nv4t: "L'assemblea vota les propostes que tanquen els grups i aprova el programa, capítol a capítol. Cada vot és anònim. Per a entrar cal que sapiguem qui eres.",
    nv5: "Participant polític", nv5s: "Implica't en la política municipal",
    nv5t: "Implica't en la política municipal, també com a possible candidat.",
    queFaGrup: "Com treballa un grup", veureGrups: "Els grups i què estudien", vullEntrar: "Vull entrar",
    jaGrup: "Ja soc d'un grup", jaGrupSub: "Entra amb el codi del grup", jaMembre: "Ja soc membre", jaMembreSub: "Entra amb el codi d'assemblea",
    ferUna: "Fer una proposta", propostaText: "Quin problema veus i quina solució proposes. Sense nom ni contacte.",
    segueixSub: "Amb el número que vas rebre", totesEnq: "Totes les enquestes", totesEnqSub: "Obertes i amb resultats",
    novetatsSub: "L'últim que s'ha publicat", infoSub: "Pròxims actes i xarxes",
    enllacDirecte: "Enllaç directe:", altraEnq: "Hi ha una altra enquesta oberta", escriunos: "Escriu-nos",
    preguntesN: "preguntes · anònima", fins: "Fins al",
    congelat: "Període electoral: l'app no publica novetats ni accepta enviaments fins després de les eleccions.",
    enviar: "Enviar", seguent: "Enviar respostes",
    gracies: "Gràcies per participar! Junts decidim, junts construïm.",
    veureResultats: "Vore els resultats", resultats: "Resultats", participants: "persones han participat", participant1: "persona ha participat",
    tancada: "Esta enquesta ja no està oberta.", obligatoria: "obligatòria", altres: "Altres",
    escriu: "Escriu-ho ací", si: "Sí", no: "No", falta: "Falta contestar una pregunta obligatòria.",
    ambResultats: "Enquestes amb resultats", capEnquesta: "Ara mateix no hi ha cap enquesta oberta.",
    anonimEnq: "Anònima: guardem què respons, no qui respon.",
    ferProposta: "Fes una proposta", tema: "Tema", problemaQ: "Quin problema veus?",
    solucioQ: "Quina solució proposes?", lloc: "Lloc del poble (si vols)", capLloc: "— Cap lloc concret —",
    normesProp: "Accepte les normes: sense noms ni atacs a persones. Diem què falta i què proposem.",
    avisNoms: "No escrigues noms ni dades personals. Llegim cada proposta abans de publicar-la.",
    teuNum: "Proposta enviada. El teu número és", segueix: "Seguix la teua proposta",
    numero: "Número", buscar: "Buscar", publicades: "Propostes publicades", capProposta: "Encara no n'hi ha cap.",
    noTrobada: "No trobem eixa proposta.", pendentRev: "pendent de revisió",
    capFormacio: "Encara no hi ha peces d'informació.", temaAltres: "Altres",
    notaDocs: "Cada enllaç obri el document a la seua font oficial.", veure: "Obrir", noFormacio: "Esta informació ja no està disponible.",
    infografia: ["infografia", "infografies"], video: ["vídeo", "vídeos"], document: ["document", "documents"], tocaImatge: "Toca una imatge per a vore-la més gran.",
    capGrup: "Els grups de treball comencen després de l'acte del 21 de novembre.",
    tancades: "propostes tancades", tancada1: "proposta tancada", voreGrup: "Vore el grup",
    grupsIntro: "Toca un grup per a vore què estudia, què ens vau dir i les propostes que tanca.", queDiu: "Què ens vau dir", estudiant: "Què estem estudiant",
    propGrup: "Propostes del grup", alPrograma: "Al programa", veins: "Propostes dels veïns",
    proposarGrup: "Envia una proposta a este grup", capEstudi: "El grup tot just comença.",
    notaPublica: "El treball intern del grup no es publica: ací ixen només les propostes que el grup tanca i les que passen al programa.",
    membres: "Membres", gestio: "Gestió", mesMarcats: "Els problemes més marcats",
    notaIndic: "Cada persona podia marcar més d'un problema. Les dades són de qui ha contestat, no de tot Muro.",
    notaIndic2: "Percentatges sobre les persones que han contestat l'enquesta. Les dades són de qui ha contestat, no de tot Muro.",
    programaBuit: "El programa es publicarà a partir de febrer, amb cada mesura enllaçada a la proposta o l'enquesta d'on ix.",
    pleBuit: "Encara no hi ha cap resum de ple.", font: "Font",
    ferPregunta: "Pregunta com funciona l'Ajuntament", laPregunta: "La teua pregunta",
    normesPreg: "Accepte les normes: sense noms ni atacs a persones.",
    pregEnviada: "Pregunta enviada. La contestarem ací. Número:", respostes: "Preguntes contestades",
    capPregunta: "Encara no hi ha preguntes contestades.",
    actes: "Pròxims actes", aniré: "Hi aniré", apuntat: "Gràcies! T'hem comptat.", capActe: "Ara mateix no hi ha actes anunciats.",
    xarxes: "Xarxes", quiSom: "Qui som",
    quiSomText: "Projecte Xarxa 2027 és un projecte de participació ciutadana de Muro d'Alcoi. Junts decidim, junts construïm.",
    privacitat: "Privacitat", info: "Actes i xarxes", acces: "Accés amb codi",
    anonim: "L'app no et demana ni guarda cap dada que t'identifique.",
    privText: [
      "L'app no et demana el nom ni cap dada de contacte, no guarda la teua IP i no posa galetes al teu mòbil.",
      "Comptem visites i respostes, no persones: si obris l'app tres vegades, compta tres.",
      "Si escrius un text lliure, no hi poses noms ni dades personals. El revisem abans de publicar-lo.",
      "Esta pàgina la servix GitHub Pages i les dades passen per Google (Apps Script) fins a un full de càlcul del projecte. GitHub guarda la IP de les visites per seguretat, com fan els servidors web; l'app no la guarda enlloc.",
      "Qui vol entrar en un grup de treball ens dona les seues dades fora de l'app, d'acord amb el nostre Codi de privacitat.",
      "Contacte: projectexarxa2027@gmail.com"
    ],
    n1b: "Canal de WhatsApp", parlem: "Parlem",
    mapaText: "Propostes publicades per llocs del poble.",
    // espais interns
    codi: "Codi", entrar: "Entrar", eixir: "Eixir",
    normesConf: "Accepte les normes de confidencialitat del grup.",
    calNormes: "Cal acceptar les normes.",
    puntPartida: "Punt de partida", documents: "Documents", contractes: "Contractes de l'Ajuntament",
    fontPlacsp: "Font: Plataforma de Contractació del Sector Públic · Actualitzat:",
    fitxes: "Fitxes de proposta", novaFitxa: "Nova fitxa", guardar: "Guardar",
    titol: "Títol", proposta: "Proposta", quiDecidix: "Qui ho pot decidir", cost: "Cost i d'on ix el diner",
    contracte: "Contracte afectat", tipus: "Tipus",
    tipusOps: ["Es pot fer ara", "Cal modificar el contracte", "Cal esperar a la pròxima licitació"],
    resultatReunio: "Resultat de la reunió", estatFitxa: "Estat", discrepancia: "Discrepància apuntada",
    notaVots: "Els 3 vots i la decisió es fan a la reunió. Ací s'apunta el resultat. En passar a «Proposta del grup», es publica sola al seguiment.",
    guardat: "Guardat.", motiu: "Motiu (si no es pot fer)", canviarEstat: "Canviar l'estat",
    revisio: "Revisió", publicar: "Publicar", noPublicar: "No publicar",
    capPendent: "No hi ha res pendent de revisar.", calResposta: "Per a publicar-la, primer escriu la resposta al full.",
    grupReduit: "Grup reduït", activar: "Activar", desactivar: "Desactivar", obrir: "Obrir",
    assemblea: "Assemblea", pendentsAss: "Propostes dels grups pendents de decidir",
    votacions: "Votacions", codiVot: "Codi de vot (d'un sol ús)", votar: "Votar", votat: "Vot registrat. Gràcies.",
    sessions: "Reunions", panell: "Panell de gestió",
    escriuCodi: "Escriu el teu codi",
    accesIntro: "Ací entren els qui treballen en el projecte. Cada codi obri una part:",
    accesRols: [["Codi del grup", "L'espai de treball del teu grup."], ["Revisió", "Propostes i preguntes pendents de publicar."],
                ["Grup reduït", "Tots els grups i l'assemblea."], ["Assemblea", "Votacions i propostes pendents de decidir."],
                ["Administració", "El panell de gestió, amb tot."]],
    accesPeu: "Cap codi va lligat al teu nom. Si el teu ja no funciona, demana'n un de nou al grup reduït.",
    espaiGrup: "Espai del grup", visGrup: "Només el grup", visPub: "Públic", visTancar: "Públic en tancar-les",
    avisGrup: "Açò només ho veieu els membres del grup. El públic veu la pàgina del grup amb els indicadors principals de l'enquesta (els de l'acte), què esteu estudiant, les propostes que tanqueu i les que passen al programa.",
    veurePublica: "Vore la pàgina pública del grup",
    resultatsComplets: "Resultats complets de l'enquesta", respostesLliures: "Les respostes lliures ixen tal com les va escriure la gent. No les compartiu fora del grup.",
    docsContractes: "Documents i contractes", notaVeins: "Les propostes dels veïns només les veieu els membres del grup. Estudieu-les i redacteu les vostres conclusions com a propostes per al programa: això és el que veurà la gent.",
    notaEsborrany: "Mentre una fitxa és «Esborrany», només la veu el grup.",
    grupsActius: "Grups actius", capActiu: "Encara no hi ha cap grup actiu.", totsGrups: "Tots els grups (activar o desactivar)",
    paginaPublica: "Pàgina pública", perRevisar: "Per revisar", pendentsPub: "pendents de publicar (propostes i preguntes).",
    queVeu: "Què veu cadascú",
    queVeuLlista: [["Públic, sense codi", "Inici, enquestes noves, formulari per a fer propostes (sense veure les dels altres), informació pública, programa, ple i preguntes. De cada grup actiu: els indicadors principals de l'enquesta (els de l'acte), què estudia, les propostes que tanca i les que passen al programa."],
                   ["Membres d'un grup (codi del grup)", "Només el seu grup: punt de partida (infografies i resultats complets de l'enquesta), informació del grup i comuna, documents, contractes, propostes dels veïns i fitxes. No veuen la gestió ni els altres grups."],
                   ["Revisió", "Les propostes i preguntes pendents de publicar."],
                   ["Grup reduït", "Tots els grups (activar-los i entrar-hi), la revisió i l'assemblea."],
                   ["Administració", "Tot, i este panell."]],
    interruptors: "Interruptors", avisInterr: "Canvien l'app per a tothom.", rolNom: { grup: "Grup", reduit: "Grup reduït", assemblea: "Assemblea", revisio: "Revisió", admin: "Administració" },
    pubVis: "Pública", nomesGrups: "Només", inactiva: "Inactiva",
    membresTitol: "Membres", membresIntro: "Per als membres dels grups de treball i de l'assemblea.",
    membresRols: [["Codi del grup", "L'espai de treball del teu grup: punt de partida, formació, documents, propostes i fitxes."],
                  ["Codi d'assemblea", "Les votacions i les propostes dels grups pendents de decidir."]],
    gestioTitol: "Gestió de l'app", gestioIntro: "Per a qui porta l'app. Els membres dels grups entren per «Membres».",
    gestioRols: [["Administració", "Tot: grups, revisió, enquestes, informació, codis i interruptors."],
                 ["Grup reduït", "Activar els grups, entrar-hi i l'assemblea."],
                 ["Revisió", "Publicar o no les propostes i preguntes dels veïns."]],
    codiGestio: "Este codi és de gestió. Entra per «Gestió», al peu de l'app.",
    codiMembre: "Este codi és de membre. Entra per «Membres», al peu de l'app.",
    panellIntro: "Tria què vols fer.",
    menu: {
      grups: ["Grups", "Activar o desactivar grups, entrar a l'espai de cada grup i vore la seua pàgina pública."],
      revisio: ["Revisar propostes", "Publicar o no les propostes i preguntes dels veïns."],
      assemblea: ["Assemblea", "Les votacions i les propostes dels grups pendents de decidir."],
      enquestes: ["Enquestes de l'app", "Obrir, tancar i destacar les enquestes noves."],
      formacio: ["Informació", "Qui veu cada infografia: tothom o només un grup."],
      codis: ["Codis d'accés", "Generar i desactivar els codis dels grups, la revisió, el grup reduït i l'assemblea."],
      votacions: ["Votacions", "Crear votacions de l'assemblea i els codis de vot."],
      comptadors: ["Comptadors", "Visites, respostes i propostes."],
      interruptors: ["Interruptors", "Opcions que canvien l'app per a tothom."],
      queveu: ["Què veu cadascú", "Què veu el públic, què veuen els membres d'un grup i què veu cada codi."]
    }
  },
  es: {
    lema: "¿Qué le falta a Muro? Dilo aquí, sin dar tu nombre.",
    carregant: "Cargando…", tornar: "Volver", compartir: "Compartir por WhatsApp",
    errXarxa: "No se ha podido conectar. Comprueba la conexión y vuelve a intentarlo.",
    enquestes: "Encuestas", propostes: "Propuestas",
    formacio: "Información", formacioSub: "Cómo funciona el Ayuntamiento, en imágenes cortas",
    grups: "Grupos", grupsSub: "Sigue el trabajo hecho",
    programa: "Programa", programaSub: "De dónde sale cada medida",
    preguntes: "Pregunta cómo funciona", preguntesSub: "Respuestas claras",
    ple: "El pleno, claro", pleSub: "Qué se ha votado",
    mapa: "Mapa", mapaSub: "Propuestas por lugares",
    novetats: "Novedades", novTipus: { enquesta: "Nueva encuesta", formacio: "Nueva información", grup: "Propuesta de un grupo", ple: "El pleno, en claro" }, parts: "partes", totesNovetats: "Ver todas las novedades", capNovetats: "Todavía no hay novedades.",
    mesos: ["ene.", "feb.", "mar.", "abr.", "may.", "jun.", "jul.", "ago.", "sept.", "oct.", "nov.", "dic."],
    oberta: "Encuesta abierta", contestar: "Contestar",
    enqActives: "Encuestas activas", enqSub: "Contesta en un minuto", propSub: "Sin dar tu nombre",
    guardaMobil: "Guárdala en el móvil", guardaPC: "Guárdala en el ordenador", guardaTit: "Tenla a mano con un acceso directo",
    guardaIos1: "Toca el botón Compartir", guardaIos1b: "(el cuadrado con la flecha, en la barra de Safari)", guardaIos2: "Baja y toca «Añadir a pantalla de inicio»",
    guardaIos3: "Toca «Añadir». Ya tienes el icono en el móvil.", guardaIosObri: "Abre este enlace en Safari: dentro de otras apps no aparece el botón Compartir.",
    guardaApp: "Estás dentro de otra app (WhatsApp, Instagram, Facebook). Abre el enlace en el navegador del móvil (menú ⋮ o «Abrir en el navegador») y vuelve a tocar este botón.",
    guardaAnd: "Abre el menú del navegador (⋮) y toca «Instalar aplicación» o «Añadir a pantalla de inicio».", guardaPCtxt: "Busca «Instalar Muro Participa» en la barra de direcciones o en el menú del navegador.",
    comVols: "¿Cómo quieres participar?", nivellsNota: "Tú eliges hasta dónde llegar. Sin presiones. Sin juicios.",
    nv1: "Estar informado", nv1s: "Novedades, el pleno y el trabajo de los grupos",
    nv1t: "Sigue lo que pasa en Muro y el trabajo de cada grupo, sin ningún compromiso. Nadie sabrá que nos sigues si no quieres.",
    nv2: "Participar de forma anónima", nv2s: "Encuestas y propuestas",
    nv2t: "Contesta encuestas y haz propuestas. No te pedimos el nombre ni ningún dato.",
    nv3: "Pertenecer a un grupo de trabajo", nv3s: "Trabaja un tema del pueblo, con formación",
    nv3t: "Cada grupo trabaja un tema del pueblo y saca propuestas para el programa. Para entrar necesitamos saber quién eres.",
    nv3passos: ["Partimos de lo que nos dijisteis en las encuestas.", "Estudiamos el tema con formación y con los documentos del Ayuntamiento.",
                "Hacemos propuestas y elegimos las más importantes.", "La asamblea las vota y las aprobadas pasan al programa."],
    nv3conf: "El grupo trabaja por WhatsApp y videoconferencia. Lo que se habla en el grupo se queda en el grupo.",
    nv4: "Miembro de la asamblea", nv4s: "Vota las propuestas de los grupos",
    nv4t: "La asamblea vota las propuestas que cierran los grupos y aprueba el programa, capítulo a capítulo. Cada voto es anónimo. Para entrar necesitamos saber quién eres.",
    nv5: "Participante político", nv5s: "Implícate en la política municipal",
    nv5t: "Implícate en la política municipal, también como posible candidato.",
    queFaGrup: "Cómo trabaja un grupo", veureGrups: "Los grupos y qué estudian", vullEntrar: "Quiero entrar",
    jaGrup: "Ya soy de un grupo", jaGrupSub: "Entra con el código del grupo", jaMembre: "Ya soy miembro", jaMembreSub: "Entra con el código de asamblea",
    ferUna: "Hacer una propuesta", propostaText: "Qué problema ves y qué solución propones. Sin nombre ni contacto.",
    segueixSub: "Con el número que recibiste", totesEnq: "Todas las encuestas", totesEnqSub: "Abiertas y con resultados",
    novetatsSub: "Lo último publicado", infoSub: "Próximos actos y redes",
    enllacDirecte: "Enlace directo:", altraEnq: "Hay otra encuesta abierta", escriunos: "Escríbenos",
    preguntesN: "preguntas · anónima", fins: "Hasta el",
    congelat: "Periodo electoral: la app no publica novedades ni acepta envíos hasta después de las elecciones.",
    enviar: "Enviar", seguent: "Enviar respuestas",
    gracies: "¡Gracias por participar! Junts decidim, junts construïm.",
    veureResultats: "Ver los resultados", resultats: "Resultados", participants: "personas han participado", participant1: "persona ha participado",
    tancada: "Esta encuesta ya no está abierta.", obligatoria: "obligatoria", altres: "Otros",
    escriu: "Escríbelo aquí", si: "Sí", no: "No", falta: "Falta contestar una pregunta obligatoria.",
    ambResultats: "Encuestas con resultados", capEnquesta: "Ahora mismo no hay ninguna encuesta abierta.",
    anonimEnq: "Anónima: guardamos qué respondes, no quién responde.",
    ferProposta: "Haz una propuesta", tema: "Tema", problemaQ: "¿Qué problema ves?",
    solucioQ: "¿Qué solución propones?", lloc: "Lugar del pueblo (si quieres)", capLloc: "— Ningún lugar concreto —",
    normesProp: "Acepto las normas: sin nombres ni ataques a personas. Decimos qué falta y qué proponemos.",
    avisNoms: "No escribas nombres ni datos personales. Leemos cada propuesta antes de publicarla.",
    teuNum: "Propuesta enviada. Tu número es", segueix: "Sigue tu propuesta",
    numero: "Número", buscar: "Buscar", publicades: "Propuestas publicadas", capProposta: "Todavía no hay ninguna.",
    noTrobada: "No encontramos esa propuesta.", pendentRev: "pendiente de revisión",
    capFormacio: "Todavía no hay piezas de información.", temaAltres: "Otros",
    notaDocs: "Cada enlace abre el documento en su fuente oficial.", veure: "Abrir", noFormacio: "Esta información ya no está disponible.",
    infografia: ["infografía", "infografías"], video: ["vídeo", "vídeos"], document: ["documento", "documentos"], tocaImatge: "Toca una imagen para verla más grande.",
    capGrup: "Los grupos de trabajo empiezan después del acto del 21 de noviembre.",
    tancades: "propuestas cerradas", tancada1: "propuesta cerrada", voreGrup: "Ver el grupo",
    grupsIntro: "Toca un grupo para ver qué estudia, qué nos dijisteis y las propuestas que cierra.", queDiu: "Qué nos dijisteis", estudiant: "Qué estamos estudiando",
    propGrup: "Propuestas del grupo", alPrograma: "En el programa", veins: "Propuestas de los vecinos",
    proposarGrup: "Envía una propuesta a este grupo", capEstudi: "El grupo acaba de empezar.",
    notaPublica: "El trabajo interno del grupo no se publica: aquí salen solo las propuestas que el grupo cierra y las que pasan al programa.",
    membres: "Miembros", gestio: "Gestión", mesMarcats: "Los problemas más marcados",
    notaIndic: "Cada persona podía marcar más de un problema. Los datos son de quien ha contestado, no de todo Muro.",
    notaIndic2: "Porcentajes sobre las personas que han contestado la encuesta. Los datos son de quien ha contestado, no de todo Muro.",
    programaBuit: "El programa se publicará a partir de febrero, con cada medida enlazada a la propuesta o la encuesta de donde sale.",
    pleBuit: "Todavía no hay ningún resumen de pleno.", font: "Fuente",
    ferPregunta: "Pregunta cómo funciona el Ayuntamiento", laPregunta: "Tu pregunta",
    normesPreg: "Acepto las normas: sin nombres ni ataques a personas.",
    pregEnviada: "Pregunta enviada. La contestaremos aquí. Número:", respostes: "Preguntas contestadas",
    capPregunta: "Todavía no hay preguntas contestadas.",
    actes: "Próximos actos", aniré: "Iré", apuntat: "¡Gracias! Te hemos contado.", capActe: "Ahora mismo no hay actos anunciados.",
    xarxes: "Redes", quiSom: "Quiénes somos",
    quiSomText: "Projecte Xarxa 2027 es un proyecto de participación ciudadana de Muro d'Alcoi. Junts decidim, junts construïm.",
    privacitat: "Privacidad", info: "Actos y redes", acces: "Acceso con código",
    anonim: "La app no te pide ni guarda ningún dato que te identifique.",
    privText: [
      "La app no te pide el nombre ni ningún dato de contacto, no guarda tu IP y no pone cookies en tu móvil.",
      "Contamos visitas y respuestas, no personas: si abres la app tres veces, cuenta tres.",
      "Si escribes un texto libre, no pongas nombres ni datos personales. Lo revisamos antes de publicarlo.",
      "Esta página la sirve GitHub Pages y los datos pasan por Google (Apps Script) hasta una hoja de cálculo del proyecto. GitHub guarda la IP de las visitas por seguridad, como hacen los servidores web; la app no la guarda en ningún sitio.",
      "Quien quiere entrar en un grupo de trabajo nos da sus datos fuera de la app, de acuerdo con nuestro Código de privacidad.",
      "Contacto: projectexarxa2027@gmail.com"
    ],
    n1b: "Canal de WhatsApp", parlem: "Hablemos",
    mapaText: "Propuestas publicadas por lugares del pueblo."
  }
};
function t(k) { return (T[LANG] && T[LANG][k] !== undefined) ? T[LANG][k] : (T.va[k] !== undefined ? T.va[k] : k); }

// ---------- estat en memòria (no es guarda res al mòbil) ----------
var S = { codi: null, acces: null, enllacos: null, apuntats: {} };

// ---------- utilitats ----------
function $(id) { return document.getElementById(id); }
function esc(s) {
  return String(s === null || s === undefined ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
// Les crides van a la part de Google (Apps Script) sense galetes: no depenen dels comptes del mòbil.
var LECTURES = ['apiInici', 'apiNovetats', 'apiFormacions', 'apiEnquestes', 'apiEnquesta', 'apiResultats', 'apiTemes', 'apiPropostes', 'apiEstatProposta',
  'apiFormacio', 'apiGrupsPublic', 'apiSeguiment', 'apiPrograma', 'apiPle', 'apiPreguntes', 'apiActes',
  'apiAcces', 'apiGrup', 'apiRevisio', 'apiReduit', 'apiAssemblea', 'apiPanell'];
function api(fn) {
  var args = Array.prototype.slice.call(arguments, 1);
  // Consulta començada per pre.js mentre es carregava la pàgina (24 nov.): s'aprofita una sola vegada.
  var clauPre = fn + '|' + JSON.stringify(args), pre = window.PRE_DADES && window.PRE_DADES[clauPre];
  if (pre) {
    delete window.PRE_DADES[clauPre];
    return pre.then(function (d) { if (!d || !d.ok) throw new Error('pre'); return d.valor; })
      .catch(function () { return api.apply(null, [fn].concat(args)); });
  }
  var errXarxa = function () { var e = new Error(t('errXarxa')); e.xarxa = true; return e; };
  var llegida = LECTURES.indexOf(fn) >= 0;
  // Lectures: si Google no respon en uns segons, es talla i es torna a provar (2 des.). Els enviaments no es tallen ni es repetixen.
  var crida = function (limit) {
    var ctl = (llegida && window.AbortController) ? new AbortController() : null, tm = null;
    if (ctl) tm = setTimeout(function () { ctl.abort(); }, limit);
    return fetch(APP_API, { method: 'POST', body: JSON.stringify({ fn: fn, args: args }), credentials: 'omit',
                            redirect: 'follow', cache: 'no-store', signal: ctl ? ctl.signal : undefined })
      .catch(function () { throw errXarxa(); })
      .then(function (r) { return r.json().catch(function () { throw errXarxa(); }); })
      .then(function (d) { clearTimeout(tm); if (!d || !d.ok) throw new Error((d && d.error) || t('errXarxa')); return d.valor; },
            function (e) { clearTimeout(tm); throw e; });
  };
  // Memòria curta (60 s) de les lectures: en tornar enrere no es torna a demanar. Qualsevol enviament la buida.
  var clauMem = fn + '|' + JSON.stringify(args), mem = api.mem = api.mem || {};
  if (!llegida) api.mem = {};
  else if (mem[clauMem] && Date.now() - mem[clauMem].t < 60000) return Promise.resolve(mem[clauMem].v);
  // Si Google està ocupat, o falla/es talla la connexió en una consulta, es torna a provar una vegada.
  return crida(llegida ? 5000 : 0).catch(function (e) {
    var ocupat = /too many|simult|invoked/i.test((e && e.message) || '');
    if (!ocupat && !(e && e.xarxa && llegida)) throw e;
    return new Promise(function (ok) { setTimeout(ok, 300); }).then(function () { return crida(6000); });
  }).catch(function (e) {
    if (!(e && e.xarxa && llegida)) throw e;
    return crida(15000); // tercer intent, més paciència
  }).then(function (v) { if (llegida) api.mem[clauMem] = { t: Date.now(), v: v }; return v; });
}
function pinta(h) { $('vista').innerHTML = h; window.scrollTo(0, 0); }
function carrega() { pinta('<div class="carrega">' + esc(t('carregant')) + '</div>'); }
function error(e) { return '<div class="error">' + esc((e && e.message) || e) + '</div>'; }
function falla(e) { pinta(tornar() + error(e)); }
function tornar(r) { return '<a class="tornar" href="#' + (r || 'inici') + '">‹ ' + esc(t('tornar')) + '</a>'; }
function urlRuta(r) { return BASE + (LANG === 'es' ? '?lang=es' : '') + '#' + r; }
function compartir(r, text) {
  return '<a class="boto sec2 petit" target="_blank" rel="noopener" href="https://wa.me/?text=' +
    encodeURIComponent(text + ' ' + urlRuta(r)) + '">' + esc(t('compartir')) + '</a>';
}
function barres(valors) {
  return valors.map(function (v) {
    return '<div class="res-op"><span>' + esc(v.opcio) + '</span><b>' + v.pct + '%</b></div>' +
      '<div class="barra"><i style="width:' + Math.max(0, Math.min(100, v.pct)) + '%"></i></div>';
  }).join('');
}
function dt(s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || '')); return m ? m[3] + '/' + m[2] + '/' + m[1] : (s || ''); }
// Data curta per a les novetats: «15 nov.»; amb l'any si no és l'actual.
function dtCurt(s) {
  var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ''));
  if (!m) return s || '';
  var d = Number(m[3]) + ' ' + t('mesos')[Number(m[2]) - 1];
  return Number(m[1]) === new Date().getFullYear() ? d : d + ' ' + m[1];
}
// Les peces d'una mateixa sèrie («… (1 de 3)», «… (2 de 3)») fan una sola novetat.
function agruparNovetats(llista) {
  var out = [], idx = {};
  llista.forEach(function (n) {
    var titol = String(n.titol || '');
    if (n.tipus === 'formacio') {
      var m = /\s*\(\s*\d+\s+de\s+\d+\s*\)\s*$/i.exec(titol);
      if (m) titol = titol.slice(0, m.index);
    }
    var clau = n.tipus + '|' + n.ruta + '|' + titol, parts = Number(n.parts) || 1;
    if (n.tipus === 'formacio' && idx[clau] !== undefined) { out[idx[clau]].parts += parts; return; }
    idx[clau] = out.length;
    out.push({ tipus: n.tipus, titol: titol, ruta: n.ruta, data: n.data, grup: n.grup, parts: parts, tema: n.tema });
  });
  return out;
}
// Llista de novetats (pantalla principal i «Totes les novetats»).
function llistaNovetats(llista) {
  return '<div class="novetats">' + agruparNovetats(llista).map(function (n) {
    var tipus = (t('novTipus') || {})[n.tipus] || '';
    // Línia 1: tipus i data curta. Línia 2: el nom (proposta d'un grup: «Grup: proposta»). Sense nombre de parts.
    var titol = n.tipus === 'grup' && n.grup ? n.grup + ': ' + n.titol : n.titol;
    return '<a class="nov" href="#' + esc(n.ruta) + '"><span class="nov-cap">' + (tipus ? '<span class="etiqueta gris">' + esc(tipus) + '</span>' : '') +
      '<span class="nov-data">' + esc(dtCurt(n.data)) + '</span></span><span class="nov-tit">' + esc(titol) + '</span></a>';
  }).join('') + '</div>';
}
function valor(id) { var el = $(id); return el ? el.value : ''; }
function marcat(id) { var el = $(id); return !!(el && el.checked); }
function enllac(url, text) {
  return url ? '<a class="boto sec2" target="_blank" rel="noopener" href="' + esc(url) + '">' + esc(text) + '</a>' : '';
}
function quan(btn, promesa, exit, capsa) {
  btn.disabled = true;
  return promesa.then(function (r) { btn.disabled = false; exit(r); }).catch(function (e) {
    btn.disabled = false;
    if (capsa) $(capsa).innerHTML = error(e); else alert((e && e.message) || e);
  });
}

// ---------- capçalera i peu ----------
function capcalera() {
  $('lema').textContent = t('lema');
  var id = $('idioma');
  id.textContent = LANG === 'es' ? 'VA' : 'ES';
  id.setAttribute('aria-label', LANG === 'es' ? 'Valencià' : 'Castellano');
  id.onclick = function () {
    LANG = LANG === 'es' ? 'va' : 'es';
    document.documentElement.lang = LANG === 'es' ? 'es' : 'ca';
    ruta();
  };
  $('lletra').onclick = function () { document.body.classList.toggle('gran'); };
  $('peu').innerHTML = '<p>' + esc(t('anonim')) + '</p><p><a href="#privacitat">' + esc(t('privacitat')) +
    '</a><a href="#info">' + esc(t('info')) +
    '</a><a href="#membres">' + esc(t('membres')) + '</a><a href="#gestio">' + esc(t('gestio')) + '</a></p>';
}

// ---------- rutes ----------
// Navegació amb #: el botó «arrere» del mòbil funciona i els enllaços compartits porten a la secció.
var RUTES = {};
var RUTA = 'inici';
function rutaActual() {
  try { return decodeURIComponent(location.hash.slice(1)) || 'inici'; } catch (e) { return 'inici'; }
}
function ruta() {
  RUTA = rutaActual();
  var p = RUTA.split('/');
  var f = RUTES[p[0]] || RUTES.inici;
  capcalera();
  api('apiVisita', p[0] || 'inici').catch(function () {});
  try { f(p[1], p[2]); } catch (e) { falla(e); }
}
function ves(r, substituir) {
  r = String(r || 'inici').replace(/^#/, '') || 'inici';
  if (substituir) { history.replaceState(null, '', '#' + r); ruta(); return; }
  if (rutaActual() === r) ruta(); else location.hash = r;
}
window.addEventListener('hashchange', ruta);
// Si una miniatura de Drive no carrega, s'amaga (sense codi dins de l'HTML).
document.addEventListener('error', function (ev) {
  var el = ev.target;
  if (el && el.tagName === 'IMG' && el.classList.contains('mini')) el.style.display = 'none';
}, true);

// ---------- totes les novetats ----------
RUTES.novetats = function () {
  carrega();
  api('apiNovetats', LANG).then(function (d) {
    var h = tornar() + '<section class="targeta"><h2>' + esc(t('novetats')) + '</h2>';
    if (d.congelat) h += '<p class="sec">' + esc(t('congelat')) + '</p>';
    else if (!d.novetats.length) h += '<p class="sec">' + esc(t('capNovetats')) + '</p>';
    else h += llistaNovetats(d.novetats);
    pinta(h + '</section>');
  }).catch(falla);
};

// ---------- guardar l'app (accés directe) ----------
// Res es guarda al dispositiu: l'oferta del navegador només viu en memòria mentre la pàgina està oberta.
var OFERTA_INST = null;
window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); OFERTA_INST = e; });
function jaInstalada() { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; }
function entornApp() {
  var ua = navigator.userAgent || '';
  return {
    ios: /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1),
    mobil: /Android|iPhone|iPad|iPod|Mobi/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1),
    dins: /FBAN|FBAV|FB_IAB|Instagram|Line\/|MicroMessenger|Twitter/i.test(ua)
  };
}
var ICONA_COMPARTIR = '<svg class="ic-comp" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 15V3m0 0L8 7m4-4 4 4M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
var ICONA_GUARDA = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 3v11m0 0-4-4m4 4 4-4M5 17v2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function guardaHtml() {
  if (jaInstalada()) return '';
  return '<div class="guarda"><button class="boto guarda-b" type="button" id="bguarda">' + ICONA_GUARDA + '<span>' + esc(t(entornApp().mobil ? 'guardaMobil' : 'guardaPC')) +
    '</span></button><div id="pguarda" class="pas-guarda" hidden></div></div>';
}
function passosGuarda() {
  var e = entornApp(), h = '<h3>' + esc(t('guardaTit')) + '</h3>';
  if (e.dins) return h + '<p>' + esc(t('guardaApp')) + '</p>';
  if (e.ios) return h + '<ol><li>' + ICONA_COMPARTIR + ' ' + esc(t('guardaIos1')) + ' <small>' + esc(t('guardaIos1b')) + '</small></li><li>' +
    esc(t('guardaIos2')) + '</li><li>' + esc(t('guardaIos3')) + '</li></ol>';
  return h + '<p>' + esc(t(e.mobil ? 'guardaAnd' : 'guardaPCtxt')) + '</p>';
}
function activaGuarda() {
  var b = $('bguarda'); if (!b) return;
  b.onclick = function () {
    if (OFERTA_INST && !entornApp().dins) { var o = OFERTA_INST; OFERTA_INST = null; o.prompt(); return; }
    var p = $('pguarda'); p.hidden = !p.hidden; if (!p.hidden) p.innerHTML = passosGuarda();
  };
}
// ---------- inici ----------
// Portada (23 nov., fase 2): l'enquesta oberta dalt, un botó per nivell de participació, Formació i novetats.
var RUTA_NIVELL = { 1: 'informat', 2: 'participar', 3: 'grup-treball', 4: 'assemblea', 5: 'politic' };
function targetaEnquesta(e, perXarxes) {
  return '<section class="targeta"><span class="etiqueta">' + esc(t('oberta')) + '</span><h2>' + esc(e.titol) +
    '</h2><p class="sec">' + esc(e.preguntes) + ' ' + esc(t('preguntesN')) +
    (e.tancament ? ' · ' + esc(t('fins')) + ' ' + esc(dt(e.tancament)) : '') +
    '</p><a class="boto" href="#enquesta/' + encodeURIComponent(e.id) + '">' + esc(t('contestar')) + '</a>' +
    (perXarxes ? compartir('enquesta/' + e.id, e.titol) + enllacDirecte('enquesta') : '') + '</section>';
}
// Enllaç per a les xarxes. #enquesta obri sempre l'enquesta oberta del moment.
function enllacDirecte(r) { return '<p class="enll">' + esc(t('enllacDirecte')) + ' ' + esc(urlRuta(r)) + '</p>'; }
RUTES.inici = function () {
  // El menú es pinta de seguida; l'enquesta destacada i les novetats arriben quan respon el servidor.
  var niv = function (n) {
    return '<a class="niv" href="#' + RUTA_NIVELL[n] + '"><b class="n">' + n + '</b><span class="tx"><b>' + esc(t('nv' + n)) +
      '</b><span>' + esc(t('nv' + n + 's')) + '</span></span></a>';
  };
  // Dalt, dos botons fixos (24 nov.): «Fes una proposta» i «Enquestes actives». Ixen al moment, sense esperar Google.
  pinta(guardaHtml() + '<div id="iniciDalt"></div><div class="accions-inici">' +
    '<a class="boto-accio prin" href="#propostes"><b>' + esc(t('ferProposta')) + '</b><span>' + esc(t('propSub')) + '</span></a>' +
    '<a class="boto-accio" href="#enquestes"><b>' + esc(t('enqActives')) + '</b><span>' + esc(t('enqSub')) + '</span></a></div>' +
    '<h2 class="titol-sec">' + esc(t('comVols')) + '</h2><nav>' + [1, 2, 3, 4, 5].map(niv).join('') + '</nav>' +
    '<p class="nota-niv">' + esc(t('nivellsNota')) + '</p>' +
    '<a class="boto-form" href="#formacio"><i aria-hidden="true">i</i><span><b>' + esc(t('formacio')) + '</b><span>' +
    esc(t('formacioSub')) + '</span></span></a>' +
    '<div id="iniciNov"><section class="targeta" aria-busy="true"><h2>' + esc(t('novetats')) + '</h2>' +
    '<div class="esquelet"></div><div class="esquelet"></div><div class="esquelet curt"></div></section></div>' +
    '<div id="iniciComp"></div>');
  activaGuarda();
  api('apiInici', LANG).then(function (d) {
    var dalt = $('iniciDalt'), nov = $('iniciNov'), comp = $('iniciComp');
    if (!dalt || !nov || !comp) return; // la persona ja ha canviat de pantalla
    S.enllacos = d.enllacos;
    var h = '';
    if (d.periode.congelat) h += '<div class="avis">' + esc(t('congelat')) + '</div>';
    dalt.innerHTML = h; // dalt només ix l'avís de període electoral, si n'hi ha
    if (window.performance && performance.mark) performance.mark('mp-inici-dades'); // per a mesurar la velocitat
    nov.innerHTML = (d.novetats && d.novetats.length) ?
      '<section class="targeta"><h2>' + esc(t('novetats')) + '</h2>' + llistaNovetats(d.novetats) +
      (d.mesNovetats ? '<a class="boto sec2" href="#novetats">' + esc(t('totesNovetats')) + '</a>' : '') + '</section>' : '';
    comp.innerHTML = '';
  }).catch(function (e) {
    var nov = $('iniciNov');
    if (nov) nov.innerHTML = error(e);
    var dalt = $('iniciDalt');
    if (dalt) dalt.innerHTML = '';
  });
};

// ---------- pàgines dels nivells (23 nov., fase 2) ----------
// Els nivells 3 i 4 tenen pàgines separades; per dins porten al mateix contacte.
function capNivell(n) {
  return tornar() + '<div class="cap-niv"><b class="n">' + n + '</b><h2>' + esc(t('nv' + n)) + '</h2></div>' +
    '<p class="sec">' + esc(t('nv' + n + 't')) + '</p>';
}
function filaNivell(r, tit, sub) {
  return '<a class="fila-niv" href="#' + r + '"><span>' + esc(tit) + '<small>' + esc(sub) + '</small></span></a>';
}
// Contacte per a entrar: el WhatsApp del full (Config) o, si encara no està posat, el correu del projecte.
function contacte(e, text) {
  if (e.whatsapp) return '<a class="boto" target="_blank" rel="noopener" href="' + esc(e.whatsapp) + '">' + esc(text) + '</a>';
  return '<a class="boto" href="mailto:projectexarxa2027@gmail.com">' + esc(t('escriunos')) + '</a>';
}
// L'enquesta oberta: la destacada o, si no n'hi ha, la primera oberta.
function enquestaOberta() {
  return Promise.all([api('apiInici', LANG), api('apiEnquestes', LANG)]).then(function (r) {
    S.enllacos = r[0].enllacos;
    return { congelat: r[0].periode && r[0].periode.congelat, oberta: r[0].destacada || r[1].actives[0] || null };
  });
}
RUTES.informat = function () {
  ambEnllacos(function (e) {
    pinta(capNivell(1) + enllac(e.canal, t('n1b')) + '<div class="files-niv">' +
      filaNivell('novetats', t('novetats'), t('novetatsSub')) + filaNivell('grups', t('grups'), t('grupsSub')) +
      filaNivell('ple', t('ple'), t('pleSub')) + filaNivell('programa', t('programa'), t('programaSub')) +
      filaNivell('info', t('info'), t('infoSub')) + '</div>');
  });
};
RUTES.participar = function () {
  carrega();
  enquestaOberta().then(function (r) {
    var h = capNivell(2);
    if (r.congelat) h += '<div class="avis">' + esc(t('congelat')) + '</div>';
    h += r.oberta ? targetaEnquesta(r.oberta, true) : '<section class="targeta"><p class="sec">' + esc(t('capEnquesta')) + '</p></section>';
    h += '<section class="targeta"><h2>' + esc(t('ferProposta')) + '</h2><p class="sec">' + esc(t('propostaText')) + '</p>' +
      '<a class="boto" href="#propostes">' + esc(t('ferUna')) + '</a>' + compartir('propostes', t('lema')) + enllacDirecte('propostes') + '</section>' +
      '<div class="files-niv"><details class="fila-niv seguir"><summary><span>' + esc(t('segueix')) + '<small>' + esc(t('segueixSub')) +
      '</small></span></summary><label for="pnum">' + esc(t('numero')) + '</label><input type="number" id="pnum" min="1">' +
      '<button class="boto sec2" type="button" id="bnum">' + esc(t('buscar')) + '</button></details>' +
      filaNivell('enquestes', t('totesEnq'), t('totesEnqSub')) + filaNivell('preguntes', t('preguntes'), t('preguntesSub')) + '</div>';
    pinta(h);
    $('bnum').onclick = function () { var n = valor('pnum'); if (n) ves('proposta/' + n); };
  }).catch(falla);
};
RUTES['grup-treball'] = function () {
  ambEnllacos(function (e) {
    pinta(capNivell(3) + '<section class="targeta passos"><h3>' + esc(t('queFaGrup')) + '</h3>' +
      t('nv3passos').map(function (p, i) { return '<div><b>' + (i + 1) + '</b><span>' + esc(p) + '</span></div>'; }).join('') +
      '<p class="sec">' + esc(t('nv3conf')) + '</p></section>' + contacte(e, t('vullEntrar')) +
      '<div class="files-niv">' + filaNivell('grups', t('veureGrups'), t('grupsSub')) + filaNivell('membres', t('jaGrup'), t('jaGrupSub')) + '</div>');
  });
};
RUTES.assemblea = function () {
  ambEnllacos(function (e) {
    pinta(capNivell(4) + contacte(e, t('vullEntrar')) + '<div class="files-niv">' + filaNivell('membres', t('jaMembre'), t('jaMembreSub')) + '</div>');
  });
};
RUTES.politic = function () {
  ambEnllacos(function (e) { pinta(capNivell(5) + contacte(e, t('parlem'))); });
};

// ---------- enquestes ----------
RUTES.enquestes = function () {
  carrega();
  api('apiEnquestes', LANG).then(function (d) {
    var h = tornar() + '<h2>' + esc(t('enquestes')) + '</h2>';
    if (!d.actives.length) h += '<p class="sec">' + esc(t('capEnquesta')) + '</p>';
    d.actives.forEach(function (e) {
      h += '<section class="targeta"><span class="etiqueta">' + esc(t('oberta')) + '</span><h2>' + esc(e.titol) +
        '</h2><p class="sec">' + e.preguntes + ' ' + esc(t('preguntesN')) + '</p><a class="boto" href="#enquesta/' +
        encodeURIComponent(e.id) + '">' + esc(t('contestar')) + '</a></section>';
    });
    if (d.resultats.length) {
      h += '<h3>' + esc(t('ambResultats')) + '</h3><div class="llista">' + d.resultats.map(function (e) {
        return '<a class="fila" href="#resultats/' + encodeURIComponent(e.id) + '">' + esc(e.titol) + '<span>›</span></a>';
      }).join('') + '</div>';
    }
    pinta(h);
  }).catch(falla);
};

RUTES.enquesta = function (id) {
  carrega();
  if (!id) { // enllaç fix per a les xarxes (#enquesta): obri l'enquesta oberta del moment
    enquestaOberta().then(function (r) { if (r.oberta) obrirEnquesta(r.oberta.id); else RUTES.enquestes(); }).catch(falla);
    return;
  }
  obrirEnquesta(id);
};
function obrirEnquesta(id) {
  api('apiEnquesta', id, LANG).then(function (e) {
    var h = tornar('enquestes') + '<span class="etiqueta">' + esc(t('enquestes')) + '</span><h2>' + esc(e.titol) + '</h2>';
    if (e.descripcio) h += '<p>' + esc(e.descripcio) + '</p>';
    if (!e.activa || e.congelat) {
      h += '<div class="avis">' + esc(e.congelat ? t('congelat') : t('tancada')) + '</div>';
      if (e.resultatsVisibles) h += '<a class="boto" href="#resultats/' + encodeURIComponent(e.id) + '">' + esc(t('veureResultats')) + '</a>';
      return pinta(h);
    }
    h += '<form id="fenq">';
    e.preguntes.forEach(function (p) {
      h += '<section class="targeta"><h3>' + esc(p.text) + (p.obligatoria ? ' <span class="sec">(' + esc(t('obligatoria')) + ')</span>' : '') + '</h3>';
      var nom = 'p' + p.n;
      if (p.tipus === 'imatge') {
        if (p.imatge) h += '<img class="mini" alt="" src="' + esc(p.imatge) + '">';
      } else if (p.tipus === 'sino') {
        h += '<label class="opcio"><input type="radio" name="' + nom + '" value="si">' + esc(t('si')) + '</label>' +
          '<label class="opcio"><input type="radio" name="' + nom + '" value="no">' + esc(t('no')) + '</label>';
      } else if (p.tipus === 'una' || p.tipus === 'diverses') {
        var tipus = p.tipus === 'una' ? 'radio' : 'checkbox';
        p.opcions.forEach(function (o, k) {
          h += '<label class="opcio"><input type="' + tipus + '" name="' + nom + '" value="' + k + '">' + esc(o) + '</label>';
        });
        if (p.altres) {
          h += '<label class="opcio"><input type="' + tipus + '" name="' + nom + '" value="altres">' + esc(t('altres')) + '</label>' +
            '<input type="text" id="' + nom + 'a" maxlength="300" placeholder="' + esc(t('escriu')) + '" aria-label="' + esc(t('altres')) + '">';
        }
      } else {
        h += '<textarea id="' + nom + 't" maxlength="1000" aria-label="' + esc(p.text) + '"></textarea>';
      }
      h += '</section>';
    });
    h += '<div id="errenq"></div><button class="boto" type="submit" id="benq">' + esc(t('seguent')) + '</button>' +
      '<p class="sec">' + esc(t('anonimEnq')) + '</p></form>';
    pinta(h);
    $('fenq').onsubmit = function (ev) {
      ev.preventDefault();
      var resp = [], faltaAlguna = false;
      e.preguntes.forEach(function (p) {
        var nom = 'p' + p.n, r = null;
        var sel = Array.prototype.slice.call(document.querySelectorAll('input[name="' + nom + '"]:checked')).map(function (x) { return x.value; });
        var alt = valor(nom + 'a').trim();
        if (p.tipus === 'sino') r = sel[0] || null;
        else if (p.tipus === 'una') r = sel[0] === 'altres' ? (alt ? { altres: alt } : null) : (sel.length ? Number(sel[0]) : null);
        else if (p.tipus === 'diverses') {
          var ops = sel.filter(function (v) { return v !== 'altres'; }).map(Number);
          var a = sel.indexOf('altres') >= 0 ? alt : '';
          r = (ops.length || a) ? { opcions: ops, altres: a } : null;
        } else if (p.tipus === 'lliure') r = valor(nom + 't').trim() || null;
        if (p.obligatoria && p.tipus !== 'imatge' && r === null) faltaAlguna = true;
        resp.push(r);
      });
      if (faltaAlguna) { $('errenq').innerHTML = error(t('falta')); return; }
      quan($('benq'), api('apiRespondre', e.id, resp), function (r) {
        var h2 = '<div class="exit">' + esc(t('gracies')) + '</div>';
        if (r.resultatsVisibles) h2 += '<a class="boto" href="#resultats/' + encodeURIComponent(e.id) + '">' + esc(t('veureResultats')) + '</a>';
        // Continuïtat: la següent enquesta oberta i «Fes una proposta».
        if (r.resultatsVisibles) h2 += '<div id="parcials"></div>';
        h2 += compartir('enquesta/' + e.id, e.titol) + '<div id="seguentEnq"></div>' +
          '<a class="boto sec2" href="#propostes">' + esc(t('ferProposta')) + '</a><p>' + tornar() + '</p>';
        pinta(h2);
        if (r.resultatsVisibles) api('apiResultats', e.id, LANG).then(function (res) {
          var c = $('parcials');
          if (c) c.innerHTML = '<h3>' + esc(t('resultats')) + '</h3>' + barresResultats(res);
        }).catch(function () {});
        api('apiEnquestes', LANG).then(function (d) {
          var altra = d.actives.filter(function (x) { return String(x.id) !== String(e.id); })[0], c = $('seguentEnq');
          if (altra && c) c.innerHTML = '<h3>' + esc(t('altraEnq')) + '</h3>' + targetaEnquesta(altra, false);
        }).catch(function () {});
      }, 'errenq');
    };
  }).catch(falla);
}

function barresResultats(r) {
  var h = '';
  r.preguntes.forEach(function (p) {
    if (p.tipus === 'imatge' || p.tipus === 'lliure') return;
    h += '<section class="targeta"><h3>' + esc(p.text) + '</h3>' + barres(p.valors) + '</section>';
  });
  return h;
}
RUTES.resultats = function (id) {
  carrega();
  api('apiResultats', id, LANG).then(function (r) {
    var h = tornar('enquestes') + '<span class="etiqueta">' + esc(t('resultats')) + '</span><h2>' + esc(r.titol) + '</h2>' + barresResultats(r);
    h += compartir('resultats/' + id, r.titol);
    pinta(h);
  }).catch(falla);
};

// ---------- propostes ----------
RUTES.propostes = function () {
  carrega();
  api('apiTemes', LANG).then(function (temes) {
    var h = tornar() + '<h2>' + esc(t('ferProposta')) + '</h2><form id="fprop" class="targeta">' +
      '<label for="ptema">' + esc(t('tema')) + '</label><select id="ptema">' + temes.temes.map(function (x) {
        return '<option value="' + esc(x.id) + '">' + esc(x.nom) + '</option>';
      }).join('') + '</select>' +
      '<label for="pprob">' + esc(t('problemaQ')) + '</label><textarea id="pprob" maxlength="1200"></textarea>' +
      '<label for="psol">' + esc(t('solucioQ')) + '</label><textarea id="psol" maxlength="1200"></textarea>' +
      '<label for="plloc">' + esc(t('lloc')) + '</label><select id="plloc"><option value="">' + esc(t('capLloc')) + '</option>' +
      temes.llocs.map(function (l) { return '<option>' + esc(l) + '</option>'; }).join('') + '</select>' +
      '<div class="parany" aria-hidden="true"><input type="text" id="pweb" tabindex="-1" autocomplete="off"></div>' +
      '<div class="avis">' + esc(t('avisNoms')) + '</div>' +
      '<label class="opcio"><input type="checkbox" id="pnorm">' + esc(t('normesProp')) + '</label>' +
      '<div id="errprop"></div><button class="boto" type="submit" id="bprop">' + esc(t('enviar')) + '</button></form>' +
      '<section class="targeta"><h3>' + esc(t('segueix')) + '</h3><label for="pnum">' + esc(t('numero')) +
      '</label><input type="number" id="pnum" min="1"><button class="boto sec2" type="button" id="bnum">' + esc(t('buscar')) + '</button></section>';
    pinta(h);
    $('bnum').onclick = function () { var n = valor('pnum'); if (n) ves('proposta/' + n); };
    $('fprop').onsubmit = function (ev) {
      ev.preventDefault();
      if (!marcat('pnorm')) { $('errprop').innerHTML = error(t('calNormes')); return; }
      quan($('bprop'), api('apiEnviarProposta', { tema: valor('ptema'), problema: valor('pprob'), solucio: valor('psol'),
        lloc: valor('plloc'), normes: true, web: valor('pweb'), lang: LANG }), function (r) {
        pinta('<div class="exit">' + esc(t('teuNum')) + ' <b>' + esc(r.num) + '</b>.</div>' +
          '<a class="boto sec2" href="#proposta/' + r.num + '">' + esc(t('segueix')) + '</a>' + tornar());
      }, 'errprop');
    };
  }).catch(falla);
};

RUTES.proposta = function (num) {
  carrega();
  api('apiEstatProposta', num).then(function (r) {
    var h = tornar('propostes') + '<h2>' + esc(t('proposta')) + ' núm. ' + esc(num) + '</h2>';
    if (!r.trobada) h += '<p>' + esc(t('noTrobada')) + '</p>';
    else h += '<section class="targeta"><span class="estat t">' + esc(r.estat) + '</span>' +
      (r.pendent ? ' <span class="sec">' + esc(t('pendentRev')) + '</span>' : '') +
      (r.motiu ? '<p>' + esc(r.motiu) + '</p>' : '') + '</section>';
    pinta(h);
  }).catch(falla);
};

// ---------- formació ----------
// Cada formació té un títol i una o més peces. A la llista només ix el títol; en entrar, les infografies.
function compteFormacio(peces) {
  var n = { imatge: 0, video: 0, altre: 0 };
  peces.forEach(function (p) { if (p.tipus === 'imatge') n.imatge++; else if (p.tipus === 'video') n.video++; else n.altre++; });
  var parts = [];
  if (n.imatge) parts.push(n.imatge + ' ' + t('infografia')[n.imatge > 1 ? 1 : 0]);
  if (n.video) parts.push(n.video + ' ' + t('video')[n.video > 1 ? 1 : 0]);
  if (n.altre) parts.push(n.altre + ' ' + t('document')[n.altre > 1 ? 1 : 0]);
  return parts.join(' · ');
}
// Agrupa les formacions per tema. Si el servidor no envia temes, torna null i es pinta com abans.
// Les formacions sense tema van al final (part pública) o dalt (espai del grup: són les del grup).
function perTemes(llista, ordreSenseTema) {
  if (!llista.some(function (f) { return f.tema; })) return null;
  var temes = [], idx = {};
  llista.forEach(function (f) {
    var k = f.tema || '';
    if (idx[k] === undefined) {
      idx[k] = temes.length;
      temes.push({ id: k, nom: f.temaNom || '', ordre: k ? (Number(f.temaOrdre) || 900) : ordreSenseTema, items: [] });
    }
    temes[idx[k]].items.push(f);
  });
  temes.forEach(function (tm) {
    tm.items.sort(function (a, b) { return (Number(a.ordreTema) || 900) - (Number(b.ordreTema) || 900); });
  });
  temes.sort(function (a, b) { return a.ordre - b.ordre; });
  return temes;
}
function titolTema(text) { return '<h3 class="tema-tit">' + esc(text) + '</h3>'; }
function llistaFormacions(llista, ruta) {
  return '<div class="novetats">' + llista.map(function (f) {
    return '<a class="nov" href="#' + esc(ruta(f)) + '"><span class="nov-tit">' + esc(f.titol) + '</span>' +
      '<span class="nov-sub">' + esc(compteFormacio(f.peces)) + '</span></a>';
  }).join('') + '</div>';
}
function pecesFormacio(f) {
  var h = '';
  f.peces.forEach(function (p) {
    if (p.tipus === 'imatge') {
      h += '<a class="peca" href="' + esc(p.veure) + '" target="_blank" rel="noopener"><img class="mini peca-img" loading="lazy" referrerpolicy="no-referrer" alt="' +
        esc(p.titol) + '" src="' + esc(p.imatge) + '"></a>';
    } else {
      h += '<section class="targeta"><span class="etiqueta gris">' + esc(p.tipus === 'video' ? 'Vídeo' : 'Document') + '</span><h3>' + esc(p.titol) + '</h3>' +
        '<img class="mini" referrerpolicy="no-referrer" alt="" src="' + esc(p.miniatura) + '">' +
        enllac(p.veure, (p.tipus === 'video' ? '▶ ' : '') + t('veure')) + '</section>';
    }
  });
  if (f.peces.some(function (p) { return p.tipus === 'imatge'; })) h = '<p class="sec">' + esc(t('tocaImatge')) + '</p>' + h;
  return h;
}
RUTES.formacio = function (id) {
  carrega();
  api('apiFormacions', LANG).then(function (llista) {
    if (id) {
      var f = llista.filter(function (x) { return x.id === id; })[0];
      if (!f) { pinta(tornar('formacio') + '<p class="sec">' + esc(t('noFormacio')) + '</p>'); return; }
      pinta(tornar('formacio') + '<h2>' + esc(f.titol) + '</h2><p class="sec">' + esc(compteFormacio(f.peces)) + '</p>' +
        pecesFormacio(f) + compartir('formacio/' + f.id, f.titol));
      return;
    }
    var h = tornar() + '<h2>' + esc(t('formacio')) + '</h2>';
    var rutaF = function (f) { return 'formacio/' + f.id; };
    var temes = perTemes(llista, 1000);
    if (!llista.length) h += '<p class="sec">' + esc(t('capFormacio')) + '</p>';
    else if (!temes) h += '<section class="targeta">' + llistaFormacions(llista, rutaF) + '</section>';
    else temes.forEach(function (tm) {
      h += titolTema(tm.id ? tm.nom : t('temaAltres')) + '<section class="targeta">' + llistaFormacions(tm.items, rutaF) + '</section>';
    });
    pinta(h);
  }).catch(falla);
};

// ---------- grups i seguiment ----------
RUTES.grups = function () {
  carrega();
  api('apiGrupsPublic', LANG).then(function (llista) {
    var h = tornar() + '<h2>' + esc(t('grups')) + '</h2>';
    h += '<p class="sec">' + esc(t(llista.length ? 'grupsIntro' : 'capGrup')) + '</p>';
    // Cada grup, en una targeta: nom, què estudia (si el servidor l'envia), estat i botó per a entrar.
    h += llista.map(function (g) {
      var n = Number(g.propostesTancades) || 0;
      var estat = n > 0 ? n + ' ' + esc(t(n === 1 ? 'tancada1' : 'tancades')) : esc(t('capEstudi'));
      return '<a class="targeta grup-targ" href="#seguiment/' + encodeURIComponent(g.id) + '">' +
        '<span class="grup-nom">' + esc(g.nom) + '</span>' +
        (g.estudiant ? '<span class="grup-est">' + esc(g.estudiant) + '</span>' : '') +
        '<span class="grup-peu"><span class="sec">' + estat + '</span>' +
        '<span class="boto petit">' + esc(t('voreGrup')) + ' ›</span></span></a>';
    }).join('');
    pinta(h);
  }).catch(falla);
};

RUTES.seguiment = function (id) {
  carrega();
  api('apiSeguiment', id, LANG).then(function (g) {
    var alProg = g.fitxes.filter(function (f) { return f.estat === "Aprovada per l'assemblea"; });
    var h = tornar('grups') + '<span class="etiqueta">' + esc(t('grups')) + '</span><h2>' + esc(g.nom) + '</h2>' +
      '<section class="targeta passos">' +
      '<div><b>1</b><span><strong>' + esc(t('queDiu')) + '</strong><br>' + (g.enquestes.length ? esc(g.enquestes.join(' · ')) : '—') + '</span></div>' +
      '<div><b>2</b><span><strong>' + esc(t('estudiant')) + '</strong><br>' + esc(g.estudiant || t('capEstudi')) + '</span></div>' +
      '<div><b>3</b><span><strong>' + esc(t('propGrup')) + '</strong><br>' + g.fitxes.length + '</span></div>' +
      '<div><b>4</b><span><strong>' + esc(t('alPrograma')) + '</strong><br>' + alProg.length + '</span></div></section>';
    (g.indicadors || []).forEach(function (e) {
      // Una línia que comença per «#» a les dades del full és un títol propi per a les barres de davall (26 nov.):
      // per a enquestes on les barres no són problemes marcats (per exemple, Aigua: «#Què en pensen;…;#Primera prioritat;…»).
      var ambTitols = e.barres.some(function (b) { return /^#/.test(b.opcio); }), cos = '';
      if (ambTitols) {
        var tros = [];
        e.barres.forEach(function (b) {
          if (/^#/.test(b.opcio)) { if (tros.length) { cos += barres(tros); tros = []; } cos += '<h4>' + esc(b.opcio.replace(/^#\s*/, '')) + '</h4>'; }
          else tros.push(b);
        });
        if (tros.length) cos += barres(tros);
      } else if (e.barres.length) {
        cos = '<h4>' + esc(t('mesMarcats')) + '</h4>' + barres(e.barres);
      }
      h += '<section class="targeta indic"><h3>' + esc(t('queDiu')) + '</h3><p class="sec">' + esc(e.titol) + '</p>' +
        (e.pct !== null && e.pct !== undefined ? '<div class="gran-num"><b>' + esc(e.pct) + ' %</b><span>' + esc(e.text) + '</span></div>' : '') +
        cos + '<p class="sec">' + esc(t(ambTitols ? 'notaIndic2' : 'notaIndic')) + '</p></section>';
    });
    g.fitxes.forEach(function (f) {
      h += '<section class="targeta"><span class="estat t">' + esc(f.estat) + '</span><h3>' + esc(f.titol) + '</h3><p><b>' +
        esc(t('problemaQ')) + '</b> ' + esc(f.problema) + '</p><p><b>' + esc(t('proposta')) + ':</b> ' + esc(f.proposta) + '</p></section>';
    });
    h += '<a class="boto" href="#propostes">' + esc(t('proposarGrup')) + '</a>' + compartir('seguiment/' + id, g.nom) +
      '<p class="sec nota-pub">' + esc(t('notaPublica')) + '</p>';
    pinta(h);
  }).catch(falla);
};

// ---------- programa, ple, preguntes ----------
RUTES.programa = function () {
  carrega();
  api('apiPrograma', LANG).then(function (llista) {
    var h = tornar() + '<h2>' + esc(t('programa')) + '</h2>';
    if (!llista.length) h += '<p class="sec">' + esc(t('programaBuit')) + '</p>';
    var perGrup = {};
    llista.forEach(function (m) { (perGrup[m.grup] = perGrup[m.grup] || []).push(m); });
    Object.keys(perGrup).forEach(function (g) {
      h += '<section class="targeta"><h3>' + esc(g) + '</h3>' + perGrup[g].map(function (m) {
        return '<p>· ' + esc(m.mesura) + ' <span class="sec">(' + esc(m.origen) + ' ' + esc(m.ref) + ')</span></p>';
      }).join('') + '</section>';
    });
    pinta(h);
  }).catch(falla);
};

RUTES.ple = function () {
  carrega();
  api('apiPle', LANG).then(function (llista) {
    var h = tornar() + '<h2>' + esc(t('ple')) + '</h2>';
    if (!llista.length) h += '<p class="sec">' + esc(t('pleBuit')) + '</p>';
    llista.forEach(function (p) {
      h += '<section class="targeta"><span class="sec">' + esc(dt(p.data)) + '</span><h3>' + esc(p.titol) + '</h3><p>' + esc(p.resum) + '</p>' +
        (p.font ? '<p class="sec">' + esc(t('font')) + ': <a href="' + esc(p.font) + '" target="_blank" rel="noopener">' + esc(p.font) + '</a></p>' : '') +
        compartir('ple', p.titol) + '</section>';
    });
    pinta(h);
  }).catch(falla);
};

RUTES.preguntes = function () {
  carrega();
  api('apiPreguntes', LANG).then(function (llista) {
    var h = tornar() + '<h2>' + esc(t('ferPregunta')) + '</h2><form id="fpreg" class="targeta">' +
      '<label for="qtext">' + esc(t('laPregunta')) + '</label><textarea id="qtext" maxlength="600"></textarea>' +
      '<div class="parany" aria-hidden="true"><input type="text" id="qweb" tabindex="-1" autocomplete="off"></div>' +
      '<label class="opcio"><input type="checkbox" id="qnorm">' + esc(t('normesPreg')) + '</label>' +
      '<div id="errpreg"></div><button class="boto" type="submit" id="bpreg">' + esc(t('enviar')) + '</button></form>' +
      '<h3>' + esc(t('respostes')) + '</h3>';
    if (!llista.length) h += '<p class="sec">' + esc(t('capPregunta')) + '</p>';
    llista.forEach(function (p) {
      h += '<section class="targeta"><h3>' + esc(p.pregunta) + '</h3><p>' + esc(p.resposta) + '</p></section>';
    });
    pinta(h);
    $('fpreg').onsubmit = function (ev) {
      ev.preventDefault();
      if (!marcat('qnorm')) { $('errpreg').innerHTML = error(t('calNormes')); return; }
      quan($('bpreg'), api('apiEnviarPregunta', { pregunta: valor('qtext'), normes: true, web: valor('qweb'), lang: LANG }), function (r) {
        pinta('<div class="exit">' + esc(t('pregEnviada')) + ' <b>' + esc(r.num) + '</b></div>' + tornar());
      }, 'errpreg');
    };
  }).catch(falla);
};

// ---------- nivells, informació, privacitat ----------
function ambEnllacos(f) {
  if (S.enllacos) return f(S.enllacos);
  api('apiInici', LANG).then(function (d) { S.enllacos = d.enllacos; f(S.enllacos); }).catch(falla);
}

// «Com participar» ja no existix (23 nov.): els nivells són a la portada. Els enllaços vells porten a l'inici.
RUTES.nivells = function () { ves('inici', true); };

RUTES.info = function () {
  carrega();
  api('apiActes', LANG).then(function (actes) {
    ambEnllacos(function (e) {
      var h = tornar() + '<h2>' + esc(t('actes')) + '</h2>';
      if (!actes.length) h += '<p class="sec">' + esc(t('capActe')) + '</p>';
      actes.forEach(function (a) {
        h += '<section class="targeta"><span class="sec">' + esc(dt(a.data)) + ' · ' + esc(a.hora) + ' · ' + esc(a.lloc) + '</span><h3>' +
          esc(a.titol) + '</h3><p>' + esc(a.descripcio) + '</p>' + (S.apuntats[a.id] ? '<div class="exit">' + esc(t('apuntat')) + '</div>' :
          '<button class="boto sec2" type="button" data-acte="' + esc(a.id) + '">' + esc(t('aniré')) + '</button>') + '</section>';
      });
      h += '<h2>' + esc(t('xarxes')) + '</h2>' + enllac(e.canal, t('n1b')) + enllac(e.instagram, 'Instagram') +
        enllac(e.facebook, 'Facebook') + enllac(e.blog, 'Blog') +
        '<section class="targeta"><h2>' + esc(t('quiSom')) + '</h2><p>' + esc(t('quiSomText')) + '</p></section>' +
        '<a class="boto sec2" href="#privacitat">' + esc(t('privacitat')) + '</a>';
      pinta(h);
      Array.prototype.forEach.call(document.querySelectorAll('[data-acte]'), function (b) {
        b.onclick = function () {
          var id = b.getAttribute('data-acte');
          quan(b, api('apiInscriure', id), function () { S.apuntats[id] = 1; b.outerHTML = '<div class="exit">' + esc(t('apuntat')) + '</div>'; });
        };
      });
    });
  }).catch(falla);
};

RUTES.privacitat = function () {
  pinta(tornar() + '<h2>' + esc(t('privacitat')) + '</h2><section class="targeta">' +
    t('privText').map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</section>');
};

// ---------- espais amb codi ----------
var ROLS_ENTRADA = { membres: ['grup', 'assemblea'], gestio: ['admin', 'reduit', 'revisio'] };
function entrada(tipus) {
  if (S.codi) { ves(iniciRol(S.acces), true); return; }
  var g = tipus === 'gestio';
  pinta(tornar() + '<h2>' + esc(t(g ? 'gestioTitol' : 'membresTitol')) + '</h2><p>' + esc(t(g ? 'gestioIntro' : 'membresIntro')) + '</p><ul class="rols">' +
    t(g ? 'gestioRols' : 'membresRols').map(function (r) { return '<li><b>' + esc(r[0]) + '</b>' + esc(r[1]) + '</li>'; }).join('') + '</ul>' +
    '<form id="fcodi" class="targeta"><label for="icodi">' + esc(t('escriuCodi')) +
    '</label><input type="text" id="icodi" autocomplete="off" autocapitalize="characters">' +
    '<label class="opcio"><input type="checkbox" id="inorm">' + esc(t('normesConf')) + '</label>' +
    '<div id="errcodi"></div><button class="boto" type="submit" id="bcodi">' + esc(t('entrar')) + '</button></form>' +
    '<p class="sec">' + esc(t('accesPeu')) + '</p>');
  $('fcodi').onsubmit = function (ev) {
    ev.preventDefault();
    if (!marcat('inorm')) { $('errcodi').innerHTML = error(t('calNormes')); return; }
    var c = valor('icodi').trim().toUpperCase();
    quan($('bcodi'), api('apiAcces', c, LANG), function (r) {
      if (ROLS_ENTRADA[tipus].indexOf(r.rol) < 0) { $('errcodi').innerHTML = error(t(g ? 'codiMembre' : 'codiGestio')); return; }
      S.codi = c; S.acces = r;
      ves(iniciRol(r), true);
    }, 'errcodi');
  };
}
RUTES.membres = function () { entrada('membres'); };
RUTES.gestio = function () { entrada('gestio'); };
RUTES.intern = function (sub, ref) {
  if (!S.codi) { ves('membres', true); return; }
  var vistes = { grup: vGrup, revisio: vRevisio, reduit: vReduit, assemblea: vAssemblea, panell: vPanell };
  var f = vistes[sub];
  if (!f) { ves(iniciRol(S.acces), true); return; }
  f(ref);
};

function iniciRol(r) {
  return { grup: 'intern/grup/' + r.ref, revisio: 'intern/revisio', reduit: 'intern/reduit',
           assemblea: 'intern/assemblea', admin: 'intern/panell' }[r.rol] || 'inici';
}
function gestor() { return S.acces && (S.acces.rol === 'reduit' || S.acces.rol === 'admin'); }

function capInterna(titol, etiq) {
  var casa = S.acces ? iniciRol(S.acces) : 'inici';
  var ara = rutaActual();
  var torna = (ara === casa) ? 'inici' : casa;
  if (/^intern\/grup\//.test(ara) && S.acces && (S.acces.rol === 'admin' || S.acces.rol === 'reduit')) torna = 'intern/reduit';
  var nomTorna = torna === 'inici' ? t('tornar') : (torna === 'intern/panell' ? t('panell') :
    (torna === 'intern/reduit' ? (S.acces.rol === 'admin' ? t('menu').grups[0] : t('grupReduit')) : t('tornar')));
  return '<div class="fila-int"><a class="tornar" href="#' + torna + '">‹ ' + esc(nomTorna) + '</a><a class="tornar" href="#" id="beixir">' + esc(t('eixir')) + '</a></div>' +
    '<span class="etiqueta">' + esc(etiq || (S.acces && ROLS_ENTRADA.gestio.indexOf(S.acces.rol) >= 0 ? t('gestio') : t('membres'))) + '</span><h2>' + esc(titol) + '</h2>';
}
function secInt(n, titol, vis) {
  var v = { grup: ['vis-grup', t('visGrup')], pub: ['vis-pub', t('visPub')], tancar: ['vis-pub', t('visTancar')] }[vis];
  return '<div class="sec-int"><b>' + n + '</b><span class="sec-tit">' + esc(titol) + '</span>' + (v ? '<span class="vis ' + v[0] + '">' + esc(v[1]) + '</span>' : '') + '</div>';
}
function activarEixir() {
  var b = $('beixir');
  if (b) b.onclick = function (ev) { ev.preventDefault(); S.codi = null; S.acces = null; ves('inici'); };
}

function vGrup(gid) {
  carrega();
  api('apiGrup', S.codi, gid, LANG).then(function (d) {
    var g = d.grup;
    var h = capInterna(g.nom, t('espaiGrup'));
    h += '<section class="avis-int">' + esc(t('avisGrup')) + ' <a href="#seguiment/' + esc(g.id) + '">' + esc(t('veurePublica')) + ' ›</a></section>';
    var fms = d.formacions || [];
    var esPartida = function (f) { return /^el-punt-de-partida/.test(f.id); };
    var partida = fms.filter(esPartida), altres = fms.filter(function (f) { return !esPartida(f); });
    // 1. Punt de partida
    h += secInt(1, t('puntPartida'), 'grup');
    partida.forEach(function (f) {
      h += '<section class="targeta"><h3>' + esc(f.titol) + '</h3>' + pecesFormacio(f) + '</section>';
    });
    if (d.enquestes.length) {
      h += '<details class="targeta formacio-grup"><summary><span class="nov-tit">' + esc(t('resultatsComplets')) + '</span><span class="nov-sub">' +
        esc(d.enquestes.map(function (e) { return e.titol; }).join(' · ')) + '</span></summary><p class="sec">' + esc(t('respostesLliures')) + '</p>';
      d.enquestes.forEach(function (e) {
        h += '<h3>' + esc(e.titol) + (e.participants ? ' · ' + e.participants + ' respostes' : '') + '</h3>' + (e.error ? error(e.error) : '') +
          (e.preguntes || []).map(function (p) {
            if (p.tipus === 'textos') {
              return '<h4>' + esc(p.text) + '</h4><details><summary>' + p.n + ' respostes</summary>' +
                p.textos.map(function (x) { return '<p>· ' + esc(x) + '</p>'; }).join('') + '</details>';
            }
            return '<h4>' + esc(p.text) + '</h4>' + barres(p.valors);
          }).join('');
      });
      h += '</details>';
    }
    if (!partida.length && !d.enquestes.length) h += '<p class="sec">—</p>';
    // 2. Què estem estudiant
    h += secInt(2, t('estudiant'), 'pub') + '<section class="targeta"><p>' + esc(g.estudiant || '—') + '</p></section>';
    // 3. Formació
    h += secInt(3, t('formacio'), '');
    var detallsF = function (f, fila) {
      return '<details class="' + (fila ? 'formacio-grup fila' : 'targeta formacio-grup') + '"><summary><span class="nov-tit">' + esc(f.titol) +
        '</span><span class="nov-sub">' + esc(compteFormacio(f.peces)) + '</span></summary>' + pecesFormacio(f) + '</details>';
    };
    // Per temes: un títol i una targeta per tema, amb una fila per formació (la llista queda més curta).
    var temesG = perTemes(altres, 0);
    h += altres.length ? (temesG ? temesG.map(function (tm) {
      return titolTema(tm.id ? tm.nom : g.nom) + '<section class="targeta">' +
        tm.items.map(function (f) { return detallsF(f, true); }).join('') + '</section>';
    }).join('') : altres.map(function (f) { return detallsF(f, false); }).join('')) : (fms.length ? '<p class="sec">—</p>' : (d.formacio.length ? d.formacio.map(function (f) { return enllac(f.veure, f.titol); }).join('') : '<p class="sec">—</p>'));
    // 4. Documents i contractes
    h += secInt(4, t('docsContractes'), 'grup');
    h += '<h3>' + esc(t('documents')) + '</h3>' + (d.documents.length ? '<section class="targeta"><p class="sec">' + esc(t('notaDocs')) +
      '</p><div class="novetats">' + d.documents.map(function (f) {
        return '<a class="nov" target="_blank" rel="noopener" href="' + esc(f.veure) + '"><span class="nov-tit">' + esc(f.titol) + '</span>' +
          (f.font ? '<span class="nov-sub">' + esc(f.font) + '</span>' : '') + '</a>';
      }).join('') + '</div></section>' : '<p class="sec">—</p>');
    h += '<h3>' + esc(t('contractes')) + '</h3>';
    if (d.contractes.length) {
      h += '<section class="targeta"><table class="taula"><tr><th>Exp.</th><th>Objecte</th><th>Import</th><th>Estat</th></tr>' +
        d.contractes.map(function (c) {
          return '<tr><td>' + esc(c.expedient) + '</td><td>' + (c.enllac ? '<a target="_blank" rel="noopener" href="' + esc(c.enllac) + '">' + esc(c.objecte) + '</a>' : esc(c.objecte)) +
            '</td><td>' + esc(c.import) + '</td><td>' + esc(c.estat) + '</td></tr>';
        }).join('') + '</table><p class="sec">' + esc(t('fontPlacsp')) + ' ' + esc(d.contractes[0].actualitzat) + '</p></section>';
    } else h += '<p class="sec">—</p>';
    // 5. Propostes dels veïns
    h += secInt(5, t('veins'), 'grup') + '<p class="sec">' + esc(t('notaVeins')) + '</p>';
    if (!d.propostes.length) h += '<p class="sec">' + esc(t('capProposta')) + '</p>';
    d.propostes.forEach(function (p) {
      h += '<section class="targeta"><span class="sec">Núm. ' + esc(p.num) + (p.lloc ? ' · ' + esc(p.lloc) : '') + '</span><p>' + esc(p.problema) +
        '</p><p><b>→</b> ' + esc(p.solucio) + '</p><label>' + esc(t('canviarEstat')) + '</label><select id="pe' + p.num + '">' +
        ['Al grup', 'En estudi', 'Al programa', 'No es pot fer'].map(function (e) {
          return '<option' + (e === p.estat ? ' selected' : '') + '>' + esc(e) + '</option>';
        }).join('') + '</select><input type="text" id="pm' + p.num + '" placeholder="' + esc(t('motiu')) + '">' +
        '<button class="boto petit" type="button" data-prop="' + p.num + '">' + esc(t('guardar')) + '</button></section>';
    });
    h += secInt(6, t('fitxes'), 'tancar') + '<p class="sec">' + esc(t('notaEsborrany')) + ' ' + esc(t('notaVots')) + '</p>';
    // L'assemblea vota; l'acord l'apunta el grup reduït (o el panell).
    var estats = d.estatsFitxa.filter(function (e) {
      return gestor() || e === 'Esborrany' || e === 'Proposta del grup';
    });
    d.fitxes.forEach(function (f) {
      h += '<details class="targeta"><summary><span class="estat t">' + esc(f.estat) + '</span>&nbsp;' + esc(f.titol) + '</summary>' +
        formFitxa(f) + '<label>' + esc(t('estatFitxa')) + '</label><select id="fe' + esc(f.id) + '">' + estats.map(function (e) {
          return '<option' + (e === f.estat ? ' selected' : '') + '>' + esc(e) + '</option>';
        }).join('') + '</select><label>' + esc(t('resultatReunio')) + '</label><textarea id="fr' + esc(f.id) + '">' + esc(f.resultat) +
        '</textarea><label>' + esc(t('discrepancia')) + '</label><textarea id="fd' + esc(f.id) + '">' + esc(f.discrepancia) + '</textarea>' +
        '<button class="boto petit" type="button" data-resultat="' + esc(f.id) + '">' + esc(t('guardar')) + '</button></details>';
    });
    h += '<details class="targeta"><summary>+ ' + esc(t('novaFitxa')) + '</summary>' + formFitxa({ id: '' }) + '</details><div id="errgrup"></div>';
    pinta(h);
    activarEixir();
    Array.prototype.forEach.call(document.querySelectorAll('[data-fitxa]'), function (b) {
      b.onclick = function () {
        var id = b.getAttribute('data-fitxa'), k = 'x' + (id || 'nova');
        var f = { id: id, titol: valor(k + 'titol'), problema: valor(k + 'problema'), proposta: valor(k + 'proposta'),
                  qui_decidix: valor(k + 'qui'), cost: valor(k + 'cost'), contracte: valor(k + 'contracte'), tipus: valor(k + 'tipus') };
        quan(b, api('apiGuardarFitxa', S.codi, g.id, f), function () { vGrup(g.id); }, 'errgrup');
      };
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-resultat]'), function (b) {
      b.onclick = function () {
        var id = b.getAttribute('data-resultat');
        quan(b, api('apiResultatFitxa', S.codi, g.id, id, valor('fe' + id), valor('fr' + id), valor('fd' + id)), function () { vGrup(g.id); }, 'errgrup');
      };
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-prop]'), function (b) {
      b.onclick = function () {
        var n = b.getAttribute('data-prop');
        quan(b, api('apiEstatPropostaGrup', S.codi, g.id, n, valor('pe' + n), valor('pm' + n)), function () { b.textContent = t('guardat'); }, 'errgrup');
      };
    });
  }).catch(falla);
}

function formFitxa(f) {
  var k = 'x' + (f.id || 'nova');
  var camp = function (c, etiq, area) {
    return '<label for="' + k + c + '">' + esc(t(etiq)) + '</label>' + (area
      ? '<textarea id="' + k + c + '">' + esc(f[c === 'qui' ? 'qui_decidix' : c]) + '</textarea>'
      : '<input type="text" id="' + k + c + '" value="' + esc(f[c === 'qui' ? 'qui_decidix' : c]) + '">');
  };
  return camp('titol', 'titol') + camp('problema', 'problemaQ', true) + camp('proposta', 'proposta', true) + camp('qui', 'quiDecidix') +
    camp('cost', 'cost') + camp('contracte', 'contracte') + '<label for="' + k + 'tipus">' + esc(t('tipus')) + '</label><select id="' + k + 'tipus">' +
    t('tipusOps').map(function (o) { return '<option' + (o === f.tipus ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') +
    '</select><button class="boto petit" type="button" data-fitxa="' + esc(f.id || '') + '">' + esc(t('guardar')) + '</button>';
}

function vRevisio() {
  carrega();
  api('apiRevisio', S.codi).then(function (d) {
    var h = capInterna(t('revisio'));
    if (!d.propostes.length && !d.preguntes.length) h += '<p class="sec">' + esc(t('capPendent')) + '</p>';
    d.propostes.forEach(function (p) {
      h += '<section class="targeta"><span class="sec">' + esc(t('proposta')) + ' núm. ' + esc(p.num) + ' · ' + esc(p.tema) + (p.lloc ? ' · ' + esc(p.lloc) : '') +
        '</span><p>' + esc(p.problema) + '</p><p><b>→</b> ' + esc(p.solucio) + '</p><input type="text" id="rm' + p.num + '" placeholder="' + esc(t('motiu')) +
        '"><button class="boto petit" type="button" data-rev="proposta|' + p.num + '|publicar">' + esc(t('publicar')) +
        '</button><button class="boto petit sec2" type="button" data-rev="proposta|' + p.num + '|rebutjar">' + esc(t('noPublicar')) + '</button></section>';
    });
    d.preguntes.forEach(function (p) {
      h += '<section class="targeta"><span class="sec">' + esc(t('preguntes')) + ' núm. ' + esc(p.num) + '</span><p>' + esc(p.pregunta) + '</p>' +
        (p.resposta_va ? '<p><b>→</b> ' + esc(p.resposta_va) + '</p>' : '<p class="sec">' + esc(t('calResposta')) + '</p>') +
        '<input type="text" id="qm' + p.num + '" placeholder="' + esc(t('motiu')) + '">' +
        '<button class="boto petit" type="button" data-rev="pregunta|' + p.num + '|publicar">' + esc(t('publicar')) +
        '</button><button class="boto petit sec2" type="button" data-rev="pregunta|' + p.num + '|rebutjar">' + esc(t('noPublicar')) + '</button></section>';
    });
    h += '<div id="errrev"></div>';
    pinta(h);
    activarEixir();
    Array.prototype.forEach.call(document.querySelectorAll('[data-rev]'), function (b) {
      b.onclick = function () {
        var p = b.getAttribute('data-rev').split('|');
        var motiu = valor((p[0] === 'pregunta' ? 'qm' : 'rm') + p[1]);
        quan(b, api('apiRevisar', S.codi, p[0], p[1], p[2], motiu), function () { vRevisio(); }, 'errrev');
      };
    });
  }).catch(falla);
}

function vReduit() {
  carrega();
  api('apiReduit', S.codi, LANG).then(function (d) {
    var h = capInterna(S.acces.rol === 'admin' ? t('menu').grups[0] : t('grupReduit')) +
      (S.acces.rol === 'admin' ? '' : '<p><a class="boto sec2" href="#intern/revisio">' + esc(t('revisio')) + ' (' + d.pendents + ')</a>' +
      '<a class="boto sec2" href="#intern/assemblea">' + esc(t('assemblea')) + '</a></p>') +
      '<p class="sec">Un grup actiu ix a la pantalla pública «Grups». El seu espai s\'obri amb el codi del grup.</p>' +
      '<section class="targeta"><table class="taula"><tr><th>Grup</th><th>Propostes de veïns</th><th>Fitxes</th><th></th></tr>' +
      d.grups.map(function (g) {
        var f = g.fitxes;
        return '<tr><td>' + esc(g.nom) + '</td><td>' + g.propostesVeins + '</td><td>' + (f['Esborrany'] || 0) + ' / ' + (f['Proposta del grup'] || 0) + ' / ' +
          (f["Aprovada per l'assemblea"] || 0) + '</td><td>' + (g.actiu ? '<a href="#intern/grup/' + esc(g.id) + '">' + esc(t('espaiGrup')) + '</a> · <a href="#seguiment/' + esc(g.id) + '">' + esc(t('paginaPublica')) + '</a> · ' : '') +
          '<a href="#" data-actiu="' + esc(g.id) + '|' + (g.actiu ? '0' : '1') + '">' + esc(g.actiu ? t('desactivar') : t('activar')) + '</a></td></tr>';
      }).join('') + '</table><p class="sec">' + esc(t('fitxes')) + ': esborrany / del grup / aprovades</p></section>';
    if (d.assemblea.length) {
      h += '<h3>' + esc(t('sessions')) + '</h3>' + d.assemblea.map(function (a) { return '<section class="targeta"><b>' + esc(a.data) + '</b><p>' + esc(a.ordre) + '</p></section>'; }).join('');
    }
    pinta(h);
    activarEixir();
    Array.prototype.forEach.call(document.querySelectorAll('[data-actiu]'), function (a) {
      a.onclick = function (ev) {
        ev.preventDefault();
        var p = a.getAttribute('data-actiu').split('|');
        api('apiActivarGrup', S.codi, p[0], p[1] === '1').then(vReduit).catch(function (e) { alert(e.message || e); });
      };
    });
  }).catch(falla);
}

function vAssemblea() {
  carrega();
  api('apiAssemblea', S.codi).then(function (d) {
    var h = capInterna(t('assemblea'));
    h += '<h3>' + esc(t('votacions')) + '</h3>';
    d.votacions.forEach(function (v) {
      h += '<section class="targeta"><h3>' + esc(v.titol) + '</h3>';
      if (v.oberta) {
        h += v.opcions.map(function (o, k) {
          return '<label class="opcio"><input type="radio" name="vo' + esc(v.id) + '" value="' + esc(o) + '">' + esc(o) + '</label>';
        }).join('') + '<label for="vc' + esc(v.id) + '">' + esc(t('codiVot')) + '</label><input type="text" id="vc' + esc(v.id) +
          '" autocomplete="off" autocapitalize="characters"><div id="ve' + esc(v.id) + '"></div><button class="boto" type="button" data-vot="' +
          esc(v.id) + '">' + esc(t('votar')) + '</button>';
      } else if (v.resultat) {
        var tot = v.resultat.reduce(function (s, r) { return s + r.n; }, 0);
        h += barres(v.resultat.map(function (r) { return { opcio: r.opcio + ' (' + r.n + ')', pct: tot ? Math.round(r.n * 100 / tot) : 0 }; }));
      }
      h += '</section>';
    });
    h += '<h3>' + esc(t('pendentsAss')) + '</h3>';
    if (!d.pendents.length) h += '<p class="sec">—</p>';
    d.pendents.forEach(function (f) {
      h += '<details class="targeta"><summary>' + esc(f.titol) + ' · ' + esc(f.grupNom || f.grup) + '</summary><p><b>' + esc(t('problemaQ')) + '</b> ' + esc(f.problema) +
        '</p><p><b>' + esc(t('proposta')) + ':</b> ' + esc(f.proposta) + '</p><p class="sec">' + esc(t('quiDecidix')) + ': ' + esc(f.qui_decidix) +
        ' · ' + esc(t('cost')) + ': ' + esc(f.cost) + ' · ' + esc(f.tipus) + '</p>';
      if (gestor()) {
        h += '<p class="sec">Apunta l\'acord després de la votació:</p>' +
          '<button class="boto petit" type="button" data-acord="' + esc(f.grup) + '|' + esc(f.id) + '|Aprovada per l\'assemblea">Aprovada</button>' +
          '<button class="boto petit sec2" type="button" data-acord="' + esc(f.grup) + '|' + esc(f.id) + '|No aprovada">No aprovada</button>' +
          ' <a href="#intern/grup/' + esc(f.grup) + '">' + esc(t('obrir')) + '</a>';
      }
      h += '</details>';
    });
    h += '<div id="erracord"></div>';
    if (d.sessions.length) {
      h += '<h3>' + esc(t('sessions')) + '</h3>' + d.sessions.map(function (s) {
        return '<section class="targeta"><b>' + esc(s.data) + '</b><p>' + esc(s.ordre) + '</p>' + (s.acords ? '<p class="sec">' + esc(s.acords) + '</p>' : '') + '</section>';
      }).join('');
    }
    pinta(h);
    activarEixir();
    Array.prototype.forEach.call(document.querySelectorAll('[data-vot]'), function (b) {
      b.onclick = function () {
        var id = b.getAttribute('data-vot');
        var sel = document.querySelector('input[name="vo' + id + '"]:checked');
        if (!sel) { $('ve' + id).innerHTML = error(t('falta')); return; }
        quan(b, api('apiVotar', id, valor('vc' + id).trim().toUpperCase(), sel.value), function () {
          b.outerHTML = '<div class="exit">' + esc(t('votat')) + '</div>';
        }, 've' + id);
      };
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-acord]'), function (b) {
      b.onclick = function () {
        var p = b.getAttribute('data-acord').split('|');
        quan(b, api('apiResultatFitxa', S.codi, p[0], p[1], p[2], null, null), function () { vAssemblea(); }, 'erracord');
      };
    });
  }).catch(falla);
}

function vPanell(sec) {
  carrega();
  api('apiPanell', S.codi).then(function (d) {
    var c = d.comptadors;
    var nomGrup = {};
    d.grups.forEach(function (g) { nomGrup[g.id] = g.nom; });
    var np = d.pendents.propostes.length + d.pendents.preguntes.length;
    var M = t('menu');
    var desti = { grups: '#intern/reduit', revisio: '#intern/revisio', assemblea: '#intern/assemblea' };
    var h;
    if (!sec || !M[sec] || desti[sec]) {
      h = capInterna(t('panell'), t('gestio')) + '<p class="sec">' + esc(t('panellIntro')) + '</p><div class="menu-gestio">' +
        Object.keys(M).map(function (k) {
          var n = k === 'revisio' && np ? '<span class="vis vis-pub">' + np + '</span>' :
            (k === 'grups' ? '<span class="vis vis-grup">' + d.grups.filter(function (g) { return g.actiu; }).length + ' actius</span>' : '');
          return '<a class="tile' + (k === 'interruptors' ? ' tile-avis' : '') + '" href="' + (desti[k] || '#intern/panell/' + k) + '"><b>' + esc(M[k][0]) + n + '</b><span>' + esc(M[k][1]) + '</span></a>';
        }).join('') + '</div>';
      pinta(h);
      activarEixir();
      return;
    }
    h = capInterna(M[sec][0], t('gestio')) + '<p class="sec">' + esc(M[sec][1]) + '</p>';
    if (sec === 'queveu') {
      h += '<section class="targeta"><ul class="rols">' + t('queVeuLlista').map(function (r) { return '<li><b>' + esc(r[0]) + '</b>' + esc(r[1]) + '</li>'; }).join('') + '</ul></section>';
    }
    if (sec === 'comptadors') {
      var max = Math.max.apply(null, [1].concat(d.perDia.map(function (x) { return x.n; })));
      h += '<section class="targeta"><p>Visites hui: <b>' + c.visitesHui + '</b> · 30 dies: <b>' + c.visites30 + '</b><br>Respostes: <b>' +
        c.respostes + '</b> · Propostes: <b>' + c.propostes + '</b> · Inscripcions: <b>' + c.inscripcions + '</b></p>' +
        (d.perDia.length ? '<div class="dies">' : '<div class="dies amagat">') + d.perDia.map(function (x) { return '<i title="' + esc(x.data) + ': ' + x.n + '" style="height:' + Math.round(x.n * 100 / max) + '%"></i>'; }).join('') +
        '</div><p class="sec">Visites, no persones.</p><h3>Per secció</h3><table class="taula">' + d.perSeccio.map(function (s) { return '<tr><td>' + esc(s.seccio) + '</td><td>' + s.n + '</td></tr>'; }).join('') + '</table></section>';
    }
    if (sec === 'enquestes') {
      h += '<section class="targeta">' + (d.enquestes.length ? d.enquestes.map(function (e) {
        return '<details><summary>' + esc(e.titol || e.id) + ' · ' + esc(e.estat) + '</summary>' +
          '<label>Estat</label><select id="ee' + esc(e.id) + '">' + ['esborrany', 'activa', 'tancada'].map(function (s) { return '<option' + (s === e.estat ? ' selected' : '') + '>' + s + '</option>'; }).join('') +
          '</select><label>Obertura</label><input type="date" id="eo' + esc(e.id) + '" value="' + esc(e.obertura) + '"><label>Tancament</label><input type="date" id="et' + esc(e.id) + '" value="' + esc(e.tancament) +
          '"><label>Resultats</label><select id="er' + esc(e.id) + '">' + ['en_acabar', 'data', 'mai'].map(function (s) { return '<option' + (s === e.resultats ? ' selected' : '') + '>' + s + '</option>'; }).join('') +
          '</select><label>Data dels resultats (si has triat «data»)</label><input type="date" id="edr' + esc(e.id) + '" value="' + esc(e.data_resultats) + '"><label class="opcio"><input type="checkbox" id="ed' + esc(e.id) + '"' + (e.destacada ? ' checked' : '') + '>Destacada a l\'inici</label>' +
          '<button class="boto petit" type="button" data-enq="' + esc(e.id) + '">Guardar</button></details>';
      }).join('') : '<p class="sec">Les enquestes noves les prepara Claude al full. Ací les obris i les tanques. Les de Forms van a l\'espai de cada grup.</p>') + '</section>';
    }
    if (sec === 'formacio') {
      h += '<section class="targeta"><p class="sec">«Pública» la veu tothom; «Només» la veuen els grups indicats. Grups: «tots» o els identificadors separats per comes (p. ex. neteja,aigua).</p>' +
        (d.formacio.length ? d.formacio.map(function (f, i) {
          var gs = String(f.grups || '').split(',').map(function (x) { return x.trim(); }).filter(String)
            .map(function (x) { return x === 'tots' ? 'tots els grups' : (nomGrup[x] || x); }).join(', ');
          var vis = !f.actiu ? '<span class="vis vis-off">' + esc(t('inactiva')) + '</span>' :
            (f.public ? '<span class="vis vis-pub">' + esc(t('pubVis')) + '</span>' : '<span class="vis vis-grup">' + esc(t('nomesGrups')) + ': ' + esc(gs || '—') + '</span>');
          return '<details><summary><span class="sum-tit">' + esc(f.titol) + '</span>' + vis + '</summary>' +
            '<label class="opcio"><input type="checkbox" id="fp' + i + '"' + (f.public ? ' checked' : '') + '>Pública (la veu tothom)</label><label>Grups</label><input type="text" id="fg' + i + '" value="' + esc(f.grups) +
            '"><label class="opcio"><input type="checkbox" id="fa' + i + '"' + (f.actiu ? ' checked' : '') + '>Activa</label><button class="boto petit" type="button" data-form="' + i + '" data-id="' + esc(f.fitxer_id) + '">Guardar</button></details>';
        }).join('') : '<p class="sec">Deixa les peces a la carpeta «Formació» de Drive. Cada hora entren ací.</p>') +
        '<button class="boto sec2 petit" type="button" id="bsync">Sincronitzar ara</button></section>';
    }
    if (sec === 'codis') {
      var rn = t('rolNom');
      h += '<section class="targeta"><p class="sec">Cada codi es mostra una sola vegada, quan es genera. No poses noms a l\'etiqueta.</p><table class="taula">' + d.codis.map(function (k) {
        var qui = (rn[k.rol] || k.rol) + (k.rol === 'grup' ? ': ' + (nomGrup[k.ref] || k.ref) : '');
        return '<tr><td>' + esc(qui) + '</td><td>' + esc(k.etiqueta) + '</td><td>' + esc(k.creat) + '</td><td>' + (k.actiu ? (k.rol === 'admin' ? 'actiu' :
          '<a href="#" data-desact="' + k.fila + '">Desactivar</a>') : '—') + '</td></tr>';
      }).join('') + '</table><h3>Codi nou</h3><label for="nrol">Per a</label><select id="nrol"><option value="grup">Un grup</option><option value="reduit">Grup reduït</option><option value="assemblea">Assemblea</option><option value="revisio">Revisió</option></select>' +
        '<div id="nrgrup"><label for="ngrup">Quin grup</label><select id="ngrup">' + d.grups.map(function (g) { return '<option value="' + esc(g.id) + '">' + esc(g.nom) + (g.actiu ? '' : ' (inactiu)') + '</option>'; }).join('') + '</select></div>' +
        '<label for="netiq">Etiqueta</label><input type="text" id="netiq" placeholder="Per a què és (sense noms)"><button class="boto petit" type="button" id="bcodinou">Generar</button><div id="codinou"></div></section>';
    }
    if (sec === 'votacions') {
      h += '<section class="targeta"><table class="taula">' + d.votacions.map(function (v) {
        return '<tr><td>' + esc(v.id) + '</td><td>' + esc(v.titol) + '</td><td>' + esc(v.estat) + (v.estat === 'oberta' ? ' · <a href="#" data-tancar="' + esc(v.id) + '">Tancar</a>' : '') + '</td></tr>';
      }).join('') + '</table><label>Votació nova</label><input type="text" id="vtitol" placeholder="Què es vota"><input type="text" id="vops" placeholder="Opcions separades per | (Sí|No|Abstenció)">' +
        '<label>Tancament</label><input type="date" id="vtanc"><button class="boto petit" type="button" id="bvot">Crear</button>' +
        '<label>Codis de vot</label><select id="cvv">' + d.votacions.map(function (v) { return '<option>' + esc(v.id) + '</option>'; }).join('') +
        '</select><input type="number" id="cvn" min="1" max="200" placeholder="Quants"><button class="boto petit" type="button" id="bcv">Generar codis</button>' +
        '<p class="sec">Es reparteixen sense apuntar qui rep cada codi.</p><div id="cvout"></div></section>';
    }
    if (sec === 'interruptors') {
      h += '<section class="targeta interr">' + [['congelat', 'App congelada (període electoral)'], ['comptador_public', 'Comptador públic'],
        ['avisos_correu', 'Avisos per correu'], ['resum_setmanal', 'Resum dels dilluns'], ['contractes_actiu', 'Importar contractes de la Plataforma']].map(function (o) {
        return '<label class="opcio"><input type="checkbox" data-cfg="' + o[0] + '"' + (d.config[o[0]] ? ' checked' : '') + '>' + esc(o[1]) + '</label>';
      }).join('') + '</section>';
    }
    h += '<div id="errpan"></div>';
    pinta(h);
    activarEixir();
    var accio = function (b, nom, p, ok) { return quan(b, api('apiPanellAccio', S.codi, nom, p), ok || function () { vPanell(sec); }, 'errpan'); };
    var siHi = function (id, fn) { if ($(id)) fn($(id)); };
    Array.prototype.forEach.call(document.querySelectorAll('[data-cfg]'), function (x) {
      x.onchange = function () { accio(x, 'config', { clau: x.getAttribute('data-cfg'), valor: x.checked }, function () {}); };
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-enq]'), function (b) {
      b.onclick = function () {
        var id = b.getAttribute('data-enq');
        accio(b, 'enquesta', { id: id, estat: valor('ee' + id), obertura: valor('eo' + id), tancament: valor('et' + id), resultats: valor('er' + id),
                               data_resultats: valor('edr' + id), destacada: marcat('ed' + id) });
      };
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-form]'), function (b) {
      b.onclick = function () {
        var i = b.getAttribute('data-form');
        accio(b, 'formacio', { fitxer_id: b.getAttribute('data-id'), public: marcat('fp' + i), grups: valor('fg' + i), actiu: marcat('fa' + i) });
      };
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-desact]'), function (a) {
      a.onclick = function (ev) { ev.preventDefault(); accio(a, 'desactivarCodi', { fila: a.getAttribute('data-desact') }); };
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-tancar]'), function (a) {
      a.onclick = function (ev) { ev.preventDefault(); accio(a, 'tancarVotacio', { id: a.getAttribute('data-tancar') }); };
    });
    siHi('bsync', function (b) { b.onclick = function () { accio(b, 'sincronitzar', {}); }; });
    siHi('nrol', function (x) { x.onchange = function () { $('nrgrup').style.display = valor('nrol') === 'grup' ? '' : 'none'; }; });
    if ($('bcodinou')) $('bcodinou').onclick = function () {
      var rol = valor('nrol');
      accio($('bcodinou'), 'codi', { rol: rol, ref: rol === 'grup' ? valor('ngrup') : '', etiqueta: valor('netiq') }, function (r) {
        $('codinou').innerHTML = '<div class="codi">' + esc(r.codi) + '</div><p class="sec">Apunta\'l ara: no es tornarà a mostrar.</p>';
      });
    };
    siHi('bvot', function (b) { b.onclick = function () { accio(b, 'votacio', { titol: valor('vtitol'), opcions: valor('vops'), tancament: valor('vtanc') }); }; });
    if ($('bcv')) $('bcv').onclick = function () {
      accio($('bcv'), 'codisVot', { votacio: valor('cvv'), n: valor('cvn') }, function (r) {
        $('cvout').innerHTML = '<p class="sec">Imprimix-los i retalla\'ls. No es tornaran a mostrar.</p>' + r.codis.map(function (k) { return '<div class="codi">' + esc(k) + '</div>'; }).join('');
      });
    };
  }).catch(falla);
}

// ---------- arrancada ----------
document.documentElement.lang = LANG === 'es' ? 'es' : 'ca';
ruta();
})();
