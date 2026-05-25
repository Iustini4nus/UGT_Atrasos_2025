// =============================================
// Dieta Mensual — Luisa María Gutiérrez Porcel
// =============================================

export interface DayMeals {
  desayuno: string;
  media: string;
  comida: string;
  merienda: string;
  cena: string;
}

export type WeekPlan = DayMeals[];

export const WEEK_NAMES = ['Semana 1', 'Semana 2', 'Semana 3', 'Semana 4'];
export const DAY_NAMES = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
export const DAY_ABBR = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
export const MEAL_NAMES = ['Desayuno', 'Media mañana', 'Comida', 'Merienda', 'Cena'];
export const MEAL_KEYS: (keyof DayMeals)[] = ['desayuno', 'media', 'comida', 'merienda', 'cena'];
export const MEAL_EMOJIS = ['☕', '🍎', '🍽️', '🥜', '🌙'];
export const MEAL_KCAL = ['~280 kcal', '~150 kcal', '~525 kcal', '~150 kcal', '~375 kcal'];

export const DIET_PLAN: WeekPlan[] = [
  // ─── SEMANA 1 ───────────────────────────────────
  [
    {
      desayuno: 'Infusión de té verde sin azúcar + 2 tostadas de pan integral con aceite de oliva virgen extra y tomate natural rallado + 1 kiwi',
      media: '1 yogur natural desnatado sin azúcar + 1 cucharadita de semillas de chía',
      comida: 'Lentejas con verduras (zanahoria, puerro, ajo) + merluza al horno con limón y perejil + ensalada de tomate y pepino con AOVE',
      merienda: 'Un puñado de almendras (15 g) + 1 naranja',
      cena: 'Crema de calabaza y zanahoria (sin nata) + tortilla francesa de 2 huevos con espinacas + pan integral (1 rebanada)',
    },
    {
      desayuno: 'Café solo sin azúcar o con leche desnatada + copos de avena (40 g) con leche desnatada o bebida de avena sin azúcar + fresas frescas',
      media: '1 manzana verde',
      comida: 'Espaguetis integrales con salsa de tomate natural, ajo y albahaca + pechuga de pollo a la plancha con hierbas + ensalada verde con rúcula',
      merienda: '2 nueces + 1 infusión de arándano rojo sin azúcar',
      cena: 'Sopa de verduras + caballa en conserva al natural con ensalada de espinacas, tomate cherry y cebolla morada con AOVE y vinagre',
    },
    {
      desayuno: 'Batido casero: leche desnatada + 1 plátano pequeño + 1 cucharada de copos de avena + 1 cucharadita de cacao puro sin azúcar',
      media: '1 yogur natural + 3–4 nueces',
      comida: 'Garbanzos con espinacas y huevo duro + sardinas a la plancha con limón + ensalada de pimiento rojo y verde asado con AOVE',
      merienda: '1 pera + 1 tostada integral con 30 g de queso fresco desnatado',
      cena: 'Crema de brócoli y puerro + lomo de cerdo magro a la plancha con champiñones + 1 rebanada de pan integral',
    },
    {
      desayuno: 'Té verde + 2 tostadas integrales con aguacate (¼ aguacate) y 1 huevo duro',
      media: '1 naranja + 10 almendras',
      comida: 'Arroz integral con verduras (calabacín, cebolla, pimiento) + salmón al horno con cúrcuma y limón + ensalada verde',
      merienda: '1 yogur natural con frutos rojos frescos (arándanos, frambuesas)',
      cena: 'Pisto manchego (sin exceso de aceite) + 2 huevos revueltos + pan integral (1 rebanada)',
    },
    {
      desayuno: 'Leche desnatada con café + tostadas integrales con queso fresco desnatado y tomate',
      media: '1 manzana + 1 infusión de arándano rojo',
      comida: 'Judías verdes salteadas con ajo y AOVE + atún fresco a la plancha + tomate natural con orégano',
      merienda: 'Batido de arándanos y yogur natural sin azúcar',
      cena: 'Sopa de pollo con fideos integrales y verduras + ensalada de rúcula con remolacha y nueces',
    },
    {
      desayuno: 'Zumo de naranja natural (1 naranja) + avena con leche desnatada y canela + 1 kiwi',
      media: 'Frutos secos mixtos (15 g: nueces, almendras) sin sal',
      comida: 'Paella de verduras con arroz integral + dorada al horno con patata y pimiento (porción moderada) + ensalada',
      merienda: '1 tostada integral con hummus casero + fresas',
      cena: 'Verduras al horno (calabacín, berenjena, pimiento) + queso fresco con tomate + pan integral',
    },
    {
      desayuno: 'Tortitas de avena y plátano (sin azúcar añadido) con arándanos frescos',
      media: '1 yogur con semillas de lino y canela',
      comida: 'Lentejas con arroz integral y sofrito de tomate y cebolla + pollo al ajillo (desgrasado) + ensalada verde',
      merienda: '1 naranja + 2 onzas de chocolate negro >70%',
      cena: 'Crema de verduras + salmón ahumado en ensalada con alcaparras, cebolla morada y tomate',
    },
  ],

  // ─── SEMANA 2 ───────────────────────────────────
  [
    {
      desayuno: 'Té de jengibre y limón + 2 tostadas integrales con tomate y AOVE + 1 naranja',
      media: 'Yogur natural con semillas de chía y arándanos',
      comida: 'Sopa de verduras con cebada perlada + merluza en papillote con verduras + ensalada de espinacas con zanahoria rallada',
      merienda: 'Manzana + 10 almendras',
      cena: 'Endivias con queso fresco + tortilla de champiñones y espinacas (2 huevos) + pan integral',
    },
    {
      desayuno: 'Copos de avena con leche desnatada + fresas y arándanos + café o té sin azúcar',
      media: '1 pera pequeña + 1 infusión de hibisco (antioxidante, rico en antocianinas)',
      comida: 'Alubias blancas estofadas con verduras + pollo al horno con limón y romero + ensalada de tomate y pepino',
      merienda: '2 tostadas integrales con queso fresco y tomate cherry',
      cena: 'Gazpacho casero (sin pan o con poco pan integral) + bacalao desalado con pisto de verduras',
    },
    {
      desayuno: 'Batido verde: espinacas + pepino + manzana verde + jengibre + zumo de limón + agua',
      media: 'Yogur natural + 3 nueces',
      comida: 'Pasta integral con salsa de tomate y atún al natural + ensalada de rúcula con parmesano light rallado y nueces',
      merienda: 'Kiwi + 1 infusión de cola de caballo (diurético natural, útil para edemas)',
      cena: 'Crema de calabacín + pechuga de pavo a la plancha con hierbas + 1 rebanada de pan integral',
    },
    {
      desayuno: 'Pan integral con aguacate y tomate + zumo de naranja natural + café o té',
      media: 'Frutos rojos (fresas, arándanos, frambuesas) con yogur',
      comida: 'Lentejas rojas con cúrcuma y jengibre (receta antiinflamatoria) + bacalao al horno + tomate con AOVE',
      merienda: '1 manzana + 2 onzas de chocolate negro >70%',
      cena: 'Ensalada de quinoa con tomate, pepino, cebolla y perejil + huevo escalfado',
    },
    {
      desayuno: 'Copos de avena con bebida de avena sin azúcar + canela + 1 plátano pequeño',
      media: '1 naranja + 10 nueces',
      comida: 'Arroz integral con gambas y verduras (bajo en sal) + ensalada verde con remolacha',
      merienda: 'Yogur natural con semillas de lino molido y canela',
      cena: 'Sopa de cebolla (baja en sal) + sardinas en conserva al natural con ensalada de lechuga y tomate',
    },
    {
      desayuno: 'Tostadas de pan de centeno con queso fresco y salmón ahumado (30 g) + té verde',
      media: '1 kiwi + 10 almendras',
      comida: 'Cocido ligero de garbanzos con verduras (puerro, zanahoria, apio) — sin embutido + pescadilla al vapor con limón',
      merienda: 'Smoothie: yogur desnatado + frutos rojos + 1 cucharada de semillas de chía',
      cena: 'Revuelto de espárragos verdes y huevo + pan integral + ensalada de tomate y cebolla',
    },
    {
      desayuno: 'Gachas de avena con canela, nueces y fresas frescas + café con leche desnatada',
      media: '1 pera + 1 infusión de arándano rojo',
      comida: 'Paella de pescado y marisco (sin chorizo) con arroz integral o normal en porción moderada + ensalada verde',
      merienda: '2 onzas de chocolate negro + té verde',
      cena: 'Gazpacho + ensalada de atún con judías verdes cocidas, huevo duro y tomate',
    },
  ],

  // ─── SEMANA 3 ───────────────────────────────────
  [
    {
      desayuno: 'Tostadas integrales con AOVE y tomate + zumo de naranja + té verde',
      media: 'Yogur natural con semillas de chía + 1 kiwi',
      comida: 'Sopa de cebada con verduras + pollo al horno con patata y romero (porción moderada) + ensalada de espinacas',
      merienda: 'Frutos rojos + 10 almendras',
      cena: 'Gazpacho + tortilla de espinacas y champiñones + pan integral',
    },
    {
      desayuno: 'Avena con leche desnatada + plátano + fresas + café',
      media: '1 manzana verde + 1 infusión de hibisco',
      comida: 'Garbanzos con bacalao y espinacas + ensalada de tomate y pepino con AOVE',
      merienda: '1 yogur natural con arándanos',
      cena: 'Crema de puerro y patata (porción moderada) + merluza a la plancha con ajo y perejil',
    },
    {
      desayuno: 'Batido: leche desnatada + avena + fresas + canela (sin azúcar)',
      media: '2 nueces + 1 naranja',
      comida: 'Ensalada templada de lentejas con cebolla morada, zanahoria y vinagreta de mostaza + salmón al horno + pan integral',
      merienda: 'Tostada integral con hummus + tomate cherry',
      cena: 'Sopa de verduras + sardinas a la plancha + ensalada verde',
    },
    {
      desayuno: 'Pan integral con queso fresco, tomate y orégano + té verde + 1 naranja',
      media: '1 yogur + semillas de lino molido',
      comida: 'Pasta integral con salsa de tomate, berenjena y atún + ensalada de rúcula',
      merienda: '1 pera + 10 almendras',
      cena: 'Verduras asadas + huevos revueltos con espárragos + pan integral',
    },
    {
      desayuno: 'Avena con leche desnatada, arándanos y 1 cucharada de nueces troceadas',
      media: 'Infusión de arándano rojo + 1 kiwi',
      comida: 'Arroz integral con salteado de verduras y tofu + ensalada verde con remolacha',
      merienda: 'Yogur natural sin azúcar + frutos rojos',
      cena: 'Caldo de verduras + bacalao con pisto + 1 rebanada de pan integral',
    },
    {
      desayuno: 'Tostadas de pan de semillas con aguacate y huevo pochado + café o té',
      media: '1 manzana + 2 onzas de chocolate negro',
      comida: 'Lentejas estofadas con verduras + pollo a la plancha con limón + ensalada',
      merienda: 'Smoothie de arándanos, yogur y avena',
      cena: 'Crema de brócoli + atún fresco a la plancha + ensalada de tomate y cebolla',
    },
    {
      desayuno: 'Tortitas de avena y plátano sin azúcar + arándanos frescos + café con leche desnatada',
      media: 'Yogur con semillas de chía + fresas',
      comida: 'Paella de verduras y marisco con arroz integral + ensalada verde',
      merienda: 'Naranja + 10 nueces',
      cena: 'Gazpacho + sardinillas al natural con ensalada mediterránea (tomate, pepino, aceitunas, AOVE)',
    },
  ],

  // ─── SEMANA 4 ───────────────────────────────────
  [
    {
      desayuno: 'Té de jengibre y cúrcuma + 2 tostadas integrales con AOVE y tomate + 1 naranja',
      media: 'Yogur natural con semillas de lino y arándanos',
      comida: 'Sopa de verduras con garbanzos + merluza al vapor con verduras + ensalada',
      merienda: '1 manzana + 10 almendras',
      cena: 'Pisto de verduras (calabacín, pimiento, tomate, berenjena) + 2 huevos al plato + pan integral',
    },
    {
      desayuno: 'Avena con bebida de avena sin azúcar + fresas y canela + café',
      media: '1 pera + infusión de cola de caballo',
      comida: 'Judías blancas guisadas con verduras + dorada al horno + ensalada de tomate',
      merienda: 'Yogur + frutos rojos + 2 nueces',
      cena: 'Gazpacho + ensalada de caballa en conserva con pimiento asado y cebolla',
    },
    {
      desayuno: 'Batido verde: espinacas, manzana, jengibre, limón + 2 tostadas integrales con queso fresco',
      media: 'Kiwi + 1 infusión de hibisco',
      comida: 'Arroz integral con salteado de espinacas, ajo y gamba pelada + ensalada verde',
      merienda: '10 almendras + 1 naranja',
      cena: 'Crema de calabaza + pechuga de pollo a la plancha + 1 rebanada de pan integral',
    },
    {
      desayuno: 'Pan integral con aguacate, tomate y huevo duro + zumo de naranja + café',
      media: 'Yogur natural + semillas de chía + 1 cucharadita de cacao puro',
      comida: 'Lentejas con espinacas y cúrcuma (antiinflamatorio) + salmón a la plancha con limón + ensalada',
      merienda: '1 pera + 2 onzas de chocolate negro >70%',
      cena: 'Sopa de cebolla + sardinas a la plancha + ensalada de espinacas y zanahoria',
    },
    {
      desayuno: 'Avena con leche desnatada + arándanos + nueces troceadas + café o té',
      media: '1 manzana + infusión de arándano rojo',
      comida: 'Pasta integral con salsa de verduras y atún + ensalada de rúcula y tomate',
      merienda: 'Yogur natural con frutos rojos y semillas de lino',
      cena: 'Verduras al vapor (brócoli, zanahoria, judías verdes) + huevos revueltos + pan integral',
    },
    {
      desayuno: 'Tostadas de centeno con salmón ahumado y queso fresco + té verde + naranja',
      media: 'Smoothie: yogur + plátano pequeño + arándanos (sin azúcar)',
      comida: 'Fideuá de verduras y sepia + ensalada mediterránea + agua con limón',
      merienda: '10 nueces + 2 onzas de chocolate negro',
      cena: 'Ensalada de quinoa con tomate, pepino y perejil + bacalao al pil-pil ligero',
    },
    {
      desayuno: 'Gachas de avena con canela, fresas y 1 cucharada de semillas de chía + café con leche desnatada',
      media: 'Yogur con nueces + infusión de arándano rojo',
      comida: 'Potaje de garbanzos con espinacas y bacalao (plato mediterráneo tradicional) + ensalada',
      merienda: '1 naranja + 2 onzas de chocolate negro',
      cena: 'Crema de verduras + sardinas a la plancha + ensalada de lechuga, tomate y pepino con AOVE',
    },
  ],
];

