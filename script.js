// =================================================================
// DATOS: ESCUELAS
// =================================================================
const SCHOOLS = {
    'Presocrático':      { color: '#ff6b6b', label: 'Presocráticos' },
    'Clásico':           { color: '#ffd93d', label: 'Grecia Clásica' },
    'Estoico':           { color: '#52b788', label: 'Estoicismo' },
    'Helenístico':       { color: '#6bcb77', label: 'Helenísticos' },
    'Medieval':          { color: '#4d96ff', label: 'Medievales' },
    'Renacentista':      { color: '#ff922b', label: 'Renacentistas' },
    'Ilustración':       { color: '#faa307', label: 'Ilustración' },
    'Racionalista':      { color: '#845ef7', label: 'Racionalistas' },
    'Empirista':         { color: '#20c997', label: 'Empiristas' },
    'Idealista':         { color: '#f06595', label: 'Idealistas' },
    'Existencialista':   { color: '#e64980', label: 'Existencialistas' },
    'Analítico':         { color: '#339af0', label: 'Analíticos' },
    'Continental':       { color: '#be4bdb', label: 'Continentales' },
    'Pragmatista':       { color: '#fcc419', label: 'Pragmatistas' },
    'Posmoderno':        { color: '#ff8787', label: 'Posmodernos' },
    'Crítico':           { color: '#74c0fc', label: 'Teoría Crítica' },
    'Poscolonial':       { color: '#d4a373', label: 'Poscolonial' },
    'Feminista':         { color: '#e5989b', label: 'Feminismo' },
    'Ecología':          { color: '#6a994e', label: 'Ecología' },
    'Filosofía de la mente': { color: '#7b2cbf', label: 'Filosofía de la mente' },
    'Filosofía China':   { color: '#e76f51', label: 'Filosofía China' },
    'Budismo':           { color: '#f4a261', label: 'Budismo' },
    'Filosofía India':   { color: '#2a9d8f', label: 'Filosofía India' },
    'Filosofía Persa':   { color: '#c77dff', label: 'Filosofía Persa' },
    'Filosofía Japonesa':{ color: '#ff99c8', label: 'Filosofía Japonesa' },
    'Filosofía Islámica':{ color: '#9d4edd', label: 'Filosofía Islámica' },
    'Filosofía Africana':{ color: '#bc6c25', label: 'Filosofía Africana' },
    'Filosofía Latinoamericana': { color: '#e63946', label: 'Filosofía Latinoamericana' },
    'Filosofía India moderna': { color: '#06d6a0', label: 'Filosofía India moderna' },
    'Filosofía China moderna': { color: '#fb8500', label: 'Filosofía China moderna' },
    'Filosofía Japonesa moderna': { color: '#ffb4a2', label: 'Filosofía Japonesa moderna' },
    'Taoísmo':           { color: '#8ecae6', label: 'Taoísmo' },
    'Otros':             { color: '#adb5bd', label: 'Otros' }
};

// =================================================================
// HUella FILOSÓFICA: Valores por defecto por escuela
// =================================================================
const DEFAULT_RADAR_BY_SCHOOL = {
    'Presocrático':      { metafisica: 85, etica: 45, politica: 30, epistemologia: 80, estetica: 35 },
    'Clásico':           { metafisica: 75, etica: 80, politica: 70, epistemologia: 75, estetica: 65 },
    'Estoico':           { metafisica: 60, etica: 95, politica: 55, epistemologia: 55, estetica: 25 },
    'Helenístico':       { metafisica: 55, etica: 85, politica: 50, epistemologia: 60, estetica: 45 },
    'Medieval':          { metafisica: 90, etica: 75, politica: 55, epistemologia: 65, estetica: 40 },
    'Renacentista':      { metafisica: 65, etica: 65, politica: 75, epistemologia: 65, estetica: 65 },
    'Ilustración':       { metafisica: 55, etica: 70, politica: 90, epistemologia: 85, estetica: 55 },
    'Racionalista':      { metafisica: 90, etica: 60, politica: 50, epistemologia: 95, estetica: 40 },
    'Empirista':         { metafisica: 50, etica: 60, politica: 60, epistemologia: 95, estetica: 45 },
    'Idealista':         { metafisica: 95, etica: 75, politica: 60, epistemologia: 85, estetica: 75 },
    'Existencialista':   { metafisica: 80, etica: 90, politica: 65, epistemologia: 65, estetica: 85 },
    'Analítico':         { metafisica: 65, etica: 50, politica: 45, epistemologia: 95, estetica: 30 },
    'Continental':       { metafisica: 80, etica: 75, politica: 70, epistemologia: 75, estetica: 70 },
    'Pragmatista':       { metafisica: 55, etica: 65, politica: 80, epistemologia: 85, estetica: 50 },
    'Posmoderno':        { metafisica: 70, etica: 70, politica: 85, epistemologia: 75, estetica: 90 },
    'Crítico':           { metafisica: 65, etica: 85, politica: 90, epistemologia: 70, estetica: 70 },
    'Poscolonial':       { metafisica: 60, etica: 85, politica: 95, epistemologia: 70, estetica: 65 },
    'Feminista':         { metafisica: 60, etica: 85, politica: 95, epistemologia: 70, estetica: 75 },
    'Ecología':          { metafisica: 65, etica: 85, politica: 90, epistemologia: 65, estetica: 60 },
    'Filosofía de la mente': { metafisica: 85, etica: 45, politica: 35, epistemologia: 95, estetica: 30 },
    'Filosofía China':   { metafisica: 70, etica: 90, politica: 85, epistemologia: 60, estetica: 55 },
    'Budismo':           { metafisica: 90, etica: 90, politica: 40, epistemologia: 75, estetica: 65 },
    'Filosofía India':   { metafisica: 95, etica: 85, politica: 45, epistemologia: 80, estetica: 60 },
    'Filosofía Persa':   { metafisica: 90, etica: 85, politica: 55, epistemologia: 70, estetica: 75 },
    'Filosofía Japonesa':{ metafisica: 75, etica: 85, politica: 50, epistemologia: 65, estetica: 85 },
    'Filosofía Islámica':{ metafisica: 90, etica: 85, politica: 60, epistemologia: 75, estetica: 55 },
    'Filosofía Africana':{ metafisica: 65, etica: 85, politica: 90, epistemologia: 70, estetica: 60 },
    'Filosofía Latinoamericana': { metafisica: 65, etica: 85, politica: 95, epistemologia: 70, estetica: 60 },
    'Filosofía India moderna': { metafisica: 90, etica: 85, politica: 55, epistemologia: 75, estetica: 60 },
    'Filosofía China moderna': { metafisica: 80, etica: 85, politica: 75, epistemologia: 70, estetica: 55 },
    'Filosofía Japonesa moderna': { metafisica: 75, etica: 85, politica: 55, epistemologia: 65, estetica: 85 },
    'Taoísmo':           { metafisica: 90, etica: 80, politica: 40, epistemologia: 65, estetica: 85 },
    'Otros':             { metafisica: 65, etica: 65, politica: 65, epistemologia: 65, estetica: 65 }
};

