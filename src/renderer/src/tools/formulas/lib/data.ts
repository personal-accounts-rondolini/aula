// Hoja de fórmulas y constantes (contenido multilingüe: es la «chuleta» de la herramienta, no texto de la interfaz).
// Constantes: valores CODATA 2018 (los del SI de 2019 son exactos).

export type Subject = 'math' | 'physics' | 'chemistry'
export interface L10n {
  es: string
  en: string
  it: string
}

export interface FormulaEntry {
  id: string
  subject: Subject
  topic: L10n
  name: L10n
  /** La fórmula en LaTeX. Localizada cuando lleva palabras o la notación cambia con el idioma (E_c en español/italiano, KE en inglés). */
  tex: string | L10n
  /** Cuándo se usa. */
  when: L10n
  /** Qué es cada letra (LaTeX en línea con $…$ no; texto plano con símbolos Unicode). */
  vars?: L10n
}

export interface Constant {
  id: string
  symbol: string
  name: L10n
  /** Valor en LaTeX (con \times10^{}). */
  value: string
  unit: string
  exact?: boolean
}

const T = (es: string, en: string, it: string): L10n => ({ es, en, it })

/** La fórmula en el idioma de la interfaz (A4-P1-2: «casos favorables» u «op/hip» no van en la hoja en inglés ni en italiano). */
export function texOf(f: Pick<FormulaEntry, 'tex'>, lang: keyof L10n): string {
  return typeof f.tex === 'string' ? f.tex : f.tex[lang]
}

const ALG = T('Álgebra', 'Algebra', 'Algebra')
const GEO = T('Geometría', 'Geometry', 'Geometria')
const TRIG = T('Trigonometría', 'Trigonometry', 'Trigonometria')
const CALC = T('Cálculo', 'Calculus', 'Analisi')
const PROB = T('Probabilidad y estadística', 'Probability and statistics', 'Probabilità e statistica')
const KIN = T('Cinemática', 'Kinematics', 'Cinematica')
const DYN = T('Dinámica', 'Dynamics', 'Dinamica')
const ENE = T('Trabajo y energía', 'Work and energy', 'Lavoro ed energia')
const OSC = T('Oscilaciones y ondas', 'Oscillations and waves', 'Oscillazioni e onde')
const ELEC = T('Electricidad y magnetismo', 'Electricity and magnetism', 'Elettricità e magnetismo')
const THERMO = T('Termodinámica', 'Thermodynamics', 'Termodinamica')
const MOD = T('Física moderna', 'Modern physics', 'Fisica moderna')
const STO = T('Mol y estequiometría', 'Moles and stoichiometry', 'Moli e stechiometria')
const GAS = T('Gases', 'Gases', 'Gas')
const SOL = T('Disoluciones', 'Solutions', 'Soluzioni')
const TCH = T('Termoquímica y equilibrio', 'Thermochemistry and equilibrium', 'Termochimica ed equilibrio')
const AB = T('Ácidos y bases', 'Acids and bases', 'Acidi e basi')
const ECH = T('Electroquímica y cinética', 'Electrochemistry and kinetics', 'Elettrochimica e cinetica')