// ─── ANALÍTICA ──────────────────────────────────────

export type LabStatus = 'good' | 'warning' | 'bad';

export interface LabResult {
  param: string;
  value: string;
  normal: string;
  status: LabStatus;
  label: string;
}

export const LAB_RESULTS: LabResult[] = [
  { param: 'Glucosa', value: '90 mg/dl', normal: '70–106', status: 'good', label: 'Normal' },
  { param: 'HbA1c', value: '4,98%', normal: '4–6%', status: 'good', label: 'Normal' },
  { param: 'Colesterol total', value: '245 mg/dl', normal: '<200', status: 'warning', label: 'Elevado' },
  { param: 'LDL', value: '151 mg/dl', normal: '<175', status: 'warning', label: 'Elevado' },
  { param: 'Triglicéridos', value: '138 mg/dl', normal: '<150', status: 'good', label: 'Normal/límite' },
  { param: 'HDL', value: '66 mg/dl', normal: '>45', status: 'good', label: 'Normal' },
  { param: 'GGT', value: '115 U/L', normal: '0–38', status: 'bad', label: 'Muy elevado' },
  { param: 'FA', value: '176 U/L', normal: '45–129', status: 'bad', label: 'Elevado' },
  { param: 'Vitamina D', value: '26 ng/ml', normal: '>30 (óptimo)', status: 'warning', label: 'Insuficiente' },
  { param: 'Ferritina', value: '105 ng/ml', normal: '10–120', status: 'good', label: 'Normal' },
  { param: 'PCR', value: '0,40 mg/dl', normal: '0–0,5', status: 'good', label: 'Normal' },
  { param: 'F. glomerular', value: '95,27 ml/min', normal: '>60', status: 'good', label: 'Normal' },
];