// =================================================================
// DATOS: FILÓSOFOS (versión resumida para mantener el tamaño manejable)
// =================================================================
const philosophers = [
    { id: 0, name: 'Tales de Mileto', dates: '624-546 a.C.', school: 'Presocrático', desc: 'Considerado el primer filósofo. Propuso que el agua es el principio (arché) de todas las cosas.', works: ['Sobre el solsticio', 'Sobre el equinoccio'], quotes: ['Todo está lleno de dioses.', '¿Qué es lo difícil? Conocerse a uno mismo.'], criticized: [], criticizedBy: [] },
    { id: 1, name: 'Anaximandro', dates: '610-546 a.C.', school: 'Presocrático', desc: 'Discípulo de Tales. Introdujo el concepto del ápeiron como origen de todo.', works: ['Sobre la naturaleza (fragmentos)'], quotes: ['El principio de todas las cosas es lo ilimitado.'], criticized: [0], criticizedBy: [] },
    { id: 2, name: 'Anaxímenes', dates: '585-528 a.C.', school: 'Presocrático', desc: 'Discípulo de Anaximandro. Identificó el aire como principio fundamental.', works: ['Sobre la naturaleza (fragmentos)'], quotes: ['El aire es el principio de todas las cosas.'], criticized: [1], criticizedBy: [] },
    { id: 3, name: 'Heráclito', dates: '535-475 a.C.', school: 'Presocrático', desc: 'El oscuro de Éfeso. Todo fluye, nada permanece. El fuego como principio y el logos como ley universal.', works: ['Sobre la naturaleza'], quotes: ['Nadie se baña dos veces en el mismo río.', 'La guerra es el padre de todas las cosas.'], criticized: [6, 10], criticizedBy: [4, 5] },
    { id: 4, name: 'Parménides', dates: '515-450 a.C.', school: 'Presocrático', desc: 'Fundador de la ontología. El Ser es, el no-Ser no es.', works: ['Sobre la naturaleza (poema)'], quotes: ['El Ser es; el no-Ser no es.', 'Piensa lo mismo: ser y pensar son lo mismo.'], criticized: [3], criticizedBy: [5] },
    { id: 5, name: 'Zenón de Elea', dates: '490-430 a.C.', school: 'Presocrático', desc: 'Discípulo de Parménides. Famoso por sus paradojas sobre el movimiento.', works: ['Paradojas del movimiento'], quotes: ['Aquiles no alcanzará jamás a la tortuga.', 'La flecha en vuelo está en reposo.'], criticized: [3], criticizedBy: [] },
    { id: 6, name: 'Pitágoras', dates: '570-495 a.C.', school: 'Presocrático', desc: 'Los números son la esencia de todas las cosas.', works: ['Escuela pitagórica (escritos colectivos)'], quotes: ['Todo es número.'], criticized: [], criticizedBy: [3, 14] },
    { id: 7, name: 'Empédocles', dates: '490-430 a.C.', school: 'Presocrático', desc: 'Teoría de los cuatro elementos. Fuerzas de amor y odio.', works: ['Purificaciones', 'Sobre la naturaleza'], quotes: ['Cuatro raíces hay de todas las cosas.'], criticized: [], criticizedBy: [] },
    { id: 8, name: 'Anaxágoras', dates: '500-428 a.C.', school: 'Presocrático', desc: 'Introdujo el Nous (Inteligencia) como principio ordenador del cosmos.', works: ['Sobre la naturaleza'], quotes: ['El Nous lo ordena todo.'], criticized: [], criticizedBy: [] },
    { id: 9, name: 'Demócrito', dates: '460-370 a.C.', school: 'Presocrático', desc: 'Padre del atomismo. Todo está compuesto de átomos y vacío.', works: ['Sobre los átomos', 'Sobre el alma'], quotes: ['Solo existen átomos y vacío.'], criticized: [13, 11, 16, 17], criticizedBy: [18, 32] },
    { id: 10, name: 'Protágoras', dates: '490-420 a.C.', school: 'Presocrático', desc: 'Sofista. "El hombre es la medida de todas las cosas".', works: ['Sobre los dioses', 'Sobre la verdad'], quotes: ['El hombre es la medida de todas las cosas.'], criticized: [4], criticizedBy: [12, 13, 3] },
    { id: 11, name: 'Gorgias', dates: '483-375 a.C.', school: 'Presocrático', desc: 'Sofista y retórico. Nada existe.', works: ['Elogio de Helena', 'Sobre el no-ser'], quotes: ['Nada existe.', 'La palabra es un gran dominador.'], criticized: [], criticizedBy: [12, 13] },
    { id: 12, name: 'Sócrates', dates: '470-399 a.C.', school: 'Clásico', desc: 'Padre de la filosofía occidental. Método mayéutico. La virtud es conocimiento.', works: ['(Nada escrito)'], quotes: ['Solo sé que no sé.', 'Una vida sin examen no merece ser vivida.'], criticized: [10, 11, 16], criticizedBy: [17, 63, 15, 16] },
    { id: 13, name: 'Platón', dates: '428-348 a.C.', school: 'Clásico', desc: 'Teoría de las Ideas. El mundo sensible es sombra del mundo inteligible.', works: ['La República', 'El Banquete', 'Fedón', 'Timeo', 'Fedro'], quotes: ['La realidad es sombra de las Ideas.', 'Hasta que los filósofos reinen, no habrá fin de los males.'], criticized: [9, 10, 11, 16, 17], criticizedBy: [14, 18, 63, 90, 59, 26] },
    { id: 14, name: 'Aristóteles', dates: '384-322 a.C.', school: 'Clásico', desc: 'Sistematizó toda la filosofía. Lógica, metafísica, ética, política.', works: ['Metafísica', 'Ética a Nicómaco', 'Política', 'Física', 'De anima', 'Organon'], quotes: ['El hombre es un animal racional.', 'Somos lo que hacemos repetidamente.'], criticized: [13, 6], criticizedBy: [9, 44, 46, 62, 68, 18, 42, 33] },
    { id: 15, name: 'Antístenes', dates: '445-365 a.C.', school: 'Clásico', desc: 'Fundador de la escuela cínica. Discípulo de Sócrates.', works: ['Discursos'], quotes: ['Prefiero enloquecer que sentir placer.'], criticized: [13], criticizedBy: [] },
    { id: 16, name: 'Aristipo', dates: '435-356 a.C.', school: 'Clásico', desc: 'Fundador del cirenaísmo. El placer es el fin supremo. Discípulo de Sócrates.', works: ['(Obras perdidas)'], quotes: ['El placer es el bien supremo.'], criticized: [12], criticizedBy: [15, 18] },
    { id: 17, name: 'Diógenes de Sinope', dates: '404-323 a.C.', school: 'Clásico', desc: 'El cínico por excelencia. Vivía en un tonel.', works: ['(Nada escrito)'], quotes: ['¡Apártate que me tapas el sol!', 'Busco un hombre honesto.'], criticized: [13, 14], criticizedBy: [] },
    { id: 19, name: 'Zenón de Citio', dates: '334-262 a.C.', school: 'Estoico', desc: 'Fundador del estoicismo. Vivir conforme a la razón y la naturaleza.', works: ['La República (estoica)', 'Sobre la naturaleza'], quotes: ['Vive conforme a la naturaleza.', 'El destino guía al que acepta; arrastra al que se niega.'], criticized: [16], criticizedBy: [] },
    { id: 21, name: 'Crisipo', dates: '280-208 a.C.', school: 'Estoico', desc: 'Sistematizador del estoicismo. Desarrolló la lógica estoica y el determinismo.', works: ['Sobre los principios', 'Lógica'], quotes: ['Todo sucede por el destino.'], criticized: [20], criticizedBy: [] },
    { id: 22, name: 'Séneca', dates: '4 a.C.-65 d.C.', school: 'Estoico', desc: 'Estoico romano. Cartas morales. La vida breve no existe si se sabe usar.', works: ['Cartas a Lucilio', 'Sobre la brevedad de la vida', 'De la ira', 'De la clemencia'], quotes: ['No es que tengamos poco tiempo, sino que perdemos mucho.', 'Vivir es luchar.'], criticized: [], criticizedBy: [137] },
    { id: 23, name: 'Epicteto', dates: '55-135 d.C.', school: 'Estoico', desc: 'Estoico. El arte de vivir: distinguir lo que depende de nosotros de lo que no.', works: ['Manual (Enquiridión)', 'Disertaciones'], quotes: ['No son las cosas las que nos perturban, sino las opiniones sobre ellas.'], criticized: [], criticizedBy: [] },
    { id: 24, name: 'Marco Aurelio', dates: '121-180 d.C.', school: 'Estoico', desc: 'Emperador-filósofo. Meditaciones. La fortaleza interior frente a las circunstancias.', works: ['Meditaciones'], quotes: ['Tienes poder sobre tu mente, no sobre los acontecimientos.'], criticized: [], criticizedBy: [137] },
    { id: 18, name: 'Epicuro', dates: '341-270 a.C.', school: 'Helenístico', desc: 'Filosofía del placer (ataraxia). Atomismo.', works: ['Carta a Meneceo', 'Carta a Heródoto'], quotes: ['Muerte nada a nosotros.', 'El placer es el principio y el fin de la vida bienaventurada.'], criticized: [9, 16, 13, 14], criticizedBy: [26] },
    { id: 20, name: 'Pirrón de Elis', dates: '360-270 a.C.', school: 'Helenístico', desc: 'Fundador del escepticismo. Posible contacto con gimnosofistas indios.', works: ['(Nada escrito)'], quotes: ['No más esto que aquello.'], criticized: [13, 14], criticizedBy: [] },
    { id: 25, name: 'Plotino', dates: '204-270 d.C.', school: 'Helenístico', desc: 'Fundador del neoplatonismo. Emanación del Uno. Paralelismos con el Advaita Vedanta.', works: ['Enéadas'], quotes: ['El Uno es la fuente de todo.', 'El alma se eleva por el amor.'], criticized: [], criticizedBy: [171] },
    { id: 26, name: 'Agustín de Hipona', dates: '354-430', school: 'Medieval', desc: 'Padre de la Iglesia. El mal como privación del bien.', works: ['Confesiones', 'La Ciudad de Dios', 'Sobre la Trinidad'], quotes: ['Ama y haz lo que quieras.', 'Creo para entender, entiendo para creer.'], criticized: [18, 13], criticizedBy: [40, 131, 137, 42] },
    { id: 27, name: 'Boecio', dates: '480-524', school: 'Medieval', desc: 'Puente entre el mundo antiguo y el medieval. Neoplatónico y estoico.', works: ['La consolación de la filosofía', 'De la aritmética', 'De la música'], quotes: ['La filosofía consuela en la adversidad.', 'La fortuna no da, solo presta.'], criticized: [], criticizedBy: [] },
    { id: 28, name: 'Pseudo-Dionisio', dates: 's. V-VI', school: 'Medieval', desc: 'Teología mística. La vía negativa.', works: ['Teología mística'], quotes: ['Dios está más allá de todo nombre.'], criticized: [], criticizedBy: [] },
    { id: 29, name: 'Juan Escoto Eriúgena', dates: '815-877', school: 'Medieval', desc: 'Neoplatonismo cristiano.', works: ['Periphyseon'], quotes: ['Dios es la nada que lo crea todo.'], criticized: [], criticizedBy: [] },
    { id: 30, name: 'Al-Kindi', dates: '801-873', school: 'Medieval', desc: 'Primer filósofo del islam árabe.', works: ['Sobre la cantidad de los libros de Aristóteles'], quotes: ['La verdad no tiene patria.'], criticized: [], criticizedBy: [] },
    { id: 31, name: 'Al-Farabi', dates: '872-950', school: 'Medieval', desc: 'El segundo maestro. Ciudad virtuosa.', works: ['La ciudad virtuosa'], quotes: ['La ciudad virtuosa busca la felicidad.'], criticized: [], criticizedBy: [] },
    { id: 32, name: 'Avicena (Ibn Sina)', dates: '980-1037', school: 'Medieval', desc: 'Distinción entre esencia y existencia. Base de la filosofía trascendente de Mulla Sadra.', works: ['El Canon de Medicina', 'El libro de la curación'], quotes: ['La existencia es accidental a la esencia.'], criticized: [9], criticizedBy: [33, 191, 189, 190, 192] },
    { id: 33, name: 'Al-Ghazali', dates: '1058-1111', school: 'Medieval', desc: 'Crítica de los filósofos. Misticismo sufí. Influyó en toda la tradición islámica posterior.', works: ['La incoherencia de los filósofos'], quotes: ['La verdad está más allá de la razón.'], criticized: [32, 14], criticizedBy: [34, 189, 190, 191, 192] },
    { id: 34, name: 'Averroes (Ibn Rushd)', dates: '1126-1198', school: 'Medieval', desc: 'El Comentador de Aristóteles. Contemporáneo de Ibn Arabi en la corte almohade.', works: ['La incoherencia de la incoherencia'], quotes: ['La religión y la filosofía dicen la misma verdad.'], criticized: [33], criticizedBy: [36, 190, 191, 192] },
    { id: 35, name: 'Maimónides', dates: '1138-1204', school: 'Medieval', desc: 'Concilió aristotelismo con la tradición judía.', works: ['Guía de perplejos'], quotes: ['Enseña a tu lengua a decir "no sé".'], criticized: [], criticizedBy: [] },
    { id: 36, name: 'Anselmo de Canterbury', dates: '1033-1109', school: 'Medieval', desc: 'Argumento ontológico de la existencia de Dios.', works: ['Proslogion', 'Monologion'], quotes: ['Dios es aquello mayor que lo cual nada puede pensarse.'], criticized: [34], criticizedBy: [40] },
    { id: 37, name: 'Pedro Abelardo', dates: '1079-1142', school: 'Medieval', desc: 'Nominalismo. Sic et non.', works: ['Sic et Non'], quotes: ['Dudando llegamos a la investigación.'], criticized: [], criticizedBy: [] },
    { id: 38, name: 'Tomás de Aquino', dates: '1225-1274', school: 'Medieval', desc: 'Síntesis de aristotelismo y cristianismo. Las cinco vías.', works: ['Suma Teológica', 'Suma contra los gentiles'], quotes: ['La gracia no destruye la naturaleza, la perfecciona.'], criticized: [40], criticizedBy: [40, 46, 131, 132, 137, 39, 40] },
    { id: 39, name: 'Duns Scoto', dates: '1266-1308', school: 'Medieval', desc: 'Doctor Sutil. Haecceidad. Voluntarismo.', works: ['Opus Oxoniense'], quotes: ['Cada cosa es esto que la hace única.'], criticized: [38], criticizedBy: [40] },
    { id: 40, name: 'Guillermo de Ockham', dates: '1287-1347', school: 'Medieval', desc: 'Navaja de Ockham. Nominalismo.', works: ['Summa logicae'], quotes: ['No hay que multiplicar las entidades sin necesidad.'], criticized: [38, 39, 36, 26], criticizedBy: [] },
    { id: 41, name: 'Nicolás de Cusa', dates: '1401-1464', school: 'Renacentista', desc: 'Docta ignorantia. Coincidencia de los opuestos.', works: ['La docta ignorancia'], quotes: ['La docta ignorancia es el saber más alto.'], criticized: [], criticizedBy: [129] },
    { id: 42, name: 'Maquiavelo', dates: '1469-1527', school: 'Renacentista', desc: 'El Príncipe. Realismo político.', works: ['El Príncipe', 'Discursos sobre la primera década de Tito Livio'], quotes: ['El fin justifica los medios.', 'Es mejor ser temido que amado.'], criticized: [14, 26], criticizedBy: [43, 130, 145, 147] },
    { id: 43, name: 'Erasmo de Rotterdam', dates: '1466-1536', school: 'Renacentista', desc: 'Humanismo cristiano. Tolerancia.', works: ['Elogio de la locura', 'Adagios'], quotes: ['En el país de los ciegos, el tuerto es rey.'], criticized: [42], criticizedBy: [] },
    { id: 137, name: 'Michel de Montaigne', dates: '1533-1592', school: 'Renacentista', desc: 'Inventor del ensayo. Escepticismo moderado.', works: ['Ensayos', 'Apología de Raimundo Sebond'], quotes: ['¿Qué sé yo?', 'La filosofía es aprender a morir.'], criticized: [38, 26], criticizedBy: [46, 63] },
    { id: 130, name: 'Tomás Moro', dates: '1478-1535', school: 'Renacentista', desc: 'Autor de Utopía.', works: ['Utopía'], quotes: ['Donde todo es propiedad común, difícilmente habrá justicia.'], criticized: [42], criticizedBy: [] },
    { id: 129, name: 'Giordano Bruno', dates: '1548-1600', school: 'Renacentista', desc: 'Visionario del infinito y los mundos múltiples.', works: ['Sobre el infinito, el universo y los mundos'], quotes: ['Hay tantos mundos como estrellas.'], criticized: [26, 38], criticizedBy: [] },
    { id: 132, name: 'Francisco Suárez', dates: '1548-1617', school: 'Medieval', desc: 'El último gran escolástico.', works: ['Disputaciones metafísicas'], quotes: ['El ser se divide en infinito y finito.'], criticized: [38], criticizedBy: [46, 47, 48] },
    { id: 131, name: 'Galileo Galilei', dates: '1564-1642', school: 'Renacentista', desc: 'Método experimental y defensa del heliocentrismo.', works: ['Diálogo sobre los dos máximos sistemas del mundo'], quotes: ['Las matemáticas son el alfabeto con el que Dios ha escrito el universo.', 'Eppur si muove.'], criticized: [26, 38, 44], criticizedBy: [] },
    { id: 52, name: 'Montesquieu', dates: '1689-1755', school: 'Ilustración', desc: 'Separación de poderes. Espíritu de las leyes.', works: ['El espíritu de las leyes', 'Cartas persas'], quotes: ['El poder debe detener al poder.', 'La libertad es el derecho a hacer lo que las leyes permiten.'], criticized: [], criticizedBy: [140] },
    { id: 53, name: 'Voltaire', dates: '1694-1778', school: 'Ilustración', desc: 'Iluminismo. Tolerancia religiosa. Crítica del fanatismo.', works: ['Cándido', 'Diccionario filosófico', 'Tratado sobre la tolerancia'], quotes: ['Aplasto tus opiniones, pero moriré por tu derecho a expresarlas.', 'Si Dios no existiera, habría que inventarlo.'], criticized: [26, 38], criticizedBy: [61] },
    { id: 54, name: 'Rousseau', dates: '1712-1778', school: 'Ilustración', desc: 'Contrato social. Voluntad general. Influencia en la Revolución Francesa.', works: ['El contrato social', 'Emilio', 'Discurso sobre el origen de la desigualdad', 'Confesiones'], quotes: ['El hombre nace libre, pero en todos lados está encadenado.', 'La propiedad privada es el origen de la desigualdad.'], criticized: [49], criticizedBy: [55, 62, 138, 139, 140, 196] },
    { id: 138, name: 'Denis Diderot', dates: '1713-1784', school: 'Ilustración', desc: 'Alma de la Enciclopedia. Materialismo ateo.', works: ['La Enciclopedia', 'El sobrino de Rameau', 'Jacques el fatalista'], quotes: ['El hombre comienza a morir cuando deja de aprender.', 'Sin libertad no hay belleza.'], criticized: [48, 54], criticizedBy: [54, 141] },
    { id: 139, name: 'Mary Wollstonecraft', dates: '1759-1797', school: 'Ilustración', desc: 'Pionera del feminismo filosófico. Base ilustrada.', works: ['Vindicación de los derechos de la mujer'], quotes: ['No deseo que tengan poder sobre los hombres, sino sobre sí mismas.', 'La virtud solo puede florecer entre iguales.'], criticized: [54, 127], criticizedBy: [70, 107] },
    { id: 140, name: 'Alexis de Tocqueville', dates: '1805-1859', school: 'Ilustración', desc: 'Posrevolucionario ilustrado. Análisis de la democracia americana.', works: ['La democracia en América', 'El antiguo régimen y la Revolución'], quotes: ['La tiranía de la mayoría es el mal más temible de las democracias.', 'Las asociaciones civiles son el antídoto contra el individualismo.'], criticized: [52, 54], criticizedBy: [62, 72, 135] },
    { id: 44, name: 'Francis Bacon', dates: '1561-1626', school: 'Empirista', desc: 'Padre del empirismo moderno. Método inductivo.', works: ['Novum Organum', 'La nueva Atlántida'], quotes: ['Saber es poder.'], criticized: [14, 38], criticizedBy: [46, 131, 150, 160] },
    { id: 45, name: 'Tomás Hobbes', dates: '1588-1679', school: 'Empirista', desc: 'Leviatán. Materialismo. Contrato social. Mantuvo correspondencia con Descartes.', works: ['Leviatán', 'De Cive'], quotes: ['El hombre es un lobo para el hombre.'], criticized: [14], criticizedBy: [46, 49, 145, 62] },
    { id: 49, name: 'John Locke', dates: '1632-1704', school: 'Empirista', desc: 'Tabula rasa. Derechos naturales. Liberalismo. Intercambió cartas con Leibniz sobre la tabula rasa.', works: ['Ensayo sobre el entendimiento humano', 'Dos tratados sobre el gobierno civil'], quotes: ['La mente es una tabla rasa.', 'Donde no hay ley, no hay libertad.'], criticized: [46, 45], criticizedBy: [50, 51, 55, 127, 144, 153, 48] },
    { id: 50, name: 'George Berkeley', dates: '1685-1753', school: 'Empirista', desc: 'Idealismo inmaterialista. Esse est percipi.', works: ['Tratado sobre los principios del conocimiento humano'], quotes: ['Ser es ser percibido.'], criticized: [47, 49], criticizedBy: [51] },
    { id: 51, name: 'David Hume', dates: '1711-1776', school: 'Empirista', desc: 'Escepticismo empírico. Crítica de la causalidad.', works: ['Tratado de la naturaleza humana', 'Investigación sobre el entendimiento humano'], quotes: ['La razón es esclava de las pasiones.', 'No se puede derivar el deber del ser.'], criticized: [46, 47, 48, 49, 50], criticizedBy: [55, 64, 128, 144, 108] },
    { id: 128, name: 'Jeremy Bentham', dates: '1748-1832', school: 'Empirista', desc: 'Padre del utilitarismo clásico.', works: ['Introducción a los principios de la moral y la legislación'], quotes: ['La naturaleza ha colocado a la humanidad bajo el gobierno de dos soberanos: el dolor y el placer.'], criticized: [55], criticizedBy: [55, 127] },
    { id: 127, name: 'John Stuart Mill', dates: '1806-1873', school: 'Empirista', desc: 'Utilitarismo y liberalismo.', works: ['Sobre la libertad', 'El utilitarismo', 'El sometimiento de la mujer'], quotes: ['Si toda la humanidad menos uno opinara lo contrario, la humanidad no tendría más derecho a silenciar a ese uno.'], criticized: [55, 49], criticizedBy: [128, 139, 142, 153] },
    { id: 46, name: 'Descartes', dates: '1596-1650', school: 'Racionalista', desc: 'Padre de la filosofía moderna. Cogito ergo sum. Mantuvo correspondencia con Hobbes.', works: ['Meditaciones metafísicas', 'Discurso del método'], quotes: ['Pienso, luego existo.', 'Dudar es pensar.'], criticized: [14, 44, 38], criticizedBy: [47, 49, 51, 79, 131, 132, 137, 150, 160, 191, 45, 48] },
    { id: 47, name: 'Spinoza', dates: '1632-1677', school: 'Racionalista', desc: 'Monismo: Dios es Naturaleza.', works: ['Ética', 'Tratado teológico-político'], quotes: ['Dios sive Natura.', 'No reír, no llorar, no detestar: entender.'], criticized: [46, 48], criticizedBy: [50, 132, 191, 51] },
    { id: 48, name: 'Leibniz', dates: '1646-1716', school: 'Racionalista', desc: 'Mónadas. El mejor de los mundos posibles. Intercambió cartas con Locke sobre la tabula rasa. Estudió el I Ching y la filosofía china.', works: ['Monadología', 'Ensayos de teodicea'], quotes: ['Este es el mejor de los mundos posibles.', '¿Por qué hay algo más bien que nada?'], criticized: [46], criticizedBy: [51, 55, 81, 132, 138, 49, 184] },
    { id: 55, name: 'Kant', dates: '1724-1804', school: 'Idealista', desc: 'Idealismo trascendental. Imperativo categórico.', works: ['Crítica de la razón pura', 'Crítica de la razón práctica', 'Crítica del juicio'], quotes: ['Obra solo según aquella máxima por la cual puedas querer que se convierta en ley universal.', 'Atrévete a saber.'], criticized: [46, 47, 48, 49, 50, 51, 54, 128, 127], criticizedBy: [59, 61, 63, 90, 133, 141, 153, 159, 199, 201, 58, 62, 68, 69, 89, 94] },
    { id: 56, name: 'Fichte', dates: '1762-1814', school: 'Idealista', desc: 'Idealismo trascendental. El Yo absoluto.', works: ['Doctrina de la ciencia'], quotes: ['El Yo se pone a sí mismo.'], criticized: [55], criticizedBy: [57, 59] },
    { id: 57, name: 'Schelling', dates: '1775-1854', school: 'Idealista', desc: 'Filosofía de la naturaleza.', works: ['Sistema del idealismo trascendental'], quotes: ['La naturaleza es espíritu visible.'], criticized: [56], criticizedBy: [59] },
    { id: 58, name: 'Hegel', dates: '1770-1831', school: 'Idealista', desc: 'Dialéctica. Fenomenología del espíritu. Conocía el neoconfucianismo a través de los jesuitas. Influyó en Sri Aurobindo.', works: ['Fenomenología del espíritu', 'Ciencia de la lógica', 'Filosofía del derecho'], quotes: ['Lo racional es real; lo real es racional.', 'El búho de Minerva solo emprende el vuelo al caer la tarde.'], criticized: [55, 56, 57], criticizedBy: [59, 61, 62, 63, 81, 84, 135, 141, 148, 149, 184, 197, 199, 200, 201, 90] },
    { id: 59, name: 'Schopenhauer', dates: '1788-1860', school: 'Idealista', desc: 'El mundo como voluntad y representación. Profundamente influido por el budismo y el vedanta. Admiraba críticamente a Platón. Conoció el pensamiento taoísta.', works: ['El mundo como voluntad y representación'], quotes: ['El mundo es voluntad y representación.', 'La vida oscila como un péndulo entre el dolor y el aburrimiento.'], criticized: [55, 57, 58, 56], criticizedBy: [63, 64, 133, 189, 79, 143, 13] },
    { id: 60, name: 'Auguste Comte', dates: '1798-1857', school: 'Otros', desc: 'Padre del positivismo.', works: ['Curso de filosofía positiva'], quotes: ['Saber para prever, prever para proveer.'], criticized: [55, 58], criticizedBy: [61, 122, 142] },
    { id: 61, name: 'Kierkegaard', dates: '1813-1855', school: 'Existencialista', desc: 'Padre del existencialismo. Angustia. Emil Cioran le debe su existencialismo.', works: ['O lo uno o lo otro', 'Temor y temblor', 'La enfermedad mortal'], quotes: ['La angustia es el vértigo de la libertad.', 'La multitud es la injusticia.'], criticized: [55, 58, 60, 53], criticizedBy: [69, 125] },
    { id: 62, name: 'Marx', dates: '1818-1883', school: 'Continental', desc: 'Materialismo histórico. Lucha de clases.', works: ['El capital', 'Manifiesto comunista', 'La ideología alemana', 'Tesis sobre Feuerbach'], quotes: ['Los filósofos han interpretado el mundo; de lo que se trata es de transformarlo.', 'La religión es el opio del pueblo.'], criticized: [55, 58, 54, 45, 141], criticizedBy: [81, 84, 86, 91, 100, 135, 136, 140, 148, 149, 151, 194, 196, 200] },
    { id: 63, name: 'Nietzsche', dates: '1844-1900', school: 'Existencialista', desc: 'Muerte de Dios. Voluntad de poder. Superhombre. Aversión hacia Sócrates como origen de la decadencia racionalista. Tituló su obra Así habló Zaratustra en honor al profeta persa.', works: ['Así habló Zaratustra', 'Más allá del bien y del mal', 'La genealogía de la moral'], quotes: ['Dios ha muerto.', 'Lo que no me mata me hace más fuerte.', 'Conviértete en quien eres.'], criticized: [55, 58, 59, 13, 14, 26, 46, 12], criticizedBy: [26, 69, 72, 84, 137, 141, 144, 156, 165, 181, 189, 202, 143, 90, 71, 174] },
    { id: 141, name: 'Ludwig Feuerbach', dates: '1804-1872', school: 'Continental', desc: 'Dios es la proyección de la esencia humana.', works: ['La esencia del cristianismo'], quotes: ['Dios es la proyección de la esencia humana.', 'La teología es antropología.'], criticized: [58, 138], criticizedBy: [62, 63, 84, 85] },
    { id: 147, name: 'Antonio Gramsci', dates: '1891-1937', school: 'Crítico', desc: 'Teórico de la hegemonía cultural.', works: ['Cuadernos de la cárcel', 'Cartas desde la cárcel'], quotes: ['La crisis consiste precisamente en el hecho de que lo viejo muere y lo nuevo no puede nacer.', 'Todos somos intelectuales, pero no todos somos intelectuales orgánicos.'], criticized: [62, 42], criticizedBy: [91, 89, 198] },
    { id: 144, name: 'Ralph Waldo Emerson', dates: '1803-1882', school: 'Pragmatista', desc: 'Padre del trascendentalismo americano.', works: ['Autosuficiencia', 'Naturaleza'], quotes: ['Confía en ti mismo: todo corazón vibra en esa cuerda de hierro.'], criticized: [49, 51], criticizedBy: [64, 66, 99, 63, 152] },
    { id: 64, name: 'William James', dates: '1842-1910', school: 'Pragmatista', desc: 'Pragmatismo. Pluralismo.', works: ['Pragmatismo', 'Las variedades de la experiencia religiosa'], quotes: ['La verdad es lo que funciona.'], criticized: [51, 59], criticizedBy: [65, 134, 144, 152] },
    { id: 65, name: 'Charles S. Peirce', dates: '1839-1914', school: 'Pragmatista', desc: 'Fundador del pragmatismo. Semiótica.', works: ['Collected Papers'], quotes: ['No pensemos lo que queramos, sino lo que la evidencia obliga.'], criticized: [64], criticizedBy: [134, 152] },
    { id: 66, name: 'John Dewey', dates: '1859-1952', school: 'Pragmatista', desc: 'Instrumentalismo. Educación progresiva. Maestro de Ambedkar en Columbia.', works: ['Democracia y educación', 'Cómo pensamos'], quotes: ['La educación es la vida misma, no una preparación para la vida.'], criticized: [], criticizedBy: [99, 144, 152, 200] },
    { id: 99, name: 'Richard Rorty', dates: '1931-2007', school: 'Pragmatista', desc: 'Neopragmatismo. Contingencia e ironía.', works: ['La filosofía y el espejo de la naturaleza', 'Contingencia, ironía y solidaridad'], quotes: ['La filosofía debe dejar de ser un espejo de la naturaleza.'], criticized: [66, 80, 55], criticizedBy: [101, 144, 152, 195] },
    { id: 152, name: 'Cornel West', dates: '1953-', school: 'Pragmatista', desc: 'Filósofo público afroamericano. Pragmatismo con conciencia racial.', works: ['Las cuestiones de la raza', 'Democracia importa'], quotes: ['La justicia es lo que parece la justicia cuando la amas.', 'Ninguna lucha está perdida antes de comenzar.'], criticized: [64, 65, 66, 99, 144], criticizedBy: [94] },
    { id: 67, name: 'Edmund Husserl', dates: '1859-1938', school: 'Continental', desc: 'Fundador de la fenomenología.', works: ['Investigaciones lógicas', 'Ideas relativas a una fenomenología pura'], quotes: ['Volver a las cosas mismas.'], criticized: [51, 55], criticizedBy: [68, 89, 90, 133] },
    { id: 68, name: 'Martin Heidegger', dates: '1889-1976', school: 'Continental', desc: 'Ser y Tiempo. Dasein. Ser-en-el-mundo. Estudió a Aristóteles. Se conoció personalmente con Nishida y fue maestro de Nishitani en Friburgo.', works: ['Ser y Tiempo', 'Introducción a la metafísica'], quotes: ['El lenguaje es la casa del Ser.', 'El Dasein es ser-en-el-mundo.'], criticized: [55, 67], criticizedBy: [72, 81, 84, 89, 90, 133, 142, 156, 190, 203, 204, 205, 206, 14] },
    { id: 69, name: 'Jean-Paul Sartre', dates: '1905-1980', school: 'Existencialista', desc: 'Existencialismo ateo. La existencia precede a la esencia.', works: ['El ser y la nada', 'La náusea', 'El existencialismo es un humanismo'], quotes: ['El infierno son los otros.', 'El hombre está condenado a ser libre.'], criticized: [61, 63, 55, 143], criticizedBy: [71, 72, 90, 148] },
    { id: 70, name: 'Simone de Beauvoir', dates: '1908-1986', school: 'Existencialista', desc: 'El segundo sexo. Existencialismo feminista.', works: ['El segundo sexo', 'Los mandarios'], quotes: ['No se nace mujer, se llega a serlo.'], criticized: [55, 13], criticizedBy: [107, 139, 151, 154, 155] },
    { id: 71, name: 'Albert Camus', dates: '1913-1960', school: 'Existencialista', desc: 'Absurdo. El mito de Sísifo.', works: ['El mito de Sísifo', 'El hombre rebelde', 'El extranjero', 'La peste'], quotes: ['Hay que imaginar a Sísifo feliz.'], criticized: [63], criticizedBy: [69] },
    { id: 72, name: 'Hannah Arendt', dates: '1906-1975', school: 'Continental', desc: 'Banalidad del mal. Espacio público.', works: ['La condición humana', 'Los orígenes del totalitarismo', 'Eichmann en Jerusalén'], quotes: ['La banalidad del mal es lo más aterrador.'], criticized: [63, 68], criticizedBy: [89, 145, 148, 161] },
    { id: 73, name: 'Maurice Merleau-Ponty', dates: '1908-1961', school: 'Continental', desc: 'Fenomenología de la percepción.', works: ['Fenomenología de la percepción'], quotes: ['El cuerpo es nuestro medio general para tener un mundo.'], criticized: [67, 68], criticizedBy: [158, 204] },
    { id: 74, name: 'Emmanuel Lévinas', dates: '1906-1995', school: 'Continental', desc: 'Ética como filosofía primera. El rostro del Otro.', works: ['Totalidad e infinito'], quotes: ['El rostro del Otro me interpela.'], criticized: [68, 55], criticizedBy: [90, 194] },
    { id: 75, name: 'Paul Ricoeur', dates: '1913-2005', school: 'Continental', desc: 'Hermenéutica. Narrativa e identidad.', works: ['El sí mismo como otro', 'Tiempo y narración'], quotes: ['El símbolo da que pensar.'], criticized: [67, 68], criticizedBy: [] },
    { id: 133, name: 'Henri Bergson', dates: '1859-1941', school: 'Continental', desc: 'Intuición y duración frente al tiempo medible. Influyó en Sri Aurobindo.', works: ['La evolución creadora', 'Materia y memoria'], quotes: ['El tiempo es duración; la duración es invención continua.'], criticized: [55, 59, 67, 68], criticizedBy: [67, 68, 197, 200] },
    { id: 142, name: 'Wilhelm Dilthey', dates: '1833-1911', school: 'Continental', desc: 'Fundador de la hermenéutica moderna.', works: ['Introducción a las ciencias del espíritu'], quotes: ['Explicamos la naturaleza, comprendemos la vida espiritual.'], criticized: [60, 127], criticizedBy: [68, 103] },
    { id: 103, name: 'Hans-Georg Gadamer', dates: '1900-2002', school: 'Continental', desc: 'Hermenéutica filosófica. Fusión de horizontes.', works: ['Verdad y método'], quotes: ['La comprensión es el modo de ser del Dasein.'], criticized: [67, 68], criticizedBy: [90, 142] },
    { id: 156, name: 'Peter Sloterdijk', dates: '1947-', school: 'Continental', desc: 'Antropología de las esferas.', works: ['Esferas', 'Has de cambiar tu vida', 'Crítica de la razón cínica'], quotes: ['No hay naturaleza, solo cultura.', 'El ser humano es el animal que domesticó a sí mismo.'], criticized: [68, 63, 87], criticizedBy: [87] },
    { id: 100, name: 'Slavoj Žižek', dates: '1949-', school: 'Continental', desc: 'Psicoanálisis lacaniano + marxismo. Ideología y subjetividad. Síntesis de Lacan y marxismo.', works: ['El sublime objeto de la ideología', 'El año en que soñamos peligrosamente'], quotes: ['La ideología no es una ilusión, sino la realidad misma.', 'El goce es el núcleo de la ideología.'], criticized: [62, 87, 90], criticizedBy: [101, 143] },
    { id: 101, name: 'Alain Badiou', dates: '1937-', school: 'Continental', desc: 'Filosofía del acontecimiento.', works: ['El ser y el acontecimiento'], quotes: ['El acontecimiento es lo que interrumpe la repetición.'], criticized: [89, 90, 91, 92, 93, 99, 100], criticizedBy: [] },
    { id: 102, name: 'Jacques Lacan', dates: '1901-1981', school: 'Continental', desc: 'Retorno a Freud. Lo real, simbólico e imaginario.', works: ['Escritos', 'Seminarios'], quotes: ['El inconsciente está estructurado como un lenguaje.'], criticized: [67, 68], criticizedBy: [100, 107, 143, 154, 155] },
    { id: 114, name: 'Giorgio Agamben', dates: '1942-', school: 'Continental', desc: 'Homo sacer. Estado de excepción.', works: ['Homo sacer', 'Estado de excepción'], quotes: ['El estado de excepción es la norma.'], criticized: [101], criticizedBy: [145] },
    { id: 115, name: 'Antonio Negri', dates: '1933-2023', school: 'Continental', desc: 'Imperio. Multitud.', works: ['Imperio', 'Multitud'], quotes: ['La multitud es el nuevo sujeto político.'], criticized: [62], criticizedBy: [] },
    { id: 117, name: 'Rosa Luxemburgo', dates: '1871-1919', school: 'Continental', desc: 'Marxismo revolucionario.', works: ['La acumulación del capital', 'Reforma o revolución'], quotes: ['La libertad es siempre la libertad del que piensa diferente.'], criticized: [62], criticizedBy: [] },
    { id: 126, name: 'Byung-Chul Han', dates: '1959-', school: 'Continental', desc: 'Sociedad del cansancio.', works: ['La sociedad del cansancio'], quotes: ['La sociedad del cansancio se autoexplota.'], criticized: [89, 93], criticizedBy: [] },
    { id: 76, name: 'Gottlob Frege', dates: '1848-1925', school: 'Analítico', desc: 'Padre de la lógica moderna.', works: ['Conceptografía', 'Sobre sentido y referencia'], quotes: ['El sentido de un nombre es su modo de presentación.'], criticized: [51], criticizedBy: [77, 79] },
    { id: 77, name: 'Bertrand Russell', dates: '1872-1970', school: 'Analítico', desc: 'Atomismo lógico. Principia Mathematica. Conoció personalmente a Feng Youlan.', works: ['Principia Mathematica', 'Los problemas de la filosofía'], quotes: ['El problema de la humanidad es que los estúpidos son seguros y los inteligentes dudan.'], criticized: [76, 134], criticizedBy: [79, 80, 82, 134, 203] },
    { id: 78, name: 'G.E. Moore', dates: '1873-1958', school: 'Analítico', desc: 'Sentido común. Falacia naturalista. Maestro de Wittgenstein.', works: ['Principia Ethica'], quotes: ['Aquí hay una mano, y aquí hay otra.'], criticized: [51], criticizedBy: [79] },
    { id: 79, name: 'Ludwig Wittgenstein', dates: '1889-1951', school: 'Analítico', desc: 'Tractatus y Investigaciones. Juegos de lenguaje. Estudió con Moore y fue influido por Schopenhauer en su juventud.', works: ['Tractatus logico-philosophicus', 'Investigaciones filosóficas'], quotes: ['De lo que no se puede hablar, hay que callar.', 'Los límites de mi lenguaje son los límites de mi mundo.'], criticized: [76, 77, 78, 46, 48], criticizedBy: [80, 82, 90, 157, 193, 59] },
    { id: 80, name: 'Rudolf Carnap', dates: '1891-1970', school: 'Analítico', desc: 'Círculo de Viena. Verificacionismo.', works: ['La construcción lógica del mundo'], quotes: ['El sentido de una proposición es su método de verificación.'], criticized: [77, 79], criticizedBy: [81, 82, 99, 203] },
    { id: 81, name: 'Karl Popper', dates: '1902-1994', school: 'Analítico', desc: 'Falsacionismo. Sociedad abierta.', works: ['La lógica de la investigación científica', 'La sociedad abierta y sus enemigos'], quotes: ['Una teoría es científica si es falsable.'], criticized: [80, 58, 62, 48, 143], criticizedBy: [120, 121, 122, 136, 158] },
    { id: 82, name: 'W.V.O. Quine', dates: '1908-2000', school: 'Analítico', desc: 'Holismo. Dos dogmas del empiricismo. Davidson fue profundamente influido por su holismo.', works: ['Desde un punto de vista lógico', 'Palabra y objeto'], quotes: ['Ser es ser el valor de una variable.'], criticized: [77, 79, 80], criticizedBy: [83, 97, 146, 158, 193, 98] },
    { id: 83, name: 'Saul Kripke', dates: '1940-2022', school: 'Analítico', desc: 'Designadores rígidos.', works: ['Naming and Necessity'], quotes: ['Los nombres propios son designadores rígidos.'], criticized: [82], criticizedBy: [146, 157] },
    { id: 94, name: 'John Rawls', dates: '1921-2002', school: 'Analítico', desc: 'Teoría de la justicia. Velo de ignorancia. Tuvo un famoso debate público con Habermas sobre la justicia.', works: ['Teoría de la justicia', 'Liberalismo político'], quotes: ['La justicia es la primera virtud de las instituciones sociales.'], criticized: [62, 55, 136], criticizedBy: [95, 96, 113, 135, 136, 152, 161, 200, 87] },
    { id: 95, name: 'Robert Nozick', dates: '1938-2002', school: 'Analítico', desc: 'Libertarianismo.', works: ['Anarquía, Estado y utopía'], quotes: ['Los individuos tienen derechos.'], criticized: [94, 62], criticizedBy: [113] },
    { id: 96, name: 'Alasdair MacIntyre', dates: '1929-', school: 'Analítico', desc: 'Tras la virtud. Comunitarismo.', works: ['Tras la virtud', '¿Qué justicia? ¿Qué racionalidad?', 'Ética de las virtudes'], quotes: ['Tras la virtud.', 'La tradición es el debate continuo.', 'Sin comunidad no hay virtud.'], criticized: [55, 94], criticizedBy: [112, 153] },
    { id: 97, name: 'Hilary Putnam', dates: '1926-2016', school: 'Analítico', desc: 'Realismo interno. Cerebros en una cubeta.', works: ['Razón, verdad e historia'], quotes: ['Los significados no están en la cabeza.'], criticized: [82], criticizedBy: [146] },
    { id: 98, name: 'Donald Davidson', dates: '1917-2003', school: 'Analítico', desc: 'Teoría de la verdad. Triangulación. Profundamente influido por el holismo de su maestro Quine.', works: ['Ensayos sobre acción y eventos'], quotes: ['No hay dualismo mente-cuerpo estricto.'], criticized: [82], criticizedBy: [] },
    { id: 108, name: 'Peter Singer', dates: '1946-', school: 'Analítico', desc: 'Utilitarismo de preferencias. Liberación animal.', works: ['Liberación animal', 'Ética práctica'], quotes: ['Si podemos evitar el sufrimiento sin sacrificar nada comparable, debemos hacerlo.'], criticized: [51], criticizedBy: [110, 160] },
    { id: 110, name: 'Martha Nussbaum', dates: '1947-', school: 'Analítico', desc: 'Enfoque de capacidades.', works: ['Las fronteras de la justicia', 'Crear capacidades'], quotes: ['Las capacidades son la base de la justicia.'], criticized: [108], criticizedBy: [151, 153, 161] },
    { id: 111, name: 'Amartya Sen', dates: '1933-', school: 'Analítico', desc: 'Capacidades. Desarrollo como libertad. Influyó en Appiah sobre identidad y desarrollo.', works: ['Desarrollo y libertad', 'La idea de la justicia'], quotes: ['El desarrollo es libertad.'], criticized: [], criticizedBy: [153] },
    { id: 112, name: 'Charles Taylor', dates: '1931-', school: 'Continental', desc: 'Comunitarismo. Fuentes del yo.', works: ['Fuentes del yo', 'Una era secular'], quotes: ['La identidad se forma en el diálogo.'], criticized: [96], criticizedBy: [153] },
    { id: 113, name: 'Michael Sandel', dates: '1953-', school: 'Analítico', desc: 'Comunitarismo. Justicia.', works: ['Justicia', 'La tiranía del mérito'], quotes: ['La justicia no puede ser neutral.'], criticized: [94, 95], criticizedBy: [] },
    { id: 134, name: 'Alfred North Whitehead', dates: '1861-1947', school: 'Analítico', desc: 'Metafísica del proceso.', works: ['Principia Mathematica', 'Proceso y realidad'], quotes: ['Toda la filosofía occidental no es más que una serie de notas al pie de Platón.'], criticized: [77, 64, 65], criticizedBy: [77, 150, 151] },
    { id: 135, name: 'Isaiah Berlin', dates: '1909-1997', school: 'Analítico', desc: 'Libertad positiva y negativa. Pluralismo de valores.', works: ['Dos conceptos de libertad', 'El erizo y la zorra'], quotes: ['La libertad positiva es la libertad para; la negativa, la libertad de.'], criticized: [62, 58, 94], criticizedBy: [94, 140, 145, 149] },
    { id: 136, name: 'Friedrich Hayek', dates: '1899-1992', school: 'Analítico', desc: 'Orden espontáneo. Crítica al socialismo.', works: ['Camino de servidumbre', 'Derecho, legislación y libertad'], quotes: ['El orden espontáneo es superior a cualquier planificación central.'], criticized: [62, 94, 81], criticizedBy: [94, 145] },
    { id: 146, name: 'David K. Lewis', dates: '1941-2001', school: 'Analítico', desc: 'Realismo modal. Mundos posibles.', works: ['Sobre la pluralidad de mundos'], quotes: ['Los mundos posibles existen tan realmente como el nuestro.'], criticized: [82, 97], criticizedBy: [83, 159] },
    { id: 153, name: 'Kwame Anthony Appiah', dates: '1954-', school: 'Analítico', desc: 'Cosmopolitismo de raíces. Influido por Sen y por su compatriota Wiredu. Filósofo ghanés con relación maestro-discípulo indirecta y diálogo intelectual con Wiredu.', works: ['Ética de la identidad', 'Cosmopolitismo: la ética en un mundo de extraños'], quotes: ['La identidad no es una herencia, es una creación.', 'El cosmopolitismo no exige que seamos iguales, sino que nos tratemos como iguales.'], criticized: [96, 112, 108, 110, 111], criticizedBy: [149, 208, 193] },
    { id: 157, name: 'John Searle', dates: '1932-', school: 'Filosofía de la mente', desc: 'Teoría de los actos de habla y naturalismo biológico.', works: ['Actos de habla', 'Mentes, cerebros y ciencia'], quotes: ['La habitación china demuestra que la sintaxis no es suficiente para la semántica.', 'La mente es un proceso biológico como la digestión.'], criticized: [79, 83, 158], criticizedBy: [90, 158, 159] },
    { id: 158, name: 'Daniel Dennett', dates: '1942-2024', school: 'Filosofía de la mente', desc: 'Funcionalismo y la inteligencia artificial fuerte.', works: ['Conciencia explicada', 'La peligrosa idea de Darwin', 'Tipos de mentes'], quotes: ['La conciencia es un truco del cerebro.', 'Darwin hizo posible ser un ateo intelectualmente realizado.'], criticized: [82, 81, 73, 157], criticizedBy: [157, 159, 160] },
    { id: 159, name: 'David Chalmers', dates: '1966-', school: 'Filosofía de la mente', desc: 'Problema duro de la conciencia.', works: ['La mente consciente', 'Realidad+: Lo virtual y lo real'], quotes: ['El problema duro de la conciencia es explicar por qué hay experiencia.'], criticized: [157, 158, 146, 55], criticizedBy: [157, 158] },
    { id: 84, name: 'Theodor Adorno', dates: '1903-1969', school: 'Crítico', desc: 'Escuela de Frankfurt. Dialéctica negativa.', works: ['Dialéctica de la Ilustración', 'Dialéctica negativa', 'Teoría estética'], quotes: ['Escribir poesía después de Auschwitz es un acto de barbarie.'], criticized: [58, 62, 63], criticizedBy: [86, 91, 141, 147, 149] },
    { id: 85, name: 'Max Horkheimer', dates: '1895-1973', school: 'Crítico', desc: 'Teoría crítica. Razón instrumental.', works: ['Dialéctica de la Ilustración', 'Eclipse de la razón'], quotes: ['La razón instrumental domina la naturaleza y al hombre.'], criticized: [58, 62], criticizedBy: [84, 86, 141, 147] },
    { id: 86, name: 'Herbert Marcuse', dates: '1898-1979', school: 'Crítico', desc: 'El hombre unidimensional. Eros y civilización.', works: ['El hombre unidimensional', 'Eros y civilización'], quotes: ['La sociedad unidimensional elimina la oposición.'], criticized: [62, 84, 85], criticizedBy: [91, 143, 148] },
    { id: 87, name: 'Jürgen Habermas', dates: '1929-', school: 'Crítico', desc: 'Acción comunicativa. Modernidad inconclusa. Tuvo un famoso debate público con Rawls sobre la justicia y dialogó con Derrida sobre la modernidad.', works: ['La acción comunicativa', 'Historia y crítica de la opinión pública'], quotes: ['La modernidad es un proyecto inacabado.'], criticized: [84, 85, 86, 62], criticizedBy: [89, 90, 91, 100, 156, 161, 192, 194, 198, 94] },
    { id: 88, name: 'Walter Benjamin', dates: '1892-1940', school: 'Crítico', desc: 'Obra de arte en la era de su reproductibilidad técnica.', works: ['Tesis sobre la filosofía de la historia', 'Pasajes'], quotes: ['Toda documentación de cultura es al mismo tiempo documentación de barbarie.'], criticized: [58, 62], criticizedBy: [84] },
    { id: 104, name: 'Karl-Otto Apel', dates: '1922-2017', school: 'Crítico', desc: 'Ética del discurso.', works: ['Transformación de la filosofía'], quotes: ['La comunidad de comunicación es el fundamento último.'], criticized: [87], criticizedBy: [] },
    { id: 105, name: 'Axel Honneth', dates: '1949-', school: 'Crítico', desc: 'Teoría del reconocimiento.', works: ['La lucha por el reconocimiento'], quotes: ['El reconocimiento es la condición de la identidad.'], criticized: [87], criticizedBy: [106] },
    { id: 106, name: 'Nancy Fraser', dates: '1947-', school: 'Crítico', desc: 'Justicia como reconocimiento y redistribución.', works: ['Justicia interrupta'], quotes: ['Justicia como reconocimiento y redistribución.'], criticized: [105], criticizedBy: [] },
    { id: 118, name: 'György Lukács', dates: '1885-1971', school: 'Crítico', desc: 'Historia y conciencia de clase. Reificación.', works: ['Historia y conciencia de clase'], quotes: ['La reificación es la estructura central de la sociedad capitalista.'], criticized: [62], criticizedBy: [84] },
    { id: 119, name: 'Ernst Bloch', dates: '1885-1977', school: 'Crítico', desc: 'Principio esperanza. Utopía.', works: ['El principio esperanza'], quotes: ['La esperanza es el principio de todo.'], criticized: [62], criticizedBy: [] },
    { id: 161, name: 'Seyla Benhabib', dates: '1950-', school: 'Crítico', desc: 'Democracia deliberativa y feminismo crítico.', works: ['Los derechos de los otros', 'El ser y el otro en la ética'], quotes: ['La universalidad no es un hecho, es una tarea.', 'La democracia deliberativa requiere incluir la voz del otro.'], criticized: [87, 72, 55, 94, 110], criticizedBy: [112] },
    { id: 89, name: 'Michel Foucault', dates: '1926-1984', school: 'Posmoderno', desc: 'Poder-saber. Genealogía. Biopolítica. Influyó en Butler, Haraway, Latour, Fanon, Said y Spivak.', works: ['Las palabras y las cosas', 'Vigilar y castigar', 'Historia de la sexualidad'], quotes: ['El poder está en todas partes.', 'El saber es poder.'], criticized: [67, 68, 72, 55], criticizedBy: [87, 90, 91, 101, 145, 147, 149, 150, 156, 192, 194, 198, 207, 107, 151, 148, 207] },
    { id: 90, name: 'Jacques Derrida', dates: '1930-2004', school: 'Posmoderno', desc: 'Deconstrucción. Diférance. Se nutrió de Nietzsche y dialogó con Habermas. Maestro de Spivak.', works: ['De la gramatología', 'Escritura y diferencia'], quotes: ['No hay nada fuera del texto.', 'La deconstrucción es justicia.'], criticized: [55, 67, 68, 69, 74, 13], criticizedBy: [87, 89, 91, 101, 155, 157, 190, 207, 63] },
    { id: 91, name: 'Jean-François Lyotard', dates: '1924-1998', school: 'Posmoderno', desc: 'Condición posmoderna. Fin de los grandes relatos.', works: ['La condición posmoderna', 'El différend'], quotes: ['La posmodernidad es la incredulidad ante los metarrelatos.'], criticized: [55, 58, 62, 84, 86, 87, 89, 90], criticizedBy: [101, 147] },
    { id: 92, name: 'Gilles Deleuze', dates: '1925-1995', school: 'Posmoderno', desc: 'Diferencia y repetición. Rizoma.', works: ['Diferencia y repetición', 'Mil mesetas', 'El anti-Edipo'], quotes: ['El rizoma no comienza ni acaba, está siempre en el medio.'], criticized: [55, 58, 67, 68], criticizedBy: [91, 101, 143, 148] },
    { id: 93, name: 'Jean Baudrillard', dates: '1929-2007', school: 'Posmoderno', desc: 'Simulacros y simulación. Hiperrealidad.', works: ['La sociedad de consumo', 'Simulacros y simulación'], quotes: ['El mapa precede al territorio.'], criticized: [92, 62], criticizedBy: [101] },
    { id: 107, name: 'Judith Butler', dates: '1956-', school: 'Posmoderno', desc: 'Performatividad de género. Teoría queer. Fuertemente influida por Foucault en su teoría del poder y el género.', works: ['El género en disputa', 'Cuerpos que importan'], quotes: ['El género es una performance.', 'No se nace mujer, se llega a serlo.'], criticized: [70, 102], criticizedBy: [139, 151, 154, 155, 161, 207, 89] },
    { id: 148, name: 'Frantz Fanon', dates: '1925-1961', school: 'Poscolonial', desc: 'Filósofo de la descolonización. Anticipó muchos temas de la biopolítica que Foucault desarrollará.', works: ['Los condenados de la tierra', 'Piel negra, máscaras blancas'], quotes: ['Oh cuerpo mío, haz siempre de mí un hombre que pregunta.', 'Cada generación debe descubrir su misión, cumplirla o traicionarla.'], criticized: [69, 62, 86, 72], criticizedBy: [72, 149, 193, 208, 89] },
    { id: 149, name: 'Edward Said', dates: '1935-2003', school: 'Poscolonial', desc: 'Fundador de los estudios poscoloniales. Orientalismo. Aplicó las ideas de Foucault al estudiar el orientalismo. Dialogó profundamente con Spivak.', works: ['Orientalismo', 'Cultura e imperialismo'], quotes: ['El orientalismo es un estilo occidental para dominar el Oriente.', 'Los imperios son ideas.'], criticized: [58, 62, 89, 135, 153], criticizedBy: [193, 207, 208, 89] },
    { id: 151, name: 'Donna Haraway', dates: '1944-', school: 'Feminista', desc: 'Manifiesto Cyborg. Posthumanismo. Utiliza conceptos foucaultianos para su crítica de la ciencia.', works: ['Manifiesto Cyborg', 'Seguir viendo con dificultad'], quotes: ['Prefiero ser un cyborg que una diosa.', 'No hay nada naturalmente femenino ni naturalmente masculino.'], criticized: [70, 107, 134, 62, 110], criticizedBy: [110, 207, 89] },
    { id: 154, name: 'Julia Kristeva', dates: '1941-', school: 'Feminista', desc: 'Semiótica, abyección y teoría literaria.', works: ['Poderes de la perversión', 'Negro solar'], quotes: ['Lo abyecto es lo que perturba una identidad, un sistema, un orden.'], criticized: [102, 70, 143], criticizedBy: [107, 155] },
    { id: 155, name: 'Hélène Cixous', dates: '1937-', school: 'Feminista', desc: 'Escritura femenina (écriture féminine).', works: ['La risa de la Medusa', 'Ven'], quotes: ['Escribe tu cuerpo.', 'La mujer debe escribir su cuerpo porque ha sido confiscado.'], criticized: [90, 102, 70], criticizedBy: [154] },
    { id: 150, name: 'Bruno Latour', dates: '1947-2022', school: 'Ecología', desc: 'Teoría del actor-red. Ecología política. Dialoga críticamente con Foucault sobre el poder y el conocimiento.', works: ['Nunca fuimos modernos', 'Ciencia en acción', 'Políticas de la naturaleza'], quotes: ['Nunca fuimos modernos.', 'Los hechos no son cosas, son asuntos.'], criticized: [46, 44, 89, 134], criticizedBy: [151, 160, 89] },
    { id: 160, name: 'Vandana Shiva', dates: '1952-', school: 'Ecología', desc: 'Ecofeminismo. Biodiversidad.', works: ['Abrazar la vida', 'Monocultivos de la mente', 'Ecofeminismo'], quotes: ['La diversidad es la esencia de la vida.', 'La tierra no es un recurso, es nuestra madre.'], criticized: [44, 46, 108, 150, 158], criticizedBy: [158] },
    { id: 120, name: 'Paul Feyerabend', dates: '1924-1994', school: 'Analítico', desc: 'Contra el método. Anarquismo epistemológico.', works: ['Contra el método'], quotes: ['Anything goes.'], criticized: [81, 121], criticizedBy: [] },
    { id: 121, name: 'Imre Lakatos', dates: '1922-1974', school: 'Analítico', desc: 'Programas de investigación científica.', works: ['Pruebas y refutaciones'], quotes: ['Los programas de investigación progresan o degeneran.'], criticized: [81, 120], criticizedBy: [] },
    { id: 122, name: 'Thomas Kuhn', dates: '1922-1996', school: 'Analítico', desc: 'Estructura de las revoluciones científicas. Paradigmas.', works: ['La estructura de las revoluciones científicas'], quotes: ['La ciencia avanza por revoluciones de paradigmas.'], criticized: [60, 81], criticizedBy: [120, 121] },
    { id: 123, name: 'Simone Weil', dates: '1909-1943', school: 'Otros', desc: 'Mística y política. Atención como virtud.', works: ['Gravedad y gracia', 'La condición obrera'], quotes: ['La atención es la forma más rara y pura de generosidad.'], criticized: [], criticizedBy: [] },
    { id: 124, name: 'Hans Jonas', dates: '1903-1993', school: 'Otros', desc: 'Principio responsabilidad. Ética para la era tecnológica.', works: ['El principio responsabilidad'], quotes: ['Obra de tal modo que los efectos de tu acción sean compatibles con la permanencia de una vida humana auténtica.'], criticized: [], criticizedBy: [] },
    { id: 125, name: 'Emil Cioran', dates: '1911-1995', school: 'Existencialista', desc: 'Pesimismo radical. Debe su existencialismo a Kierkegaard.', works: ['Silogismos de la amargura', 'Del inconveniente de haber nacido'], quotes: ['Es por haber nacido que morimos.', 'Solo los superficiales no dudan.'], criticized: [63], criticizedBy: [61] },
    { id: 143, name: 'Sigmund Freud', dates: '1856-1939', school: 'Otros', desc: 'Teoría del inconsciente, los instintos y la represión. Reconoció a Nietzsche y Schopenhauer como precursores del psicoanálisis.', works: ['La interpretación de los sueños', 'El malestar en la cultura', 'Tres ensayos sobre la teoría sexual'], quotes: ['El yo no es dueño de su propia casa.', 'Donde estaba el ello, debe llegar a ser el yo.'], criticized: [81], criticizedBy: [69, 86, 92, 100, 102, 154, 63, 59] },
    { id: 162, name: 'Confucio (Kongzi)', dates: '551-479 a.C.', school: 'Filosofía China', desc: 'Fundó el sistema ético-político que dominó el Este de Asia durante dos milenios. Gran comentarista: Zhu Xi.', works: ['Analectas (Lunyu)', 'El libro de los ritos (atribuido)', 'Anales de Primavera y Otoño'], quotes: ['No hagas a los demás lo que no deseas para ti.', 'El hombre superior busca en sí mismo; el hombre inferior busca en los demás.', 'Estudiar sin pensar es inútil; pensar sin estudiar es peligroso.'], criticized: [166, 181], criticizedBy: [164, 165, 167, 181, 200, 201, 202, 184, 203] },
    { id: 163, name: 'Laozi (Lao Tse)', dates: 's. VI a.C.', school: 'Taoísmo', desc: 'Fundador del taoísmo. Autor del Tao Te Ching. Su filosofía del wu-wei (no-acción) y el Tao influyó en Zhuangzi, Wang Bi y toda la tradición taoísta posterior.', works: ['Tao Te Ching (Libro del Camino y la Virtud)'], quotes: ['Un viaje de mil millas comienza con un paso.', 'El que conoce a los otros es sabio; el que se conoce a sí mismo es iluminado.', 'El Tao que puede nombrarse no es el Tao eterno.'], criticized: [], criticizedBy: [165, 182, 168, 59] },
    { id: 164, name: 'Mencio (Mengzi)', dates: '372-289 a.C.', school: 'Filosofía China', desc: 'Segundo gran maestro confuciano. Heredero directo de Confucio. Defendió que la naturaleza humana es buena por naturaleza.', works: ['Mencio (libro que recoge sus diálogos)'], quotes: ['La naturaleza humana es buena, como el agua fluye naturalmente hacia abajo.', 'El pueblo es lo más importante; el Estado viene después; el gobernante es lo menos importante.'], criticized: [167], criticizedBy: [181] },
    { id: 165, name: 'Zhuangzi (Chuang Tse)', dates: '369-286 a.C.', school: 'Taoísmo', desc: 'Segundo gran maestro taoísta. Continuador de Laozi con un estilo alegórico y crítico con el racionalismo. Celebra la libertad espiritual y la relatividad de las cosas.', works: ['Zhuangzi (con capítulos internos, externos y varios)'], quotes: ['Ayer soñé que era una mariposa; hoy no sé si soy un hombre que soñó ser mariposa o una mariposa que sueña ser hombre.', 'La felicidad más grande es no tener felicidad.', 'El Tao está en todas partes, incluso en la mierda y la orina.'], criticized: [], criticizedBy: [182, 63, 163] },
    { id: 166, name: 'Mozi (Mo Tse)', dates: '470-391 a.C.', school: 'Filosofía China', desc: 'Fundador del mohismo. Propuso el amor universal y el utilitarismo práctico.', works: ['Mozi (con capítulos sobre lógica, defensa, ética y utilitarismo)'], quotes: ['El amor universal reemplaza la parcialidad.', 'Lo que beneficia al pueblo es lo correcto.', 'La guerra ofensiva es el mayor crimen.'], criticized: [], criticizedBy: [162] },
    { id: 167, name: 'Xunzi (Hsün Tzu)', dates: '310-235 a.C.', school: 'Filosofía China', desc: 'Visión opuesta a Mencio: la naturaleza humana es mala (egoísta) y solo mediante la educación, los ritos (li) y las leyes se puede corregir.', works: ['Xunzi (32 capítulos sobre ética, política y lógica)'], quotes: ['La naturaleza humana es mala; la bondad es adquirida.', 'El azul proviene del índigo pero es más azul que el índigo.'], criticized: [164], criticizedBy: [] },
    { id: 181, name: 'Han Feizi', dates: 'c. 280-233 a.C.', school: 'Filosofía China', desc: 'Filósofo legalista que sintetizó las ideas de Shang Yang, Shen Buhai y Shen Dao.', works: ['Han Feizi'], quotes: ['El sabio gobernante confía en las leyes, no en la virtud de sus ministros.', 'El castigo severo es la base del orden.', 'La ley debe ser clara, pública e imparcial.'], criticized: [162, 164], criticizedBy: [63] },
    { id: 182, name: 'Wang Bi', dates: '226-249', school: 'Taoísmo', desc: 'Genio precoz que renovó el taoísmo al comentar el Tao Te Ching y el Libro de los Cambios. Murió a los 23 años. Su interpretación influyó en toda la tradición taoísta posterior.', works: ['Comentarios al Laozi', 'Comentarios al Yijing (Libro de los Cambios)'], quotes: ['El ser nace del no-ser.', 'El nombre es el huésped de la forma; la forma es el huésped del nombre.', 'Lo que no tiene forma es el fundamento de todo.'], criticized: [], criticizedBy: [163, 165] },
    { id: 183, name: 'Zhang Zai', dates: '1020-1077', school: 'Filosofía China', desc: 'Desarrolló una metafísica basada en el qi (energía material). Su famoso «Inscripción del Oeste» expresa la visión de que todo el universo es una gran familia.', works: ['Zhengmeng (Rectificación de la ignorancia)', 'Inscripción del Oeste'], quotes: ['El cielo es mi padre y la tierra es mi madre.', 'Todo lo que existe en el universo es mi cuerpo; todo lo que mueve el universo es mi naturaleza.', 'Servir al cosmos es servir a la familia humana.'], criticized: [], criticizedBy: [184] },
    { id: 184, name: 'Zhu Xi (Chu Hsi)', dates: '1130-1200', school: 'Filosofía China', desc: 'Sintetizó el confucianismo con elementos del budismo y el taoísmo, estableciendo el sistema li-qi (Principio-Energía). Fue el filósofo chino más influyente de la historia. Gran comentarista de los textos de Confucio. Influencia monumental sobre el neoconfucianismo moderno (Xiong, Mou, Feng). Leibniz estudió su filosofía.', works: ['Comentarios a los Cuatro Libros', 'Clásico de la mente y la naturaleza'], quotes: ['El principio (li) es la razón de todas las cosas; la energía (qi) es su materia.', 'Investigar las cosas es llegar al conocimiento.', 'La mente humana debe ser como un espejo: clara y sin polvo.'], criticized: [183], criticizedBy: [185, 58, 200, 201, 202, 162, 203, 185, 48] },
    { id: 185, name: 'Wang Yangming', dates: '1472-1529', school: 'Filosofía China', desc: 'Revolucionó el neoconfucianismo al afirmar que «el conocimiento innato (liángzhī) es la fuente de la moral». La mente y la realidad son una misma cosa; actuar y saber son inseparables. Gran crítico y renovador del neoconfucianismo de Zhu Xi.', works: ['Chuanxilu (Instrucciones prácticas)', 'Preguntas sobre el Gran Aprendizaje'], quotes: ['La mente es el principio.', 'Conocer y actuar son una sola cosa.', 'El conocimiento innato es la brújula moral de cada ser humano.', 'No busques la verdad fuera; búscala dentro de tu propia mente.'], criticized: [184], criticizedBy: [200, 201, 184] },
    { id: 168, name: 'Buda (Siddhartha Gautama)', dates: '563-483 a.C.', school: 'Budismo', desc: 'Fundador del budismo. Enseñó las Cuatro Nobles Verdades y el Noble Óctuple Sendero. Coetáneo de Mahavira y Confucio. Influencia directa sobre Radhakrishnan y Ambedkar (quien se convirtió al budismo). Dialogó con las escuelas Nyāya y Vaiśeṣika.', works: ['Dhammapada', 'Suttas del Canon Pali', 'Vinaya Pitaka', 'Abhidharma'], quotes: ['No creas nada solo porque lo diga un sabio; examínalo por ti mismo.', 'Tres cosas no pueden ocultarse por mucho tiempo: el sol, la luna y la verdad.', 'El odio no cesa con el odio; el odio cesa con el amor.'], criticized: [], criticizedBy: [169, 170, 173, 178, 186, 187, 197, 198, 199, 204, 205, 199, 200, 175, 176, 163] },
    { id: 170, name: 'Nagarjuna', dates: '150-250 d.C.', school: 'Budismo', desc: 'Filósofo budista mahāyāna que desarrolló la doctrina de la vacuidad (śūnyatā) y el camino medio. Patriarca reverenciado por Kūkai y Shinran. Posible influencia del escepticismo griego de Pirrón.', works: ['Mulamadhyamakakarika (Versos fundamentales del camino medio)', 'Vigrahavyavartani', 'Yuktiṣaṣṭikā'], quotes: ['No existe nada que no sea dependiente; por tanto, no existe nada que no sea vacío.', 'El vacío no es la nada; es la ausencia de existencia inherente.', 'Samsara y nirvana son lo mismo cuando se ven correctamente.'], criticized: [], criticizedBy: [171, 178, 20, 186, 187] },
    { id: 173, name: 'Dogen', dates: '1200-1253', school: 'Budismo', desc: 'Fundó la escuela Sōtō del zen en Japón. Enfatizó la meditación sentada (zazen) como la encarnación misma del despertar. Influencia indirecta sobre Hakuin y Nishida.', works: ['Shobogenzo (Tesoro del verdadero ojo del Dharma)', 'Fukan zazengi (Instrucciones universales para la práctica de zazen)'], quotes: ['Estudiar el Camino es estudiar el yo.', 'Estudiar el yo es olvidarse del yo.', 'Olvídarse del yo es ser iluminado por las diez mil cosas.'], criticized: [], criticizedBy: [188, 204] },
    { id: 186, name: 'Kūkai (Kōbō Daishi)', dates: '774-835', school: 'Filosofía Japonesa', desc: 'Introdujo el budismo esotérico (mantrayana) desde China a Japón. Fundó la escuela Shingon. Reverenciaba a Nāgārjuna como patriarca.', works: ['Shōrai Mokuroku', 'Sokushin jōbutsu gi (Significado de convertirse en Buda en este mismo cuerpo)', 'Jūjūshinron (Tratado sobre las diez etapas de la mente)'], quotes: ['El universo entero es la escritura del Dharma.', 'Tu cuerpo, tu voz y tu mente son el Buda.', 'La iluminación no es un estado lejano; está aquí y ahora.'], criticized: [], criticizedBy: [] },
    { id: 187, name: 'Shinran', dates: '1173-1263', school: 'Filosofía Japonesa', desc: 'Discípulo de Hōnen, llevó la doctrina de la Tierra Pura a su extremo: la salvación depende exclusivamente de la fe en Amida Buddha. Reverenciaba a Nāgārjuna como patriarca.', works: ['Kyōgyōshinshō (Pasajes sobre la doctrina, práctica, fe y realización)', 'Tannishō (Lamentaciones por las desviaciones)'], quotes: ['La fe es el único medio, no la práctica ni la sabiduría.', 'Incluso una persona buena puede alcanzar el nirvana; con más razón una persona mala.', 'Amida abraza a todos sin discriminación.'], criticized: [], criticizedBy: [] },
    { id: 188, name: 'Hakuin Ekaku', dates: '1686-1769', school: 'Filosofía Japonesa', desc: 'Revitalizó la escuela Rinzai del zen, popularizando el uso de los kōans (acertijos) y la meditación sentada. Influencia mutua indirecta con Dōgen.', works: ['Comentarios al Hekiganroku (Muro de Jade Verde)', 'Orategama (Cartas a la gente)', 'Zazen wasan (Canción de meditación sentada)'], quotes: ['El gran camino no tiene puerta; mil caminos se abren ante ti.', '¿Cuál es el sonido de una sola mano aplaudiendo?', 'Cada ser vivo es intrínsecamente un Buda.'], criticized: [173], criticizedBy: [] },
    { id: 174, name: 'Zaratustra (Zoroastro)', dates: 'c. 1200-1500 a.C.', school: 'Filosofía Persa', desc: 'Profeta fundador del zoroastrismo. Introdujo el dualismo entre el bien (Ahura Mazda) y el mal (Angra Mainyu), el libre albedrío y el juicio final. Nietzsche tituló Así habló Zaratustra en su honor.', works: ['Gathas (himnos, núcleo del Avesta)'], quotes: ['La buena mente, la buena palabra y la buena acción.', 'El pensamiento es la fuente de la vida y la muerte.', 'Quien siembra bondad, cosecha felicidad.'], criticized: [], criticizedBy: [63] },
    { id: 169, name: 'Mahavira (Vardhamana)', dates: '599-527 a.C.', school: 'Filosofía India', desc: 'Fundador del jainismo. Llevó la no violencia (ahimsa) al extremo y predicó el ascetismo y la relatividad del conocimiento (anekantavada). Coetáneo de Buda.', works: ['Agamas jainas (compilados por sus discípulos)', 'Tattvartha Sutra (atribuido)'], quotes: ['La no violencia es la ley suprema.', 'Vive y deja vivir.', 'El alma es libre y cada ser merece compasión.'], criticized: [], criticizedBy: [] },
    { id: 171, name: 'Adi Shankara', dates: '788-820 d.C.', school: 'Filosofía India', desc: 'Unificó el no-dualismo (Advaita Vedanta): la única realidad es Brahman, y el mundo es ilusión (maya). Rāmānuja critica su no-dualismo. Paralelismos sorprendentes con el neoplatonismo de Plotino. Dialogó con las escuelas Nyāya y Vaiśeṣika.', works: ['Comentarios a los Upanishads', 'Comentarios al Brahma Sutra', 'Vivekachudamani', 'Upadesasahasri'], quotes: ['Brahman es real; el mundo es apariencia; el alma individual no es diferente de Brahman.', 'La ignorancia (avidya) es la raíz de toda esclavitud.', 'Conocerse a sí mismo es conocer el universo.'], criticized: [], criticizedBy: [59, 179, 180, 197, 198, 25, 175, 176] },
    { id: 172, name: 'Patanjali', dates: 's. II a.C.', school: 'Filosofía India', desc: 'Compiló el Yoga Sutra, que sistematiza el camino del yoga como la cesación de las fluctuaciones de la mente.', works: ['Yoga Sutra (195 aforismos en cuatro capítulos)'], quotes: ['El yoga es la cesación de las fluctuaciones de la mente.', 'La práctica sostenida es el medio para alcanzar la estabilidad.', 'El sufrimiento futuro puede y debe ser evitado.'], criticized: [], criticizedBy: [] },
    { id: 175, name: 'Akṣapāda Gautama', dates: 'c. s. VI-II a.C.', school: 'Filosofía India', desc: 'Fundador de la escuela Nyāya (lógica y epistemología). Estableció las bases del debate filosófico indio. Dialogó con Mīmāṃsā, Vedānta y Budismo. Su sistema se fusionó con el Vaiśeṣika de Kaṇāda.', works: ['Nyāya Sūtra (cinco libros, 528 aforismos)'], quotes: ['El conocimiento verdadero es aquel que se ajusta al objeto.', 'La percepción, la inferencia y el testimonio son las fuentes del conocimiento.', 'El debate racional es el camino hacia la liberación.'], criticized: [], criticizedBy: [176, 177, 178, 168, 171, 170] },
    { id: 176, name: 'Kaṇāda', dates: 'c. s. II a.C.', school: 'Filosofía India', desc: 'Fundador del atomismo indio (escuela Vaiśeṣika). Postula que la realidad está compuesta por átomos indivisibles (paramāṇu). Su sistema se fusionó con el Nyāya de Akṣapāda Gautama. Dialogó con el Budismo y el Vedānta.', works: ['Vaiśeṣika Sūtra (diez libros)'], quotes: ['La realidad se compone de átomos eternos e indivisibles.', 'Las categorías estructuran toda experiencia posible.', 'La virtud conduce a la felicidad suprema.'], criticized: [], criticizedBy: [175, 177, 178, 168, 171, 170] },
    { id: 177, name: 'Jaimini', dates: 'c. s. IV-II a.C.', school: 'Filosofía India', desc: 'Fundador de la Mīmāṃsā, que se centra en la interpretación de los Vedas y la naturaleza del dharma (deber) a través del ritual. Dialogó con Nyāya y Vaiśeṣika.', works: ['Mīmāṃsā Sūtra (doce capítulos, unos 2700 aforismos)'], quotes: ['El dharma es una orden que debe ser obedecida, no un dios al que adorar.', 'Los Vedas son eternos y auto-válidos.', 'El ritual correcto produce resultados infalibles.'], criticized: [], criticizedBy: [175, 176, 178] },
    { id: 178, name: 'Kumārila Bhaṭṭa', dates: 'c. 700-750 d.C.', school: 'Filosofía India', desc: 'Gran defensor de la Mīmāṃsā frente al budismo. Sostuvo que los Vedas son eternos y auto-válidos. Criticó ferozmente a los budistas lógicos (incluyendo a Nagarjuna) y a los vedantistas.', works: ['Ślokavārtika (Comentario en versos)', 'Tantravārtika', 'Ṭupṭīkā'], quotes: ['Los Vedas no tienen autor; son eternos.', 'El conocimiento védico es auto-válido.', 'El budismo es una herejía que destruye el dharma.'], criticized: [], criticizedBy: [170, 175, 176, 177] },
    { id: 179, name: 'Rāmānuja', dates: '1017-1137', school: 'Filosofía India', desc: 'Gran teólogo del vedanta. Frente al no-dualismo radical de Śaṅkara, propuso que Brahman es la realidad suprema, pero que las almas y la materia son sus atributos reales, no ilusorios. Critica el no-dualismo de Śaṅkara.', works: ['Śrī Bhāṣya (comentario a los Vedānta Sūtras)', 'Vedārthasaṃgraha', 'Gītā Bhāṣya'], quotes: ['Brahman es real, y el mundo es su cuerpo.', 'La devoción (bhakti) es el camino más alto.', 'Las almas individuales son atributos reales de Dios, no ilusiones.'], criticized: [171], criticizedBy: [180, 197, 171] },
    { id: 180, name: 'Madhva', dates: '1238-1317', school: 'Filosofía India', desc: 'Fundó el vedanta dualista (Dvaita). Sostiene que Dios (Vishnu), las almas y el mundo son reales y eternamente distintos. Rechaza tanto el monismo de Śaṅkara como el no-dualismo calificado de Rāmānuja.', works: ['Sarvamūla (comentarios a los Upanishads)', 'Brahma Sūtra Bhāṣya', 'Mahābhārata Tātparya Nirṇaya'], quotes: ['Dios, las almas y el mundo son eternamente distintos.', 'La gracia divina es la única vía hacia la liberación.', 'El dualismo es la verdad última de la realidad.'], criticized: [171, 179], criticizedBy: [] },
    { id: 189, name: 'Rumi (Yalal ad-Din Muhammad Rumi)', dates: '1207-1273', school: 'Filosofía Islámica', desc: 'Poeta y místico sufí cuya obra trasciende la filosofía académica. Contemporáneo de Ibn Arabi; sus visiones místicas se complementan. Dialogó con toda la tradición islámica clásica (Al-Ghazali, Avicena, Averroes). Influyó en Fazlur Rahman.', works: ['Masnavi (seis volúmenes de poesía mística)', 'Diván-e Shams-e Tabrizi', 'Fihi ma fih (En ello lo que en ello hay)'], quotes: ['El amor es el astrolabio de los misterios de Dios.', 'No busques el amor; solo busca las barreras que has construido contra él.', 'La herida es el lugar por donde entra la luz.', 'Ayer era inteligente y quería cambiar el mundo; hoy soy sabio y me cambio a mí mismo.'], criticized: [], criticizedBy: [33, 59, 63, 190, 191, 192] },
    { id: 190, name: 'Ibn Arabi (Muhyī d-Dīn Ibn ʿArabī)', dates: '1165-1240', school: 'Filosofía Islámica', desc: 'El mayor teórico del sufismo, desarrolló la doctrina de la "unidad del ser" (waḥdat al-wujūd). Contemporáneo de Averroes en la corte almohade. Mulla Sadra incorpora su misticismo. Dialogó con Rumi y toda la tradición islámica.', works: ['Al-Futūḥāt al-Makkiyya (Las aperturas de La Meca)', 'Fuṣūṣ al-ḥikam (Las engarzadores de las sabidurías)', 'Tarjumān al-Ashwāq (Intérprete de los deseos)'], quotes: ['Mi corazón se ha vuelto capaz de todas las formas.', 'Conoce al mundo solo quien se conoce a sí mismo.', 'La existencia es una y sus manifestaciones son múltiples.', 'El universo es un gran libro escrito por Dios.'], criticized: [], criticizedBy: [34, 68, 90, 189, 191, 192] },
    { id: 191, name: 'Mulla Sadra (Ṣadr ad-Dīn aš-Šīrāzī)', dates: '1571-1640', school: 'Filosofía Islámica', desc: 'Fundador de la "filosofía trascendente" (al-ḥikma al-mutaʿāliya), que sintetiza el peripatetismo aviceniano, la iluminación suhrawardí y el misticismo de Ibn Arabi. Se apoya en gran medida en Avicena. Dialogó con Rumi y toda la tradición islámica.', works: ['Al-Asfār al-arbaʿa (Los cuatro viajes)', 'Al-Ḥikma al-ʿarshiyya', 'Al-Mabdaʾ wa-l-maʿād (El principio y el retorno)'], quotes: ['La existencia es la realidad primordial; la esencia es su accidente.', 'El ser se intensifica gradualmente hasta alcanzar la perfección absoluta.', 'Conocer es devenir; el conocimiento es una transformación del alma.', 'La sustancia del mundo está en perpetuo movimiento hacia Dios.'], criticized: [], criticizedBy: [32, 46, 47, 189, 190, 192] },
    { id: 192, name: 'Fazlur Rahman', dates: '1919-1988', school: 'Filosofía Islámica', desc: 'Filósofo islámico moderno pakistaní que propuso un método hermenéutico para reinterpretar el Corán desde el contexto histórico. Dialoga con toda la tradición islámica clásica: Rumi, Ibn Arabi, Mulla Sadra, Al-Ghazali, Averroes, Avicena.', works: ['Islamic Philosophy', 'Major Themes of the Qurʾan', 'Prophecy in Islam', 'Islam and Modernity'], quotes: ['El Corán debe ser leído en su contexto histórico para revelar su mensaje eterno.', 'La tradición islámica es dinámica, no estática.', 'La ética islámica es universalista y racional.', 'El islam moderno debe reconciliar fe y razón.'], criticized: [], criticizedBy: [33, 87, 89, 189, 190, 191] },
    { id: 193, name: 'Kwasi Wiredu', dates: '1931-2022', school: 'Filosofía Africana', desc: 'Filósofo analítico ghanés que defendió el "conceptualismo" y la necesidad de una filosofía autóctona africana basada en las lenguas locales. Fue la gran referencia filosófica de Appiah en Ghana.', works: ['Philosophy and an African Culture', 'Cultural Universals and Particulars', 'Formal Logic in African Philosophy'], quotes: ['La filosofía africana debe expresarse en lenguas africanas.', 'El conceptualismo descoloniza el pensamiento.', 'La verdad es universal, pero sus expresiones son culturales.', 'Sin lenguaje propio, no hay filosofía propia.'], criticized: [], criticizedBy: [82, 79, 153, 148, 208] },
    { id: 208, name: 'Chinua Achebe', dates: '1930-2013', school: 'Filosofía Africana', desc: 'Aunque novelista, su obra y sus ensayos políticos constituyen una filosofía de la identidad africana, del diálogo intercultural y de la crítica del colonialismo. Reconoce a Fanon como inspiración clave.', works: ['Todo se desmorona', 'Una imagen de África: racismo en El corazón de las tinieblas de Conrad', 'El hombre del pueblo', 'Anthills of the Savannah'], quotes: ['Hasta que los leones tengan sus propios historiadores, las historias de caza siempre glorificarán al cazador.', 'El problema de África no es la falta de sabiduría, sino de poder.', 'La literatura es el arma más poderosa contra el colonialismo.', 'Ningún pueblo debe ser definido por los ojos de otro.'], criticized: [], criticizedBy: [148, 149, 153] },
    { id: 194, name: 'Enrique Dussel', dates: '1934-2023', school: 'Filosofía Latinoamericana', desc: 'Pionero de la "filosofía de la liberación" y de la "ética de la liberación". Su obra es una crítica radical al eurocentrismo y al capitalismo global. Compartió horizonte con Freire. Vínculo directo con Zea.', works: ['Filosofía de la liberación', 'Ética de la liberación en la edad de la globalización', 'La invención de las Américas', '1492: El encubrimiento del Otro'], quotes: ['La filosofía de la liberación comienza desde la periferia.', 'El Otro es la víctima del sistema; la ética debe partir de su rostro.', 'La modernidad no empieza en Europa, sino en 1492 con la conquista de América.', 'La liberación es el horizonte ético de toda filosofía auténtica.'], criticized: [], criticizedBy: [62, 74, 87, 89, 195, 198] },
    { id: 195, name: 'Leopoldo Zea', dates: '1912-2004', school: 'Filosofía Latinoamericana', desc: 'Filósofo mexicano de la "historia de las ideas" en América Latina, buscó una conciencia histórica propia del continente. Precursor directo de la filosofía de la liberación de Dussel. Martí es la fuente intelectual de su pensamiento.', works: ['Dos etapas del pensamiento en Hispanoamérica', 'América Latina y el mundo', 'El pensamiento latinoamericano', 'La filosofía como compromiso latinoamericano'], quotes: ['América Latina debe pensar desde sí misma, no desde Europa.', 'La filosofía latinoamericana es una filosofía del compromiso.', 'La historia de las ideas es la historia de la conciencia continental.', 'Ser latinoamericano es ser mestizo, híbrido, en devenir.'], criticized: [], criticizedBy: [194, 99, 196] },
    { id: 196, name: 'José Martí', dates: '1853-1895', school: 'Filosofía Latinoamericana', desc: 'Poeta, ensayista y revolucionario cubano, su pensamiento político y ético es fundamental en la filosofía latinoamericana. Fuente intelectual del pensamiento latinoamericanista de Zea.', works: ['Nuestra América', 'Versos sencillos', 'Ismaelillo', 'Los pinos nuevos'], quotes: ['Los pueblos que no se conocen han de darse prisa para conocerse.', 'Ser cultos para ser libres.', 'Los árboles han de ponerse en fila para que no pase el gigante de las siete leguas.', 'La independencia es el derecho que tiene todo pueblo a disponer de sí mismo.'], criticized: [], criticizedBy: [54, 62, 195] },
    { id: 198, name: 'Paulo Freire', dates: '1921-1997', school: 'Filosofía Latinoamericana', desc: 'Pedagogo y filósofo brasileño, creó la "pedagogía del oprimido", un método dialógico que transforma la conciencia. Compartió el horizonte de la teología y filosofía de la liberación con Dussel.', works: ['Pedagogía del oprimido', 'La educación como práctica de la libertad', 'Pedagogía de la esperanza', 'Profesora sí, tía no'], quotes: ['Nadie educa a nadie, nadie se educa solo, los hombres se educan entre sí, mediatizados por el mundo.', 'Leer el mundo es el primer paso para escribirlo.', 'La educación no transforma el mundo; la educación cambia a las personas que van a transformar el mundo.', 'Enseñar no es transferir conocimiento, sino crear las posibilidades para su producción.'], criticized: [], criticizedBy: [62, 87, 89, 147, 194] },
    { id: 197, name: 'Sri Aurobindo', dates: '1872-1950', school: 'Filosofía India moderna', desc: 'Filósofo, yogui y poeta indio que desarrolló una "filosofía integral" que concilia el espiritualismo indio con el idealismo occidental y el evolucionismo. Dialogó con Shankara, Buda, Radhakrishnan, Hegel y Bergson.', works: ['La vida divina', 'La síntesis del yoga', 'Savitri: una leyenda y un símbolo', 'Las bases del yoga'], quotes: ['La evolución no ha terminado; el hombre es un ser transicional.', 'La conciencia es la clave de toda realidad.', 'El espíritu es la verdad última del universo.', 'La vida divina es posible aquí y ahora.'], criticized: [], criticizedBy: [58, 133, 168, 171, 179] },
    { id: 199, name: 'Sarvepalli Radhakrishnan', dates: '1888-1975', school: 'Filosofía India moderna', desc: 'Filósofo y estadista indio (fue presidente de la India), interpretó el vedanta para el mundo occidental y promovió el diálogo entre religiones. Influido directamente por Buda y Shankara.', works: ['Indian Philosophy', 'The Hindu View of Life', 'An Idealist View of Life', 'Eastern Religions and Western Thought'], quotes: ['La verdadera religión es la vivencia de la realidad, no la aceptación de dogmas.', 'El vedanta es la filosofía más universal y racional.', 'La espiritualidad es la respuesta a la crisis de la modernidad.', 'Oriente y Occidente deben encontrarse en un diálogo fecundo.'], criticized: [], criticizedBy: [55, 58, 168, 171] },
    { id: 200, name: 'B. R. Ambedkar', dates: '1891-1956', school: 'Filosofía India moderna', desc: 'Jurista y filósofo social indio, luchó contra el sistema de castas y propuso una filosofía de la justicia social basada en el budismo y el liberalismo. Se convirtió al budismo al final de su vida. Discípulo directo de Dewey en Columbia. Influido directamente por Buda.', works: ['Annihilation of Caste', 'The Buddha and His Dhamma', 'Who Were the Shudras?', 'Pakistan or the Partition of India'], quotes: ['La casta no es una división del trabajo; es una división de los trabajadores.', 'La educación es el leite materno del intelecto.', 'Seré un hindú al nacer, pero no moriré como hindú.', 'La justicia social es la base de toda democracia auténtica.'], criticized: [], criticizedBy: [62, 66, 94, 162, 184, 185, 168] },
    { id: 201, name: 'Xiong Shili', dates: '1885-1968', school: 'Filosofía China moderna', desc: 'Fundador del "neoconfucianismo moderno" (Nueva Escuela Confuciana). Reinterpretó el Yijing y la tradición confuciana a la luz de la filosofía occidental. Maestro de Mou Zongsan y Feng Youlan. Partió de Zhu Xi para renovar la tradición.', works: ['Nuevo tratado sobre la unicidad de la conciencia', 'Comentarios al Yijing', 'Enseñanzas del budismo y el confucianismo'], quotes: ['La sustancia es función; la función es sustancia.', 'El universo es un proceso de transformación perpetua.', 'La conciencia es el fundamento de toda realidad.', 'El confucianismo debe renovarse para sobrevivir.'], criticized: [], criticizedBy: [162, 184, 185, 58, 133, 184, 202, 203] },
    { id: 202, name: 'Mou Zongsan', dates: '1909-1995', school: 'Filosofía China moderna', desc: 'Discípulo de Xiong Shili, sistematizó el neoconfucianismo y lo confrontó con Kant y Hegel. Mantuvo un diálogo crítico constante con Feng Youlan. Partió de Zhu Xi.', works: ['Fenomenología y ontología moral', 'La esencia de la filosofía china', 'Crítica de la razón práctica kantiana'], quotes: ['La intuición intelectual china supera la razón práctica kantiana.', 'La moralidad es la esencia del ser humano.', 'El confucianismo es una filosofía de la perfección moral.', 'Occidente conoce la razón; China conoce la sabiduría.'], criticized: [], criticizedBy: [201, 55, 58, 162, 184, 185, 203] },
    { id: 203, name: 'Feng Youlan', dates: '1895-1990', school: 'Filosofía China moderna', desc: 'Historiador y filósofo chino, escribió la monumental "Historia de la filosofía china". Conoció personalmente a Bertrand Russell. Discípulo de Xiong Shili. Dialogó críticamente con Mou Zongsan. Partió de Zhu Xi.', works: ['Historia de la filosofía china', 'Nuevo tratado sobre los principios', 'Una historia breve de la filosofía china', 'El espíritu de la filosofía china'], quotes: ['La filosofía china busca la sabiduría; la occidental busca el conocimiento.', 'Los cuatro reinos del ser: natural, utilitario, moral y celestial.', 'El sabio vive en el mundo pero no es del mundo.', 'La historia de la filosofía es la historia de la conciencia humana.'], criticized: [], criticizedBy: [77, 80, 162, 184, 201, 202] },
    { id: 204, name: 'Nishida Kitarō', dates: '1870-1945', school: 'Filosofía Japonesa moderna', desc: 'Fundador de la "Escuela de Kioto", creó una filosofía original basada en la "lógica del lugar" (basho), que conjuga el budismo zen con el idealismo alemán. Se conoció personalmente con Heidegger. Maestro de Watsuji y Nishitani. Influido por Dōgen.', works: ['Investigación sobre el bien', 'Pensar y ver', 'De lo que actúa a lo que ve', 'La lógica del lugar y la cosmovisión religiosa'], quotes: ['El lugar de la nada absoluta es el fundamento de toda realidad.', 'Pensar es ver; ver es actuar.', 'El yo verdadero es el no-yo.', 'La contradicción autoconsciente es la estructura de la realidad.'], criticized: [], criticizedBy: [68, 168, 173, 205, 206] },
    { id: 205, name: 'Watsuji Tetsurō', dates: '1889-1960', school: 'Filosofía Japonesa moderna', desc: 'Discípulo directo de Nishida en la Escuela de Kioto. Desarrolló una ética del "clima" (fūdo) que subraya la dimensión ecológica y cultural de la moral. Compañero de escuela y colaborador de Nishitani.', works: ['Fūdo (Clima y cultura)', 'Ética', 'La historia del pensamiento japonés ético', 'Nihon rinrigaku shisōshi'], quotes: ['El clima configura la moral tanto como la historia.', 'El ser humano es un ser entre los seres.', 'La ética es una relación con el entorno, no solo con los otros.', 'El espacio entre los hombres es el fundamento de la ética.'], criticized: [], criticizedBy: [204, 68, 73, 206] },
    { id: 206, name: 'Keiji Nishitani', dates: '1900-1990', school: 'Filosofía Japonesa moderna', desc: 'Representante de la segunda generación de la Escuela de Kioto. Su filosofía existencial budista aborda la nihilidad y la religión en la era moderna. Estudió con Heidegger en Friburgo. Discípulo directo de Nishida. Compañero de escuela y colaborador de Watsuji.', works: ['Religión y nada', 'Qué es la religión', 'La filosofía de Nietzsche', 'El yo y el otro'], quotes: ['La nada no es la negación del ser; es su fundamento.', 'El nihilismo occidental solo puede superarse con la vacuidad budista.', 'La religión es la respuesta al abismo del ser.', 'La existencia humana es un campo de nada.'], criticized: [], criticizedBy: [204, 63, 68, 205] },
    { id: 207, name: 'Gayatri Chakravorty Spivak', dates: '1942-', school: 'Poscolonial', desc: 'Teórica poscolonial y feminista india, conocida por su ensayo "¿Puede hablar el subalterno?". Alumna de Derrida y traductora de sus obras. Dialogó profundamente con Foucault y Said sobre el poder y el orientalismo.', works: ['¿Puede hablar el subalterno?', 'Una crítica de la razón poscolonial', 'Muerte de una disciplina', 'Otros mundos'], quotes: ['El subalterno no puede hablar dentro del discurso dominante.', 'La descolonización del pensamiento es una tarea infinita.', 'La representación siempre es una traición.', 'El feminismo occidental debe escuchar a las mujeres del Sur global.'], criticized: [], criticizedBy: [90, 89, 107, 151, 149] },
    { id: 209, name: 'Liezi (Lie Yukou)', dates: 'c. s. IV a.C.', school: 'Taoísmo', desc: 'Filósofo taoísta importante, autor del Liezi (Libro de Liezi). Sus historias y parábolas ilustran los principios taoístas del wu-wei, la espontaneidad y la relatividad de las cosas. Se le considera el tercer gran maestro taoísta después de Laozi y Zhuangzi.', works: ['Liezi (Libro de Liezi, con ocho capítulos)'], quotes: ['El que no sabe que no sabe es un necio; evítalo.', 'El sabio se nutre de la nada y descansa en la espontaneidad.', 'La vida es un soplo; la muerte es un descanso.', 'El Tao no se puede aprender con palabras, sino con el silencio del corazón.'], criticized: [], criticizedBy: [163, 165] },
    { id: 210, name: 'Yang Zhu (Yang Zi)', dates: 'c. s. V-IV a.C.', school: 'Taoísmo', desc: 'Precursor del taoísmo y filósofo individualista. Defendió el "cada uno para sí" (wei wo) como principio ético, influyendo en el desarrollo posterior del taoísmo. Su pensamiento fue criticado por los confucianos pero admirado por los taoístas.', works: ['(Fragmentos preservados en el Liezi y otras obras)'], quotes: ['Si cada uno cuida de sí mismo, el mundo estará en orden.', 'No sacrifiques ni un pelo de tu cuerpo por el mundo.', 'La vida es corta; disfrútala sin culpa.', 'El sabio vive según su naturaleza, no según las convenciones.'], criticized: [], criticizedBy: [162, 163, 165] },
    { id: 211, name: 'Guo Xiang (Kuo Hsiang)', dates: '252-312 d.C.', school: 'Taoísmo', desc: 'Importante comentador taoísta del Zhuangzi. Su interpretación del Zhuangzi se convirtió en la versión estándar y más influyente. Desarrolló la idea de que cada cosa tiene su propia naturaleza (xing) y que seguir esa naturaleza es el camino taoísta.', works: ['Comentarios al Zhuangzi (versión estándar)'], quotes: ['Cada cosa tiene su propia naturaleza; seguirla es el Tao.', 'El sabio no hace nada y deja que las cosas se hagan solas.', 'La espontaneidad es la virtud más alta.', 'El cielo y la tierra no tienen corazón; el corazón de las cosas es su corazón.'], criticized: [], criticizedBy: [165, 182] },
    { id: 212, name: 'Ge Hong (Ko Hung)', dates: '283-343 d.C.', school: 'Taoísmo', desc: 'Filósofo taoísta y alquimista. Autor del Baopuzi, obra fundamental del taoísmo religioso y alquímico. Defendió la búsqueda de la inmortalidad mediante prácticas alquímicas, meditación y ética. Su obra influyó en toda la tradición taoísta posterior.', works: ['Baopuzi (El maestro que abraza la simplicidad)', 'Shenxian zhuan (Biografías de inmortales)'], quotes: ['La inmortalidad se alcanza mediante la alquimia, la meditación y la virtud.', 'El sabio no abandona el mundo; lo transforma.', 'La vida es un tesoro; cuídala con prácticas espirituales.', 'El Tao está en todas partes, incluso en lo más humilde.'], criticized: [], criticizedBy: [163, 189] },
    { id: 213, name: 'Wang Chong (Wang Chung)', dates: '27-97 d.C.', school: 'Taoísmo', desc: 'Filósofo crítico y racionalista. Autor del Lunheng (Discursos críticos), donde criticó las supersticiones y creencias populares de su tiempo. Aunque no es estrictamente taoísta, su escepticismo y naturalismo influyeron en el pensamiento taoísta posterior.', works: ['Lunheng (Discursos críticos, con 85 capítulos)'], quotes: ['La verdad no se encuentra en los libros antiguos, sino en la observación.', 'Los espíritus no existen; solo existen las causas naturales.', 'El sabio duda de todo y examina con razón.', 'La naturaleza no tiene propósito; las cosas suceden por sí mismas.'], criticized: [], criticizedBy: [163, 165] }
];