export const FORMULAS: FormulaEntry[] = [
  // MARK: Matemáticas
  {
    id: 'quadratic', subject: 'math', topic: ALG,
    name: T('Ecuación de segundo grado', 'Quadratic formula', 'Equazione di secondo grado'),
    tex: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
    when: T('Para resolver ax² + bx + c = 0. El discriminante b² − 4ac dice cuántas soluciones reales hay.', 'To solve ax² + bx + c = 0. The discriminant b² − 4ac tells how many real solutions there are.', 'Per risolvere ax² + bx + c = 0. Il discriminante b² − 4ac indica quante soluzioni reali esistono.')
  },
  {
    id: 'vieta', subject: 'math', topic: ALG,
    name: T('Suma y producto de raíces', 'Sum and product of roots', 'Somma e prodotto delle radici'),
    tex: 'x_1 + x_2 = -\\frac{b}{a} \\qquad x_1 x_2 = \\frac{c}{a}',
    when: T('Para comprobar soluciones o construir una ecuación conociendo sus raíces.', 'To check solutions or build an equation from its roots.', 'Per verificare le soluzioni o scrivere un’equazione conoscendo le sue radici.')
  },
  {
    id: 'binomial', subject: 'math', topic: ALG,
    name: T('Binomio de Newton', 'Binomial theorem', 'Binomio di Newton'),
    tex: '(a+b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^{k}',
    when: T('Para desarrollar potencias de una suma sin multiplicar a mano.', 'To expand powers of a sum without multiplying by hand.', 'Per sviluppare le potenze di una somma senza moltiplicare a mano.')
  },
  {
    id: 'logs', subject: 'math', topic: ALG,
    name: T('Propiedades de los logaritmos', 'Logarithm rules', 'Proprietà dei logaritmi'),
    tex: '\\log_b(xy) = \\log_b x + \\log_b y \\qquad \\log_b x^n = n\\log_b x \\qquad \\log_b x = \\frac{\\ln x}{\\ln b}',
    when: T('Para despejar exponentes y cambiar de base.', 'To solve for exponents and change bases.', 'Per ricavare gli esponenti e cambiare base.')
  },
  {
    id: 'arith', subject: 'math', topic: ALG,
    name: T('Progresión aritmética', 'Arithmetic sequence', 'Progressione aritmetica'),
    tex: 'a_n = a_1 + (n-1)d \\qquad S_n = \\frac{n(a_1 + a_n)}{2}',
    when: T('Cuando cada término se obtiene sumando la misma diferencia d.', 'When each term adds the same difference d.', 'Quando ogni termine si ottiene aggiungendo la stessa ragione d.')
  },
  {
    id: 'geomseq', subject: 'math', topic: ALG,
    name: T('Progresión geométrica', 'Geometric sequence', 'Progressione geometrica'),
    tex: 'a_n = a_1 r^{n-1} \\qquad S_n = a_1\\frac{1 - r^n}{1 - r}',
    when: T('Cuando cada término se multiplica por la misma razón r (interés compuesto, crecimiento).', 'When each term is multiplied by the same ratio r (compound interest, growth).', 'Quando ogni termine viene moltiplicato per la stessa ragione r (interesse composto, crescita).')
  },
  {
    id: 'pythagoras', subject: 'math', topic: GEO,
    name: T('Teorema de Pitágoras', 'Pythagorean theorem', 'Teorema di Pitagora'),
    tex: 'a^2 + b^2 = c^2',
    when: T('En triángulos rectángulos: relaciona los catetos con la hipotenusa.', 'In right triangles: relates the legs to the hypotenuse.', 'Nei triangoli rettangoli: mette in relazione i cateti con l’ipotenusa.')
  },
  {
    id: 'distance', subject: 'math', topic: GEO,
    name: T('Distancia entre dos puntos', 'Distance between two points', 'Distanza tra due punti'),
    tex: 'd = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}',
    when: T('Para medir segmentos en el plano a partir de sus coordenadas.', 'To measure segments in the plane from their coordinates.', 'Per misurare segmenti nel piano a partire dalle loro coordinate.')
  },
  {
    id: 'line', subject: 'math', topic: GEO,
    name: T('Recta: pendiente y punto', 'Line: point-slope form', 'Retta per un punto con pendenza data'),
    tex: 'y - y_1 = m(x - x_1) \\qquad m = \\frac{y_2 - y_1}{x_2 - x_1}',
    when: T('Para escribir la recta que pasa por dos puntos o por un punto con una pendiente.', 'To write the line through two points, or through a point with a given slope.', 'Per scrivere la retta passante per due punti o per un punto con una pendenza data.')
  },
  {
    id: 'circlearea', subject: 'math', topic: GEO,
    name: T('Círculo', 'Circle', 'Cerchio'),
    tex: T('A = \\pi r^2 \\qquad L = 2\\pi r', 'A = \\pi r^2 \\qquad C = 2\\pi r', 'A = \\pi r^2 \\qquad C = 2\\pi r'),
    when: T('Área y longitud de la circunferencia de radio r.', 'Area and circumference for radius r.', 'Area e lunghezza della circonferenza di raggio r.')
  },
  {
    id: 'sphere', subject: 'math', topic: GEO,
    name: T('Esfera', 'Sphere', 'Sfera'),
    tex: 'V = \\tfrac{4}{3}\\pi r^3 \\qquad A = 4\\pi r^2',
    when: T('Volumen y superficie de una esfera.', 'Volume and surface area of a sphere.', 'Volume e superficie di una sfera.')
  },
  {
    id: 'cylcone', subject: 'math', topic: GEO,
    name: T('Cilindro y cono', 'Cylinder and cone', 'Cilindro e cono'),
    tex: T('V_{\\text{cil}} = \\pi r^2 h \\qquad V_{\\text{cono}} = \\tfrac{1}{3}\\pi r^2 h', 'V_{\\text{cyl}} = \\pi r^2 h \\qquad V_{\\text{cone}} = \\tfrac{1}{3}\\pi r^2 h', 'V_{\\text{cil}} = \\pi r^2 h \\qquad V_{\\text{cono}} = \\tfrac{1}{3}\\pi r^2 h'),
    when: T('Volúmenes de cuerpos de revolución; el cono es un tercio del cilindro.', 'Volumes of solids of revolution; a cone is a third of the cylinder.', 'Volumi dei solidi di rotazione; il cono è un terzo del cilindro.')
  },
  {
    id: 'sohcahtoa', subject: 'math', topic: TRIG,
    name: T('Razones trigonométricas', 'Trigonometric ratios', 'Rapporti trigonometrici'),
    tex: T('\\sin\\alpha = \\frac{\\text{op}}{\\text{hip}} \\quad \\cos\\alpha = \\frac{\\text{cont}}{\\text{hip}} \\quad \\tan\\alpha = \\frac{\\text{op}}{\\text{cont}}', '\\sin\\alpha = \\frac{\\text{opp}}{\\text{hyp}} \\quad \\cos\\alpha = \\frac{\\text{adj}}{\\text{hyp}} \\quad \\tan\\alpha = \\frac{\\text{opp}}{\\text{adj}}', '\\sin\\alpha = \\frac{\\text{opp}}{\\text{ip}} \\quad \\cos\\alpha = \\frac{\\text{adiac}}{\\text{ip}} \\quad \\tan\\alpha = \\frac{\\text{opp}}{\\text{adiac}}'),
    when: T('En un triángulo rectángulo, para pasar de ángulos a lados y al revés.', 'In a right triangle, to go from angles to sides and back.', 'In un triangolo rettangolo, per passare dagli angoli ai lati e viceversa.')
  },
  {
    id: 'pythid', subject: 'math', topic: TRIG,
    name: T('Identidad fundamental', 'Pythagorean identity', 'Relazione fondamentale'),
    tex: '\\sin^2\\alpha + \\cos^2\\alpha = 1',
    when: T('Para obtener el seno conociendo el coseno (o al revés) y simplificar.', 'To get the sine from the cosine (or vice versa) and simplify.', 'Per ricavare il seno noto il coseno (o viceversa) e semplificare.')
  },
  {
    id: 'lawsines', subject: 'math', topic: TRIG,
    name: T('Teorema del seno', 'Law of sines', 'Teorema dei seni'),
    tex: '\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R',
    when: T('En cualquier triángulo cuando conoces un lado y su ángulo opuesto.', 'In any triangle when you know a side and its opposite angle.', 'In qualsiasi triangolo quando conosci un lato e il suo angolo opposto.')
  },
  {
    id: 'lawcos', subject: 'math', topic: TRIG,
    name: T('Teorema del coseno', 'Law of cosines', 'Teorema del coseno'),
    tex: 'a^2 = b^2 + c^2 - 2bc\\cos A',
    when: T('Con tres lados, o con dos lados y el ángulo que forman.', 'With three sides, or two sides and the angle between them.', 'Con tre lati, oppure con due lati e l’angolo compreso.')
  },
  {
    id: 'addition', subject: 'math', topic: TRIG,
    name: T('Seno y coseno de una suma', 'Sum formulas', 'Formule di addizione'),
    tex: '\\sin(\\alpha\\pm\\beta) = \\sin\\alpha\\cos\\beta \\pm \\cos\\alpha\\sin\\beta \\\\ \\cos(\\alpha\\pm\\beta) = \\cos\\alpha\\cos\\beta \\mp \\sin\\alpha\\sin\\beta',
    when: T('Para ángulos que son suma de otros conocidos (75° = 45° + 30°).', 'For angles that are sums of known ones (75° = 45° + 30°).', 'Per angoli che sono somma di angoli noti (75° = 45° + 30°).')
  },
  {
    id: 'double', subject: 'math', topic: TRIG,
    name: T('Ángulo doble', 'Double angle', 'Formule di duplicazione'),
    tex: '\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha \\qquad \\cos 2\\alpha = \\cos^2\\alpha - \\sin^2\\alpha',
    when: T('Para simplificar expresiones y resolver ecuaciones trigonométricas.', 'To simplify expressions and solve trigonometric equations.', 'Per semplificare espressioni e risolvere equazioni goniometriche.')
  },
  {
    id: 'powerrule', subject: 'math', topic: CALC,
    name: T('Derivadas básicas', 'Basic derivatives', 'Derivate fondamentali'),
    tex: '(x^n)\' = n x^{n-1} \\quad (e^x)\' = e^x \\quad (\\ln x)\' = \\tfrac{1}{x} \\quad (\\sin x)\' = \\cos x',
    when: T('Las piezas con las que se derivan casi todas las funciones.', 'The building blocks for differentiating almost any function.', 'Gli elementi base con cui si derivano quasi tutte le funzioni.')
  },
  {
    id: 'chain', subject: 'math', topic: CALC,
    name: T('Regla de la cadena', 'Chain rule', 'Derivata della funzione composta'),
    tex: '\\big(f(g(x))\\big)\' = f\'(g(x))\\,g\'(x)',
    when: T('Para derivar funciones compuestas (una dentro de otra).', 'To differentiate composite functions (one inside another).', 'Per derivare funzioni composte (una dentro l’altra).')
  },
  {
    id: 'product', subject: 'math', topic: CALC,
    name: T('Producto y cociente', 'Product and quotient rules', 'Derivata di prodotto e quoziente'),
    tex: '(fg)\' = f\'g + fg\' \\qquad \\left(\\frac{f}{g}\\right)\' = \\frac{f\'g - fg\'}{g^2}',
    when: T('Para derivar productos y cocientes de funciones.', 'To differentiate products and quotients of functions.', 'Per derivare prodotti e quozienti di funzioni.')
  },
  {
    id: 'tangent', subject: 'math', topic: CALC,
    name: T('Recta tangente', 'Tangent line', 'Retta tangente'),
    tex: 'y - f(a) = f\'(a)(x - a)',
    when: T('La recta que toca la curva en x = a con su misma pendiente.', 'The line touching the curve at x = a with the same slope.', 'La retta che tocca la curva in x = a con la stessa pendenza.')
  },
  {
    id: 'ftc', subject: 'math', topic: CALC,
    name: T('Regla de Barrow', 'Fundamental theorem of calculus', 'Teorema fondamentale del calcolo'),
    tex: '\\int_a^b f(x)\\,dx = F(b) - F(a)',
    when: T('Para calcular integrales definidas (áreas) con una primitiva F.', 'To evaluate definite integrals (areas) with an antiderivative F.', 'Per calcolare integrali definiti (aree) tramite una primitiva F.')
  },
  {
    id: 'parts', subject: 'math', topic: CALC,
    name: T('Integración por partes', 'Integration by parts', 'Integrazione per parti'),
    tex: '\\int u\\,dv = uv - \\int v\\,du',
    when: T('Para integrales de productos (x·eˣ, x·sen x, ln x…).', 'For integrals of products (x·eˣ, x·sin x, ln x…).', 'Per integrali di prodotti (x·eˣ, x·sin x, ln x…).')
  },
  {
    id: 'combin', subject: 'math', topic: PROB,
    name: T('Combinaciones y variaciones', 'Combinations and permutations', 'Combinazioni e disposizioni'),
    tex: T('\\binom{n}{k} = \\frac{n!}{k!\\,(n-k)!} \\qquad V_{n,k} = \\frac{n!}{(n-k)!}', '\\binom{n}{k} = \\frac{n!}{k!\\,(n-k)!} \\qquad P(n,k) = \\frac{n!}{(n-k)!}', '\\binom{n}{k} = \\frac{n!}{k!\\,(n-k)!} \\qquad D_{n,k} = \\frac{n!}{(n-k)!}'),
    when: T('Combinaciones si no importa el orden; variaciones si importa.', 'Combinations when order doesn\'t matter; permutations when it does.', 'Combinazioni se l’ordine non conta; disposizioni se l’ordine conta.')
  },
  {
    id: 'laplace', subject: 'math', topic: PROB,
    name: T('Regla de Laplace', 'Classical probability', 'Probabilità classica'),
    tex: T('P(A) = \\frac{\\text{casos favorables}}{\\text{casos posibles}}', 'P(A) = \\frac{\\text{favorable outcomes}}{\\text{possible outcomes}}', 'P(A) = \\frac{\\text{casi favorevoli}}{\\text{casi possibili}}'),
    when: T('Cuando todos los resultados son igual de probables.', 'When all outcomes are equally likely.', 'Quando tutti i risultati sono ugualmente probabili.')
  },
  {
    id: 'union', subject: 'math', topic: PROB,
    name: T('Unión y condicionada', 'Union and conditional', 'Unione e probabilità condizionata'),
    tex: 'P(A\\cup B) = P(A) + P(B) - P(A\\cap B) \\qquad P(A\\mid B) = \\frac{P(A\\cap B)}{P(B)}',
    when: T('Para sucesos que pueden ocurrir a la vez y para probabilidades «sabiendo que».', 'For events that can overlap and for “given that” probabilities.', 'Per eventi che possono sovrapporsi e per probabilità «sapendo che».')
  },
  {
    id: 'bayes', subject: 'math', topic: PROB,
    name: T('Teorema de Bayes', 'Bayes\' theorem', 'Teorema di Bayes'),
    tex: 'P(A\\mid B) = \\frac{P(B\\mid A)\\,P(A)}{P(B)}',
    when: T('Para «darle la vuelta» a una probabilidad condicionada (pruebas médicas, diagnósticos).', 'To “flip” a conditional probability (medical tests, diagnoses).', 'Per invertire una probabilità condizionata (test medici, diagnosi).')
  },
  {
    id: 'binomialdist', subject: 'math', topic: PROB,
    name: T('Distribución binomial', 'Binomial distribution', 'Distribuzione binomiale'),
    tex: 'P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k} \\qquad \\mu = np \\quad \\sigma = \\sqrt{np(1-p)}',
    when: T('Número de éxitos en n intentos independientes con la misma probabilidad p.', 'Number of successes in n independent trials with the same probability p.', 'Numero di successi in n prove indipendenti con la stessa probabilità p.')
  },
  {
    id: 'zscore', subject: 'math', topic: PROB,
    name: T('Tipificación', 'z-score', 'Standardizzazione (punti z)'),
    tex: 'z = \\frac{x - \\mu}{\\sigma}',
    when: T('Para pasar una normal N(μ, σ) a la N(0, 1) y usar la tabla.', 'To turn a normal N(μ, σ) into N(0, 1) and use the table.', 'Per trasformare una normale N(μ, σ) in N(0, 1) e usare la tabella.')
  },
  {
    id: 'stddev', subject: 'math', topic: PROB,
    name: T('Media y desviación típica', 'Mean and standard deviation', 'Media e deviazione standard'),
    tex: '\\bar x = \\frac{\\sum x_i}{n} \\qquad s = \\sqrt{\\frac{\\sum (x_i - \\bar x)^2}{n - 1}}',
    when: T('Centro y dispersión de unos datos (s con n − 1 para una muestra).', 'Center and spread of data (s uses n − 1 for a sample).', 'Centro e dispersione dei dati (s usa n − 1 per un campione).')
  },

  // MARK: Física
  {
    id: 'uniform', subject: 'physics', topic: KIN,
    name: T('Movimiento uniforme', 'Uniform motion', 'Moto rettilineo uniforme'),
    tex: 'x = x_0 + v\\,t',
    when: T('Velocidad constante: sin aceleración.', 'Constant velocity: no acceleration.', 'Velocità costante: nessuna accelerazione.'),
    vars: T('x posición, x₀ posición inicial, v velocidad, t tiempo', 'x position, x₀ initial position, v velocity, t time', 'x posizione, x₀ posizione iniziale, v velocità, t tempo')
  },
  {
    id: 'suvat', subject: 'physics', topic: KIN,
    name: T('Movimiento uniformemente acelerado', 'Constant acceleration', 'Moto uniformemente accelerato'),
    tex: 'v = v_0 + a t \\qquad x = x_0 + v_0 t + \\tfrac12 a t^2 \\qquad v^2 = v_0^2 + 2a\\,\\Delta x',
    when: T('Aceleración constante (caída libre con a = −g). La tercera no necesita el tiempo.', 'Constant acceleration (free fall with a = −g). The third one doesn\'t need time.', 'Accelerazione costante (caduta libera con a = −g). La terza non richiede il tempo.'),
    vars: T('v₀ velocidad inicial, a aceleración, Δx desplazamiento', 'v₀ initial velocity, a acceleration, Δx displacement', 'v₀ velocità iniziale, a accelerazione, Δx spostamento')
  },
  {
    id: 'projectile', subject: 'physics', topic: KIN,
    name: T('Tiro parabólico', 'Projectile motion', 'Moto parabolico'),
    tex: 'R = \\frac{v_0^2 \\sin 2\\theta}{g} \\qquad h_{\\max} = \\frac{v_0^2 \\sin^2\\theta}{2g}',
    when: T('Alcance y altura máxima lanzando desde el suelo y volviendo a él, sin rozamiento.', 'Range and peak height when launched from and landing on the ground, without drag.', 'Gittata e altezza massima con lancio e arrivo al suolo, senza attrito.')
  },
  {
    id: 'circular', subject: 'physics', topic: KIN,
    name: T('Movimiento circular', 'Circular motion', 'Moto circolare'),
    tex: 'v = \\omega r \\qquad a_c = \\frac{v^2}{r} = \\omega^2 r \\qquad T = \\frac{2\\pi}{\\omega}',
    when: T('Giros: relaciona la velocidad lineal, la angular y la aceleración hacia el centro.', 'Rotation: links linear speed, angular speed and acceleration toward the center.', 'Rotazione: lega velocità tangenziale, velocità angolare e accelerazione centripeta.')
  },
  {
    id: 'newton2', subject: 'physics', topic: DYN,
    name: T('Segunda ley de Newton', 'Newton\'s second law', 'Seconda legge di Newton'),
    tex: '\\sum \\vec F = m\\,\\vec a',
    when: T('Siempre que haya fuerzas: la resultante da la aceleración.', 'Whenever forces act: the net force gives the acceleration.', 'Ogni volta che agiscono delle forze: la risultante determina l’accelerazione.')
  },
  {
    id: 'weight', subject: 'physics', topic: DYN,
    name: T('Peso y rozamiento', 'Weight and friction', 'Peso e attrito'),
    tex: T('P = m g \\qquad F_r = \\mu N', 'F_g = m g \\qquad F_f = \\mu N', 'P = m g \\qquad F_a = \\mu N'),
    when: T('Fuerza de la gravedad cerca de la Tierra y rozamiento con la superficie.', 'Gravity near Earth\'s surface and friction with a surface.', 'Forza di gravità vicino alla Terra e attrito con la superficie.'),
    vars: T('μ coeficiente de rozamiento, N fuerza normal', 'μ friction coefficient, N normal force', 'μ coefficiente di attrito, N reazione normale')
  },
  {
    id: 'gravity', subject: 'physics', topic: DYN,
    name: T('Gravitación universal', 'Universal gravitation', 'Gravitazione universale'),
    tex: 'F = G\\,\\frac{m_1 m_2}{r^2}',
    when: T('Atracción entre dos masas cualesquiera (planetas, satélites).', 'Attraction between any two masses (planets, satellites).', 'Attrazione tra due masse qualsiasi (pianeti, satelliti).')
  },
  {
    id: 'hooke', subject: 'physics', topic: DYN,
    name: T('Ley de Hooke', 'Hooke\'s law', 'Legge di Hooke'),
    tex: 'F = -k\\,x',
    when: T('Muelles y gomas mientras no se deformen para siempre.', 'Springs and elastic bands as long as they don\'t deform permanently.', 'Molle ed elastici finché non si deformano in modo permanente.')
  },
  {
    id: 'momentum', subject: 'physics', topic: DYN,
    name: T('Momento lineal e impulso', 'Momentum and impulse', 'Quantità di moto e impulso'),
    tex: '\\vec p = m\\vec v \\qquad \\vec F\\,\\Delta t = \\Delta \\vec p',
    when: T('Choques y explosiones: sin fuerzas externas el momento total se conserva.', 'Collisions and explosions: with no external forces, total momentum is conserved.', 'Urti ed esplosioni: in assenza di forze esterne la quantità di moto totale si conserva.')
  },
  {
    id: 'work', subject: 'physics', topic: ENE,
    name: T('Trabajo y potencia', 'Work and power', 'Lavoro e potenza'),
    tex: 'W = F\\,d\\cos\\theta \\qquad P = \\frac{W}{t}',
    when: T('Energía que transmite una fuerza al desplazar algo, y lo rápido que lo hace.', 'Energy a force transfers by moving something, and how fast it does so.', 'Energia trasferita da una forza durante uno spostamento e rapidità con cui avviene.')
  },
  {
    id: 'energies', subject: 'physics', topic: ENE,
    name: T('Energías cinética y potencial', 'Kinetic and potential energy', 'Energia cinetica e potenziale'),
    tex: T('E_c = \\tfrac12 m v^2 \\qquad E_p = m g h \\qquad E_{p,e} = \\tfrac12 k x^2', '\\text{KE} = \\tfrac12 m v^2 \\qquad \\text{PE} = m g h \\qquad \\text{PE}_{\\text{spring}} = \\tfrac12 k x^2', 'E_c = \\tfrac12 m v^2 \\qquad E_p = m g h \\qquad E_{p,e} = \\tfrac12 k x^2'),
    when: T('Sin rozamiento la suma se conserva: E_c + E_p = constante.', 'Without friction the sum is conserved: KE + PE = constant.', 'Senza attrito la somma si conserva: E_c + E_p = costante.')
  },
  {
    id: 'workenergy', subject: 'physics', topic: ENE,
    name: T('Teorema trabajo-energía', 'Work–energy theorem', 'Teorema dell’energia cinetica'),
    tex: T('W_{\\text{total}} = \\Delta E_c', 'W_{\\text{total}} = \\Delta \\text{KE}', 'W_{\\text{tot}} = \\Delta E_c'),
    when: T('Cuando quieres la velocidad después de que actúen fuerzas, sin pasar por la aceleración.', 'To get the speed after forces act, without going through acceleration.', 'Quando cerchi la velocità dopo l’azione delle forze, senza calcolare l’accelerazione.')
  },
  {
    id: 'shm', subject: 'physics', topic: OSC,
    name: T('Movimiento armónico simple', 'Simple harmonic motion', 'Moto armonico semplice'),
    tex: 'x(t) = A\\cos(\\omega t + \\varphi) \\qquad \\omega = \\sqrt{\\frac{k}{m}}',
    when: T('Oscilaciones de un muelle (y de muchas cosas cerca del equilibrio).', 'Spring oscillations (and many things near equilibrium).', 'Oscillazioni di una molla (e di molti sistemi vicino all’equilibrio).')
  },
  {
    id: 'pendulum', subject: 'physics', topic: OSC,
    name: T('Periodo del péndulo', 'Pendulum period', 'Periodo del pendolo'),
    tex: 'T = 2\\pi\\sqrt{\\frac{L}{g}}',
    when: T('Péndulo simple con ángulos pequeños (menos de unos 15°).', 'Simple pendulum at small angles (under about 15°).', 'Pendolo semplice per piccole oscillazioni (sotto circa 15°).')
  },
  {
    id: 'wave', subject: 'physics', topic: OSC,
    name: T('Ondas', 'Waves', 'Onde'),
    tex: 'v = \\lambda f \\qquad y = A\\sin(kx - \\omega t)',
    when: T('Relaciona velocidad, longitud de onda y frecuencia de cualquier onda.', 'Relates speed, wavelength and frequency of any wave.', 'Lega velocità, lunghezza d’onda e frequenza di qualsiasi onda.')
  },
  {
    id: 'snell', subject: 'physics', topic: OSC,
    name: T('Ley de Snell', 'Snell\'s law', 'Legge di Snell'),
    tex: 'n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2 \\qquad n = \\frac{c}{v}',
    when: T('Refracción de la luz al cambiar de medio.', 'Refraction of light when it changes medium.', 'Rifrazione della luce nel passaggio tra due mezzi.')
  },
  {
    id: 'lens', subject: 'physics', topic: OSC,
    name: T('Lentes delgadas', 'Thin lens equation', 'Equazione delle lenti sottili'),
    tex: '\\frac{1}{f} = \\frac{1}{s\'} - \\frac{1}{s} \\qquad M = \\frac{s\'}{s}',
    when: T('Dónde se forma la imagen y de qué tamaño (criterio de signos DIN).', 'Where the image forms and how big (Cartesian sign convention).', 'Dove si forma l’immagine e quanto è grande (convenzione cartesiana).')
  },
  {
    id: 'coulomb', subject: 'physics', topic: ELEC,
    name: T('Ley de Coulomb', 'Coulomb\'s law', 'Legge di Coulomb'),
    tex: 'F = k\\,\\frac{|q_1 q_2|}{r^2} \\qquad E = k\\,\\frac{|q|}{r^2}',
    when: T('Fuerza entre cargas puntuales y el campo que crean.', 'Force between point charges and the field they create.', 'Forza tra cariche puntiformi e campo elettrico generato.')
  },
  {
    id: 'ohm', subject: 'physics', topic: ELEC,
    name: T('Ley de Ohm y potencia', 'Ohm\'s law and power', 'Legge di Ohm e potenza'),
    tex: 'V = I R \\qquad P = V I = I^2 R',
    when: T('Circuitos con resistencias: tensión, corriente y energía disipada.', 'Resistor circuits: voltage, current and power dissipated.', 'Circuiti con resistori: tensione, corrente e potenza dissipata.')
  },
  {
    id: 'resistors', subject: 'physics', topic: ELEC,
    name: T('Resistencias en serie y paralelo', 'Series and parallel resistors', 'Resistenze in serie e parallelo'),
    tex: 'R_s = R_1 + R_2 + \\dots \\qquad \\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\dots',
    when: T('Para reducir un circuito a una sola resistencia equivalente.', 'To reduce a circuit to a single equivalent resistance.', 'Per ridurre un circuito a un’unica resistenza equivalente.')
  },
  {
    id: 'lorentz', subject: 'physics', topic: ELEC,
    name: T('Fuerza magnética', 'Magnetic force', 'Forza magnetica'),
    tex: '\\vec F = q\\,\\vec v \\times \\vec B \\qquad F = I L B \\sin\\theta',
    when: T('Cargas en movimiento y cables con corriente dentro de un campo magnético.', 'Moving charges and current-carrying wires in a magnetic field.', 'Cariche in moto e fili percorsi da corrente in un campo magnetico.')
  },
  {
    id: 'faraday', subject: 'physics', topic: ELEC,
    name: T('Ley de Faraday', 'Faraday\'s law', 'Legge di Faraday-Neumann-Lenz'),
    tex: '\\varepsilon = -\\frac{d\\Phi_B}{dt} \\qquad \\Phi_B = B A \\cos\\theta',
    when: T('Corriente inducida al cambiar el flujo magnético (generadores, transformadores).', 'Induced current when the magnetic flux changes (generators, transformers).', 'Forza elettromotrice indotta al variare del flusso magnetico (generatori, trasformatori).')
  },
  {
    id: 'heat', subject: 'physics', topic: THERMO,
    name: T('Calor', 'Heat', 'Calore'),
    tex: 'Q = m c\\,\\Delta T \\qquad Q = m L',
    when: T('Calentar sin cambiar de estado (c, calor específico) o cambiar de estado (L, calor latente).', 'Heating without a phase change (c, specific heat) or changing phase (L, latent heat).', 'Riscaldare senza cambio di stato (c, calore specifico) o cambiare stato (L, calore latente).')
  },
  {
    id: 'firstlaw', subject: 'physics', topic: THERMO,
    name: T('Primer principio', 'First law of thermodynamics', 'Primo principio della termodinamica'),
    tex: '\\Delta U = Q - W',
    when: T('Balance de energía de un sistema: el calor que entra menos el trabajo que hace.', 'Energy balance of a system: heat in minus work done by it.', 'Bilancio energetico di un sistema: calore assorbito meno lavoro compiuto.')
  },
  {
    id: 'efficiency', subject: 'physics', topic: THERMO,
    name: T('Rendimiento de Carnot', 'Carnot efficiency', 'Rendimento di Carnot'),
    tex: T('\\eta = 1 - \\frac{T_f}{T_c}', '\\eta = 1 - \\frac{T_C}{T_H}', '\\eta = 1 - \\frac{T_F}{T_C}'),
    when: T('El máximo rendimiento posible de una máquina térmica (temperaturas en K).', 'The best possible efficiency of a heat engine (temperatures in K).', 'Il rendimento massimo possibile per una macchina termica (temperature in K).')
  },
  {
    id: 'photon', subject: 'physics', topic: MOD,
    name: T('Energía del fotón', 'Photon energy', 'Energia del fotone'),
    tex: 'E = h f = \\frac{h c}{\\lambda}',
    when: T('Luz como partículas: efecto fotoeléctrico, espectros.', 'Light as particles: photoelectric effect, spectra.', 'Luce come particelle: effetto fotoelettrico, spettri.')
  },
  {
    id: 'photoelectric', subject: 'physics', topic: MOD,
    name: T('Efecto fotoeléctrico', 'Photoelectric effect', 'Effetto fotoelettrico'),
    tex: T('h f = W_0 + E_{c,\\max}', 'h f = W_0 + \\text{KE}_{\\max}', 'h f = W_0 + E_{c,\\max}'),
    when: T('Electrones arrancados por la luz: solo si hf supera el trabajo de extracción W₀.', 'Electrons ejected by light: only if hf exceeds the work function W₀.', 'Elettroni estratti dalla luce: solo se hf supera il lavoro di estrazione W₀.')
  },
  {
    id: 'debroglie', subject: 'physics', topic: MOD,
    name: T('Longitud de onda de De Broglie', 'De Broglie wavelength', 'Lunghezza d’onda di de Broglie'),
    tex: '\\lambda = \\frac{h}{p} = \\frac{h}{m v}',
    when: T('La onda asociada a una partícula en movimiento.', 'The wave associated with a moving particle.', 'L’onda associata a una particella in movimento.')
  },
  {
    id: 'emc2', subject: 'physics', topic: MOD,
    name: T('Equivalencia masa-energía', 'Mass–energy equivalence', 'Equivalenza massa-energia'),
    tex: 'E = m c^2',
    when: T('Defecto de masa y energía en reacciones nucleares.', 'Mass defect and energy in nuclear reactions.', 'Difetto di massa ed energia nelle reazioni nucleari.')
  },
  {
    id: 'decay', subject: 'physics', topic: MOD,
    name: T('Desintegración radiactiva', 'Radioactive decay', 'Decadimento radioattivo'),
    tex: 'N = N_0\\,e^{-\\lambda t} \\qquad T_{1/2} = \\frac{\\ln 2}{\\lambda}',
    when: T('Cuántos núcleos quedan tras un tiempo; datación por carbono-14.', 'How many nuclei remain after a time; carbon-14 dating.', 'Quanti nuclei restano dopo un certo tempo; datazione al carbonio-14.')
  },

  // MARK: Química
  {
    id: 'moles', subject: 'chemistry', topic: STO,
    name: T('Moles', 'Moles', 'Moli'),
    tex: 'n = \\frac{m}{M} = \\frac{N}{N_A}',
    when: T('Para pasar de gramos o de partículas a moles (el idioma de las ecuaciones químicas).', 'To go from grams or particles to moles (the language of chemical equations).', 'Per passare da grammi o particelle a moli (il linguaggio delle equazioni chimiche).'),
    vars: T('m masa (g), M masa molar (g/mol), N partículas', 'm mass (g), M molar mass (g/mol), N particles', 'm massa (g), M massa molare (g/mol), N particelle')
  },
  {
    id: 'yield', subject: 'chemistry', topic: STO,
    name: T('Rendimiento', 'Percent yield', 'Resa percentuale'),
    tex: T('\\text{rend.} = \\frac{\\text{real}}{\\text{teórico}}\\times 100', '\\text{yield} = \\frac{\\text{actual}}{\\text{theoretical}}\\times 100', '\\text{resa} = \\frac{\\text{reale}}{\\text{teorica}}\\times 100'),
    when: T('Cuánto producto se obtuvo frente al que daba la estequiometría.', 'How much product you got compared with the stoichiometric amount.', 'Quanto prodotto si è ottenuto rispetto a quello previsto dalla stechiometria.')
  },
  {
    id: 'percent', subject: 'chemistry', topic: STO,
    name: T('Composición centesimal', 'Percent composition', 'Composizione percentuale'),
    tex: '\\%\\,X = \\frac{n_X\\,M_X}{M}\\times 100',
    when: T('Qué parte de la masa de un compuesto es de cada elemento.', 'What share of a compound\'s mass belongs to each element.', 'Quale frazione della massa di un composto spetta a ciascun elemento.')
  },
  {
    id: 'idealgas', subject: 'chemistry', topic: GAS,
    name: T('Gases ideales', 'Ideal gas law', 'Equazione di stato dei gas perfetti'),
    tex: 'PV = nRT',
    when: T('Gases a presiones normales. T siempre en kelvin; R según las unidades.', 'Gases at ordinary pressures. T always in kelvin; R depends on the units.', 'Gas a pressioni ordinarie. T sempre in kelvin; R dipende dalle unità.')
  },
  {
    id: 'combined', subject: 'chemistry', topic: GAS,
    name: T('Ley combinada', 'Combined gas law', 'Legge combinata dei gas'),
    tex: '\\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2}',
    when: T('El mismo gas en dos estados (Boyle, Charles y Gay-Lussac son casos particulares).', 'The same gas in two states (Boyle\'s, Charles\'s and Gay-Lussac\'s laws are special cases).', 'Lo stesso gas in due stati (Boyle, Charles e Gay-Lussac sono casi particolari).')
  },
  {
    id: 'dalton', subject: 'chemistry', topic: GAS,
    name: T('Presiones parciales de Dalton', 'Dalton\'s partial pressures', 'Pressioni parziali di Dalton'),
    tex: 'P_T = \\sum P_i \\qquad P_i = x_i P_T',
    when: T('Mezclas de gases: cada uno aporta según su fracción molar.', 'Gas mixtures: each gas contributes by its mole fraction.', 'Miscele di gas: ciascuno contribuisce in base alla propria frazione molare.')
  },
  {
    id: 'molarity', subject: 'chemistry', topic: SOL,
    name: T('Molaridad', 'Molarity', 'Molarità'),
    tex: T('M = \\frac{n_{\\text{soluto}}}{V_{\\text{disolución}}\\,(\\text{L})}', 'M = \\frac{n_{\\text{solute}}}{V_{\\text{solution}}\\,(\\text{L})}', 'M = \\frac{n_{\\text{soluto}}}{V_{\\text{soluzione}}\\,(\\text{L})}'),
    when: T('La concentración más usada en el laboratorio.', 'The most common concentration in the lab.', 'La concentrazione più usata in laboratorio.')
  },
  {
    id: 'dilution', subject: 'chemistry', topic: SOL,
    name: T('Dilución', 'Dilution', 'Diluizione'),
    tex: 'C_1 V_1 = C_2 V_2',
    when: T('Al añadir disolvente: los moles de soluto no cambian.', 'When adding solvent: moles of solute stay the same.', 'Aggiungendo solvente: le moli di soluto non cambiano.')
  },
  {
    id: 'molality', subject: 'chemistry', topic: SOL,
    name: T('Molalidad y fracción molar', 'Molality and mole fraction', 'Molalità e frazione molare'),
    tex: T('m = \\frac{n_{\\text{soluto}}}{\\text{kg disolvente}} \\qquad x_i = \\frac{n_i}{n_T}', 'm = \\frac{n_{\\text{solute}}}{\\text{kg solvent}} \\qquad x_i = \\frac{n_i}{n_T}', 'm = \\frac{n_{\\text{soluto}}}{\\text{kg solvente}} \\qquad x_i = \\frac{n_i}{n_T}'),
    when: T('Concentraciones que no dependen de la temperatura (propiedades coligativas).', 'Concentrations that don\'t depend on temperature (colligative properties).', 'Concentrazioni indipendenti dalla temperatura (proprietà colligative).')
  },
  {
    id: 'colligative', subject: 'chemistry', topic: SOL,
    name: T('Propiedades coligativas', 'Colligative properties', 'Proprietà colligative'),
    tex: T('\\Delta T_e = i K_e m \\qquad \\Delta T_c = i K_c m \\qquad \\pi = i M R T', '\\Delta T_b = i K_b m \\qquad \\Delta T_f = i K_f m \\qquad \\pi = i M R T', '\\Delta T_{eb} = i K_{eb} m \\qquad \\Delta T_{cr} = i K_{cr} m \\qquad \\pi = i M R T'),
    when: T('Cómo un soluto sube el punto de ebullición, baja el de congelación y crea presión osmótica.', 'How a solute raises boiling point, lowers freezing point and creates osmotic pressure.', 'Come un soluto innalza il punto di ebollizione, abbassa quello di congelamento e genera pressione osmotica.')
  },
  {
    id: 'hess', subject: 'chemistry', topic: TCH,
    name: T('Entalpía de reacción (Hess)', 'Reaction enthalpy (Hess)', 'Entalpia di reazione (Hess)'),
    tex: T('\\Delta H^\\circ_r = \\sum n\\,\\Delta H^\\circ_f(\\text{prod.}) - \\sum n\\,\\Delta H^\\circ_f(\\text{reac.})', '\\Delta H^\\circ_r = \\sum n\\,\\Delta H^\\circ_f(\\text{products}) - \\sum n\\,\\Delta H^\\circ_f(\\text{reactants})', '\\Delta H^\\circ_r = \\sum n\\,\\Delta H^\\circ_f(\\text{prod.}) - \\sum n\\,\\Delta H^\\circ_f(\\text{reag.})'),
    when: T('Calor de una reacción a partir de las entalpías de formación tabuladas.', 'Heat of reaction from tabulated formation enthalpies.', 'Calore di una reazione a partire dalle entalpie standard di formazione.')
  },
  {
    id: 'gibbs', subject: 'chemistry', topic: TCH,
    name: T('Energía de Gibbs', 'Gibbs free energy', 'Energia libera di Gibbs'),
    tex: '\\Delta G = \\Delta H - T\\,\\Delta S \\qquad \\Delta G^\\circ = -RT\\ln K',
    when: T('Si ΔG < 0 la reacción es espontánea; relaciona termodinámica y equilibrio.', 'If ΔG < 0 the reaction is spontaneous; links thermodynamics and equilibrium.', 'Se ΔG < 0 la reazione è spontanea; collega termodinamica ed equilibrio.')
  },
  {
    id: 'kc', subject: 'chemistry', topic: TCH,
    name: T('Constante de equilibrio', 'Equilibrium constant', 'Costante di equilibrio'),
    tex: 'aA + bB \\rightleftharpoons cC + dD \\qquad K_c = \\frac{[C]^c[D]^d}{[A]^a[B]^b}',
    when: T('Cuánto avanza una reacción reversible; sólidos y líquidos puros no aparecen.', 'How far a reversible reaction goes; pure solids and liquids are left out.', 'Quanto procede una reazione reversibile; solidi e liquidi puri non compaiono.')
  },
  {
    id: 'kp', subject: 'chemistry', topic: TCH,
    name: T('Kp y Kc', 'Kp and Kc', 'Kp e Kc'),
    tex: 'K_p = K_c\\,(RT)^{\\Delta n}',
    when: T('Para equilibrios entre gases (Δn: moles de gas de productos menos reactivos).', 'For gas equilibria (Δn: moles of gaseous products minus reactants).', 'Per equilibri tra gas (Δn: moli di gas dei prodotti meno quelle dei reagenti).')
  },
  {
    id: 'ph', subject: 'chemistry', topic: AB,
    name: T('pH y pOH', 'pH and pOH', 'pH e pOH'),
    tex: '\\text{pH} = -\\log[\\text{H}_3\\text{O}^+] \\qquad \\text{pH} + \\text{pOH} = 14',
    when: T('Acidez de una disolución acuosa a 25 °C.', 'Acidity of an aqueous solution at 25 °C.', 'Acidità di una soluzione acquosa a 25 °C.')
  },
  {
    id: 'ka', subject: 'chemistry', topic: AB,
    name: T('Ácido débil', 'Weak acid', 'Acido debole'),
    tex: 'K_a = \\frac{[\\text{H}_3\\text{O}^+][\\text{A}^-]}{[\\text{HA}]} \\qquad [\\text{H}_3\\text{O}^+] \\approx \\sqrt{K_a C}',
    when: T('Ácidos que se disocian poco; la aproximación vale si la ionización es menor del 5 %.', 'Acids that barely dissociate; the approximation holds if ionization is under 5 %.', 'Acidi poco dissociati; l’approssimazione vale se la ionizzazione è inferiore al 5%.')
  },
  {
    id: 'kw', subject: 'chemistry', topic: AB,
    name: T('Producto iónico del agua', 'Water ion product', 'Prodotto ionico dell’acqua'),
    tex: 'K_w = [\\text{H}_3\\text{O}^+][\\text{OH}^-] = 1{,}0\\times10^{-14} \\qquad K_a K_b = K_w',
    when: T('Relaciona [H₃O⁺] con [OH⁻] y la fuerza de un ácido con la de su base conjugada.', 'Links [H₃O⁺] with [OH⁻], and an acid\'s strength with its conjugate base\'s.', 'Collega [H₃O⁺] con [OH⁻] e la forza di un acido con quella della sua base coniugata.')
  },
  {
    id: 'henderson', subject: 'chemistry', topic: AB,
    name: T('Disolución reguladora', 'Buffer (Henderson–Hasselbalch)', 'Soluzione tampone (Henderson-Hasselbalch)'),
    tex: '\\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{A}^-]}{[\\text{HA}]}',
    when: T('pH de una mezcla de ácido débil y su base conjugada (tampón).', 'pH of a weak acid mixed with its conjugate base (buffer).', 'pH di una miscela di acido debole e sua base coniugata (tampone).')
  },
  {
    id: 'nernst', subject: 'chemistry', topic: ECH,
    name: T('Ecuación de Nernst', 'Nernst equation', 'Equazione di Nernst'),
    tex: T('E = E^\\circ - \\frac{RT}{nF}\\ln Q \\qquad E^\\circ_{\\text{pila}} = E^\\circ_{\\text{cát}} - E^\\circ_{\\text{án}}', 'E = E^\\circ - \\frac{RT}{nF}\\ln Q \\qquad E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}', 'E = E^\\circ - \\frac{RT}{nF}\\ln Q \\qquad E^\\circ_{\\text{cella}} = E^\\circ_{\\text{cat}} - E^\\circ_{\\text{an}}'),
    when: T('Potencial de una pila fuera de las condiciones estándar.', 'Cell potential away from standard conditions.', 'Potenziale di una pila fuori dalle condizioni standard.')
  },
  {
    id: 'electrolysis', subject: 'chemistry', topic: ECH,
    name: T('Leyes de Faraday (electrólisis)', 'Faraday\'s laws (electrolysis)', 'Leggi di Faraday (elettrolisi)'),
    tex: 'm = \\frac{M\\,I\\,t}{n F}',
    when: T('Masa depositada al pasar una corriente I durante un tiempo t.', 'Mass deposited when a current I flows for a time t.', 'Massa depositata al passaggio di una corrente I per un tempo t.')
  },
  {
    id: 'rate', subject: 'chemistry', topic: ECH,
    name: T('Velocidad de reacción', 'Rate law', 'Legge cinetica'),
    tex: T('v = k[A]^m[B]^n', '\\text{rate} = k[A]^m[B]^n', 'v = k[A]^m[B]^n'),
    when: T('Cómo depende la velocidad de las concentraciones (los órdenes se miden, no salen de la ecuación).', 'How the rate depends on concentrations (orders are measured, not read from the equation).', 'Come dipende la velocità dalle concentrazioni (gli ordini si misurano, non si leggono dall’equazione).')
  },
  {
    id: 'arrhenius', subject: 'chemistry', topic: ECH,
    name: T('Ecuación de Arrhenius', 'Arrhenius equation', 'Equazione di Arrhenius'),
    tex: 'k = A\\,e^{-E_a/RT} \\qquad \\ln\\frac{k_2}{k_1} = \\frac{E_a}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)',
    when: T('Cómo acelera una reacción al subir la temperatura.', 'How a reaction speeds up as temperature rises.', 'Come accelera una reazione all’aumentare della temperatura.')
  }
]