// ─── ALIMENTOS ──────────────────────────────────────

export interface FoodItem {
  name: string;
  description: string;
  category: string;
  emoji: string;
}

export const FOODS_RECOMMENDED: FoodItem[] = [
  { name: 'Aceite de oliva virgen extra', description: '2–3 cucharadas/día, fuente principal de grasa', category: 'Hígado y lípidos', emoji: '🫒' },
  { name: 'Pescado azul', description: 'Sardinas, caballa, salmón, atún — 3–4 veces/semana', category: 'Hígado y lípidos', emoji: '🐟' },
  { name: 'Nueces y almendras', description: 'Un puñado al día (15 g) — omega-3 y fitosteroles', category: 'Hígado y lípidos', emoji: '🥜' },
  { name: 'Avena y legumbres', description: 'Lentejas, garbanzos, alubias — fibra soluble beta-glucano', category: 'Hígado y lípidos', emoji: '🌾' },
  { name: 'Ajo, cebolla, cúrcuma, jengibre', description: 'Hepatoprotectores y antiinflamatorios naturales', category: 'Hígado y lípidos', emoji: '🧄' },
  { name: 'Espinacas, acelgas, rúcula', description: 'Ricas en nitrato y magnesio — reducen la tensión arterial', category: 'Tensión arterial', emoji: '🥬' },
  { name: 'Plátano, kiwi, naranja', description: 'Fuentes de potasio para el control de la tensión', category: 'Tensión arterial', emoji: '🍌' },
  { name: 'Semillas de lino y chía', description: 'Omega-3 vegetal, fibra soluble', category: 'Tensión arterial', emoji: '🌱' },
  { name: 'Frutos rojos y cítricos', description: 'Fresas, arándanos, tomate, pimiento — antioxidantes y vitamina C', category: 'Antiinflamatorio', emoji: '🍓' },
  { name: 'Cúrcuma + pimienta negra', description: 'Curcumina de alta biodisponibilidad — potente antiinflamatorio articular', category: 'Antiinflamatorio', emoji: '🫚' },
  { name: 'Arándanos rojos', description: 'Zumo sin azúcar — proantocianidinas tipo A para la vejiga', category: 'Prevención ITU', emoji: '🫐' },
  { name: 'Yogur con probióticos', description: 'Lactobacillus reuteri / rhamnosus — prevención de ITU', category: 'Prevención ITU', emoji: '🥛' },
  { name: 'Limón y cítricos', description: 'Vitamina C, acidificante urinario natural', category: 'Prevención ITU', emoji: '🍋' },
  { name: 'Setas al sol, lácteos enriquecidos', description: 'Fuentes dietéticas de vitamina D', category: 'Vitamina D', emoji: '🍄' },
  { name: 'Huevo (yema)', description: 'Vitamina D natural + proteína de alto valor biológico', category: 'Vitamina D', emoji: '🥚' },
  { name: 'Piña fresca', description: 'Bromelina — mejora el retorno venoso y reduce edemas', category: 'Edemas y varices', emoji: '🍍' },
  { name: 'Uvas negras, arándanos, cítricos', description: 'Flavonoides y rutina — fortalecen la pared venosa', category: 'Edemas y varices', emoji: '🍇' },
];