// =================================================================
// RELACIONES MAESTRO-DISCÍPULO
// =================================================================
const masterDiscipleRelations = {
    0: { maestros: [], discípulos: [1] },
    1: { maestros: [0], discípulos: [2] },
    2: { maestros: [1], discípulos: [] },
    4: { maestros: [], discípulos: [5] },
    5: { maestros: [4], discípulos: [] },
    12: { maestros: [], discípulos: [13, 15, 16] },
    13: { maestros: [12], discípulos: [14] },
    14: { maestros: [13], discípulos: [38] },
    15: { maestros: [12], discípulos: [] },
    16: { maestros: [12], discípulos: [] },
    25: { maestros: [], discípulos: [26] },
    26: { maestros: [25], discípulos: [38] },
    31: { maestros: [], discípulos: [32] },
    32: { maestros: [31], discípulos: [191] },
    33: { maestros: [], discípulos: [189] },
    34: { maestros: [], discípulos: [190] },
    38: { maestros: [14, 26], discípulos: [39, 132] },
    46: { maestros: [], discípulos: [47, 48] },
    47: { maestros: [46], discípulos: [] },
    48: { maestros: [46], discípulos: [] },
    49: { maestros: [], discípulos: [50, 51] },
    50: { maestros: [49], discípulos: [51] },
    51: { maestros: [49, 50], discípulos: [55] },
    55: { maestros: [51], discípulos: [56, 57] },
    56: { maestros: [55], discípulos: [] },
    57: { maestros: [55], discípulos: [] },
    58: { maestros: [], discípulos: [62, 141] },
    62: { maestros: [58], discípulos: [147] },
    66: { maestros: [], discípulos: [200] },
    67: { maestros: [], discípulos: [68] },
    68: { maestros: [67], discípulos: [206] },
    77: { maestros: [], discípulos: [134, 79] },
    78: { maestros: [], discípulos: [79] },
    79: { maestros: [77, 78], discípulos: [] },
    82: { maestros: [], discípulos: [98] },
    98: { maestros: [82], discípulos: [] },
    87: { maestros: [], discípulos: [104, 105] },
    102: { maestros: [], discípulos: [100] },
    128: { maestros: [], discípulos: [127] },
    127: { maestros: [128], discípulos: [] },
    90: { maestros: [], discípulos: [207] },
    143: { maestros: [], discípulos: [102] },
    144: { maestros: [], discípulos: [64, 66] },
    193: { maestros: [], discípulos: [153] },
    195: { maestros: [], discípulos: [194] },
    196: { maestros: [], discípulos: [195] },
    162: { maestros: [], discípulos: [164] },
    163: { maestros: [], discípulos: [165, 182, 209, 210, 212, 213] },
    164: { maestros: [162], discípulos: [] },
    184: { maestros: [], discípulos: [185, 201] },
    185: { maestros: [184], discípulos: [] },
    201: { maestros: [184], discípulos: [202, 203] },
    202: { maestros: [201], discípulos: [] },
    203: { maestros: [201], discípulos: [] },
    168: { maestros: [], discípulos: [170, 173] },
    170: { maestros: [168], discípulos: [186, 187] },
    173: { maestros: [168], discípulos: [188] },
    204: { maestros: [], discípulos: [205, 206] },
    205: { maestros: [204], discípulos: [] },
    206: { maestros: [204, 68], discípulos: [] },
    171: { maestros: [], discípulos: [179] },
    177: { maestros: [], discípulos: [178] },
    189: { maestros: [33], discípulos: [] },
    190: { maestros: [34], discípulos: [191] },
    191: { maestros: [32, 190], discípulos: [] },
    165: { maestros: [163], discípulos: [211] },
    182: { maestros: [163], discípulos: [] },
    209: { maestros: [163], discípulos: [] },
    210: { maestros: [163], discípulos: [] },
    211: { maestros: [165], discípulos: [] },
    212: { maestros: [163], discípulos: [] },
    213: { maestros: [163], discípulos: [] }
};