export const CONSTANTS: Constant[] = [
  { id: 'c', symbol: 'c', name: T('Velocidad de la luz en el vacío', 'Speed of light in vacuum', 'Velocità della luce nel vuoto'), value: '2{,}997\\,924\\,58\\times10^{8}', unit: 'm/s', exact: true },
  { id: 'G', symbol: 'G', name: T('Constante de gravitación', 'Gravitational constant', 'Costante di gravitazione universale'), value: '6{,}674\\,30\\times10^{-11}', unit: 'N·m²/kg²' },
  { id: 'g', symbol: 'g', name: T('Gravedad estándar', 'Standard gravity', 'Accelerazione di gravità standard'), value: '9{,}806\\,65', unit: 'm/s²', exact: true },
  { id: 'h', symbol: 'h', name: T('Constante de Planck', 'Planck constant', 'Costante di Planck'), value: '6{,}626\\,070\\,15\\times10^{-34}', unit: 'J·s', exact: true },
  { id: 'e', symbol: 'e', name: T('Carga elemental', 'Elementary charge', 'Carica elementare'), value: '1{,}602\\,176\\,634\\times10^{-19}', unit: 'C', exact: true },
  { id: 'NA', symbol: 'N_A', name: T('Número de Avogadro', 'Avogadro constant', 'Numero di Avogadro'), value: '6{,}022\\,140\\,76\\times10^{23}', unit: 'mol⁻¹', exact: true },
  { id: 'kB', symbol: 'k_B', name: T('Constante de Boltzmann', 'Boltzmann constant', 'Costante di Boltzmann'), value: '1{,}380\\,649\\times10^{-23}', unit: 'J/K', exact: true },
  { id: 'R', symbol: 'R', name: T('Constante de los gases', 'Gas constant', 'Costante universale dei gas'), value: '8{,}314\\,462\\,618', unit: 'J/(mol·K)' },
  { id: 'Ratm', symbol: 'R', name: T('Constante de los gases (L·atm)', 'Gas constant (L·atm)', 'Costante dei gas (L·atm)'), value: '0{,}082\\,057\\,366', unit: 'L·atm/(mol·K)' },
  { id: 'F', symbol: 'F', name: T('Constante de Faraday', 'Faraday constant', 'Costante di Faraday'), value: '96\\,485{,}332\\,12', unit: 'C/mol' },
  { id: 'me', symbol: 'm_e', name: T('Masa del electrón', 'Electron mass', 'Massa dell’elettrone'), value: '9{,}109\\,383\\,70\\times10^{-31}', unit: 'kg' },
  { id: 'mp', symbol: 'm_p', name: T('Masa del protón', 'Proton mass', 'Massa del protone'), value: '1{,}672\\,621\\,92\\times10^{-27}', unit: 'kg' },
  { id: 'u', symbol: 'u', name: T('Unidad de masa atómica', 'Atomic mass unit', 'Unità di massa atomica'), value: '1{,}660\\,539\\,07\\times10^{-27}', unit: 'kg' },
  { id: 'eps0', symbol: '\\varepsilon_0', name: T('Permitividad del vacío', 'Vacuum permittivity', 'Costante dielettrica del vuoto'), value: '8{,}854\\,187\\,81\\times10^{-12}', unit: 'F/m' },
  { id: 'mu0', symbol: '\\mu_0', name: T('Permeabilidad del vacío', 'Vacuum permeability', 'Permeabilità magnetica del vuoto'), value: '1{,}256\\,637\\,06\\times10^{-6}', unit: 'N/A²' },
  { id: 'k', symbol: 'k', name: T('Constante de Coulomb', 'Coulomb constant', 'Costante di Coulomb'), value: '8{,}987\\,551\\,79\\times10^{9}', unit: 'N·m²/C²' },
  { id: 'sigma', symbol: '\\sigma', name: T('Constante de Stefan-Boltzmann', 'Stefan–Boltzmann constant', 'Costante di Stefan-Boltzmann'), value: '5{,}670\\,374\\,419\\times10^{-8}', unit: 'W/(m²·K⁴)', exact: true },
  { id: 'Vm', symbol: 'V_m', name: T('Volumen molar (0 °C, 1 atm)', 'Molar volume (0 °C, 1 atm)', 'Volume molare (0 °C, 1 atm)'), value: '22{,}413\\,969', unit: 'L/mol' },
  { id: 'atm', symbol: '\\text{atm}', name: T('Atmósfera estándar', 'Standard atmosphere', 'Atmosfera standard'), value: '101\\,325', unit: 'Pa', exact: true },
  { id: 'Kw', symbol: 'K_w', name: T('Producto iónico del agua (25 °C)', 'Water ion product (25 °C)', 'Prodotto ionico dell’acqua (25 °C)'), value: '1{,}0\\times10^{-14}', unit: '' },
  { id: 'RH', symbol: 'R_\\infty', name: T('Constante de Rydberg', 'Rydberg constant', 'Costante di Rydberg'), value: '1{,}097\\,373\\,157\\times10^{7}', unit: 'm⁻¹' }
]