export interface FoodAvoid {
  name: string;
  reason: string;
  emoji: string;
  critical: boolean;
}

export const FOODS_AVOID: FoodAvoid[] = [
  { name: 'Alcohol', reason: 'CONTRAINDICADO — toxicidad hepática directa. Esteatosis hepática activa + antecedente familiar de cirrosis.', emoji: '🍷', critical: true },
  { name: 'Azúcares simples (bollería, dulces)', reason: 'Empeoran el hígado graso, elevan triglicéridos y favorecen el sobrepeso.', emoji: '🍰', critical: false },
  { name: 'Refrescos y zumos industriales', reason: 'Azúcares libres con impacto directo en el hígado graso y los triglicéridos.', emoji: '🥤', critical: false },
  { name: 'Carnes procesadas y embutidos', reason: 'Grasas saturadas que elevan el LDL y favorecen la esteatosis hepática.', emoji: '🌭', critical: false },
  { name: 'Mantequilla, nata, quesos grasos', reason: 'Grasas saturadas — elevan el LDL y empeoran el hígado graso.', emoji: '🧈', critical: false },
  { name: 'Sal y alimentos muy salados', reason: 'Empeoran la hipertensión arterial y los edemas en miembros inferiores.', emoji: '🧂', critical: false },
  { name: 'Conservas, snacks, comida rápida', reason: 'Alto contenido en sodio, aditivos y grasas trans.', emoji: '🍟', critical: false },
  { name: 'Ultraprocesados en general', reason: 'Múltiples efectos negativos sobre todos los parámetros alterados.', emoji: '📦', critical: false },
  { name: 'Frituras repetidas', reason: 'Generan grasas trans y compuestos de oxidación lipídica — daño hepático directo.', emoji: '🍳', critical: false },
];