// =================================================================
// CONEXIONES (ARISTAS DEL GRAFO)
// =================================================================
const connections = [
    [0,1],[1,2],[0,3],[3,4],[4,5],[4,6],[3,7],[7,8],[8,9],[9,18],
    [0,6],[1,3],[2,3],[6,13],[7,9],[8,14],[9,18],
    [10,12],[11,12],[12,13],[12,14],[12,15],[12,16],[13,14],[15,17],
    [15,19],[16,18],[13,25],[14,26],[14,38],[10,11],[15,16],[16,17],[17,19],[13,15],[14,18],
    [18,19],[19,21],[21,22],[22,23],[23,24],[20,51],[25,26],[25,29],
    [26,36],[26,38],[20,21],[25,28],
    [25,27],[27,26],[27,29],[27,38],[27,22],[27,23],
    [30,31],[31,32],[32,34],[32,35],[33,34],[34,38],[36,38],[37,38],
    [38,46],[38,47],[39,40],[40,44],[30,32],[31,33],[35,36],[37,40],
    [29,41],[33,35],[34,35],[36,37],[38,39],[39,41],
    [41,43],[44,45],[44,49],[45,46],[42,43],[41,42],[43,49],[44,46],
    [41,129],[129,43],[130,43],[130,42],[42,130],[131,44],[131,46],[131,26],[131,38],
    [38,132],[132,46],[46,132],[47,132],[48,132],
    [137,22],[137,24],[137,46],[137,63],[38,137],[26,137],
    [52,53],[53,54],[52,54],[52,138],[53,138],[54,138],
    [53,139],[54,139],[138,139],[54,140],[52,140],
    [52,55],[53,55],[54,55],[53,61],
    [138,54],[54,138],[138,48],[138,141],
    [139,54],[139,127],[139,70],[139,107],
    [140,52],[140,54],[140,62],[140,72],[140,135],
    [46,47],[46,48],[47,48],[46,55],[47,59],[48,55],[46,49],[47,55],
    [49,51],[50,51],[51,55],[49,54],[44,51],[45,49],[50,55],[49,50],
    [128,127],[127,55],[128,55],[55,128],[127,49],[49,127],[51,128],
    [55,56],[55,57],[55,58],[56,57],[57,58],[58,59],[56,58],[57,59],
    [58,62],[59,61],[59,63],[61,63],[61,69],[62,84],[62,85],[62,118],
    [63,69],[63,71],[63,68],[60,61],[60,62],[61,62],[62,63],[63,125],
    [141,58],[141,62],[141,63],[141,84],[141,85],
    [64,65],[64,66],[65,66],[66,99],[65,99],
    [144,64],[144,66],[144,99],[144,63],[144,49],[144,51],
    [152,64],[152,65],[152,66],[152,99],[152,144],
    [67,68],[67,73],[67,74],[68,69],[68,73],[68,103],[69,70],[69,71],
    [70,107],[71,72],[73,74],[74,75],[68,72],[69,72],[70,71],
    [133,55],[133,59],[133,67],[133,68],[67,133],[68,133],
    [142,60],[142,127],[142,68],[142,103],
    [156,68],[156,63],[156,87],[87,156],
    [100,101],[101,114],[102,103],[102,100],[103,104],[105,106],
    [107,112],[108,110],[114,115],[100,102],[101,102],[114,100],[115,100],
    [118,119],[118,84],[119,84],[117,62],[117,118],[119,118],
    [76,77],[77,79],[77,80],[78,79],[79,80],[79,81],[76,78],[76,79],
    [80,81],[81,120],[81,121],[82,83],[82,97],[120,121],[121,122],[122,81],
    [80,82],[81,82],[82,98],[122,121],
    [84,85],[84,86],[84,87],[85,86],[85,87],[86,87],[87,104],[87,105],
    [88,84],[88,89],[84,88],[85,88],[86,88],[87,88],
    [89,90],[89,91],[89,92],[90,91],[90,92],[92,93],[92,100],[89,93],
    [90,93],[91,92],[92,93],[89,100],[90,100],
    [94,95],[94,96],[94,110],[94,113],[97,98],[99,107],[94,111],[95,113],
    [96,112],[110,111],[112,113],
    [123,124],[125,63],[126,89],[124,87],[126,93],[123,125],[124,125],
    [14,46],[13,46],[9,46],[18,46],[3,58],[4,58],[6,46],[14,58],
    [13,67],[14,67],[14,68],[18,68],[19,68],[25,67],[26,67],
    [38,55],[39,55],[40,55],[13,55],[14,55],
    [46,67],[47,67],[48,67],[49,67],[51,67],
    [55,67],[55,68],[58,67],[58,68],[59,68],
    [62,89],[63,89],[63,92],[63,100],[58,89],[58,92],
    [13,90],[14,90],[46,90],[55,90],[58,90],
    [62,100],[63,100],[68,100],[69,100],[72,100],
    [102,89],[102,90],[102,68],[102,69],
    [67,103],[68,103],[69,103],[73,103],
    [84,126],[89,126],[93,126],[87,126],
    [77,134],[134,77],[134,64],[134,65],[64,134],[65,134],
    [135,62],[135,58],[135,94],[94,135],[81,136],[136,62],[136,94],[94,136],[136,81],
    [146,82],[146,97],[146,83],
    [148,69],[69,148],[148,58],[148,62],[148,86],[148,72],
    [149,89],[89,149],[149,58],[149,62],[149,84],[149,135],
    [153,127],[127,153],[153,55],[55,153],[153,96],[153,112],
    [153,107],[153,110],[153,111],[153,149],
    [152,148],[152,149],[152,147],
    [151,70],[70,151],[151,150],[151,134],[151,62],[151,107],[151,110],
    [107,151],[107,154],[107,155],[154,107],[155,107],
    [154,102],[102,154],[154,143],[143,154],[154,70],[154,155],
    [155,90],[90,155],[155,102],[102,155],[155,70],
    [161,87],[87,161],[161,72],[72,161],[161,55],[161,94],[161,110],[161,107],
    [150,46],[46,150],[150,44],[150,89],[150,134],[134,150],
    [150,151],[151,150],[160,44],[160,46],[160,108],[160,150],[160,158],
    [156,68],[156,63],[156,87],[156,89],
    [157,79],[79,157],[157,83],[157,158],[157,159],
    [158,82],[82,158],[158,81],[158,73],[158,157],[158,159],
    [159,157],[157,159],[159,158],[158,159],[159,146],[159,55],
    [147,62],[62,147],[147,42],[147,84],[147,85],[147,89],[147,91],
    [148,149],[149,148],
    [151,154],[154,151],
    [150,160],[160,150],
    [157,90],[90,157],
    [161,151],[151,161],
    [162,164],[162,167],[166,162],[163,165],[167,164],
    [181,162],[181,164],[182,163],[182,165],[183,184],[184,185],
    [168,170],[168,173],[170,171],[168,169],[168,162],[168,166],
    [175,176],[177,178],[178,170],[179,171],[180,171],[180,179],
    [186,168],[186,170],[187,168],[187,170],[188,173],
    [59,168],[59,171],[59,165],[63,168],[63,165],[63,181],
    [20,168],[20,170],[172,168],[58,184],
    [12,15],[12,16],[79,78],[204,205],[206,204],[202,201],[207,90],
    [66,200],[32,191],[162,164],[170,186],[170,187],[173,188],[174,63],
    [34,190],[190,34],[191,190],[77,203],[203,77],
    [184,185],[185,184],[202,203],[203,202],
    [198,194],[194,198],[196,195],[195,196],
    [208,148],[207,149],[149,207],
    [107,89],[89,107],[151,89],[89,151],
    [100,102],[102,100],
    [3,6],[3,10],[4,3],[32,9],[13,9],[13,11],[13,16],[13,17],
    [14,6],[18,14],[18,13],[18,16],[26,18],[26,13],
    [33,32],[33,14],[34,33],[39,38],[40,38],
    [41,129],[42,14],[42,26],
    [46,14],[46,44],[46,38],[47,46],[48,46],
    [49,46],[49,45],[51,46],[51,47],[51,48],[51,49],[51,50],
    [55,48],[55,51],[55,54],[55,128],
    [58,55],[58,56],[58,57],
    [59,55],[59,56],[59,57],[59,58],
    [61,55],[61,58],[61,60],
    [62,55],[62,58],[62,54],[62,45],[62,141],
    [63,55],[63,58],[63,59],
    [68,55],[68,67],
    [69,61],[69,63],[69,55],[69,143],
    [71,63],[72,63],[72,68],
    [89,67],[89,68],[89,72],[89,55],
    [90,67],[90,55],[90,58],[90,69],[90,74],
    [94,62],[94,55],[94,136],
    [95,94],[95,62],
    [96,55],[96,94],
    [108,51],[110,108],
    [100,62],[100,87],[100,90],
    [101,89],[101,90],[101,91],[101,92],[101,93],[101,99],[101,100],
    [107,70],[107,102],
    [151,70],[151,107],[151,134],[151,62],[151,110],
    [150,46],[150,44],[150,89],[150,134],
    [160,44],[160,46],[160,108],[160,150],[160,158],
    [162,166],[162,181],[164,167],[184,183],[185,184],
    [199,168],[199,171],
    [200,62],[200,66],[200,94],[200,162],[200,184],[200,185],
    [205,206],[206,205],
    [201,203],[202,203],[203,202],
    [207,89],
    [168,199],[168,200],
    [173,204],
    [125,61],
    [194,195],[195,198],[193,153],
    [204,68],[206,68],
    [184,48],[25,171],
    [111,153],[195,196],[202,203],
    [173,204],[68,204],[68,206],
    [77,203],[74,194],
    [175,176],[175,177],[175,178],[175,168],[175,171],[175,170],
    [176,177],[176,178],[176,168],[176,171],[176,170],
    [177,175],[177,176],[177,178],
    [192,189],[192,190],[192,191],[192,33],[192,34],[192,32],
    [189,190],[189,191],[189,33],[189,192],
    [197,171],[197,168],[197,199],[197,58],[197,133],[197,179],
    [163,165],[163,182],[165,182],
    [209,163],[209,165],[210,163],[210,165],[210,162],
    [211,165],[211,182],[212,163],[212,189],
    [213,163],[213,165],
    [163,168],[165,168],[163,170],[165,170],
    [163,162],[165,162],[163,184],[165,184],
    [163,59],[165,59],
    [163,201],[165,201],[163,202],[165,202],[163,203],[165,203],
    [209,210],[209,211],[209,212],[209,213],
    [210,211],[210,212],[210,213],
    [211,212],[211,213],[212,213],
    [209,184],[210,184],[211,184],[212,184],[213,184],
    [209,59],[210,59],[211,59],[212,59],[213,59]
];