// ─── SUPLEMENTOS ────────────────────────────────────

export interface Supplement {
  name: string;
  dose: string;
  reason: string;
  emoji: string;
}

export const SUPPLEMENTS: Supplement[] = [
  { name: 'Vitamina D3', dose: '1.000–2.000 UI/día (prescripción médica)', reason: 'Nivel insuficiente: 26 ng/ml (óptimo >30)', emoji: '☀️' },
  { name: 'Omega-3 (EPA+DHA)', dose: '1–2 g/día', reason: 'Dislipemia, artritis reactiva, hígado graso', emoji: '🐟' },
  { name: 'Probióticos (Lactobacillus)', dose: '1 cápsula/día', reason: 'Prevención de ITU de repetición', emoji: '🦠' },
  { name: 'Cardo mariano (silimarina)', dose: '150–300 mg/día — consultar hepatólogo', reason: 'Hepatoprotector en esteatosis hepática', emoji: '🌿' },
  { name: 'Arándano rojo concentrado', dose: '300–500 mg/día (extracto seco)', reason: 'Profilaxis ITU de repetición', emoji: '🫐' },
];

// ─── OBJETIVOS ──────────────────────────────────────

export const OBJECTIVES = [
  { text: 'Reducir el peso un 5–10% → 72–76 kg', icon: '⚖️', priority: 1 },
  { text: 'Mejorar la salud hepática (reducir GGT y FA)', icon: '🫀', priority: 2 },
  { text: 'Reducir LDL y colesterol total (<200 mg/dl)', icon: '🩸', priority: 3 },
  { text: 'Control de la tensión arterial', icon: '💓', priority: 4 },
  { text: 'Reducir la inflamación articular', icon: '🦴', priority: 5 },
  { text: 'Prevención de ITU de repetición', icon: '🧫', priority: 6 },
  { text: 'Mejorar vitamina D (nivel óptimo >30 ng/ml)', icon: '☀️', priority: 7 },
  { text: 'Reducir edemas y mejorar retorno venoso', icon: '🦵', priority: 8 },
];