// =================================================================
// CONFIGURACIÓN FÍSICA Y ESTADO GLOBAL
// =================================================================
const REPULSION_STRENGTH    = 6000;
const SPRING_STRENGTH       = 0.025;
const SPRING_REST_LENGTH    = 240;
const DAMPING               = 0.88;
const CENTER_GRAVITY        = 0.0002;
const COLLISION_FORCE       = 0.5;
const MAX_VELOCITY          = 10;
const CONTAINMENT_DISTANCE  = 3500;
const CONTAINMENT_STIFFNESS = 0.01;

const TIMELINE_MIN = -1500;
const TIMELINE_MAX = 2025;

let canvas, ctx;
let width, height;
let nodes = [];
let edges = [];
let critiqueEdges = [];

let simulationRunning = true;
let showLabels = true;
let showCritiques = true;
let zoom = 1;
let panX = 0, panY = 0;
let isDragging = false;
let dragStartX, dragStartY;

let hoveredNode = null;
let selectedNode = null;
let activeFilters = {};
let allFiltersActive = true;
let animationId = null;

let timelineYear = TIMELINE_MAX;
let filterPanelVisible = true;

let searchHighlightId = null;
let searchFocusProgress = 1;
let searchFocusStartX = 0;
let searchFocusStartY = 0;
let searchActiveIndex = -1;
let searchResultsList = [];

// =================================================================
// PATH FINDER: ESTADO
// =================================================================
let pathFinderMode = false;
let pathOrigin = null;      // id del nodo origen
let pathDestination = null; // id del nodo destino
let pathNodes = [];         // array de ids en la ruta
let pathEdges = [];         // array de pares [id1, id2] de la ruta
let pathDashOffset = 0;     // offset para animación de guión
let pathPointProgress = 0;  // progreso del punto brillante (0-1)
let pathMessageTimeout = null;

// =================================================================
// UTILIDADES
// =================================================================
function parseBirthYear(datesStr) {
    if (!datesStr) return 0;
    const s = datesStr.trim();
    const circaMatch = s.match(/c\.\s*(-?\d+)/);
    if (circaMatch) return -Math.abs(parseInt(circaMatch[1]));
    if (/^s\.\s*[IVX]+/i.test(s)) {
        const match = s.match(/s\.\s*([IVX]+)(?:-([IVX]+))?/i);
        if (match) {
            const roman1 = romanToInt(match[1]);
            return roman1 ? (roman1 - 1) * 100 + 50 : 500;
        }
        return 500;
    }
    const bcMatch = s.match(/^(\d+)\s*a\.?\s*C\.?/i);
    if (bcMatch) return -parseInt(bcMatch[1]);
    const yearMatch = s.match(/^(-?\d+)/);
    if (yearMatch) return parseInt(yearMatch[1]);
    return 0;
}

function romanToInt(str) {
    const map = { I: 1, V: 5, X: 10, L: 50, C: 100 };
    let result = 0;
    for (let i = 0; i < str.length; i++) {
        const curr = map[str[i].toUpperCase()] || 0;
        const next = map[str[i+1]?.toUpperCase()] || 0;
        if (curr < next) result -= curr;
        else result += curr;
    }
    return result;
}

function formatYear(year) {
    if (year < 0) return `${Math.abs(year)} a.C.`;
    if (year === 0) return '1';
    return `${year}`;
}

function hexToRGBA(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${alpha})`;
}

function isConnected(nodeId, targetId) {
    return edges.some(e =>
        (e.source === nodeId && e.target === targetId) ||
        (e.source === targetId && e.target === nodeId)
    ) || critiqueEdges.some(e =>
        (e.source === nodeId && e.target === targetId) ||
        (e.source === targetId && e.target === nodeId)
    );
}

function uniqueList(arr) { return [...new Set(arr)]; }

function normalizeStr(s) {
    return s.toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^\w\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

function escapeHtml(s) {
    return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function highlightMatch(name, index, queryLen) {
    const before = escapeHtml(name.slice(0, index));
    const match  = escapeHtml(name.slice(index, index + queryLen));
    const after  = escapeHtml(name.slice(index + queryLen));
    return `${before}<mark>${match}</mark>${after}`;
}

function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

// =================================================================
// PATH FINDER: ALGORITMO BFS
// =================================================================
function buildUndirectedGraph() {
    const graph = {};
    philosophers.forEach(p => { graph[p.id] = new Set(); });

    edges.forEach(e => {
        if (graph[e.source]) graph[e.source].add(e.target);
        if (graph[e.target]) graph[e.target].add(e.source);
    });

    critiqueEdges.forEach(e => {
        if (graph[e.source]) graph[e.source].add(e.target);
        if (graph[e.target]) graph[e.target].add(e.source);
    });

    return graph;
}

function findShortestPath(originId, destinationId) {
    if (originId === destinationId) {
        return { found: false, reason: 'same' };
    }

    const originNode = nodes[originId];
    const destNode = nodes[destinationId];

    if (!originNode || !destNode) {
        return { found: false, reason: 'not_found' };
    }

    if (!isNodeVisible(originNode) || !isNodeVisible(destNode)) {
        return { found: false, reason: 'not_visible' };
    }

    const graph = buildUndirectedGraph();
    const visited = new Set();
    const queue = [originId];
    const predecessors = {};

    visited.add(originId);

    while (queue.length > 0) {
        const current = queue.shift();

        if (current === destinationId) {
            const path = [];
            let node = destinationId;
            while (node !== undefined) {
                path.unshift(node);
                node = predecessors[node];
            }

            const pathEdgesArr = [];
            for (let i = 0; i < path.length - 1; i++) {
                pathEdgesArr.push([path[i], path[i+1]]);
            }

            return {
                found: true,
                nodes: path,
                edges: pathEdgesArr
            };
        }

        if (graph[current]) {
            for (const neighbor of graph[current]) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    predecessors[neighbor] = current;
                    queue.push(neighbor);
                }
            }
        }
    }

    return { found: false, reason: 'no_path' };
}

function activatePathFinder() {
    pathFinderMode = true;
    pathOrigin = null;
    pathDestination = null;
    pathNodes = [];
    pathEdges = [];
    canvas.classList.add('path-mode');
    document.getElementById('pathFinderBtn').classList.add('path-active');
    document.getElementById('clearPathBtn').style.display = 'none';
    updatePathIndicator();
}

function deactivatePathFinder() {
    pathFinderMode = false;
    pathOrigin = null;
    pathDestination = null;
    pathNodes = [];
    pathEdges = [];
    canvas.classList.remove('path-mode');
    document.getElementById('pathFinderBtn').classList.remove('path-active');
    document.getElementById('clearPathBtn').style.display = 'none';
    hidePathIndicator();
    hidePathMessage();
}

function clearPath() {
    pathOrigin = null;
    pathDestination = null;
    pathNodes = [];
    pathEdges = [];
    document.getElementById('clearPathBtn').style.display = 'none';
    hidePathMessage();
    if (pathFinderMode) {
        updatePathIndicator();
    }
}

function updatePathIndicator() {
    const indicator = document.getElementById('pathModeIndicator');
    const status = document.getElementById('pathStatus');

    if (!pathFinderMode) {
        indicator.classList.remove('visible');
        return;
    }

    indicator.classList.add('visible');

    if (!pathOrigin) {
        status.textContent = 'Haz clic en el filósofo de origen';
    } else if (!pathDestination) {
        const originName = nodes[pathOrigin]?.philosopher?.name || 'Origen';
        status.textContent = `Origen: ${originName} — Ahora haz clic en el destino`;
    }
}

function hidePathIndicator() {
    document.getElementById('pathModeIndicator').classList.remove('visible');
}

function showPathMessage(title, text) {
    const messageEl = document.getElementById('pathMessage');
    document.getElementById('pathMessageTitle').textContent = title;
    document.getElementById('pathMessageText').textContent = text;
    messageEl.classList.add('visible');

    if (pathMessageTimeout) clearTimeout(pathMessageTimeout);
    pathMessageTimeout = setTimeout(() => {
        messageEl.classList.remove('visible');
    }, 3000);
}

function hidePathMessage() {
    document.getElementById('pathMessage').classList.remove('visible');
    if (pathMessageTimeout) {
        clearTimeout(pathMessageTimeout);
        pathMessageTimeout = null;
    }
}

function handlePathFinderClick(nodeId) {
    if (!pathFinderMode) return;

    if (!pathOrigin) {
        pathOrigin = nodeId;
        updatePathIndicator();
    } else if (!pathDestination) {
        pathDestination = nodeId;

        if (pathOrigin === pathDestination) {
            showPathMessage('Mismo filósofo', 'Has seleccionado el mismo filósofo como origen y destino. Selecciona dos filósofos diferentes.');
            pathDestination = null;
            updatePathIndicator();
            return;
        }

        const result = findShortestPath(pathOrigin, pathDestination);

        if (result.found) {
            pathNodes = result.nodes;
            pathEdges = result.edges;
            pathPointProgress = 0;
            document.getElementById('clearPathBtn').style.display = 'flex';
            hidePathIndicator();
        } else {
            let title = 'Sin conexión';
            let text = '';

            switch (result.reason) {
                case 'not_visible':
                    title = 'Filósofo no visible';
                    text = 'Uno de los filósofos seleccionados no es visible debido a los filtros activos o a la línea de tiempo. Ajusta los filtros e inténtalo de nuevo.';
                    break;
                case 'no_path':
                    const originName = nodes[pathOrigin]?.philosopher?.name || 'Origen';
                    const destName = nodes[pathDestination]?.philosopher?.name || 'Destino';
                    title = 'No hay conexión conocida';
                    text = `No se encontró una ruta de influencia entre ${originName} y ${destName} en el grafo actual.`;
                    break;
                default:
                    text = 'No se pudo calcular la ruta.';
            }

            showPathMessage(title, text);
            pathDestination = null;
            updatePathIndicator();
        }
    }
}

// =================================================================
// HUELLA FILOSÓFICA: DIBUJO DEL RADAR
// =================================================================
function drawRadar(radarValues, schoolColor) {
    const radarCanvas = document.getElementById('radarCanvas');
    if (!radarCanvas) return;

    const size = 200;
    radarCanvas.width = size;
    radarCanvas.height = size;

    const rctx = radarCanvas.getContext('2d');
    const cx = size / 2;
    const cy = size / 2;
    const maxRadius = size / 2 - 30;

    const dimensions = [
        { key: 'metafisica', label: 'Met' },
        { key: 'etica', label: 'Éti' },
        { key: 'politica', label: 'Pol' },
        { key: 'epistemologia', label: 'Epi' },
        { key: 'estetica', label: 'Est' }
    ];

    const numAxes = dimensions.length;
    const angleStep = (2 * Math.PI) / numAxes;
    const baseAngle = -Math.PI / 2;

    rctx.clearRect(0, 0, size, size);

    rctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    rctx.lineWidth = 1;
    for (let level = 1; level <= 4; level++) {
        const r = (maxRadius * level) / 4;
        rctx.beginPath();
        for (let i = 0; i < numAxes; i++) {
            const angle = baseAngle + i * angleStep;
            const x = cx + Math.cos(angle) * r;
            const y = cy + Math.sin(angle) * r;
            if (i === 0) rctx.moveTo(x, y);
            else rctx.lineTo(x, y);
        }
        rctx.closePath();
        rctx.stroke();
    }

    rctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    rctx.lineWidth = 1;
    for (let i = 0; i < numAxes; i++) {
        const angle = baseAngle + i * angleStep;
        const x = cx + Math.cos(angle) * maxRadius;
        const y = cy + Math.sin(angle) * maxRadius;
        rctx.beginPath();
        rctx.moveTo(cx, cy);
        rctx.lineTo(x, y);
        rctx.stroke();
    }

    rctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    rctx.font = 'bold 11px Inter, sans-serif';
    rctx.textAlign = 'center';
    rctx.textBaseline = 'middle';
    for (let i = 0; i < numAxes; i++) {
        const angle = baseAngle + i * angleStep;
        const labelRadius = maxRadius + 15;
        const x = cx + Math.cos(angle) * labelRadius;
        const y = cy + Math.sin(angle) * labelRadius;
        rctx.fillText(dimensions[i].label, x, y);
    }

    const points = [];
    for (let i = 0; i < numAxes; i++) {
        const value = radarValues[dimensions[i].key] || 0;
        const angle = baseAngle + i * angleStep;
        const r = (maxRadius * value) / 100;
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        points.push({ x, y });
    }

    rctx.beginPath();
    points.forEach((pt, i) => {
        if (i === 0) rctx.moveTo(pt.x, pt.y);
        else rctx.lineTo(pt.x, pt.y);
    });
    rctx.closePath();
    rctx.fillStyle = hexToRGBA(schoolColor, 0.3);
    rctx.fill();

    rctx.strokeStyle = schoolColor;
    rctx.lineWidth = 2;
    rctx.stroke();

    points.forEach(pt => {
        rctx.beginPath();
        rctx.arc(pt.x, pt.y, 3, 0, 2 * Math.PI);
        rctx.fillStyle = schoolColor;
        rctx.fill();
        rctx.strokeStyle = '#fff';
        rctx.lineWidth = 1;
        rctx.stroke();
    });
}

function getRadarValuesForPhilosopher(philosopher) {
    if (philosopher.radar) return philosopher.radar;
    return DEFAULT_RADAR_BY_SCHOOL[philosopher.school] || DEFAULT_RADAR_BY_SCHOOL['Otros'];
}

// =================================================================
// INICIALIZACIÓN DEL GRAFO
// =================================================================
function init() {
    canvas = document.getElementById('canvas');
    ctx = canvas.getContext('2d');
    resize();
    buildFilters();
    setupEvents();
    setupSearch();
    setupTimeline();
    Object.keys(SCHOOLS).forEach(s => activeFilters[s] = true);
    for (let i = 0; i < 100; i++) simulateForces();
    requestAnimationFrame(animate);
}

function resize() {
    const dpr = window.devicePixelRatio || 1;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    applyInitialPositions();
    for (let i = 0; i < 250; i++) simulateForces();
    updateZoomIndicator();
}

function applyInitialPositions() {
    const schoolKeys = Object.keys(SCHOOLS);
    const schoolGroups = {};
    schoolKeys.forEach(s => schoolGroups[s] = []);
    philosophers.forEach(p => {
        if (schoolGroups[p.school]) schoolGroups[p.school].push(p);
    });
    const bigRadius = Math.min(width, height) * 1.5;
    nodes = [];
    schoolKeys.forEach((school, si) => {
        const angle = (si / schoolKeys.length) * Math.PI * 2;
        const gx = Math.cos(angle) * bigRadius;
        const gy = Math.sin(angle) * bigRadius;
        const group = schoolGroups[school];
        group.forEach((p, pi) => {
            const subAngle = (pi / group.length) * Math.PI * 2;
            const subRadius = 80 + Math.random() * 120;
            nodes[p.id] = {
                id: p.id,
                x: gx + Math.cos(subAngle) * subRadius + (Math.random() - 0.5) * 40,
                y: gy + Math.sin(subAngle) * subRadius + (Math.random() - 0.5) * 40,
                vx: 0, vy: 0,
                radius: 6 + Math.min(connections.filter(c => c[0] === p.id || c[1] === p.id).length * 1.2, 14),
                philosopher: p,
                birthYear: parseBirthYear(p.dates)
            };
        });
    });
    edges = connections.map(c => ({ source: c[0], target: c[1] }));

    const critiqueSet = new Set();
    philosophers.forEach(p => {
        if (p.criticized && p.criticized.length > 0) {
            p.criticized.forEach(targetId => {
                const key = `${p.id}-${targetId}`;
                if (!critiqueSet.has(key)) {
                    critiqueSet.add(key);
                    critiqueEdges.push({ source: p.id, target: targetId });
                }
            });
        }
    });
    philosophers.forEach(p => {
        if (p.criticizedBy && p.criticizedBy.length > 0) {
            p.criticizedBy.forEach(criticId => {
                const key = `${criticId}-${p.id}`;
                if (!critiqueSet.has(key)) {
                    critiqueSet.add(key);
                    critiqueEdges.push({ source: criticId, target: p.id });
                }
            });
        }
    });
}

// =================================================================
// MOTOR DE FUERZAS
// =================================================================
function isNodeVisible(node) {
    if (!activeFilters[node.philosopher.school]) return false;
    if (node.birthYear > timelineYear) return false;
    return true;
}

function simulateForces() {
    const visibleNodes = nodes.filter(n => n && isNodeVisible(n));
    visibleNodes.forEach(n => { n.fx = 0; n.fy = 0; });
    for (let i = 0; i < visibleNodes.length; i++) {
        for (let j = i + 1; j < visibleNodes.length; j++) {
            const a = visibleNodes[i];
            const b = visibleNodes[j];
            let dx = b.x - a.x;
            let dy = b.y - a.y;
            let dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 1) dist = 1;
            const force = REPULSION_STRENGTH / (dist * dist);
            const fx = (dx / dist) * force;
            const fy = (dy / dist) * force;
            a.fx -= fx; a.fy -= fy;
            b.fx += fx; b.fy += fy;
            const minDist = a.radius + b.radius + 4;
            if (dist < minDist) {
                const overlap = (minDist - dist) * COLLISION_FORCE;
                const ox = (dx / dist) * overlap;
                const oy = (dy / dist) * overlap;
                a.fx -= ox; a.fy -= oy;
                b.fx += ox; b.fy += oy;
            }
        }
    }
    edges.forEach(e => {
        const a = nodes[e.source];
        const b = nodes[e.target];
        if (!a || !b) return;
        if (!isNodeVisible(a) || !isNodeVisible(b)) return;
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 1) dist = 1;
        const displacement = dist - SPRING_REST_LENGTH;
        const force = SPRING_STRENGTH * displacement;
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;
        a.fx += fx; a.fy += fy;
        b.fx -= fx; b.fy -= fy;
    });
    visibleNodes.forEach(n => {
        n.fx -= n.x * CENTER_GRAVITY;
        n.fy -= n.y * CENTER_GRAVITY;
        const distFromCenter = Math.sqrt(n.x * n.x + n.y * n.y);
        if (distFromCenter > CONTAINMENT_DISTANCE) {
            const excess = distFromCenter - CONTAINMENT_DISTANCE;
            n.fx -= (n.x / distFromCenter) * excess * CONTAINMENT_STIFFNESS;
            n.fy -= (n.y / distFromCenter) * excess * CONTAINMENT_STIFFNESS;
        }
    });
    visibleNodes.forEach(n => {
        n.vx = (n.vx + n.fx) * DAMPING;
        n.vy = (n.vy + n.fy) * DAMPING;
        const speed = Math.sqrt(n.vx * n.vx + n.vy * n.vy);
        if (speed > MAX_VELOCITY) {
            n.vx = (n.vx / speed) * MAX_VELOCITY;
            n.vy = (n.vy / speed) * MAX_VELOCITY;
        }
        n.x += n.vx;
        n.y += n.vy;
    });
}

// =================================================================
// RENDERIZADO
// =================================================================
function draw() {
    ctx.clearRect(0, 0, width, height);
    const bgGrad = ctx.createRadialGradient(width/2, height/2, 0, width/2, height/2, Math.max(width, height) * 0.7);
    bgGrad.addColorStop(0, '#12121f');
    bgGrad.addColorStop(1, '#0a0a0f');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);
    ctx.save();
    ctx.translate(width / 2 + panX, height / 2 + panY);
    ctx.scale(zoom, zoom);

    // Dibujar aristas normales
    edges.forEach(e => {
        const a = nodes[e.source];
        const b = nodes[e.target];
        if (!a || !b) return;
        if (!isNodeVisible(a) || !isNodeVisible(b)) return;

        const isPathEdge = pathEdges.some(pe =>
            (pe[0] === e.source && pe[1] === e.target) ||
            (pe[0] === e.target && pe[1] === e.source)
        );
        if (isPathEdge) return;

        const isHighlighted = selectedNode && (selectedNode.id === a.id || selectedNode.id === b.id);
        const isHoverHighlighted = hoveredNode && (hoveredNode.id === a.id || hoveredNode.id === b.id);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        if (isHighlighted || isHoverHighlighted) {
            ctx.strokeStyle = 'rgba(140, 180, 255, 0.55)';
            ctx.lineWidth = 1.8;
        } else {
            ctx.strokeStyle = 'rgba(160, 180, 220, 0.18)';
            ctx.lineWidth = 0.8;
        }
        ctx.stroke();
    });

    // Dibujar aristas de crítica normales
    if (showCritiques) {
        critiqueEdges.forEach(e => {
            const a = nodes[e.source];
            const b = nodes[e.target];
            if (!a || !b) return;
            if (!isNodeVisible(a) || !isNodeVisible(b)) return;

            const isPathEdge = pathEdges.some(pe =>
                (pe[0] === e.source && pe[1] === e.target) ||
                (pe[0] === e.target && pe[1] === e.source)
            );
            if (isPathEdge) return;

            const isHighlighted = selectedNode && (selectedNode.id === a.id || selectedNode.id === b.id);
            const isHoverHighlighted = hoveredNode && (hoveredNode.id === a.id || hoveredNode.id === b.id);
            ctx.beginPath();
            ctx.setLineDash([3, 4]);
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            if (isHighlighted || isHoverHighlighted) {
                ctx.strokeStyle = 'rgba(255, 120, 120, 0.7)';
                ctx.lineWidth = 1.5;
            } else {
                ctx.strokeStyle = 'rgba(255, 120, 120, 0.22)';
                ctx.lineWidth = 0.7;
            }
            ctx.stroke();
            ctx.setLineDash([]);
        });
    }

    // Dibujar aristas de la ruta
    if (pathEdges.length > 0) {
        pathEdges.forEach(pe => {
            const a = nodes[pe[0]];
            const b = nodes[pe[1]];
            if (!a || !b) return;

            ctx.beginPath();
            ctx.setLineDash([8, 4]);
            ctx.lineDashOffset = -pathDashOffset;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = 'rgba(255, 215, 0, 0.9)';
            ctx.lineWidth = 3;
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.lineDashOffset = 0;

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = 'rgba(255, 215, 0, 0.3)';
            ctx.lineWidth = 6;
            ctx.stroke();
        });
    }

    // Dibujar nodos normales
    nodes.forEach(n => {
        if (!n || !isNodeVisible(n)) return;

        const isPathNode = pathNodes.includes(n.id);
        const isOrigin = pathOrigin === n.id;
        const isDest = pathDestination === n.id;

        if (isPathNode) return;

        const color = SCHOOLS[n.philosopher.school].color;
        const isSelected = selectedNode && selectedNode.id === n.id;
        const isHovered = hoveredNode && hoveredNode.id === n.id;
        const isConnectedToSelected = selectedNode && isConnected(n.id, selectedNode.id);
        const isConnectedToHovered = hoveredNode && isConnected(n.id, hoveredNode.id);
        const isSearchHighlight = searchHighlightId === n.id;

        if (isSelected || isHovered || isSearchHighlight) {
            ctx.beginPath();
            ctx.arc(n.x, n.y, n.radius + 14, 0, Math.PI * 2);
            const glow = ctx.createRadialGradient(n.x, n.y, n.radius, n.x, n.y, n.radius + 14);
            glow.addColorStop(0, isSearchHighlight ? '#ffd93d88' : color + '66');
            glow.addColorStop(1, (isSearchHighlight ? '#ffd93d' : color) + '00');
            ctx.fillStyle = glow;
            ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        let alpha = 1;
        if (selectedNode && !isSelected && !isConnectedToSelected) alpha = 0.2;
        else if (hoveredNode && !isHovered && !isConnectedToHovered) alpha = 0.4;
        ctx.fillStyle = hexToRGBA(color, alpha);
        ctx.fill();

        if (isSelected || isHovered || isSearchHighlight) {
            ctx.strokeStyle = isSearchHighlight ? '#ffd93d' : '#fff';
            ctx.lineWidth = isSearchHighlight ? 3 : 2;
            ctx.stroke();
        }

        if (showLabels && zoom > 0.35) {
            const fontSize = Math.max(9, Math.min(12, 11 / zoom));
            ctx.font = `${fontSize}px Inter, sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            let labelAlpha = alpha * 0.85;
            if (zoom < 0.7) labelAlpha *= (zoom - 0.35) / 0.35;
            if (isSearchHighlight) labelAlpha = 1;
            ctx.fillStyle = isSearchHighlight ? `rgba(255, 220, 80, ${labelAlpha})` : `rgba(255,255,255,${labelAlpha})`;
            ctx.fillText(n.philosopher.name.split(' ').slice(-1)[0], n.x, n.y + n.radius + 4);
        }
    });

    // Dibujar nodos de la ruta
    if (pathNodes.length > 0) {
        pathNodes.forEach((nodeId, idx) => {
            const n = nodes[nodeId];
            if (!n) return;

            const isOrigin = pathOrigin === nodeId;
            const isDest = pathDestination === nodeId;
            const color = SCHOOLS[n.philosopher.school].color;

            ctx.beginPath();
            ctx.arc(n.x, n.y, n.radius + 20, 0, Math.PI * 2);
            const glow = ctx.createRadialGradient(n.x, n.y, n.radius, n.x, n.y, n.radius + 20);
            if (isOrigin) {
                glow.addColorStop(0, 'rgba(100, 180, 255, 0.6)');
                glow.addColorStop(1, 'rgba(100, 180, 255, 0)');
            } else if (isDest) {
                glow.addColorStop(0, 'rgba(255, 180, 100, 0.6)');
                glow.addColorStop(1, 'rgba(255, 180, 100, 0)');
            } else {
                glow.addColorStop(0, 'rgba(255, 215, 0, 0.5)');
                glow.addColorStop(1, 'rgba(255, 215, 0, 0)');
            }
            ctx.fillStyle = glow;
            ctx.fill();

            const enlargedRadius = n.radius * 1.3;
            ctx.beginPath();
            ctx.arc(n.x, n.y, enlargedRadius, 0, Math.PI * 2);
            ctx.fillStyle = color;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(n.x, n.y, enlargedRadius, 0, Math.PI * 2);
            if (isOrigin) {
                ctx.strokeStyle = '#64b4ff';
                ctx.lineWidth = 3;
            } else if (isDest) {
                ctx.strokeStyle = '#ffb464';
                ctx.lineWidth = 3;
            } else {
                ctx.strokeStyle = '#ffd700';
                ctx.lineWidth = 2.5;
            }
            ctx.stroke();

            const fontSize = Math.max(11, Math.min(14, 13 / zoom));
            ctx.font = `bold ${fontSize}px Inter, sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';

            const textWidth = ctx.measureText(n.philosopher.name).width;
            ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
            ctx.fillRect(n.x - textWidth/2 - 4, n.y + enlargedRadius + 2, textWidth + 8, fontSize + 6);

            ctx.fillStyle = '#fff';
            ctx.fillText(n.philosopher.name, n.x, n.y + enlargedRadius + 5);
        });

        if (pathEdges.length > 0) {
            const totalEdges = pathEdges.length;
            const currentEdgeIdx = Math.floor(pathPointProgress * totalEdges);
            const edgeProgress = (pathPointProgress * totalEdges) - currentEdgeIdx;

            if (currentEdgeIdx < totalEdges) {
                const pe = pathEdges[currentEdgeIdx];
                const a = nodes[pe[0]];
                const b = nodes[pe[1]];

                if (a && b) {
                    const px = a.x + (b.x - a.x) * edgeProgress;
                    const py = a.y + (b.y - a.y) * edgeProgress;

                    ctx.beginPath();
                    ctx.arc(px, py, 12, 0, Math.PI * 2);
                    const pointGlow = ctx.createRadialGradient(px, py, 0, px, py, 12);
                    pointGlow.addColorStop(0, 'rgba(255, 255, 200, 0.8)');
                    pointGlow.addColorStop(0.5, 'rgba(255, 215, 0, 0.4)');
                    pointGlow.addColorStop(1, 'rgba(255, 215, 0, 0)');
                    ctx.fillStyle = pointGlow;
                    ctx.fill();

                    ctx.beginPath();
                    ctx.arc(px, py, 4, 0, Math.PI * 2);
                    ctx.fillStyle = '#fff';
                    ctx.fill();
                }
            }
        }
    }

    if (pathFinderMode && pathOrigin && pathNodes.length === 0) {
        const originNode = nodes[pathOrigin];
        if (originNode) {
            const color = SCHOOLS[originNode.philosopher.school].color;

            ctx.beginPath();
            ctx.arc(originNode.x, originNode.y, originNode.radius + 20, 0, Math.PI * 2);
            const glow = ctx.createRadialGradient(originNode.x, originNode.y, originNode.radius, originNode.x, originNode.y, originNode.radius + 20);
            glow.addColorStop(0, 'rgba(100, 180, 255, 0.6)');
            glow.addColorStop(1, 'rgba(100, 180, 255, 0)');
            ctx.fillStyle = glow;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(originNode.x, originNode.y, originNode.radius * 1.3, 0, Math.PI * 2);
            ctx.fillStyle = color;
            ctx.fill();
            ctx.strokeStyle = '#64b4ff';
            ctx.lineWidth = 3;
            ctx.stroke();

            const fontSize = Math.max(11, Math.min(14, 13 / zoom));
            ctx.font = `bold ${fontSize}px Inter, sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            const textWidth = ctx.measureText(originNode.philosopher.name).width;
            ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
            ctx.fillRect(originNode.x - textWidth/2 - 4, originNode.y + originNode.radius * 1.3 + 2, textWidth + 8, fontSize + 6);
            ctx.fillStyle = '#fff';
            ctx.fillText(originNode.philosopher.name, originNode.x, originNode.y + originNode.radius * 1.3 + 5);
        }
    }

    ctx.restore();
}

// =================================================================
// BUCLE DE ANIMACIÓN
// =================================================================
function animate() {
    animationId = requestAnimationFrame(animate);
    if (simulationRunning) simulateForces();

    if (pathEdges.length > 0) {
        pathDashOffset += 0.5;
        if (pathDashOffset > 12) pathDashOffset = 0;

        pathPointProgress += 0.005;
        if (pathPointProgress >= 1) pathPointProgress = 0;
    }

    draw();

    if (searchHighlightId !== null && searchFocusProgress < 1) {
        const n = nodes[searchHighlightId];
        if (n) {
            searchFocusProgress += 0.04;
            if (searchFocusProgress > 1) searchFocusProgress = 1;
            const t = easeOutCubic(searchFocusProgress);
            const targetPanX = -n.x * zoom;
            const targetPanY = -n.y * zoom;
            panX = searchFocusStartX + (targetPanX - searchFocusStartX) * t;
            panY = searchFocusStartY + (targetPanY - searchFocusStartY) * t;
        }
    }
}

// =================================================================
// BÚSQUEDA CON AUTOCOMPLETADO
// =================================================================
function setupSearch() {
    const input    = document.getElementById('searchInput');
    const results  = document.getElementById('searchResults');
    const clearBtn = document.getElementById('searchClear');
    input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        clearBtn.classList.toggle('visible', q.length > 0);
        if (q.length === 0) {
            results.classList.remove('visible');
            searchResultsList = [];
            return;
        }
        performSearch(q);
    });
    input.addEventListener('focus', () => {
        const q = input.value.trim().toLowerCase();
        if (q.length > 0) performSearch(q);
    });
    input.addEventListener('keydown', (e) => {
        if (!results.classList.contains('visible')) return;
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            searchActiveIndex = Math.min(searchActiveIndex + 1, searchResultsList.length - 1);
            updateActiveResult();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            searchActiveIndex = Math.max(searchActiveIndex - 1, 0);
            updateActiveResult();
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (searchActiveIndex >= 0 && searchActiveIndex < searchResultsList.length) {
                selectSearchResult(searchResultsList[searchActiveIndex].id);
            } else if (searchResultsList.length > 0) {
                selectSearchResult(searchResultsList[0].id);
            }
        } else if (e.key === 'Escape') {
            results.classList.remove('visible');
            input.blur();
        }
    });
    clearBtn.addEventListener('click', () => {
        input.value = '';
        clearBtn.classList.remove('visible');
        results.classList.remove('visible');
        searchHighlightId = null;
        searchResultsList = [];
        input.focus();
    });
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-wrapper')) {
            results.classList.remove('visible');
        }
    });
}

function performSearch(query) {
    const results = document.getElementById('searchResults');
    const normalizedQuery = normalizeStr(query);
    const matches = philosophers.map(p => {
        const normalizedName = normalizeStr(p.name);
        const idx = normalizedName.indexOf(normalizedQuery);
        if (idx === -1) return null;
        const score = idx === 0 ? 100 - p.name.length : 50 - idx;
        return { philosopher: p, score, matchIndex: idx };
    }).filter(m => m !== null).sort((a, b) => b.score - a.score).slice(0, 10);
    searchResultsList = matches.map(m => m.philosopher);
    searchActiveIndex = matches.length > 0 ? 0 : -1;
    if (matches.length === 0) {
        results.innerHTML = `<div class="search-no-results">Sin resultados para "${escapeHtml(query)}"</div>`;
        results.classList.add('visible');
        return;
    }
    results.innerHTML = matches.map((m, i) => {
        const p = m.philosopher;
        const color = SCHOOLS[p.school].color;
        const nameHighlighted = highlightMatch(p.name, m.matchIndex, query.length);
        return `<div class="search-result-item${i === searchActiveIndex ? ' active' : ''}" data-id="${p.id}">
            <span class="search-result-dot" style="background:${color}"></span>
            <div class="search-result-info">
                <div class="search-result-name">${nameHighlighted}</div>
                <div class="search-result-meta">${p.dates} · ${SCHOOLS[p.school].label}</div>
            </div>
        </div>`;
    }).join('');
    results.querySelectorAll('.search-result-item').forEach(item => {
        item.addEventListener('click', () => { selectSearchResult(parseInt(item.dataset.id)); });
        item.addEventListener('mouseenter', () => {
            const id = parseInt(item.dataset.id);
            searchActiveIndex = searchResultsList.findIndex(p => p.id === id);
            updateActiveResult();
        });
    });
    results.classList.add('visible');
}

function updateActiveResult() {
    const items = document.querySelectorAll('.search-result-item');
    items.forEach((item, i) => { item.classList.toggle('active', i === searchActiveIndex); });
    if (searchActiveIndex >= 0 && items[searchActiveIndex]) {
        items[searchActiveIndex].scrollIntoView({ block: 'nearest' });
    }
}

function selectSearchResult(id) {
    const node = nodes[id];
    if (!node) return;
    if (node.birthYear > timelineYear) {
        timelineYear = node.birthYear;
        document.getElementById('timelineSlider').value = timelineYear;
        updateTimelineDisplay();
    }
    if (!activeFilters[node.philosopher.school]) {
        activeFilters[node.philosopher.school] = true;
        updateFilterUI();
    }
    selectedNode = node;
    searchHighlightId = id;
    searchFocusProgress = 0;
    searchFocusStartX = panX;
    searchFocusStartY = panY;
    showInfoPanel(node);
    document.getElementById('searchResults').classList.remove('visible');
    document.getElementById('searchInput').value = '';
    document.getElementById('searchClear').classList.remove('visible');
    clearTimeout(window._searchHighlightTimeout);
    window._searchHighlightTimeout = setTimeout(() => {
        if (searchHighlightId === id) searchHighlightId = null;
    }, 4000);
}

// =================================================================
// LÍNEA DE TIEMPO (SLIDER)
// =================================================================
function setupTimeline() {
    const slider   = document.getElementById('timelineSlider');
    slider.addEventListener('input', () => {
        timelineYear = parseInt(slider.value);
        updateTimelineDisplay();
    });
    updateTimelineDisplay();
}

function updateTimelineDisplay() {
    const current = document.getElementById('timelineCurrent');
    current.textContent = formatYear(timelineYear);
    const visibleCount = nodes.filter(n => n && isNodeVisible(n)).length;
    const total = nodes.filter(n => n).length;
    current.title = `${visibleCount} de ${total} filósofos visibles`;
}

// =================================================================
// FILTROS POR ESCUELA (ORDENADOS ALFABÉTICAMENTE)
// =================================================================
function buildFilters() {
    const list = document.getElementById('filterList');
    list.innerHTML = '';
    const sortedSchools = Object.entries(SCHOOLS).sort((a, b) =>
        a[1].label.localeCompare(b[1].label, 'es', { sensitivity: 'base' })
    );
    sortedSchools.forEach(([key, val]) => {
        const item = document.createElement('label');
        item.className = 'filter-item';
        item.dataset.school = key;
        item.innerHTML = `<input type="checkbox" checked><span class="filter-dot" style="background:${val.color}"></span><span>${val.label}</span>`;
        item.addEventListener('click', (e) => {
            e.preventDefault();
            activeFilters[key] = !activeFilters[key];
            updateFilterUI();
        });
        list.appendChild(item);
    });
}

function updateFilterUI() {
    document.querySelectorAll('.filter-item').forEach(item => {
        const school = item.dataset.school;
        const isActive = activeFilters[school];
        item.classList.toggle('unchecked', !isActive);
        item.querySelector('input').checked = isActive;
    });
    allFiltersActive = Object.values(activeFilters).every(v => v);
    document.getElementById('filterAllBtn').textContent = allFiltersActive ? 'Todos' : 'Ninguno';
}

// =================================================================
// PANEL DE INFORMACIÓN
// =================================================================
function showInfoPanel(node) {
    const panel   = document.getElementById('infoPanel');
    const content = document.getElementById('infoPanelContent');
    const p = node.philosopher;
    const color = SCHOOLS[p.school].color;
    const connectedIds = [];
    edges.forEach(e => {
        if (e.source === p.id) connectedIds.push(e.target);
        if (e.target === p.id) connectedIds.push(e.source);
    });
    const criticizedIds   = p.criticized   || [];
    const criticizedByIds = p.criticizedBy || [];

    const relation = masterDiscipleRelations[p.id] || { maestros: [], discípulos: [] };
    const masterIds = relation.maestros;
    const discipleIds = relation.discípulos;

    const connectionsHTML = uniqueList(connectedIds).map(id => {
        const pn = nodes[id];
        if (!pn) return '';
        const c = SCHOOLS[pn.philosopher.school].color;
        return `<div class="connection-item" data-id="${id}"><span class="connection-dot" style="background:${c}"></span><span>${pn.philosopher.name}</span></div>`;
    }).join('');

    const criticizedHTML = criticizedIds.map(id => {
        const pn = nodes[id];
        if (!pn) return '';
        const c = SCHOOLS[pn.philosopher.school].color;
        return `<div class="critic-item" data-id="${id}"><span class="critic-dot" style="background:${c}"></span><span style="color:#e88;">⚔️</span><span>${pn.philosopher.name}</span></div>`;
    }).join('');

    const criticizedByHTML = criticizedByIds.map(id => {
        const pn = nodes[id];
        if (!pn) return '';
        const c = SCHOOLS[pn.philosopher.school].color;
        return `<div class="critic-item" data-id="${id}"><span class="critic-dot" style="background:${c}"></span><span style="color:#e88;">⚔️</span><span>${pn.philosopher.name}</span></div>`;
    }).join('');

    const masterHTML = masterIds.filter(id => nodes[id]).map(id => {
        const pn = nodes[id];
        const c = SCHOOLS[pn.philosopher.school].color;
        return `<div class="master-item" data-id="${id}"><span class="master-dot" style="background:${c}"></span><span>🎓</span><span>${pn.philosopher.name}</span></div>`;
    }).join('');

    const discipleHTML = discipleIds.filter(id => nodes[id]).map(id => {
        const pn = nodes[id];
        const c = SCHOOLS[pn.philosopher.school].color;
        return `<div class="disciple-item" data-id="${id}"><span class="disciple-dot" style="background:${c}"></span><span>👨‍🎓</span><span>${pn.philosopher.name}</span></div>`;
    }).join('');

    let worksHTML = '';
    if (p.works && p.works.length > 0) {
        worksHTML = `<div class="section-title">Obras principales</div><ul class="works-list">` + p.works.map(w => `<li>${w}</li>`).join('') + `</ul>`;
    }
    let quotesHTML = '';
    if (p.quotes && p.quotes.length > 0) {
        quotesHTML = `<div class="section-title">Frases célebres</div>` + p.quotes.map(q => `<div class="quote-block">"${q}"</div>`).join('');
    }

    const radarValues = getRadarValuesForPhilosopher(p);
    let radarHTML = '';
    if (radarValues) {
        radarHTML = `
            <div class="radar-section">
                <div class="section-title">
                    Huella filosófica
                    <span class="info-icon" aria-label="Información sobre las dimensiones">
                        ⓘ
                        <div class="info-tooltip">
                            <div class="info-tooltip-title">Dimensiones del perfil</div>
                            <div class="info-tooltip-item">
                                <span class="info-tooltip-label">Metafísica</span>
                                <span class="info-tooltip-desc">Estudio del ser y la realidad última.</span>
                            </div>
                            <div class="info-tooltip-item">
                                <span class="info-tooltip-label">Ética</span>
                                <span class="info-tooltip-desc">Reflexión sobre la moral y el deber.</span>
                            </div>
                            <div class="info-tooltip-item">
                                <span class="info-tooltip-label">Política</span>
                                <span class="info-tooltip-desc">Filosofía del poder, justicia y convivencia.</span>
                            </div>
                            <div class="info-tooltip-item">
                                <span class="info-tooltip-label">Epistemología</span>
                                <span class="info-tooltip-desc">Teoría del conocimiento y la ciencia.</span>
                            </div>
                            <div class="info-tooltip-item">
                                <span class="info-tooltip-label">Estética</span>
                                <span class="info-tooltip-desc">Filosofía del arte y la belleza.</span>
                            </div>
                        </div>
                    </span>
                </div>
                <div class="radar-wrapper">
                    <canvas id="radarCanvas" width="200" height="200"></canvas>
                </div>
            </div>
        `;
    } else {
        radarHTML = `
            <div class="radar-section">
                <div class="section-title">
                    Huella filosófica
                    <span class="info-icon" aria-label="Información sobre las dimensiones">
                        ⓘ
                        <div class="info-tooltip">
                            <div class="info-tooltip-title">Dimensiones del perfil</div>
                            <div class="info-tooltip-item">
                                <span class="info-tooltip-label">Metafísica</span>
                                <span class="info-tooltip-desc">Estudio del ser y la realidad última.</span>
                            </div>
                            <div class="info-tooltip-item">
                                <span class="info-tooltip-label">Ética</span>
                                <span class="info-tooltip-desc">Reflexión sobre la moral y el deber.</span>
                            </div>
                            <div class="info-tooltip-item">
                                <span class="info-tooltip-label">Política</span>
                                <span class="info-tooltip-desc">Filosofía del poder, justicia y convivencia.</span>
                            </div>
                            <div class="info-tooltip-item">
                                <span class="info-tooltip-label">Epistemología</span>
                                <span class="info-tooltip-desc">Teoría del conocimiento y la ciencia.</span>
                            </div>
                            <div class="info-tooltip-item">
                                <span class="info-tooltip-label">Estética</span>
                                <span class="info-tooltip-desc">Filosofía del arte y la belleza.</span>
                            </div>
                        </div>
                    </span>
                </div>
                <div class="radar-unavailable">Perfil no disponible</div>
            </div>
        `;
    }

    content.innerHTML = `
        <div class="philosopher-name">${p.name}</div>
        <div class="philosopher-dates">${p.dates}</div>
        <div class="school-badge" style="background:${color}22;color:${color};border:1px solid ${color}44">${SCHOOLS[p.school].label}</div>
        <div class="description">${p.desc}</div>
        ${masterHTML ? `<div class="section-title">Discípulo de...</div>${masterHTML}` : ''}
        ${discipleHTML ? `<div class="section-title">Maestro de...</div>${discipleHTML}` : ''}
        ${worksHTML}
        ${quotesHTML}
        ${radarHTML}
        ${criticizedHTML ? `<div class="section-title">Criticó a</div>${criticizedHTML}` : ''}
        ${criticizedByHTML ? `<div class="section-title">Criticado por</div>${criticizedByHTML}` : ''}
        ${connectionsHTML ? `<div class="section-title">Conexiones (${uniqueList(connectedIds).length})</div>${connectionsHTML}` : ''}
    `;

    content.querySelectorAll('.connection-item, .critic-item, .master-item, .disciple-item').forEach(item => {
        item.addEventListener('click', () => {
            const id = parseInt(item.dataset.id);
            selectedNode = nodes[id];
            showInfoPanel(selectedNode);
            panX = -nodes[id].x * zoom;
            panY = -nodes[id].y * zoom;
        });
    });

    panel.classList.add('visible');

    if (radarValues) {
        requestAnimationFrame(() => {
            drawRadar(radarValues, color);
        });
    }
}

function hideInfoPanel() {
    document.getElementById('infoPanel').classList.remove('visible');
}

// =================================================================
// EVENTOS DE INTERFAZ
// =================================================================
function setupEvents() {
    window.addEventListener('resize', resize);
    const toggleBtn   = document.getElementById('toggleFilterBtn');
    const filterPanel = document.getElementById('filterPanel');
    const filterClose = document.getElementById('filterCloseBtn');
    function toggleFilterPanel() {
        filterPanelVisible = !filterPanelVisible;
        filterPanel.classList.toggle('collapsed', !filterPanelVisible);
        toggleBtn.classList.toggle('visible', !filterPanelVisible);
        const label = toggleBtn.querySelector('.toggle-label');
        if (filterPanelVisible) {
            label.textContent = 'Filtros';
            toggleBtn.title   = 'Ocultar filtros';
        } else {
            label.textContent = 'Mostrar filtros';
            toggleBtn.title   = 'Mostrar filtros';
        }
    }
    toggleBtn.addEventListener('click', toggleFilterPanel);
    filterClose.addEventListener('click', toggleFilterPanel);
    filterPanel.classList.remove('collapsed');
    toggleBtn.classList.remove('visible');

    document.getElementById('pathFinderBtn').addEventListener('click', () => {
        if (pathFinderMode) {
            deactivatePathFinder();
        } else {
            activatePathFinder();
        }
    });

    document.getElementById('clearPathBtn').addEventListener('click', () => {
        clearPath();
    });

    canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        const zoomFactor = e.deltaY > 0 ? 0.92 : 1.08;
        const newZoom = Math.max(0.1, Math.min(5, zoom * zoomFactor));
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left - width / 2 - panX;
        const my = e.clientY - rect.top - height / 2 - panY;
        panX -= mx * (newZoom / zoom - 1);
        panY -= my * (newZoom / zoom - 1);
        zoom = newZoom;
        updateZoomIndicator();
    }, { passive: false });

    canvas.addEventListener('mousedown', (e) => {
        if (e.button === 2 || e.button === 0) {
            isDragging = true;
            dragStartX = e.clientX - panX;
            dragStartY = e.clientY - panY;
        }
    });

    canvas.addEventListener('mousemove', (e) => {
        if (isDragging) {
            panX = e.clientX - dragStartX;
            panY = e.clientY - dragStartY;
            return;
        }

        const rect = canvas.getBoundingClientRect();
        const mx = (e.clientX - rect.left - width / 2 - panX) / zoom;
        const my = (e.clientY - rect.top - height / 2 - panY) / zoom;
        let found = null;
        let minDist = Infinity;
        nodes.forEach(n => {
            if (!n || !isNodeVisible(n)) return;
            const dx = n.x - mx;
            const dy = n.y - my;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < n.radius + 5 && dist < minDist) {
                minDist = dist;
                found = n;
            }
        });
        hoveredNode = found;

        if (pathFinderMode) {
            canvas.style.cursor = 'crosshair';
        } else {
            canvas.style.cursor = found ? 'pointer' : (isDragging ? 'grabbing' : 'grab');
        }

        const tooltip = document.getElementById('tooltip');
        if (found && !pathFinderMode) {
            tooltip.querySelector('.tt-name').textContent = found.philosopher.name;
            tooltip.querySelector('.tt-school').textContent = SCHOOLS[found.philosopher.school].label;
            tooltip.style.left = (e.clientX + 16) + 'px';
            tooltip.style.top = (e.clientY - 10) + 'px';
            tooltip.classList.add('visible');
        } else {
            tooltip.classList.remove('visible');
        }
    });

    canvas.addEventListener('mouseup', () => { isDragging = false; });

    canvas.addEventListener('click', (e) => {
        if (pathFinderMode) {
            const rect = canvas.getBoundingClientRect();
            const mx = (e.clientX - rect.left - width / 2 - panX) / zoom;
            const my = (e.clientY - rect.top - height / 2 - panY) / zoom;
            let found = null;
            let minDist = Infinity;
            nodes.forEach(n => {
                if (!n || !isNodeVisible(n)) return;
                const dx = n.x - mx;
                const dy = n.y - my;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < n.radius + 5 && dist < minDist) {
                    minDist = dist;
                    found = n;
                }
            });
            if (found) {
                handlePathFinderClick(found.id);
            }
            return;
        }

        if (hoveredNode) {
            selectedNode = hoveredNode;
            showInfoPanel(selectedNode);
        } else {
            selectedNode = null;
            hideInfoPanel();
        }
    });

    canvas.addEventListener('contextmenu', (e) => { e.preventDefault(); });

    canvas.addEventListener('mouseleave', () => {
        hoveredNode = null;
        document.getElementById('tooltip').classList.remove('visible');
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (pathFinderMode) {
                deactivatePathFinder();
            } else {
                selectedNode = null;
                searchHighlightId = null;
                hideInfoPanel();
            }
        }
    });

    document.getElementById('toggleSimBtn').addEventListener('click', () => {
        simulationRunning = !simulationRunning;
        const btn = document.getElementById('toggleSimBtn');
        btn.textContent = simulationRunning ? '⏸️' : '▶️';
        btn.classList.toggle('active', simulationRunning);
    });

    document.getElementById('resetBtn').addEventListener('click', () => {
        panX = 0; panY = 0; zoom = 1;
        updateZoomIndicator();
        applyInitialPositions();
    });

    document.getElementById('toggleLabelsBtn').addEventListener('click', () => {
        showLabels = !showLabels;
        document.getElementById('toggleLabelsBtn').classList.toggle('active', showLabels);
    });

    document.getElementById('toggleCritiqueBtn').addEventListener('click', () => {
        showCritiques = !showCritiques;
        document.getElementById('toggleCritiqueBtn').classList.toggle('active', showCritiques);
    });

    document.getElementById('filterAllBtn').addEventListener('click', () => {
        allFiltersActive = !allFiltersActive;
        Object.keys(SCHOOLS).forEach(s => activeFilters[s] = allFiltersActive);
        updateFilterUI();
    });

    document.getElementById('closeInfoBtn').addEventListener('click', () => {
        selectedNode = null;
        hideInfoPanel();
    });
}

function updateZoomIndicator() {
    document.getElementById('zoomDisplay').textContent = Math.round(zoom * 100) + '%';
}

// =================================================================
// ARRANQUE
// =================================================================
document.addEventListener('DOMContentLoaded', init);