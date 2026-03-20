// ════════════════════════════════════════════════════════
// DEFAULT DATA
// ════════════════════════════════════════════════════════
const DEFAULT_ROUTINES = [
  {
    name: "Día 1 — Empuje", shortName: "Empuje", color: "#e85c38",
    type: "push", day: "Lunes", emoji: "🔴",
    tip: "Empieza siempre con el ejercicio más exigente cuando tienes más energía. Los hombros y tríceps vienen después.",
    exercises: [
      {
        name: "Flexiones de Brazo", sets: 3, reps: "10", duration: null,
        gif: "https://cdn.fitsw.com/assets/img/exerciseGifs/Push-Ups_Chest_Exercise_Demo_How-to.gif",
        restSecs: null, equipment: "Sin equipo",
        tags: [["Compuesto", true], ["Pecho · Tríceps · Hombros", false]],
        muscles: { primary: ["Pectoral mayor", "Tríceps"], secondary: ["Deltoides anterior", "Core"] },
        steps: [
          "Apoyate en la pared o superficie inclinada (silla, mesa). Cuanto más inclinado, más fácil.",
          "Manos separadas al ancho de los hombros, ligeramente hacia afuera.",
          "Baja el pecho controlando el movimiento, sin dejar caer la cadera.",
          "Sube empujando fuerte, exhalando al subir. Cuerpo como tabla rígida."
        ],
        note: "📈 Progresión: Pared → Inclinadas (mesa) → Rodillas → Completas. Cuando hagas 12 reps cómodas, sube a la siguiente."
      },
      {
        name: "Press Militar de Pie", sets: 3, reps: "10", duration: null,
        gif: "https://cdn.fitsw.com/assets/img/exerciseGifs/MilitaryPress.gif",
        restSecs: null, equipment: "Barra",
        tags: [["Compuesto", true], ["Hombros · Tríceps", false]],
        muscles: { primary: ["Deltoides", "Tríceps"], secondary: ["Trapecio", "Core"] },
        steps: [
          "Párate con los pies al ancho de los hombros. Agarra la barra frente a ti a la altura de los hombros, palmas hacia adelante.",
          "Agarre un poco más ancho que los hombros. Codos ligeramente adelante.",
          "Aprieta el abdomen y empuja la barra hacia arriba en línea recta.",
          "Brazos completamente extendidos arriba. Baja controlando hasta los hombros."
        ],
        note: "⚠️ No inclines la espalda hacia atrás para empujar más. Si lo haces, el peso es muy alto."
      },
      {
        name: "Flexiones en Pica", sets: 3, reps: "10", duration: null,
        gif: "https://cdn.fitsw.com/assets/img/exerciseGifs/Dive_Bomber_Push-Up__Exercise_Guide.gif",
        restSecs: null, equipment: "Sin equipo",
        tags: [["Compuesto", true], ["Hombros · Tríceps", false]],
        muscles: { primary: ["Deltoides", "Tríceps"], secondary: ["Pectoral superior"] },
        steps: [
          "Posición de flexión normal, lleva los pies hacia las manos hasta que el cuerpo forme una V invertida.",
          "La cabeza queda mirando hacia atrás, entre los brazos.",
          "Baja la cabeza hacia el piso doblando los codos.",
          "Empuja hacia arriba volviendo a la V. Exhala al subir."
        ],
        note: "📈 Alternativa: hazlo con los pies sobre una silla elevada para más dificultad."
      },
      {
        name: "Fondos en Silla", sets: 3, reps: "10", duration: null,
        gif: "https://cdn.fitsw.com/assets/img/exerciseGifs/Dips_-_Triceps_Version_Triceps_Exercise_Demo_How-to.gif",
        restSecs: null, equipment: "Silla",
        tags: [["Compuesto", true], ["Tríceps · Hombros", false]],
        muscles: { primary: ["Tríceps"], secondary: ["Deltoides anterior", "Pectoral inferior"] },
        steps: [
          "Siéntate en el borde de una silla resistente. Manos al borde, dedos mirando al frente.",
          "Desliza el cuerpo hacia adelante, suspendido con los brazos extendidos.",
          "Baja doblando los codos a 90°. La espalda cerca de la silla.",
          "Sube empujando con los tríceps hasta extender los brazos. Exhala al subir."
        ],
        note: "💡 Fácil: rodillas dobladas 90°. Difícil: piernas extendidas o pies sobre otra silla."
      },
      {
        name: "Elevación Lateral", sets: 3, reps: "10", duration: null,
        gif: "https://cdn.fitsw.com/assets/img/exerciseGifs/Dumbbell_Lateral_Raise_Shoulder_Exercise_Demo_How-to.gif",
        restSecs: null, equipment: "Mancuernas",
        tags: [["Hombros laterales", false]],
        muscles: { primary: ["Deltoides lateral"], secondary: ["Trapecio"] },
        steps: [
          "Parado, mancuernas a los costados con palmas hacia adentro.",
          "Levanta los brazos hacia los costados, levemente doblados en el codo, hasta la altura de los hombros.",
          "Baja lentamente controlando — este momento es igual de importante."
        ],
        note: "⚠️ Si usás impulso de piernas para levantar, el peso es demasiado. Priorizá técnica sobre peso."
      }
    ]
  },
  {
    name: "Día 2 — Jalón", shortName: "Jalón", color: "#38a8e8",
    type: "pull", day: "Miércoles", emoji: "🔵",
    tip: "Piensa en llevar los codos hacia atrás, no en doblar el brazo. El bíceps se cuida solo; el truco está en activar la espalda primero.",
    exercises: [
      {
        name: "Remo con Barra", sets: 3, reps: "10", duration: null,
        gif: "https://cdn.fitsw.com/assets/img/exerciseGifs/Bent_Over_Barbell_Row_Exercise_Demo_How-to.gif",
        restSecs: null, equipment: "Barra",
        tags: [["Compuesto", true], ["Espalda · Bíceps", false]],
        muscles: { primary: ["Dorsal ancho", "Trapecio"], secondary: ["Bíceps", "Romboides"] },
        steps: [
          "Parado, agarra la barra palmas abajo, al ancho de los hombros.",
          "Inclina el torso a 45°, rodillas levemente dobladas, espalda recta.",
          "Lleva la barra hacia el ombligo, llevando los codos hacia atrás y apretando los omóplatos.",
          "Baja controlando. No dejes caer."
        ],
        note: "⚠️ No redondees la espalda baja. Mantén el pecho abierto y la mirada hacia adelante."
      },
      {
        name: "Remo Unilateral en Banco", sets: 3, reps: "10", duration: null,
        gif: "https://cdn.fitsw.com/assets/img/exerciseGifs/Dumbbell_Bent_Over_Row_Exercise_Demo_How-to.gif",
        restSecs: null, equipment: "Mancuerna + banco",
        tags: [["Compuesto", true], ["Espalda · Bíceps", false]],
        muscles: { primary: ["Dorsal ancho", "Bíceps"], secondary: ["Romboides", "Core"] },
        steps: [
          "Apoya rodilla y mano del mismo lado en el banco, cuerpo paralelo al suelo.",
          "Con la mano libre, cuelga la mancuerna. Brazo extendido abajo, palma hacia el cuerpo.",
          "Lleva la mancuerna hacia la cadera, codo hacia arriba y atrás.",
          "Aprieta la espalda al llegar arriba. Baja sin soltar el control."
        ],
        note: "💡 Al subir, pensá en 'meter el codo en el bolsillo trasero'. Eso activa mejor el dorsal."
      },
      {
        name: "Curl de Bíceps con Barra", sets: 3, reps: "10", duration: null,
        gif: "https://cdn.fitsw.com/assets/img/exerciseGifs/Barbell_Bicep_Curl_Straight_Bar_Arms_Bicep_Exercise_Demo_How-to.gif",
        restSecs: null, equipment: "Barra",
        tags: [["Bíceps", false]],
        muscles: { primary: ["Bíceps braquial"], secondary: ["Braquial", "Braquiorradial"] },
        steps: [
          "Parado, agarra la barra con palmas hacia arriba, al ancho de los hombros.",
          "Codos pegados al cuerpo. Sube la barra flexionando los codos hasta los hombros.",
          "Aprieta el bíceps en la parte alta. Baja lentamente en 2-3 segundos.",
          "No balancees el torso. Si lo haces, baja el peso."
        ],
        note: "💡 La fase excéntrica (bajar) es tan importante como subir. Controla el movimiento."
      },
      {
        name: "Curl de Martillo", sets: 3, reps: "10", duration: null,
        gif: "https://cdn.fitsw.com/assets/img/exerciseGifs/Dumbbell_Hammer_Curl_Exercise_Demo_How-to.gif",
        restSecs: null, equipment: "Mancuernas",
        tags: [["Bíceps · Antebrazo", false]],
        muscles: { primary: ["Braquial", "Braquiorradial"], secondary: ["Bíceps"] },
        steps: [
          "Parado, mancuernas a los costados con palmas enfrentadas (grip neutro).",
          "Sube alternando o al mismo tiempo manteniendo las palmas mirándose.",
          "Llega hasta los hombros y baja controlando."
        ],
        note: "📈 El grip neutro trabaja más el braquial (debajo del bíceps), que da volumen al brazo."
      },
      {
        name: "Remo al Mentón", sets: 3, reps: "12", duration: null,
        gif: "https://cdn.fitsw.com/assets/img/exerciseGifs/Barbell_Upright_Row_Shoulder_Exercise_Demo_How-to.gif",
        restSecs: null, equipment: "Barra",
        tags: [["Compuesto", true], ["Hombros · Trapecios", false]],
        muscles: { primary: ["Trapecio", "Deltoides lateral"], secondary: ["Bíceps", "Romboides"] },
        steps: [
          "Parado, agarra la barra con agarre estrecho (manos a 30 cm), palmas hacia abajo.",
          "Lleva la barra verticalmente hasta la altura del mentón, codos hacia afuera y arriba.",
          "Los codos deben quedar más altos que las muñecas en todo momento.",
          "Baja lentamente hasta la posición inicial."
        ],
        note: "⚠️ No uses un agarre muy estrecho. Puede cargar las muñecas. Un ancho mediano es más seguro."
      }
    ]
  },
  {
    name: "Día 3 — Piernas & Core", shortName: "Piernas", color: "#5ce838",
    type: "legs", day: "Viernes", emoji: "🟢",
    tip: "Las piernas son el grupo muscular más grande del cuerpo. Entrenarlas bien impacta en todo tu metabolismo y fuerza general.",
    exercises: [
      {
        name: "Sentadilla con Barra", sets: 3, reps: "10", duration: null,
        gif: "https://cdn.fitsw.com/assets/img/exerciseGifs/Barbell_Squat_Leg_Exercise_Demo_How-to.gif",
        restSecs: null, equipment: "Barra",
        tags: [["Compuesto", true], ["Cuádriceps · Glúteos", false]],
        muscles: { primary: ["Cuádriceps", "Glúteos"], secondary: ["Isquiotibiales", "Core"] },
        steps: [
          "Barra sobre los trapecios (no en el cuello). Pies al ancho de los hombros, puntas levemente hacia afuera.",
          "Inhala, aprieta el core y baja como si te sentaras en una silla atrás.",
          "Baja hasta que los muslos queden paralelos al suelo (o más, si la movilidad lo permite).",
          "Empuja el suelo con los talones para subir. Exhala en la subida."
        ],
        note: "⚠️ Las rodillas deben seguir la dirección de los pies. No dejes que colapsen hacia adentro."
      },
      {
        name: "Peso Muerto Rumano", sets: 3, reps: "10", duration: null,
        gif: "https://cdn.fitsw.com/assets/img/exerciseGifs/Barbell_Romanian_Deadlift_Legs_Hamstrings_Exercise_Demo_How-to.gif",
        restSecs: null, equipment: "Barra",
        tags: [["Compuesto", true], ["Isquiotibiales · Glúteos", false]],
        muscles: { primary: ["Isquiotibiales", "Glúteos"], secondary: ["Erectores", "Core"] },
        steps: [
          "Parado, barra frente a ti, agarre al ancho de los hombros, palmas hacia abajo.",
          "Con las rodillas levemente dobladas (posición fija), inclínate hacia adelante llevando la barra pegada a las piernas.",
          "Baja hasta sentir elongación en los isquiotibiales (generalmente hasta mitad de la tibia).",
          "Sube apretando los glúteos y manteniendo la espalda recta."
        ],
        note: "💡 La diferencia con el peso muerto clásico: las rodillas casi no se doblan. El movimiento viene de la cadera."
      },
      {
        name: "Zancadas con Mancuernas", sets: 3, reps: "10×pierna", duration: null,
        gif: "https://cdn.fitsw.com/assets/img/exerciseGifs/Dumbbell_Lunges_Legs_Exercise_Demo_How-to.gif",
        restSecs: null, equipment: "Mancuernas",
        tags: [["Unilateral", true], ["Cuádriceps · Glúteos", false]],
        muscles: { primary: ["Cuádriceps", "Glúteos"], secondary: ["Isquiotibiales", "Core"] },
        steps: [
          "Parado, mancuernas en cada mano a los costados.",
          "Da un paso grande hacia adelante con una pierna.",
          "Baja la rodilla trasera hacia el suelo (sin tocar). Rodilla delantera no sobrepase los pies.",
          "Empuja el suelo con el pie delantero para volver. Alterna las piernas."
        ],
        note: "📈 Variante: zancadas hacia atrás (retroversión) — más amigable para las rodillas."
      },
      {
        name: "Elevación de Talones", sets: 3, reps: "20", duration: null,
        gif: "https://cdn.fitsw.com/assets/img/exerciseGifs/Rocking_Standing_Calf_Raise_Leg_Calf_Exercise_Demo_How-to.gif",
        restSecs: null, equipment: "Barra / libre",
        tags: [["Pantorrillas", false]],
        muscles: { primary: ["Gastrocnemio", "Sóleo"], secondary: [] },
        steps: [
          "Parado, pies al ancho de los hombros (puedes usar un escalón para mayor rango).",
          "Sube en puntillas de pies tan alto como puedas.",
          "Baja lentamente por debajo del nivel del escalón si puedes.",
          "Haz 20 reps con peso o sin peso."
        ],
        note: "💡 Para mayor dificultad: hazlo unilateral (un pie a la vez) o añade barra/mancuernas."
      },
      {
        name: "Plancha Abdominal", sets: 3, reps: null, duration: 30,
        gif: "https://cdn.fitsw.com/assets/img/exerciseGifs/Forearm_Plank_Exercise_Demo_How-to.gif",
        restSecs: null, equipment: "Sin equipo",
        tags: [["Core · Estabilización", false], ["Cronometrado", true]],
        muscles: { primary: ["Core profundo", "Transverso abdominal"], secondary: ["Glúteos", "Hombros"] },
        steps: [
          "Apoyate en antebrazos y puntas de pies. Codos debajo de los hombros.",
          "El cuerpo en línea recta de cabeza a talones. Sin subir la cadera ni dejarla caer.",
          "Aprieta el abdomen y los glúteos. Respira de forma controlada."
        ],
        note: "📈 Cuando llegues a 45-60 seg cómodo, probá variantes: plancha con brazos extendidos, o levantando un pie/brazo alternados."
      },
      {
        name: "Burpees", sets: 2, reps: "8", duration: null,
        gif: "https://cdn.fitsw.com/assets/img/exerciseGifs/Burpee_Exercise_Demo_How-to.gif",
        restSecs: null, equipment: "Sin equipo",
        tags: [["Cardio funcional", true], ["Cuerpo completo", false]],
        muscles: { primary: ["Cuerpo completo"], secondary: ["Sistema cardio", "Explosividad"] },
        steps: [
          "Parado. Agachate y apoyá las manos en el piso.",
          "Llevá los pies hacia atrás hasta quedar en posición de flexión (salto o paso a paso).",
          "(Opcional) Haz una flexión en esa posición.",
          "Vuelve los pies hacia las manos.",
          "Salta hacia arriba con los brazos extendidos. Eso es 1 rep."
        ],
        note: "📈 Versión simplificada: sin salto al final y sin flexión en tabla. Empieza así y ve agregando complejidad."
      }
    ]
  }
];

const DEFAULT_SETTINGS = { restSecs: 60 };

const EXERCISE_DB = {
  'Pecho': [
    ['Press de Banca con Barra','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Barbell_Bench_Press_Chest_Exercise_Demo_How-to.gif'],
    ['Máquina Pec Deck','Machine','https://cdn.fitsw.com/assets/img/exerciseGifs/Butterfly_Chest_Exercise_Demo_How-to.gif'],
    ['Apertura en Polea','Cable','https://cdn.fitsw.com/assets/img/exerciseGifs/Cable-Chest-Fly.gif'],
    ['Cruce de Poleas','Cable','https://cdn.fitsw.com/assets/img/exerciseGifs/Cable_Crossover_Chest_Exercise_Demo_How-to.gif'],
    ['Fondos para Pecho','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Suspended_TRX_Chest_Dip_Chest_Pec_Exercise_Demo_How-to.gif'],
    ['Apertura con Mancuernas en Declive','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Decline_Dumbbell_Flyes_Chest_Exercise_Demo_How-to.gif'],
    ['Press de Banca con Mancuernas','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Dumbbell_Bench_Press_Chest_Exercise_Demo_How-to.gif'],
    ['Apertura con Mancuernas','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Chest_Dumbbell_Flyes_Exercise_Demo_How-to.gif'],
    ['Press Inclinado con Mancuernas','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Incline_Dumbbell_Press_Chest_Exercise_Demo_How-to.gif'],
    ['Press Inclinado Agarre Neutro','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Hammer-Grip_incline_Dumbbell_Bench_Press_Pecs_Chest_Exercise_Demo_How-to.gif'],
    ['Press Inclinado con Barra','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Incline_Barbell_Bench_Press_Chest_Exercise_Demo_How-to.gif'],
    ['Apertura Inclinada con Mancuernas','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Incline_Dumbbell_Flyes_-_Pecs_Chest_Exercise_Demo_How-to.gif'],
    ['Flexiones Inclinadas en Banco','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Incline_Pushup_Chest_Exercise_Demo_How-to.gif'],
    ['Flexiones de Rodillas','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Kneeling_Push_Ups_Chest_Exercise_Demo_How-to.gif'],
    ['Máquina de Pectorales','Machine','https://cdn.fitsw.com/assets/img/exerciseGifs/Pec_Fly_Machine_Chest_Pec_Exercise_Demo_How-to.gif'],
    ['Flexiones de Brazo','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Push-Ups_Chest_Exercise_Demo_How-to.gif'],
    ['Flexiones Agarre Ancho','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Wide_Grip_Push-Ups_Chest_Exercise_Demo_How-to.gif'],
    ['Flexiones en Pica','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Dive_Bomber_Push-Up__Exercise_Guide.gif'],
    ['Pullover con Mancuerna','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Dumbbell_Pullover_Exercise_Demo_How-to.gif'],
  ],
  'Espalda': [
    ['Remo Renegado Alternado','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Alternating_Renegade_Row_Middle_Back_Exercise_Demo_How-to.gif'],
    ['Dominadas Asistidas','Pull-Up Bar','https://cdn.fitsw.com/assets/img/exerciseGifs/Assisted_Pull-ups_Lats_Back_-_Exercise_Demo.gif'],
    ['Remo con Barra Inclinado','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Bent_Over_Barbell_Row_Exercise_Demo_How-to.gif'],
    ['Remo con Barra Larga a Dos Brazos','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Bent_Over_Two-arm_Long_Bar_Row_Middle_Back_Exercise_Demo_How-to.gif'],
    ['Pullover con Barra Brazos Flexionados','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Bent_Arm_Barbell_Pullover_Back_Lat_Exercise_Demo_How-to.gif'],
    ['Jalón al Pecho Arrodillado','Cable','https://cdn.fitsw.com/assets/img/exerciseGifs/Cable_Kneeling_Lat_Pulldown_Lats_Back_-_Exercise_Demo.gif'],
    ['Jalón de Lat Sentado en Polea','Cable','https://cdn.fitsw.com/assets/img/exerciseGifs/Cable_Seated_Lat_Pushdown_Back_Lat_Exercise_Demo_How-to.gif'],
    ['Jalón de Brazos Extendidos','Cable','https://cdn.fitsw.com/assets/img/exerciseGifs/Rope_Straight_Arm_Pulldown_Back_Lat_Exercise_Demo_How-to.gif'],
    ['Dominadas Supinas','Pull-Up Bar','https://cdn.fitsw.com/assets/img/exerciseGifs/Chin_Ups_-_Biceps_Lats_Outer_Back_Exercise_Demo_How-to.gif'],
    ['Remo con Mancuerna Inclinado','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Dumbbell_Bent_Over_Row_Exercise_Demo_How-to.gif'],
    ['Remo Invertido','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Body_Weight_Supine_Row_on_Hips_Lats_Back_Exercise_Demo_How-to.gif'],
    ['Jalón al Pecho en Máquina','Machine','https://cdn.fitsw.com/assets/img/exerciseGifs/Lat_Pulldown_Machine_Exercise_Demo_How-to.gif'],
    ['Remo en Polea a Un Brazo','Cable','https://cdn.fitsw.com/assets/img/exerciseGifs/One-Arm-Kettlebell-Row-Parallel-Stance.gif'],
    ['Jalón Agarre Ancho Pronado','Cable','https://cdn.fitsw.com/assets/img/exerciseGifs/OverhandWide-gripLatPulldown.gif'],
    ['Dominadas','Pull-Up Bar','https://cdn.fitsw.com/assets/img/exerciseGifs/Pullups_(Standard)_Exercise_Demo_How-to.gif'],
    ['Remo en Polea Sentado','Cable','https://cdn.fitsw.com/assets/img/exerciseGifs/Seated_Cable_Row_Exercise_Demo_How.gif'],
    ['Remo en T','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/T-bar_Row_Lats__Back_Exercise_Demo_How-to.gif'],
    ['Dominadas Agarre Ancho','Pull-Up Bar','https://cdn.fitsw.com/assets/img/exerciseGifs/Wide-grip-Pull-ups.gif'],
  ],
  'Hombros': [
    ['Press Arnold','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Arnold_Press_Shoulders_Delt_Exercise_Demo_How-to.gif'],
    ['Remo al Mentón con Barra','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Barbell_Upright_Row_Shoulder_Exercise_Demo_How-to.gif'],
    ['Face Pull en Polea','Cable','https://cdn.fitsw.com/assets/img/exerciseGifs/Cable_Facepull_Exercise_Demo_How-to.gif'],
    ['Elevación Lateral en Polea','Cable','https://cdn.fitsw.com/assets/img/exerciseGifs/Cable_Lateral_Shoulder_Raise_Bilateral_Shoulder_Exercise_Demo_How-to.gif'],
    ['Press Cubano','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Cuban_Press_Delts_Shoulder_Exercise_Demo_How-to.gif'],
    ['Elevación Posterior Inclinado','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Dumbbell_Bent_Over_Raise_Exercise_Demo_How-to.gif'],
    ['Elevación Frontal con Mancuernas','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Dumbbell_Front_Raises_-_Shoulders_Exercise_Demo.gif'],
    ['Elevación Lateral con Mancuernas','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Dumbbell_Lateral_Raise_Shoulder_Exercise_Demo_How-to.gif'],
    ['Press de Hombros con Mancuernas','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Dumbbell_Shoulder_Press_Exercise_Demo_How-to.gif'],
    ['Press Militar de Pie','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/MilitaryPress.gif'],
    ['Apertura Deltoides Posterior','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Rear_Delt_Fly_Resistance_Band_Shoulders_Delt_Exercise_Demo_How-to.gif'],
    ['Apertura de Bandas Elásticas','Resistance Band','https://cdn.fitsw.com/assets/img/exerciseGifs/Resistance_Band_Pull_Apart_Exercise_Demo_How-to.gif'],
    ['Vuelos Invertidos','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Reverse_Flyes_Shoulder_Exercise_Demo_How-to.gif'],
    ['Vuelos Invertidos en Máquina','Machine','https://cdn.fitsw.com/assets/img/exerciseGifs/Reverse_Flyes_Machine_Shoulder_Exercise_Demo_How-to.gif'],
    ['Press de Hombros con Barra Sentado','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Barbell_Shoulder_Press_Shoulder_Exercise_Demo_How-to.gif'],
    ['Press de Hombros con Mancuernas Sentado','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Seated_Dumbbell_Shoulder_Press_Shoulders_Deltoid_Exercise_Demo_How-to.gif'],
    ['Press de Hombros en Máquina','Machine','https://cdn.fitsw.com/assets/img/exerciseGifs/Shoulder_Press_Machine_Exercise_Demo_How-to.gif'],
    ['Remo al Mentón en Polea','Cable','https://cdn.fitsw.com/assets/img/exerciseGifs/Upright_Row_-_Cable_Shoulder_Exercise_Demo_How-to.gif'],
  ],
  'Bíceps': [
    ['Curl Martillo Alternado','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Dumbbell_Hammer_Curl_Exercise_Demo_How-to.gif'],
    ['Curl de Bíceps con Barra Recta','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Barbell_Bicep_Curl_Straight_Bar_Arms_Bicep_Exercise_Demo_How-to.gif'],
    ['Curl Arrastrando la Barra','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Barbell_Drag_Curl_Exercise_Demo_How-to.gif'],
    ['Curl de Bíceps en Polea Simultáneo','Cable','https://cdn.fitsw.com/assets/img/exerciseGifs/Cable_Bicep_Curl_Individual_Arms_Simultaneously_Exercise_Demo_How-to.gif'],
    ['Curl en Polea a Un Brazo','Cable','https://cdn.fitsw.com/assets/img/exerciseGifs/Cable_One_Arm_Curl_Exercise_Demo_How-to.gif'],
    ['Curl con Barra EZ Agarre Cerrado','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Close-Grip_Ez_Bar_Curl_Exercise_Demo_How-to.gif'],
    ['Curl Martillo Cruzado','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Cross_Body_Hammer_Curl_Arms_Bicep_Exercise_Demo_How-to.gif'],
    ['Curl de Bíceps Alternado','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Dumbbell_Bicep_Curl_Alternating_Exercise_Demo_How-to.gif'],
    ['Curl de Bíceps Simultáneo','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Dumbbell_Bicep_Curl_Simultaneous_Exercise_Demo_How-to.gif'],
    ['Curl de Concentración','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Dumbbell_Concentration_Curl_Exercise_Demo_How-to.gif'],
    ['Curl Inclinado con Mancuernas','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Dumbbell_Incline_Curl_Exercise_Demo_How-to.gif'],
    ['Curl Araña con Mancuernas','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Dumbbell_Spider_Curl_Exercise_Demo_How-to.gif'],
    ['Curl en Polea Alta','Cable','https://cdn.fitsw.com/assets/img/exerciseGifs/High-Cable-Curls.gif'],
    ['Curl de Bíceps en Máquina','Machine','https://cdn.fitsw.com/assets/img/exerciseGifs/Machine_Bicep_Curl_Exercise_Demo_How-to.gif'],
    ['Curl en Banco Scott','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Preacher_Curls_Bicep_Exercise_Demo_How-to.gif'],
    ['Curl de Bíceps Agarre Inverso','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Reverse_Grip_Barbell_Bicep_Curl_Exercise_Demo_How-to.gif'],
    ['Curl Martillo en Polea con Cuerda','Cable','https://cdn.fitsw.com/assets/img/exerciseGifs/Rope_Hammer_Curls_Exercise_Demo_How-to.gif'],
  ],
  'Tríceps': [
    ['Press de Suelo con Barra','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Barbell_Floor_Press_Triceps_Chest_Exercise_Demo_How-to.gif'],
    ['Rompecráneos con Barra','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/EZ-Bar_Skull_Crushers_Triceps_Exercise_Demo_How-to.gif'],
    ['Press de Tríceps con Peso Corporal','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Body_Tricep_Press_Arms_Tricep_Exercise_Demo_How-to.gif'],
    ['Jalón de Tríceps en Polea','Cable','https://cdn.fitsw.com/assets/img/exerciseGifs/Cable_Tricep_Rope_Pushdown_Exercise_Demo_How-to.gif'],
    ['Jalón de Tríceps Agarre Inverso','Cable','https://cdn.fitsw.com/assets/img/exerciseGifs/Reverse_Grip_Triceps_Pushdown_Tricep_Exercise_Demo_How-to.gif'],
    ['Extensión de Tríceps Sobre Cabeza con Cuerda','Cable','https://cdn.fitsw.com/assets/img/exerciseGifs/Cable_Rope_Overhead_Tricep_Extension_Exercise_Demo_How-to.gif'],
    ['Jalón de Tríceps a Un Brazo','Cable','https://cdn.fitsw.com/assets/img/exerciseGifs/Single_Arm_Tricep_Pushdowns_Tricep_Exercise_Demo_How-to.gif'],
    ['Press de Banca Agarre Cerrado','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Close-Grip_Barbell_Bench_Press_Chest_Pecs_Exercise_Demo_How-to.gif'],
    ['Flexiones en Diamante','None','https://cdn.fitsw.com/assets/img/exerciseGifs/How_To_Diamond_Push-Up.gif'],
    ['Fondos en Máquina','Machine','https://cdn.fitsw.com/assets/img/exerciseGifs/Dip_Machine_Arms_Tricep_Exercise_Demo_How-to.gif'],
    ['Patada de Tríceps con Mancuerna','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Dumbbell_Kickback_Tricep_Exercise_Demo_How-to.gif'],
    ['Extensión de Tríceps Acostado','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Dumbbell_Lying_Tricep_Extension_Tricep_Exercise_Demo_How-to.gif'],
    ['Rompecráneos con Barra EZ','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/EZ-Bar_Skull_Crusher_Tricep_Exercise_Demo_How-to.gif'],
    ['Extensión de Tríceps Sobre Cabeza en Polea','Cable','https://cdn.fitsw.com/assets/img/exerciseGifs/Overhead_Cable_Tricep_Extension_Exercise_Demo_How-to.gif'],
    ['Extensión de Tríceps Sobre Cabeza Sentado','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Seated_Tricep_Overhead_Extension_Tricep_Exercise_Demo_How-to.gif'],
    ['Extensión de Tríceps a Un Brazo','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Single_Arm_Overhead_Extension_Dumbbell_Tricep_Exercise_Demo_How-to.gif'],
    ['Fondos de Tríceps en Banco','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Tricep_Bench_Dips_Tricep_Exercise_Demo_How-to.gif'],
    ['Flexiones Agarre Cerrado','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Close_Pushup_Chest_-_Exercise_Demo.gif'],
  ],
  'Cuádriceps': [
    ['Sentadilla Libre','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Air_Squat_Exercise_Demo_How-to.gif'],
    ['Sentadilla en Cajón con Barra','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Barbell-Box-Squat.gif'],
    ['Sentadilla con Barra','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Barbell_Squat_Leg_Exercise_Demo_How-to.gif'],
    ['Sentadilla con Peso Corporal','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Bodyweight_Squat_Leg_Exercise_Demo_How-to.gif'],
    ['Sentadilla Búlgara','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Bulgarian_Split_Squat_Exercise_Demo_How-to.gif'],
    ['Zancadas con Mancuernas','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Dumbbell_Lunges_Legs_Exercise_Demo_How-to.gif'],
    ['Sentadilla Sumo con Mancuerna','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/KettlebellSumoSquat.gif'],
    ['Sentadilla Frontal','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Barbell-Front-Squat.gif'],
    ['Sentadilla Goblet','Kettlebell','https://cdn.fitsw.com/assets/img/exerciseGifs/Goblet_Squat_Exercise_Demo_How-to.gif'],
    ['Hack Squat','Machine','https://cdn.fitsw.com/assets/img/exerciseGifs/Barbell_Hack_Squat_Quads_Leg_Exercise_Demo_How-to.gif'],
    ['Extensión de Cuádriceps en Máquina','Machine','https://cdn.fitsw.com/assets/img/exerciseGifs/Leg_Extension_Machine_Exercise_Demo_How-to.gif'],
    ['Prensa de Piernas','Machine','https://cdn.fitsw.com/assets/img/exerciseGifs/Leg_Press_Legs_Quad_Exercise_Demo_How-to.gif'],
    ['Zancada Inversa','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Assisted_Reverse_Lunge_Exercise_Demo_How-to.gif'],
    ['Subida al Cajón','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Single-Leg-Step-ups.gif'],
    ['Sentadilla en la Pared','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Wall_Sits_Quadriceps_-_Exercise_Demo.gif'],
  ],
  'Isquiotibiales': [
    ['Peso Muerto Rumano con Barra','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Barbell_Romanian_Deadlift_Legs_Hamstrings_Exercise_Demo_How-to.gif'],
    ['Jalón de Cadera en Polea','Cable','https://cdn.fitsw.com/assets/img/exerciseGifs/Cable_Pull-Through_Glute_Hamstrings_Exercise_Demo_How-to.gif'],
    ['Peso Muerto Convencional','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Barbell_Deadlift_Leg_Exercise_Demo_How-to.gif'],
    ['Peso Muerto Rumano con Mancuernas','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Dumbbell_Romanian_Deadlift_Exercise_Demo_How-to.gif'],
    ['Curl Femoral en Suelo','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Floor_Glute-Ham_Raise_Legs_Hamstring_Glute_Exercise_Demo_How-to.gif'],
    ['Buenos Días con Barra','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Barbell-Good-Morning.gif'],
    ['Curl Femoral Tumbado en Máquina','Machine','https://cdn.fitsw.com/assets/img/exerciseGifs/Leg_Curl_Machine_Exercise_Demo_How-to.gif'],
    ['Curl Nórdico de Isquiotibiales','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Nordic_Hamstring_Curl_Exercise_Demo_How-to.gif'],
    ['Curl Femoral Sentado','Machine','https://cdn.fitsw.com/assets/img/exerciseGifs/Seated_Leg_Curl_Hamstring_Exercise_Demo_How-to.gif'],
    ['Peso Muerto Piernas Rígidas','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Barbell_Stiff_Legged_Deadlifts_Hamstrings_-_Exercise_Demo.gif'],
    ['Peso Muerto Sumo','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Sumo-Kettlebell-Deadlift.gif'],
  ],
  'Glúteos': [
    ['Hip Thrust con Barra','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Barbell_Hip_Thrust_Glute_Exercise_Demo_How-to.gif'],
    ['Patada de Glúteos en Polea','Cable','https://cdn.fitsw.com/assets/img/exerciseGifs/Cable_Glute_Kickback_-_Exercise_Demo_How-to.gif'],
    ['Almeja (Abductor)','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Clam_Abductor_Leg_Exercise_Demo_How-to.gif'],
    ['Patadas de Burro','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Donkey_Kicks_Glute_Exercise_Demo_How-to.gif'],
    ['Hip Thrust con Mancuerna','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Dumbbell_Hip_Thrust_Glute_Exercise_Demo_How-to.gif'],
    ['Puente de Glúteos','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Glute_Bridge_Glute_Exercise_Demo_How-to.gif'],
    ['Abducción de Cadera en Polea','Cable','https://cdn.fitsw.com/assets/img/exerciseGifs/Hip_Abduction_Cable_Leg_Exercise_Demo_How-to.gif'],
    ['Hip Thrust de Rodillas','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Kneeling_Hip_Thrust_Glute_Exercise_Demo_How-to.gif'],
    ['Hip Thrust con Banda Elástica','Resistance Band','https://cdn.fitsw.com/assets/img/exerciseGifs/Resistance_Band_Hip_Thrust_Glute_Exercise_Demo_How-to.gif'],
    ['Hip Thrust a Una Pierna','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Single_Leg_Hip_Thrust_Glute_Exercise_Demo_How-to.gif'],
  ],
  'Pantorrillas': [
    ['Elevación de Talones Sentado con Barra','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Barbell_Seated_Calf_Raises_Leg__Calves_Exercise_Demo_How-to.gif'],
    ['Elevación de Talones en Prensa','Machine','https://cdn.fitsw.com/assets/img/exerciseGifs/Calf_Press_On_Leg_Press_Machine_Calves_-_Exercise_Demo.gif'],
    ['Elevación de Talones Sentado con Mancuerna','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Dumbbell_Seated_Calf_Raise_Calves_Leg_Exercise_Demo_How-to.gif'],
    ['Elevación de Talones de Pie','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Rocking_Standing_Calf_Raise_Leg_Calf_Exercise_Demo_How-to.gif'],
    ['Elevación de Talones Sentado en Máquina','Machine','https://cdn.fitsw.com/assets/img/exerciseGifs/Seated_Calf_Raise_Leg_Calf_Exercise_Demo_How-to.gif'],
    ['Elevación de Talones a Una Pierna','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Single_Leg_Calf_Raise.gif'],
  ],
  'Abdominales': [
    ['Rueda Abdominal','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Ab_Wheel_Rollout_Exercise_Demo_How-to.gif'],
    ['Crunch de Bicicleta','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Bicycle_Crunch_Abs_Exercise_Demo_How-to.gif'],
    ['Burpee','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Burpee_Exercise_Demo_How-to.gif'],
    ['Crunch en Polea','Cable','https://cdn.fitsw.com/assets/img/exerciseGifs/Cable_Crunch_Core_Ab_Exercise_Demo_How-to.gif'],
    ['Crunch Abdominal','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Crunch_Core_Ab_Exercise_Demo_How-to.gif'],
    ['Crunch en Declive','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Decline_Crunch_Core_Ab_Exercise_Demo_How-to.gif'],
    ['Plancha de Antebrazo','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Forearm_Plank_Exercise_Demo_How-to.gif'],
    ['Elevación de Rodillas Colgado','Pull-Up Bar','https://cdn.fitsw.com/assets/img/exerciseGifs/Hanging_Knee_Raise_Exercise_Demo_How-to.gif'],
    ['Elevación de Piernas Colgado','Pull-Up Bar','https://cdn.fitsw.com/assets/img/exerciseGifs/Hanging_Leg_Raise_Core_Ab_Exercise_Demo_How-to.gif'],
    ['Elevación de Piernas','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Leg_Raises_Core_Ab_Exercise_Demo_How-to.gif'],
    ['Escaladores','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Mountain_Climbers_Exercise_Demo_How-to.gif'],
    ['Giro Ruso','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Russian_Twist_Core_Ab_Exercise_Demo_How-to.gif'],
    ['Abdominal Completo','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Sit-Up_Core_Abs_Exercise_Demo_How-to.gif'],
    ['Abdominal en V','None','https://cdn.fitsw.com/assets/img/exerciseGifs/V-Up_Core_Ab_Exercise_Demo_How-to.gif'],
  ],
  'Trapecios': [
    ['Encogimiento de Hombros con Barra','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Barbell_Shrug_Shoulder_Exercise_Demo_How-to.gif'],
    ['Remo al Mentón con Barra','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Barbell_Upright_Row_Shoulder_Exercise_Demo_How-to.gif'],
    ['Encogimiento de Hombros con Mancuernas','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Dumbbell_Shrug_Shoulder_Exercise_Demo_How-to.gif'],
    ['Face Pull (Jalón Facial)','Cable','https://cdn.fitsw.com/assets/img/exerciseGifs/Cable_Face_Pull_Shoulder_Exercise_Demo_How-to.gif'],
    ['Press tras Nuca con Barra Sentado','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Seated_Barbell_Behind_Neck_Press_Shoulder_Exercise_Demo_How-to.gif'],
  ],
  'Antebrazos': [
    ['Curl de Muñeca con Barra','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Barbell_Wrist_Curl_Forearms_Exercise_Demo_How-to.gif'],
    ['Curl de Muñeca con Barra tras la Espalda','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Behind_The_Back_Barbell_Wrist_Curl_Forearms_Exercise_Demo_How-to.gif'],
    ['Curl de Muñeca con Mancuerna','Dumbbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Dumbbell_Wrist_Curl_Forearms_Exercise_Demo_How-to.gif'],
    ['Curl Inverso con Barra','Barbell','https://cdn.fitsw.com/assets/img/exerciseGifs/Reverse_Barbell_Curl_Forearms_Exercise_Demo_How-to.gif'],
    ['Rodillo de Muñeca','None','https://cdn.fitsw.com/assets/img/exerciseGifs/Wrist_Roller_Forearms_Exercise_Demo_How-to.gif'],
  ],
};

// ════════════════════════════════════════════════════════
// STORAGE (con fallback en memoria si localStorage está bloqueado)
// ════════════════════════════════════════════════════════
const _mem = {}; // fallback en memoria
function _store(key, val) {
  try { localStorage.setItem(key, val); } catch(e) { _mem[key] = val; }
}
function _load(key, def) {
  try { return localStorage.getItem(key) ?? _mem[key] ?? def; }
  catch(e) { return _mem[key] ?? def; }
}
function _del(key) {
  try { localStorage.removeItem(key); } catch(e) {}
  delete _mem[key];
}

function getData() {
  const raw = _load('fp_data', null);
  if (raw) {
    const d = JSON.parse(raw);
    if (!d.profile) d.profile = { name: '' };
    return d;
  }
  // Try to migrate data from the old login-based storage format
  try {
    const session = _load('fp_session', null);
    if (session) {
      const oldRaw = _load('fp_data_' + session, null);
      if (oldRaw) {
        const old = JSON.parse(oldRaw);
        const users = JSON.parse(_load('fp_users', '[]'));
        const user = users.find(u => u.id === session);
        const migrated = { profile: { name: user?.name || '' }, ...old };
        _store('fp_data', JSON.stringify(migrated));
        return migrated;
      }
    }
  } catch(e) {}
  return {
    profile: { name: '' },
    settings: { ...DEFAULT_SETTINGS },
    routines: JSON.parse(JSON.stringify(DEFAULT_ROUTINES)),
    weightHistory: [],
    workoutHistory: []
  };
}
function saveData(data) {
  _store('fp_data', JSON.stringify(data));
}

// ════════════════════════════════════════════════════════
// APP INIT & NAVIGATION
// ════════════════════════════════════════════════════════
async function init() {
  try {
    const data = getData();
    if (!data.profile?.name) {
      let name = '';
      while (!name) {
        if (typeof Swal !== 'undefined') {
          const result = await Swal.fire({
            title: '¡Bienvenido a FitnessPro!',
            text: '¿Cómo te llamás?',
            input: 'text',
            inputPlaceholder: 'Tu nombre',
            confirmButtonText: 'Empezar',
            allowOutsideClick: false,
            allowEscapeKey: false,
            inputValidator: v => (!v || !v.trim()) ? 'Ingresá tu nombre para continuar' : null
          });
          name = result.value?.trim() || '';
        } else {
          name = (window.prompt('¡Bienvenido a FitnessPro! ¿Cómo te llamás?') || '').trim() || 'Usuario';
        }
      }
      data.profile = { name };
      saveData(data);
    }
    showApp();
  } catch(e) {
    console.error('init error:', e);
    showApp();
  }
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen().catch(() => {});
  }
}

document.addEventListener('fullscreenchange', () => {
  const btn = document.getElementById('fullscreenBtn');
  if (!btn) return;
  btn.innerHTML = document.fullscreenElement
    ? '<i data-lucide="minimize-2" width="16" height="16"></i>'
    : '<i data-lucide="maximize-2" width="16" height="16"></i>';
  btn.title = document.fullscreenElement ? 'Salir de pantalla completa' : 'Pantalla completa';
  lucide.createIcons({ nodes: [btn] });
});

function showApp() {
  try {
    const data = getData();
    const name = data.profile?.name || 'Usuario';
    const initials = name.split(' ').filter(Boolean).map(w => w[0]).join('').toUpperCase().slice(0, 2) || '?';
    document.getElementById('headerAvatar').textContent = initials;
    document.getElementById('headerName').textContent = name.split(' ')[0];
    renderRoutineTab();
    _checkResumeTimer();
    lucide.createIcons();
  } catch(e) {
    console.error('showApp error:', e);
  }
}

function switchMainTab(tab) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('nav-' + tab).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (tab === 'perfil') renderPerfilTab();
  if (tab === 'config') renderConfigTab();
}

// ════════════════════════════════════════════════════════
// ROUTINE TAB
// ════════════════════════════════════════════════════════
let activeDayIdx = 0;

let heroStatPeriod = 'week';

const HERO_PERIODS = [
  { val: 'today', label: 'Hoy' },
  { val: 'week',  label: 'Esta semana' },
  { val: '7d',    label: 'Últimos 7 días' },
  { val: 'month', label: 'Este mes' },
  { val: 'all',   label: 'Todo el tiempo' },
];

function getFilteredHistory(history, period) {
  if (period === 'all') return history;
  const today = new Date(); today.setHours(0,0,0,0);
  let cutoff;
  switch (period) {
    case 'today': cutoff = new Date(today); break;
    case 'week':  cutoff = new Date(today); cutoff.setDate(today.getDate() - ((today.getDay() + 6) % 7)); break;
    case '7d':    cutoff = new Date(today); cutoff.setDate(today.getDate() - 6); break;
    case 'month': cutoff = new Date(today.getFullYear(), today.getMonth(), 1); break;
    default:      return history;
  }
  return history.filter(w => new Date(w.date) >= cutoff);
}

function renderHeroStats() {
  const el = document.getElementById('heroStatsDynamic');
  if (!el) return;
  const data = getData();
  const history = data.workoutHistory || [];
  const filtered = getFilteredHistory(history, heroStatPeriod);

  const count = filtered.length;
  const sets  = filtered.reduce((a, w) => a + (w.sets || 0), 0);
  const kg    = filtered.reduce((total, w) => {
    if (!w.exercises) return total;
    return total + w.exercises.reduce((t, e) => {
      if (!e.weight || e.weight === 'PC' || typeof e.weight !== 'number') return t;
      return t + (e.sets || 0) * (parseFloat(e.reps) || 0) * e.weight;
    }, 0);
  }, 0);
  const kgLabel = kg >= 1000
    ? (kg / 1000).toFixed(1).replace(/\.0$/, '') + ' t'
    : Math.round(kg) + ' kg';

  const muscles = [...new Set(filtered.flatMap(w => {
    if (w.muscles?.length) return w.muscles;
    const r = data.routines.find(r => r.name === w.routineName);
    return r ? [...new Set(r.exercises.flatMap(e => e.muscles?.primary || []))] : [];
  }))];

  const periodOptions = HERO_PERIODS.map(p =>
    `<option value="${p.val}" ${heroStatPeriod === p.val ? 'selected' : ''}>${p.label}</option>`
  ).join('');

  el.innerHTML = `
    <div class="hero-period-row">
      <span class="hero-period-label">Estadísticas</span>
      <select class="hero-period-select" onchange="heroStatPeriod=this.value; renderHeroStats()">${periodOptions}</select>
    </div>
    <div class="hero-stats-row">
      <div class="hero-stat-pill">
        <div class="hero-stat-num">${count}</div>
        <div class="hero-stat-lbl">Entrenamientos</div>
      </div>
      <div class="hero-stat-pill">
        <div class="hero-stat-num">${sets}</div>
        <div class="hero-stat-lbl">Series</div>
      </div>
      ${kg > 0 ? `<div class="hero-stat-pill">
        <div class="hero-stat-num">${kgLabel}</div>
        <div class="hero-stat-lbl">Peso levantado</div>
      </div>` : ''}
    </div>
    ${muscles.length ? `
      <div style="font-size:10px;color:var(--muted);text-transform:uppercase;letter-spacing:.5px;margin-bottom:6px">Zonas trabajadas</div>
      <div class="hero-muscles">
        ${muscles.map(m => `<span class="hero-muscle-tag">${m}</span>`).join('')}
      </div>` : ''}`;
}

function renderHeroSummary(data) {
  const history = data.workoutHistory || [];
  const name = data.profile?.name?.split(' ')[0] || '';
  const h = new Date().getHours();
  const greeting = h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches';
  const wrap = document.getElementById('heroSummary');

  if (!history.length) {
    wrap.innerHTML = `
      <div class="hero-summary-card">
        <div class="hero-greeting">${greeting}${name ? ', ' + name : ''} 👋</div>
        <div class="hero-empty">
          <div style="font-size:36px;margin-bottom:8px">🏋️</div>
          <div style="font-weight:700;font-size:14px;margin-bottom:4px">¡Empieza tu primer entrenamiento!</div>
          <div style="font-size:12px">Elige un día y presiona ▶ Iniciar</div>
        </div>
      </div>`;
    return;
  }

  // Streak
  const today = new Date(); today.setHours(0,0,0,0);
  const uniqueDates = [...new Set(history.map(w => w.date.slice(0,10)))].sort().reverse();
  let streak = 0;
  const checkDate = new Date(today);
  for (const d of uniqueDates) {
    const ds = checkDate.toISOString().slice(0,10);
    if (d === ds) { streak++; checkDate.setDate(checkDate.getDate() - 1); }
    else if (d < ds) break;
  }

  // Último entreno
  const last = history[0];
  const lastDay = new Date(last.date); lastDay.setHours(0,0,0,0);
  const diffDays = Math.round((today - lastDay) / 86400000);
  const lastWhen = diffDays === 0 ? 'Hoy' : diffDays === 1 ? 'Ayer' : `Hace ${diffDays} días`;

  wrap.innerHTML = `
    <div class="hero-summary-card">
      <div class="hero-greeting">${greeting}${name ? ', ' + name : ''} 👋</div>
      ${streak > 1 ? `<div class="hero-streak">🔥 ${streak} días de racha</div>` : ''}
      <div id="heroStatsDynamic"></div>
      <div class="hero-last">
        <span class="hero-last-when">${lastWhen}</span>
        <span>·</span>
        <span>${last.routineEmoji || ''} ${last.routineName}</span>
        <span>·</span>
        <span>${last.duration || 0}min</span>
      </div>
    </div>`;

  renderHeroStats();
}

function getWeekDoneSet(data) {
  const history = data.workoutHistory || [];
  const now = new Date();
  const diff = now.getDay() === 0 ? -6 : 1 - now.getDay();
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() + diff);
  weekStart.setHours(0, 0, 0, 0);
  const done = new Set();
  for (const w of history) {
    if (new Date(w.date) >= weekStart) done.add(w.routineName);
  }
  return done;
}

function renderRoutineTab() {
  const data = getData();
  const routines = data.routines;

  // Auto-select next pending routine this week
  const doneSet = getWeekDoneSet(data);
  const nextIdx = routines.findIndex(r => !doneSet.has(r.name));
  if (nextIdx !== -1) activeDayIdx = nextIdx;

  renderHeroSummary(data);

  // Render day tabs
  const tabsEl = document.getElementById('dayTabs');
  tabsEl.innerHTML = routines.map((r, i) => {
    const done = doneSet.has(r.name);
    const isActive = i === activeDayIdx;
    return `
    <button class="tab ${isActive ? 'active' : ''} ${done ? 'done' : ''}" data-day="${i}" onclick="switchDay(${i})"
      style="${isActive ? 'border-color:' + r.color + ';color:' + r.color : ''}">
      <span class="tab-emoji">${r.emoji}</span>
      <span>${r.shortName}</span>
      <span class="tab-day">${r.day}</span>
      ${done ? '<span class="tab-done-badge">✔ completado</span>' : ''}
    </button>`;
  }).join('');

  // Render day sections
  const contentEl = document.getElementById('dayContent');
  contentEl.innerHTML = routines.map((r, i) => `
    <div class="day-section ${r.type} ${i === activeDayIdx ? 'active' : ''}" id="day-${i}">
      <div class="day-header ${r.type}">
        <div class="day-icon">${r.emoji}</div>
        <div class="day-info">
          <h2>${r.name}</h2>
          <p>${r.day}</p>
        </div>
        <div class="day-meta">
          <div class="meta-num">${r.exercises.length}</div>
          <div class="meta-label">ejercicios</div>
        </div>
        <button class="start-btn" onclick="startTimer(${i})"><i data-lucide="play" width="14" height="14"></i> Iniciar</button>
      </div>

      <div class="exercises ${r.type}">${r.exercises.map((ex, j) => renderExCard(ex, i, j)).join('')}</div>
      ${renderSummaryTable(r)}
    </div>`).join('');
  lucide.createIcons();
}

function renderExCard(ex, dayIdx, exIdx) {
  const repLabel = ex.duration ? `${ex.duration} seg` : `${ex.reps}`;
  const setsLabel = `${ex.sets} × ${repLabel}`;
  const tagsHtml = (ex.tags || []).map(([t, hi]) => `<span class="tag ${hi ? 'highlight' : ''}">${t}</span>`).join('');
  const primaryMuscles = (ex.muscles?.primary || []).map(m => `<span class="muscle-tag primary">${m}</span>`).join('');
  const secondaryMuscles = (ex.muscles?.secondary || []).map(m => `<span class="muscle-tag secondary">${m}</span>`).join('');
  const stepsHtml = (ex.steps || []).map((s, i) => `
    <li class="step"><div class="step-num">${i + 1}</div><div>${s}</div></li>`).join('');
  const lastW = getLastWeightForExerciseName(ex.name);
  const lastWBadge = lastW !== null
    ? `<span class="last-weight-badge"><svg class="lucide" xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg> ${lastW === 'PC' ? 'Sin peso' : lastW + ' kg'}</span>`
    : '';
  return `
    <div class="exercise-card" onclick="toggleCard(this)">
      <div class="card-header">
        <div class="ex-number">${exIdx + 1}</div>
        <div class="ex-main">
          <div class="ex-name">${ex.name}</div>
          <div class="ex-tags">${tagsHtml}</div>
          ${lastWBadge}
        </div>
        <div class="ex-sets">
          <div class="sets-num">${ex.sets}×${repLabel}</div>
        </div>
        <div class="chevron"><i data-lucide="chevron-down" width="16" height="16"></i></div>
      </div>
      <div class="card-body">
        <div class="card-body-inner">
          <div class="body-visual">
            ${ex.gif
              ? `<img class="exercise-visual-gif" src="${ex.gif}" alt="${ex.name}" referrerpolicy="no-referrer">`
              : `<div class="exercise-visual"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="opacity:.25"><path d="M6.5 6.5h11"/><path d="M6.5 17.5h11"/><path d="M3 9.5h2v5H3z"/><path d="M19 9.5h2v5h-2z"/><path d="M5 7h1v10H5z"/><path d="M18 7h1v10h-1z"/></svg></div>`}
            <div class="muscles-label">Músculos trabajados</div>
            <div class="muscle-tags">${primaryMuscles}${secondaryMuscles}</div>
          </div>
          <div class="body-instructions">
            <h4>Cómo hacerlo paso a paso</h4>
            <ol class="steps">${stepsHtml}</ol>
            ${ex.note ? `<div class="progression-note">${ex.note}</div>` : ''}
          </div>
        </div>
        <div class="card-edit-bar">
          <button onclick="event.stopPropagation(); editExerciseInline(${dayIdx}, ${exIdx})"><i data-lucide="pencil" width="13" height="13"></i> Editar</button>
          <span style="flex:1"></span>
          <button class="del-btn" onclick="event.stopPropagation(); deleteExercise(${dayIdx}, ${exIdx})"><i data-lucide="trash-2" width="13" height="13"></i> Eliminar</button>
        </div>
      </div>
    </div>`;
}

function renderSummaryTable(r) {
  const rows = r.exercises.map((ex, i) => {
    const repLabel = ex.duration ? `${ex.sets} × ${ex.duration} seg` : `${ex.sets} × ${ex.reps}`;
    return `<tr><td>${i + 1}</td><td>${ex.name}</td><td>${repLabel}</td><td>${ex.equipment || '—'}</td></tr>`;
  }).join('');
  return `<div class="summary"><h3>Resumen del día</h3>
    <table class="summary-table">
      <tr><th>#</th><th>Ejercicio</th><th>Series × Reps</th><th>Equipo</th></tr>
      ${rows}
    </table></div>`;
}

function switchDay(idx) {
  activeDayIdx = idx;
  document.querySelectorAll('.day-section').forEach((s, i) => s.classList.toggle('active', i === idx));
  const data = getData();
  document.querySelectorAll('#dayTabs .tab').forEach((t, i) => {
    t.classList.toggle('active', i === idx);
    t.style.borderColor = i === idx ? data.routines[i].color : 'transparent';
    // Si la pestaña está marcada como done, no sobreescribir el color con vacío
    t.style.color = i === idx ? data.routines[i].color : (t.classList.contains('done') ? '' : '');
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleCard(card) { card.classList.toggle('open'); }

// ════════════════════════════════════════════════════════
// EXERCISE PICKER
// ════════════════════════════════════════════════════════
let _pickerDayIdx = null;
let _pickerGroup = null;

const PICKER_GROUP_EMOJIS = {
  'Pecho':'🫀','Espalda':'🔙','Espalda media':'↩️','Hombros':'💪',
  'Bíceps':'💪','Tríceps':'💪','Cuádriceps':'🦵','Isquiotibiales':'🦵',
  'Glúteos':'🍑','Pantorrillas':'🦶','Abdominales':'📏','Trapecios':'🏋️','Antebrazos':'💪'
};

function openExercisePicker(dayIdx) {
  _pickerDayIdx = dayIdx;
  _pickerGroup = null;
  document.getElementById('pickerSearch').value = '';
  // Render group tabs
  const tabs = document.getElementById('pickerTabs');
  const groups = Object.keys(EXERCISE_DB);
  tabs.innerHTML = `<button class="picker-tab active" onclick="setPickerGroup(null, this)">Todos</button>` +
    groups.map(g => `<button class="picker-tab" onclick="setPickerGroup('${g}', this)">${g}</button>`).join('');
  renderPickerItems();
  document.getElementById('pickerOverlay').classList.add('open');
}

function closePicker() {
  document.getElementById('pickerOverlay').classList.remove('open');
}

function setPickerGroup(group, btn) {
  _pickerGroup = group;
  document.querySelectorAll('.picker-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  renderPickerItems();
}

function renderPickerItems() {
  const query = document.getElementById('pickerSearch').value.toLowerCase();
  const list = document.getElementById('pickerList');
  let entries = [];
  const groups = _pickerGroup ? [_pickerGroup] : Object.keys(EXERCISE_DB);
  groups.forEach(g => {
    EXERCISE_DB[g].forEach(([name, eq, gif]) => {
      if (!query || name.toLowerCase().includes(query) || g.toLowerCase().includes(query)) {
        entries.push({ name, eq, gif, group: g });
      }
    });
  });
  if (!entries.length) {
    list.innerHTML = `<div class="picker-empty">Sin resultados para "${document.getElementById('pickerSearch').value}"</div>`;
    return;
  }
  list.innerHTML = entries.map(e => `
    <div class="picker-item" onclick="selectFromDB('${e.name.replace(/'/g,"\\'")}', '${e.group}')">
      <img class="picker-item-gif" src="${e.gif}" alt="" referrerpolicy="no-referrer" onerror="this.style.display='none'">
      <div class="picker-item-body">
        <div class="picker-item-info">
          <div class="picker-item-name">${e.name}</div>
          <div class="picker-item-eq">${equipLabel(e.eq)}</div>
          ${!_pickerGroup ? `<div class="picker-item-group">${e.group}</div>` : ''}
        </div>
        <span style="color:var(--muted);font-size:18px">›</span>
      </div>
    </div>`).join('');
}

function equipLabel(eq) {
  const map = {'None':'Sin equipo','Barbell':'Barra','Dumbbell':'Mancuerna','Dumbbells':'Mancuernas',
    'Cable':'Cable / Polea','Machine':'Máquina','Resistance Band':'Banda elástica',
    'Kettlebell':'Kettlebell','Pull-Up Bar':'Barra de dominadas','Bench':'Banco'};
  return map[eq] || eq || 'Sin equipo';
}

async function selectFromDB(name, group) {
  closePicker();
  const exArr = EXERCISE_DB[group].find(e => e[0] === name);
  if (!exArr) return;
  const [exName, exEq, exGif] = exArr;

  const { value } = await Swal.fire({
    title: 'Configurar ejercicio',
    showCancelButton: true, confirmButtonText: 'Agregar', cancelButtonText: 'Cancelar',
    html: `
      <div class="cfg-locked">
        <img class="cfg-locked-gif" src="${exGif}" alt="" referrerpolicy="no-referrer">
        <div class="cfg-locked-info">
          <div class="cfg-locked-name">${exName}</div>
          <div class="cfg-locked-group">${group}</div>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px">
        <div>
          <label class="field-label" style="display:block;margin-bottom:4px">Series</label>
          <input id="cfS" class="field-input" type="number" value="3" min="1" max="20">
        </div>
        <div>
          <label class="field-label" style="display:block;margin-bottom:4px">Repeticiones</label>
          <input id="cfR" class="field-input" value="10" placeholder="Ej: 8-12">
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px">
        <div>
          <label class="field-label" style="display:block;margin-bottom:4px">Duración (seg, o vacío)</label>
          <input id="cfD" class="field-input" type="number" placeholder="30" min="5">
        </div>
        <div>
          <label class="field-label" style="display:block;margin-bottom:4px">Descanso (seg, o vacío=global)</label>
          <input id="cfRst" class="field-input" type="number" placeholder="60" min="0">
        </div>
      </div>
      <div style="margin-bottom:10px">
        <label class="field-label" style="display:block;margin-bottom:4px">Equipo <span style="font-size:10px;color:var(--text2);font-weight:400;opacity:.7">🔒 dato del ejercicio</span></label>
        <input id="cfEq" class="field-input" value="${exEq === 'None' ? '' : exEq}" placeholder="Mancuernas, Barra…" disabled style="opacity:0.5;cursor:not-allowed">
      </div>
      <div>
        <label class="field-label" style="display:block;margin-bottom:4px">Nota personal (opcional)</label>
        <input id="cfNo" class="field-input" placeholder="💡 Tu nota…">
      </div>`,
    preConfirm: () => {
      const dur = parseInt(document.getElementById('cfD').value) || null;
      const reps = dur ? null : (document.getElementById('cfR').value.trim() || '10');
      const sets = Math.max(1, parseInt(document.getElementById('cfS').value) || 3);
      const restVal = parseInt(document.getElementById('cfRst').value);
      return { sets, reps, duration: dur, restSecs: isNaN(restVal) ? null : restVal,
        equipment: document.getElementById('cfEq').value.trim(),
        note: document.getElementById('cfNo').value.trim() };
    }
  });
  if (!value) return;
  const d = getData();
  d.routines[_pickerDayIdx].exercises.push({
    name: exName,
    gif: exGif, equipment: value.equipment || equipLabel(exEq),
    muscles: { primary: [group], secondary: [] },
    sets: value.sets, reps: value.reps, duration: value.duration,
    restSecs: value.restSecs, note: value.note,
    tags: [], steps: []
  });
  saveData(d);
  renderRoutineTab();
  if (document.getElementById('tab-config').classList.contains('active')) renderConfigTab();
  toast('Ejercicio agregado', 'success');
}

// ════════════════════════════════════════════════════════
// EXERCISE EDITOR (inline from routine tab)
// ════════════════════════════════════════════════════════
async function editExerciseInline(dayIdx, exIdx) {
  const data = getData();
  const ex = data.routines[dayIdx].exercises[exIdx];
  await openExerciseEditor(dayIdx, exIdx);
}

async function openExerciseEditor(dayIdx, exIdx) {
  const data = getData();
  const ex = data.routines[dayIdx].exercises[exIdx];

  const { value } = await Swal.fire({
    title: 'Editar ejercicio',
    showCancelButton: true, confirmButtonText: 'Guardar', cancelButtonText: 'Cancelar',
    html: `
      <div class="cfg-locked">
        ${ex.gif ? `<img class="cfg-locked-gif" src="${ex.gif}" alt="" referrerpolicy="no-referrer">` : ''}
        <div class="cfg-locked-info">
          <div class="cfg-locked-name">${escHtml(ex.name)}</div>
          <div class="cfg-locked-group">${ex.muscles?.primary?.[0] || ''}</div>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px">
        <div>
          <label class="field-label" style="display:block;margin-bottom:4px">Series</label>
          <input id="cfS" class="field-input" type="number" value="${ex.sets || 3}" min="1" max="20">
        </div>
        <div>
          <label class="field-label" style="display:block;margin-bottom:4px">Repeticiones</label>
          <input id="cfR" class="field-input" value="${escHtml(ex.reps || '')}" placeholder="Ej: 8-12">
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px">
        <div>
          <label class="field-label" style="display:block;margin-bottom:4px">Duración (seg, o vacío)</label>
          <input id="cfD" class="field-input" type="number" value="${ex.duration || ''}" placeholder="30" min="5">
        </div>
        <div>
          <label class="field-label" style="display:block;margin-bottom:4px">Descanso (seg, o vacío=global)</label>
          <input id="cfRst" class="field-input" type="number" value="${ex.restSecs ?? ''}" placeholder="60" min="0">
        </div>
      </div>
      <div style="margin-bottom:10px">
        <label class="field-label" style="display:block;margin-bottom:4px">Equipo <span style="font-size:10px;color:var(--text2);font-weight:400;opacity:.7">🔒 dato del ejercicio</span></label>
        <input id="cfEq" class="field-input" value="${escHtml(ex.equipment || '')}" placeholder="Mancuernas, Barra…" disabled style="opacity:0.5;cursor:not-allowed">
      </div>
      <div>
        <label class="field-label" style="display:block;margin-bottom:4px">Nota personal (opcional)</label>
        <input id="cfNo" class="field-input" value="${escHtml(ex.note || '')}" placeholder="💡 Tu nota…">
      </div>`,
    preConfirm: () => {
      const dur = parseInt(document.getElementById('cfD').value) || null;
      const reps = dur ? null : (document.getElementById('cfR').value.trim() || ex.reps || '10');
      const sets = Math.max(1, parseInt(document.getElementById('cfS').value) || 3);
      const restVal = parseInt(document.getElementById('cfRst').value);
      return { sets, reps, duration: dur, restSecs: isNaN(restVal) ? null : restVal,
        equipment: document.getElementById('cfEq').value.trim(),
        note: document.getElementById('cfNo').value.trim() };
    }
  });
  if (!value) return;
  const d = getData();
  Object.assign(d.routines[dayIdx].exercises[exIdx], value);
  saveData(d);
  renderRoutineTab();
  renderConfigTab();
}

async function deleteExercise(dayIdx, exIdx) {
  const data = getData();
  const ex = data.routines[dayIdx].exercises[exIdx];
  const { isConfirmed } = await Swal.fire({
    title: '¿Eliminar ejercicio?',
    text: `"${ex.name}" será eliminado de la rutina.`,
    showCancelButton: true,
    confirmButtonText: 'Eliminar',
    cancelButtonText: 'Cancelar',
    confirmButtonColor: '#e85c38'
  });
  if (!isConfirmed) return;
  data.routines[dayIdx].exercises.splice(exIdx, 1);
  saveData(data);
  renderRoutineTab();
}

// ════════════════════════════════════════════════════════
// AUDIO
// ════════════════════════════════════════════════════════
let audioCtx = null;
function getAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}
function beep(freq = 880, duration = 0.12, type = 'sine', volume = 0.5, delay = 0) {
  try {
    const ctx = getAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.type = type; osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, ctx.currentTime + delay);
    gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + delay + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration + 0.05);
  } catch(e) {}
}
function beepStart() { beep(660,.1,'sine',.4,0); beep(770,.1,'sine',.4,.15); beep(990,.2,'sine',.6,.30); }
function beepWarning() { beep(660,.08,'square',.3,0); beep(660,.08,'square',.3,.12); }
function beepDone() {
  beep(523,.15,'sine',.5,0); beep(659,.15,'sine',.5,.18);
  beep(784,.3,'sine',.5,.36);
}

// ════════════════════════════════════════════════════════
// TIMER ENGINE
// ════════════════════════════════════════════════════════
const CIRCUMFERENCE_WORK = 2 * Math.PI * 68;
const CIRCUMFERENCE_REST = 2 * Math.PI * 78;
const WEIGHT_OPTIONS = ['PC', 5, 7.5, 10, 12.5, 15, 17.5, 20, 22.5, 25, 30, 35, 40, 50, 60, 70, 80, 100];

let state = {
  routineIdx: 0, exIdx: 0, setIdx: 0,
  phase: 'idle', timerInterval: null,
  countdown: 0, totalSets: 0, startTime: null,
  stopwatchInterval: null, stopwatchSecs: 0,
  sessionWeights: {}, // { exIdx: kg | 'PC' }
  sessionActualReps: {}, // { exIdx: [rep1, rep2, ...] }
};

async function _checkResumeTimer() {
  try {
    const raw = _load('fp_timer', null);
    if (!raw) return;
    const t = JSON.parse(raw);
    const ageMins = (Date.now() - t.savedAt) / 60000;
    if (ageMins > 120) { _clearTimerState(); return; } // sesión de hace más de 2hs, descartamos
    const data = getData();
    const routine = data.routines[t.routineIdx];
    if (!routine) { _clearTimerState(); return; }
    const ex = routine.exercises[t.exIdx];
    if (!ex) { _clearTimerState(); return; }
    const elapsed = Math.floor(ageMins);
    const { isConfirmed } = await Swal.fire({
      title: '¿Retomar entrenamiento?',
      html: `Tenés una sesión de <b>${routine.name}</b> sin terminar.<br>
             <small style="color:var(--muted)">Hace ${elapsed < 1 ? 'menos de 1 minuto' : elapsed + ' minutos'} · Ejercicio: ${ex.name}</small>`,
      confirmButtonText: '▶ Retomar',
      cancelButtonText: 'Descartar',
      showCancelButton: true,
      icon: 'question'
    });
    if (!isConfirmed) { _clearTimerState(); return; }
    // Restaurar estado
    state.routineIdx = t.routineIdx;
    state.exIdx = t.exIdx;
    state.setIdx = t.setIdx;
    state.totalSets = t.totalSets;
    state.startTime = t.startTime;
    state.stopwatchSecs = t.stopwatchSecs;
    state.phase = 'work';
    document.getElementById('timerOverlay').classList.add('visible');
    document.getElementById('doneScreen').classList.remove('visible');
    document.getElementById('timerMain').style.display = 'flex';
    document.getElementById('timerBottom').style.display = 'flex';
    document.body.style.overflow = 'hidden';
    renderTimerUI();
    // Retomar el stopwatch desde donde quedó
    state.stopwatchInterval = setInterval(() => {
      state.stopwatchSecs++;
      const m = String(Math.floor(state.stopwatchSecs / 60)).padStart(2, '0');
      const s = String(state.stopwatchSecs % 60).padStart(2, '0');
      document.getElementById('stopwatchDisplay').textContent = m + ':' + s;
    }, 1000);
    window.addEventListener('beforeunload', _beforeUnloadHandler);
  } catch(e) {
    _clearTimerState();
  }
}

function _saveTimerState() {
  try {
    _store('fp_timer', JSON.stringify({
      routineIdx: state.routineIdx, exIdx: state.exIdx,
      setIdx: state.setIdx, totalSets: state.totalSets,
      startTime: state.startTime, stopwatchSecs: state.stopwatchSecs,
      savedAt: Date.now()
    }));
  } catch(e) {}
}
function _clearTimerState() { try { _del('fp_timer'); } catch(e) {} }

function _beforeUnloadHandler(e) {
  e.preventDefault(); e.returnValue = '';
}

function getRestSecs(routineIdx, exIdx) {
  const data = getData();
  const ex = data.routines[routineIdx].exercises[exIdx];
  return (ex.restSecs !== null && ex.restSecs !== undefined) ? ex.restSecs : data.settings.restSecs;
}

// ────────────────────────────────────────────────────────
// WEIGHT TRACKING
// ────────────────────────────────────────────────────────
function getLastWeightForExercise(exIdx) {
  const data = getData();
  const routine = data.routines[state.routineIdx];
  if (!routine?.exercises?.[exIdx]) return null;
  const exName = routine.exercises[exIdx].name;
  for (const entry of (data.workoutHistory || [])) {
    if (!entry.exercises) continue;
    const found = entry.exercises.find(e => e.name === exName && e.weight != null);
    if (found) return found.weight;
  }
  return null;
}

function getLastWeightForExerciseName(exName, routineIdx) {
  const data = getData();
  for (const entry of (data.workoutHistory || [])) {
    if (!entry.exercises) continue;
    const found = entry.exercises.find(e => e.name === exName && e.weight != null);
    if (found) return found.weight;
  }
  return null;
}

function renderWeightChips(exIdx) {
  const chips = document.getElementById('weightChips');
  if (!chips) return;

  // Pre-select last used weight if nothing chosen this session
  if (state.sessionWeights[exIdx] === undefined) {
    const lastW = getLastWeightForExercise(exIdx);
    if (lastW !== null) state.sessionWeights[exIdx] = lastW;
  }

  const current = state.sessionWeights[exIdx];

  // Build standard chips + custom entry if value outside WEIGHT_OPTIONS
  const isCustom = current !== undefined && current !== 'PC' && !WEIGHT_OPTIONS.includes(current);
  chips.innerHTML = WEIGHT_OPTIONS.map(w => {
    const isBW = w === 'PC';
    const label = isBW ? 'Sin peso' : w + ' kg';
    const isSelected = current === w;
    return `<button class="weight-chip${isBW ? ' bw-chip' : ''}${isSelected ? ' selected' : ''}"
      onclick="selectWeight(${exIdx}, '${w}')">${label}</button>`;
  }).join('') +
  (isCustom ? `<button class="weight-chip custom-chip selected" onclick="promptCustomWeight(${exIdx})">${current} kg ✏️</button>` : '') +
  `<button class="weight-chip custom-chip" onclick="promptCustomWeight(${exIdx})">✏️ otro</button>`;

  // Scroll to selected chip
  requestAnimationFrame(() => {
    const sel = chips.querySelector('.weight-chip.selected');
    if (sel) sel.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  });
}

function selectWeight(exIdx, rawVal) {
  const val = rawVal === 'PC' ? 'PC' : parseFloat(rawVal);
  state.sessionWeights[exIdx] = val;
  renderWeightChips(exIdx);
}

async function promptCustomWeight(exIdx) {
  const { value, isConfirmed } = await Swal.fire({
    title: '⚖️ Peso personalizado',
    input: 'number',
    inputLabel: 'Ingresá el peso en kg',
    inputPlaceholder: 'Ej: 22.5',
    inputAttributes: { min: '0', step: '0.5' },
    confirmButtonText: 'Listo',
    showCancelButton: true,
    cancelButtonText: 'Cancelar',
    background: '#1a1a1a',
    color: '#f0f0f0',
    confirmButtonColor: '#e8a838'
  });
  if (isConfirmed && value !== '' && value != null) {
    state.sessionWeights[exIdx] = parseFloat(value);
    renderWeightChips(exIdx);
  }
}

function startTimer(routineIdx) {
  const data = getData();
  if (!data.routines[routineIdx].exercises.length) {
    return toast('Esta rutina no tiene ejercicios', 'warning');
  }
  state.routineIdx = routineIdx;
  state.exIdx = 0; state.setIdx = 0;
  state.phase = 'work'; state.totalSets = 0;
  state.startTime = Date.now();
  state.sessionWeights = {};
  state.sessionActualReps = {};
  document.getElementById('timerOverlay').classList.add('visible');
  document.getElementById('doneScreen').classList.remove('visible');
  document.getElementById('timerMain').style.display = 'flex';
  document.getElementById('timerBottom').style.display = 'flex';
  document.body.style.overflow = 'hidden';
  beepStart();
  renderTimerUI();
  startStopwatch();
  _saveTimerState();
  window.addEventListener('beforeunload', _beforeUnloadHandler);
}

async function confirmCloseTimer() {
  const { isConfirmed } = await Swal.fire({
    title: '¿Abandonar el entrenamiento?',
    text: 'Vas a perder el progreso de esta sesión.',
    confirmButtonText: 'Sí, salir',
    cancelButtonText: 'Seguir entrenando',
    showCancelButton: true,
    confirmButtonColor: '#e85c38',
    focusCancel: true
  });
  if (isConfirmed) closeTimer();
}

function closeTimer() {
  clearInterval(state.timerInterval); state.timerInterval = null;
  clearInterval(state.stopwatchInterval); state.stopwatchInterval = null;
  document.getElementById('timerOverlay').classList.remove('visible');
  document.body.style.overflow = '';
  _clearTimerState();
  window.removeEventListener('beforeunload', _beforeUnloadHandler);
  if (document.getElementById('tab-perfil').classList.contains('active')) renderPerfilTab();
}

function mainAction() {
  getAudioCtx(); // unlock audio
  if (state.phase !== 'work') return;
  const btn = document.getElementById('mainActionBtn');
  if (btn.dataset.cooldown) return;
  btn.dataset.cooldown = '1';
  completeSet();
}

function completeSet() {
  clearInterval(state.timerInterval); state.timerInterval = null;
  clearInterval(state.stopwatchInterval); state.stopwatchInterval = null;

  // Capturar reps reales del input (solo para ejercicios por repeticiones)
  const repsInput = document.getElementById('timerRepsNum');
  if (document.getElementById('repsView').style.display !== 'none' && repsInput.value) {
    const exI = state.exIdx;
    if (!state.sessionActualReps[exI]) state.sessionActualReps[exI] = [];
    state.sessionActualReps[exI].push(parseInt(repsInput.value, 10) || 0);
  }

  state.totalSets++;
  _saveTimerState();
  // Ocultar el botón inmediatamente al completar la serie
  const _ab = document.getElementById('mainActionBtn');
  _ab.style.display = 'none';
  _ab.style.opacity = '';
  delete _ab.dataset.cooldown;

  const data = getData();
  const routine = data.routines[state.routineIdx];
  const ex = routine.exercises[state.exIdx];
  const isLastSet = state.setIdx >= ex.sets - 1;
  const isLastEx = state.exIdx >= routine.exercises.length - 1;

  if (isLastSet && isLastEx) {
    beepDone();
    saveWorkoutHistory();
    renderRoutineTab();
    document.getElementById('timerProgressBar').style.width = '100%';
    document.getElementById('timerProgressPct').textContent = '100%';
    showDone();
    return;
  }

  state.phase = 'rest';
  state.countdown = getRestSecs(state.routineIdx, state.exIdx);
  renderTimerUI();
  startRestCountdown();
}

function startRestCountdown() {
  const total = state.countdown;
  updateRestRing(total, total);
  state.timerInterval = setInterval(() => {
    state.countdown--;
    updateRestRing(state.countdown, total);
    document.getElementById('restCountdown').textContent = state.countdown;
    if (state.countdown === 5) beepWarning();
    if (state.countdown <= 0) {
      clearInterval(state.timerInterval); state.timerInterval = null;
      advanceToNextSet();
    }
  }, 1000);
}

function startWorkCountdown(duration) {
  updateWorkRing(duration, duration);
  state.countdown = duration;
  state.timerInterval = setInterval(() => {
    state.countdown--;
    updateWorkRing(state.countdown, duration);
    document.getElementById('ringCount').textContent = state.countdown;
    if (state.countdown === 3) beepWarning();
    if (state.countdown <= 0) {
      clearInterval(state.timerInterval); state.timerInterval = null;
      completeSet();
    }
  }, 1000);
}

function startStopwatch() {
  clearInterval(state.stopwatchInterval);
  state.stopwatchSecs = 0;
  document.getElementById('stopwatchDisplay').textContent = '00:00';
  state.stopwatchInterval = setInterval(() => {
    state.stopwatchSecs++;
    const m = String(Math.floor(state.stopwatchSecs / 60)).padStart(2, '0');
    const s = String(state.stopwatchSecs % 60).padStart(2, '0');
    document.getElementById('stopwatchDisplay').textContent = m + ':' + s;
  }, 1000);
}

function adjustRepsCounter(delta) {
  const inp = document.getElementById('timerRepsNum');
  const current = parseInt(inp.value, 10) || 0;
  inp.value = Math.max(0, current + delta);
}

function skipRest() {
  if (state.phase !== 'rest') return;
  const btn = document.getElementById('skipBtn');
  if (btn.disabled) return;
  clearInterval(state.timerInterval); state.timerInterval = null;
  advanceToNextSet();
}

function advanceToNextSet() {
  const data = getData();
  const routine = data.routines[state.routineIdx];
  const ex = routine.exercises[state.exIdx];
  if (state.setIdx < ex.sets - 1) {
    state.setIdx++;
  } else {
    state.exIdx++;
    state.setIdx = 0;
  }
  state.phase = 'work';
  beepStart();
  renderTimerUI();
  startStopwatch();
  _saveTimerState();
}

function renderExMuscles(ex) {
  const primary = ex.muscles?.primary || [];
  const secondary = ex.muscles?.secondary || [];
  const el = document.getElementById('timerExMuscles');
  if (!el) return;
  if (!primary.length && !secondary.length) { el.innerHTML = ''; return; }
  el.innerHTML =
    primary.map(m => `<span class="timer-muscle-tag primary">${m}</span>`).join('') +
    secondary.map(m => `<span class="timer-muscle-tag">${m}</span>`).join('');
}

function renderTimerUI() {
  const data = getData();
  const routine = data.routines[state.routineIdx];
  const ex = routine.exercises[state.exIdx];
  const totalEx = routine.exercises.length;

  document.getElementById('timerDayName').textContent = routine.name;

  // Progress bar
  let totalSetsInRoutine = routine.exercises.reduce((s, e) => s + e.sets, 0);
  let completedSets = routine.exercises.slice(0, state.exIdx).reduce((s, e) => s + e.sets, 0) + state.setIdx;
  const pct = totalSetsInRoutine ? Math.round(completedSets / totalSetsInRoutine * 100) : 0;
  document.getElementById('timerProgressBar').style.width = pct + '%';
  document.getElementById('timerProgressPct').textContent = pct + '%';

  // Exercise dots
  const nav = document.getElementById('exerciseNav');
  nav.innerHTML = '';
  for (let i = 0; i < totalEx; i++) {
    const dot = document.createElement('div');
    dot.className = 'ex-dot' + (i < state.exIdx ? ' done' : i === state.exIdx ? ' active' : '');
    nav.appendChild(dot);
  }

  if (state.phase === 'work') {
    document.getElementById('phaseBadge').className = 'phase-badge work';
    document.getElementById('phaseLabel').textContent = 'TRABAJANDO';
    document.getElementById('timerExName').textContent = ex.name;
    renderExMuscles(ex);

    const setInfo = document.getElementById('timerSetInfo');
    setInfo.innerHTML = '';
    for (let i = 0; i < ex.sets; i++) {
      const pill = document.createElement('div');
      pill.className = 'set-pill' + (i < state.setIdx ? ' done' : i === state.setIdx ? ' active' : '');
      setInfo.appendChild(pill);
    }

    // Show exercise GIF during work phase
    const gifWrap = document.getElementById('exerciseGifWrap');
    const gifImg = document.getElementById('exerciseGifImg');
    if (ex.gif) {
      gifImg.src = ex.gif;
      gifWrap.style.display = 'flex';
    } else {
      gifWrap.style.display = 'none';
    }

    document.getElementById('restView').style.display = 'none';
    if (ex.duration) {
      document.getElementById('timedView').style.display = 'flex';
      document.getElementById('repsView').style.display = 'none';
      document.getElementById('ringCount').textContent = ex.duration;
      document.getElementById('ringFill').style.strokeDashoffset = '0';
      document.getElementById('ringFill').style.stroke = routine.color;
      clearInterval(state.timerInterval); state.timerInterval = null;
      startWorkCountdown(ex.duration);
      document.getElementById('mainActionBtn').style.display = '';
      document.getElementById('mainActionBtn').innerHTML = '<i data-lucide="skip-forward" width="18" height="18"></i> Saltar serie';
      document.getElementById('mainActionBtn').disabled = false;
      lucide.createIcons({ nodes: [document.getElementById('mainActionBtn')] });
    } else {
      document.getElementById('timedView').style.display = 'none';
      document.getElementById('repsView').style.display = 'block';
      // Parsear reps: "8-12" → 12, "10×pierna" → 10, "10" → 10
      const repsRaw = ex.reps ? ex.reps.toString() : '0';
      const repsDefault = parseInt(repsRaw.match(/\d+/g)?.pop() || '0', 10);
      document.getElementById('timerRepsNum').value = repsDefault;
      document.getElementById('timerRepsNum').className = 'timer-reps work-color';
      document.getElementById('timerRepsLabel').textContent =
        repsRaw.includes('pierna') ? 'reps por pierna' : 'repeticiones';
      const mainBtn = document.getElementById('mainActionBtn');
      mainBtn.style.display = '';
      mainBtn.disabled = true;
      mainBtn.textContent = 'Serie completada (2)';
      let mainCooldown = 2;
      const mainCooldownInterval = setInterval(() => {
        mainCooldown--;
        if (mainCooldown <= 0) {
          clearInterval(mainCooldownInterval);
          if (state.phase === 'work') {
            mainBtn.disabled = false;
            mainBtn.innerHTML = '<i data-lucide="check" width="18" height="18"></i> Serie completada';
            lucide.createIcons({ nodes: [mainBtn] });
          }
        } else {
          mainBtn.textContent = `Serie completada (${mainCooldown})`;
        }
      }, 1000);
    }
    document.getElementById('skipBtn').style.display = 'none';

  } else if (state.phase === 'rest') {
    document.getElementById('phaseBadge').className = 'phase-badge rest';
    document.getElementById('phaseLabel').textContent = 'DESCANSANDO';
    document.getElementById('timerExName').textContent = ex.name;
    renderExMuscles(ex);

    const setInfo = document.getElementById('timerSetInfo');
    setInfo.innerHTML = '';
    for (let i = 0; i < ex.sets; i++) {
      const pill = document.createElement('div');
      pill.className = 'set-pill' + (i <= state.setIdx ? ' done' : '');
      setInfo.appendChild(pill);
    }

    // Hide GIF during rest
    document.getElementById('exerciseGifWrap').style.display = 'none';

    document.getElementById('timedView').style.display = 'none';
    document.getElementById('repsView').style.display = 'none';
    document.getElementById('restView').style.display = 'flex';
    document.getElementById('restCountdown').textContent = state.countdown;
    document.getElementById('restCountdown').className = 'timer-reps rest-color';

    const nextInfo = getNextInfo();
    document.getElementById('nextUpLabel').textContent = nextInfo ? '› ' + nextInfo : '';

    document.getElementById('mainActionBtn').style.display = 'none';
    const skipBtn = document.getElementById('skipBtn');
    skipBtn.style.display = 'block';
    skipBtn.disabled = true;
    skipBtn.textContent = 'Saltar descanso (2)';
    let skipCooldown = 2;
    const skipCooldownInterval = setInterval(() => {
      skipCooldown--;
      if (skipCooldown <= 0) {
        clearInterval(skipCooldownInterval);
        if (state.phase === 'rest') {
          skipBtn.disabled = false;
          skipBtn.innerHTML = 'Saltar descanso <i data-lucide="chevron-right" width="16" height="16"></i>';
          lucide.createIcons({ nodes: [skipBtn] });
        }
      } else {
        skipBtn.textContent = `Saltar descanso (${skipCooldown})`;
      }
    }, 1000);

    // Weight chips for the exercise just completed
    renderWeightChips(state.exIdx);
  }
}

function getNextInfo() {
  const data = getData();
  const routine = data.routines[state.routineIdx];
  const ex = routine.exercises[state.exIdx];
  if (state.setIdx < ex.sets - 1) return ex.name + ' — serie ' + (state.setIdx + 2) + ' de ' + ex.sets;
  if (state.exIdx < routine.exercises.length - 1) {
    const next = routine.exercises[state.exIdx + 1];
    return next.name;
  }
  return null;
}

function updateRestRing(current, total) {
  const offset = CIRCUMFERENCE_REST * (1 - current / total);
  document.getElementById('restRingFill').style.strokeDashoffset = offset;
  if (current <= 10) {
    document.getElementById('restCountdown').className = 'timer-reps warning-color';
    document.getElementById('restRingFill').style.stroke = '#e85c38';
  }
}
function updateWorkRing(current, total) {
  const offset = CIRCUMFERENCE_WORK * (1 - current / total);
  document.getElementById('ringFill').style.strokeDashoffset = offset;
  if (current <= 5) {
    document.getElementById('ringCount').className = 'timer-reps warning-color';
    document.getElementById('ringFill').style.stroke = '#e85c38';
  }
}

function showDone() {
  clearInterval(state.timerInterval);
  document.getElementById('timerMain').style.display = 'none';
  document.getElementById('timerBottom').style.display = 'none';
  document.getElementById('doneScreen').classList.add('visible');

  const elapsed = Math.round((Date.now() - state.startTime) / 60000);
  document.getElementById('doneSets').textContent = state.totalSets;
  document.getElementById('doneTime').textContent = elapsed;

  const data = getData();
  const routine = data.routines[state.routineIdx];

  // Peso total levantado
  const totalKg = routine.exercises.reduce((sum, ex, i) => {
    const w = state.sessionWeights[i];
    if (!w || w === 'PC' || typeof w !== 'number') return sum;
    return sum + ex.sets * (parseFloat(ex.reps) || 0) * w;
  }, 0);
  const kgStat = document.getElementById('doneKgStat');
  if (totalKg > 0) {
    const kgLabel = totalKg >= 1000
      ? (totalKg / 1000).toFixed(1).replace(/\.0$/, '') + ' t'
      : Math.round(totalKg) + ' kg';
    document.getElementById('doneKg').textContent = kgLabel;
    kgStat.style.display = 'block';
  } else {
    kgStat.style.display = 'none';
  }

  // Músculos trabajados
  const muscles = [...new Set(routine.exercises.flatMap(e => e.muscles?.primary || []))];
  const musclesWrap = document.getElementById('doneMusclesWrap');
  if (muscles.length) {
    document.getElementById('doneMuscles').innerHTML =
      muscles.map(m => `<span class="done-muscle-tag">${m}</span>`).join('');
    musclesWrap.style.display = 'block';
  } else {
    musclesWrap.style.display = 'none';
  }

  lucide.createIcons({ nodes: [document.getElementById('doneScreen')] });
}

function saveWorkoutHistory() {
  const data = getData();
  const routine = data.routines[state.routineIdx];
  const muscles = [...new Set(routine.exercises.flatMap(e => e.muscles?.primary || []))];
  const exercises = routine.exercises.map((ex, i) => ({
    name: ex.name,
    sets: ex.sets,
    reps: ex.reps || null,
    duration: ex.duration || null,
    weight: state.sessionWeights[i] !== undefined ? state.sessionWeights[i] : null,
    actualReps: state.sessionActualReps[i] || null
  }));
  data.workoutHistory.unshift({
    date: new Date().toISOString(),
    routineName: routine.name,
    routineEmoji: routine.emoji,
    routineColor: routine.color,
    sets: state.totalSets,
    duration: Math.round((Date.now() - state.startTime) / 60000),
    muscles,
    exercises
  });
  if (data.workoutHistory.length > 50) data.workoutHistory = data.workoutHistory.slice(0, 50);
  saveData(data);
}

// Wake Lock
let wakeLock = null;
document.getElementById('timerOverlay').addEventListener('transitionend', async () => {
  if (document.getElementById('timerOverlay').classList.contains('visible')) {
    try { wakeLock = await navigator.wakeLock.request('screen'); } catch(e) {}
  } else {
    if (wakeLock) { wakeLock.release(); wakeLock = null; }
  }
});

// ════════════════════════════════════════════════════════
// PROFILE TAB
// ════════════════════════════════════════════════════════
let weightChartInstance = null;

function renderPerfilTab() {
  const data = getData();
  const name = data.profile.name;
  const initials = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  document.getElementById('profileAvatar').textContent = initials;
  document.getElementById('profileName').textContent = name;

  // Weight list
  const listEl = document.getElementById('weightList');
  if (!data.weightHistory.length) {
    listEl.innerHTML = '<p style="color:var(--muted);font-size:13px;text-align:center;padding:12px">Sin registros aún.</p>';
  } else {
    listEl.innerHTML = [...data.weightHistory].reverse().map((e, ri) => {
      const realIdx = data.weightHistory.length - 1 - ri;
      return `<div class="weight-entry">
        <span class="we-date">${formatDate(e.date)}</span>
        <span class="we-val">${e.weight} kg</span>
        <button class="we-del" onclick="deleteWeight(${realIdx})" title="Eliminar"><i data-lucide="x" width="13" height="13"></i></button>
      </div>`;
    }).join('');
  }

  // Chart
  renderWeightChart(data.weightHistory);
  populateExProgressSelect();
  renderExProgressChart();

  // Workout history
  const histEl = document.getElementById('workoutHistoryList');
  const emptyEl = document.getElementById('workoutHistoryEmpty');
  if (!data.workoutHistory.length) {
    histEl.style.display = 'none';
    emptyEl.style.display = '';
  } else {
    histEl.style.display = '';
    emptyEl.style.display = 'none';
    histEl.innerHTML = data.workoutHistory.slice(0, 20).map((w, wi) => {
      const allEx = w.exercises || [];
      const exDetail = allEx.length
        ? `<div class="hist-weights" id="hw-${wi}" style="display:none">
            ${allEx.map(e => {
              let setsReps;
              if (e.duration) {
                setsReps = `${e.sets}×${e.duration}seg`;
              } else if (e.actualReps && e.actualReps.length) {
                // Mostrar reps reales por serie: ej "8 / 10 / 9 reps"
                const realStr = e.actualReps.join(' · ');
                const target = e.reps ? ` <span style="color:var(--muted);font-size:11px">(obj: ${e.reps})</span>` : '';
                setsReps = `${realStr} reps${target}`;
              } else {
                setsReps = `${e.sets}×${e.reps || '?'}`;
              }
              const weightStr = e.weight != null
                ? (e.weight === 'PC' ? '' : ` · ${e.weight} kg`)
                : '';
              return `<div class="hist-weight-row">
                <span class="hist-weight-name">${e.name}</span>
                <span class="hist-weight-val">${setsReps}${weightStr}</span>
              </div>`;
            }).join('')}
           </div>
           <button class="hist-weight-toggle" onclick="event.stopPropagation();toggleHistWeights(${wi})">
             📋 Ver detalle (${allEx.length})
           </button>`
        : '';
      return `
      <div class="history-entry">
        <div class="hist-entry-top">
          <div class="hist-day-badge" style="background:${w.routineColor}22">${w.routineEmoji}</div>
          <div class="hist-info">
            <div class="hist-name">${w.routineName}</div>
            <div class="hist-meta">${formatDate(w.date)}</div>
          </div>
          <div class="hist-stats">
            <strong>${w.duration} min</strong>
            ${w.sets} series
          </div>
          <button class="we-del" onclick="event.stopPropagation();deleteWorkout(${wi})" title="Eliminar"><i data-lucide="x" width="13" height="13"></i></button>
        </div>
        ${exDetail}
      </div>`;
    }).join('');
  }
  lucide.createIcons();
}

function toggleHistWeights(wi) {
  const el = document.getElementById('hw-' + wi);
  if (!el) return;
  const btn = el.nextElementSibling;
  const opening = el.style.display === 'none';
  el.style.display = opening ? 'flex' : 'none';
  if (btn) {
    const count = el.querySelectorAll('.hist-weight-row').length;
    btn.textContent = opening ? `📋 Ocultar detalle` : `📋 Ver detalle (${count})`;
  }
}

function renderWeightChart(history) {
  const canvas = document.getElementById('weightChart');
  if (weightChartInstance) { weightChartInstance.destroy(); weightChartInstance = null; }
  if (!history.length) return;
  const sorted = [...history].sort((a, b) => new Date(a.date) - new Date(b.date));
  weightChartInstance = new Chart(canvas, {
    type: 'line',
    data: {
      labels: sorted.map(e => formatDate(e.date, true)),
      datasets: [{
        data: sorted.map(e => e.weight),
        borderColor: '#e8a838',
        backgroundColor: 'rgba(232,168,56,0.1)',
        borderWidth: 2,
        pointBackgroundColor: '#e8a838',
        pointRadius: 4,
        fill: true,
        tension: 0.3
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { color: '#888', font: { size: 11 } }, grid: { color: '#2a2a2a' } },
        y: { ticks: { color: '#888', font: { size: 11 }, callback: v => v + ' kg' }, grid: { color: '#2a2a2a' } }
      }
    }
  });
}

function addWeight() {
  const val = parseFloat(document.getElementById('weightInput').value);
  if (isNaN(val) || val < 20 || val > 400) return toast('Ingresá un peso válido (20-400 kg)', 'warning');
  const data = getData();
  data.weightHistory.push({ date: new Date().toISOString(), weight: val });
  saveData(data);
  document.getElementById('weightInput').value = '';
  toast('Peso registrado: ' + val + ' kg', 'success');
  renderPerfilTab();
}

async function deleteWorkout(idx) {
  const data = getData();
  const entry = data.workoutHistory[idx];
  if (!entry) return;
  const { isConfirmed } = await Swal.fire({
    title: '¿Eliminar entrenamiento?',
    text: `${entry.routineName} — ${formatDate(entry.date)}`,
    confirmButtonText: 'Eliminar',
    cancelButtonText: 'Cancelar',
    showCancelButton: true,
    confirmButtonColor: '#e85c38',
    focusCancel: true,
    background: '#1a1a1a',
    color: '#f0f0f0',
  });
  if (!isConfirmed) return;
  data.workoutHistory.splice(idx, 1);
  saveData(data);
  renderPerfilTab();
  renderRoutineTab();
}

async function deleteWeight(idx) {
  const data = getData();
  const entry = data.weightHistory[idx];
  if (!entry) return;
  const { isConfirmed } = await Swal.fire({
    title: '¿Eliminar registro?',
    text: `${formatDate(entry.date)} — ${entry.weight} kg`,
    confirmButtonText: 'Eliminar',
    cancelButtonText: 'Cancelar',
    showCancelButton: true,
    confirmButtonColor: '#e85c38',
    focusCancel: true,
    background: '#1a1a1a',
    color: '#f0f0f0',
  });
  if (!isConfirmed) return;
  data.weightHistory.splice(idx, 1);
  saveData(data);
  renderPerfilTab();
}

// ════════════════════════════════════════════════════════
// CONFIG TAB
// ════════════════════════════════════════════════════════
function renderConfigTab() {
  const data = getData();
  document.getElementById('globalRestInput').value = data.settings.restSecs;
  renderRoutineEditor(data.routines);
}

function saveGlobalRest() {
  const val = parseInt(document.getElementById('globalRestInput').value);
  if (isNaN(val) || val < 10 || val > 300) return toast('Ingresá un valor entre 10 y 300 segundos', 'warning');
  const data = getData();
  data.settings.restSecs = val;
  saveData(data);
  renderRoutineTab();
  toast('Descanso global actualizado: ' + val + 's', 'success');
}

function renderRoutineEditor(routines) {
  const wrap = document.getElementById('routineEditorWrap');
  wrap.innerHTML = routines.map((r, di) => `
    <div class="section-card">
      <div class="config-day-header" style="border-left:3px solid ${r.color}">
        <div style="display:flex;align-items:center;gap:8px;flex:1;min-width:0">
          <span style="font-size:20px">${r.emoji}</span>
          <div style="min-width:0">
            <div style="font-size:14px;font-weight:700;line-height:1.3">${r.name}</div>
            <div style="font-size:11px;color:var(--muted)">${r.day}</div>
          </div>
        </div>
        <div style="display:flex;gap:6px;flex-shrink:0">
          <button class="icon-btn" onclick="moveDay(${di}, -1)" title="Mover arriba" ${di === 0 ? 'disabled' : ''}><i data-lucide="chevron-up" width="15" height="15"></i></button>
          <button class="icon-btn" onclick="moveDay(${di}, 1)" title="Mover abajo" ${di === routines.length - 1 ? 'disabled' : ''}><i data-lucide="chevron-down" width="15" height="15"></i></button>
          <button class="icon-btn" onclick="openDayEditor(${di})" title="Editar día"><i data-lucide="pencil" width="15" height="15"></i></button>
          <button class="icon-btn del" onclick="deleteDay(${di})" title="Eliminar día"><i data-lucide="trash-2" width="15" height="15"></i></button>
          <button class="btn-accent" style="padding:6px 12px;font-size:12px" onclick="openExercisePicker(${di})">+ Ejercicio</button>
        </div>
      </div>
      <div>
        ${r.exercises.map((ex, ei) => `
          <div class="config-ex-item">
            ${ex.gif
                ? `<img class="config-ex-thumb" src="${ex.gif}" alt="" referrerpolicy="no-referrer">`
                : `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="opacity:.3;flex-shrink:0"><path d="M6.5 6.5h11"/><path d="M6.5 17.5h11"/><path d="M3 9.5h2v5H3z"/><path d="M19 9.5h2v5h-2z"/><path d="M5 7h1v10H5z"/><path d="M18 7h1v10h-1z"/></svg>`}
            <div class="config-ex-info">
              <div class="config-ex-name">${ex.name}</div>
              <div>
                <span class="config-ex-badge">${ex.sets} × ${ex.duration ? ex.duration + 's' : ex.reps}</span>
                ${ex.restSecs ? `<span class="config-ex-badge">⏱ ${ex.restSecs}s</span>` : ''}
              </div>
            </div>
            <div class="config-ex-actions">
              <button class="icon-btn" onclick="openExerciseEditor(${di}, ${ei})" title="Editar"><i data-lucide="pencil" width="15" height="15"></i></button>
              <button class="icon-btn" onclick="moveExercise(${di}, ${ei}, -1)" title="Subir" ${ei === 0 ? 'disabled' : ''}><i data-lucide="chevron-up" width="15" height="15"></i></button>
              <button class="icon-btn" onclick="moveExercise(${di}, ${ei}, 1)" title="Bajar" ${ei === r.exercises.length - 1 ? 'disabled' : ''}><i data-lucide="chevron-down" width="15" height="15"></i></button>
              <button class="icon-btn del" onclick="deleteExerciseFromConfig(${di}, ${ei})" title="Eliminar"><i data-lucide="trash-2" width="15" height="15"></i></button>
            </div>
          </div>`).join('')}
        ${!r.exercises.length ? '<p style="padding:16px;color:var(--muted);font-size:13px;text-align:center">Sin ejercicios. Haz clic en "+ Ejercicio".</p>' : ''}
      </div>
    </div>`).join('') +
    `<div style="padding:4px 0 8px">
      <button type="button" onclick="openDayEditor(-1)"
        style="width:100%;padding:14px;border:2px dashed var(--border);border-radius:14px;
          background:none;color:var(--muted);font-size:14px;font-weight:700;cursor:pointer;transition:all .2s"
        onmouseover="this.style.borderColor='var(--accent)';this.style.color='var(--accent)'"
        onmouseout="this.style.borderColor='var(--border)';this.style.color='var(--muted)'">
        ＋ Agregar nuevo día
      </button>
    </div>`;
  lucide.createIcons();
}

function addExercise(dayIdx) {
  openExercisePicker(dayIdx);
}

async function deleteExerciseFromConfig(dayIdx, exIdx) {
  await deleteExercise(dayIdx, exIdx);
  renderConfigTab();
}

function moveExercise(dayIdx, exIdx, dir) {
  const data = getData();
  const exercises = data.routines[dayIdx].exercises;
  const newIdx = exIdx + dir;
  if (newIdx < 0 || newIdx >= exercises.length) return;
  [exercises[exIdx], exercises[newIdx]] = [exercises[newIdx], exercises[exIdx]];
  saveData(data);
  renderConfigTab();
  renderRoutineTab();
}

// ── Day-level CRUD ──────────────────────────────────────
const DAY_COLORS = [
  { label: 'Rojo',    val: '#e85c38' },
  { label: 'Azul',   val: '#38a8e8' },
  { label: 'Verde',  val: '#5ce838' },
  { label: 'Violeta',val: '#a855f7' },
  { label: 'Rosa',   val: '#ec4899' },
  { label: 'Naranja',val: '#f97316' },
  { label: 'Teal',   val: '#14b8a6' },
  { label: 'Amarillo',val: '#eab308' },
];
const DAY_NAMES = ['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo','Flexible'];

const FITNESS_EMOJIS = [
  { label: 'Fuerza',      emojis: ['💪','🏋️','🦾','🤸','🤼','🥊','🤺','🧗'] },
  { label: 'Piernas',     emojis: ['🦵','🦶','🏃','🚴','🧎','🤾','🏇','🦿'] },
  { label: 'Cardio',      emojis: ['🫀','🫁','⚡','🔥','💨','🏊','⛹️','🤽'] },
  { label: 'Core / Flex', emojis: ['🧘','📏','🎯','🩻','🦴','🧠','🩺','🌀'] },
  { label: 'General',     emojis: ['🏅','🎽','💯','🥇','🏆','✅','🌟','🎖️'] },
];

async function openDayEditor(dayIdx) {
  const isNew = dayIdx === -1;
  const data = getData();
  const d = isNew
    ? { name: '', day: 'Lunes', emoji: '💪', tip: '', exercises: [] }
    : data.routines[dayIdx];

  const dayOptions = DAY_NAMES.map(n =>
    `<option value="${n}" ${d.day === n ? 'selected' : ''}>${n}</option>`).join('');

  const emojiGrid = FITNESS_EMOJIS.map(cat => `
    <div style="margin-bottom:10px">
      <div style="font-size:10px;color:var(--muted);text-transform:uppercase;letter-spacing:.5px;margin-bottom:6px">${cat.label}</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        ${cat.emojis.map(e => `
          <button type="button" data-emoji="${e}"
            onclick="document.querySelectorAll('.ep-btn').forEach(b=>b.style.background='');
                     this.style.background='rgba(232,168,56,.25)';
                     document.getElementById('dEmVal').value=this.dataset.emoji;
                     document.getElementById('dEmPreview').textContent=this.dataset.emoji"
            class="ep-btn"
            style="width:38px;height:38px;border-radius:8px;border:1px solid var(--border);
              background:${e === d.emoji ? 'rgba(232,168,56,.25)' : 'var(--card2)'};
              font-size:20px;cursor:pointer;transition:background .15s;line-height:1">
            ${e}
          </button>`).join('')}
      </div>
    </div>`).join('');

  const { value: result } = await Swal.fire({
    title: isNew ? 'Nuevo día' : 'Editar día',
    showCancelButton: true,
    confirmButtonText: 'Guardar',
    cancelButtonText: 'Cancelar',
    width: '480px',
    html: `
      <div style="text-align:left;display:flex;flex-direction:column;gap:14px">
        <div style="display:grid;grid-template-columns:1fr auto;gap:10px;align-items:end">
          <div>
            <label class="field-label" style="display:block;margin-bottom:4px">Nombre del día</label>
            <input id="dN" class="field-input" value="${escHtml(d.name)}" placeholder="Ej: Hombros y Tríceps">
          </div>
          <div style="text-align:center">
            <label class="field-label" style="display:block;margin-bottom:4px">Emoji</label>
            <div id="dEmPreview" style="font-size:36px;line-height:1;padding:4px">${d.emoji}</div>
            <input id="dEmVal" type="hidden" value="${d.emoji}">
          </div>
        </div>
        <div>
          <label class="field-label" style="display:block;margin-bottom:4px">Día de la semana</label>
          <select id="dDay" class="field-input">${dayOptions}</select>
        </div>
        <div>
          <label class="field-label" style="display:block;margin-bottom:8px">Ícono</label>
          <div style="max-height:220px;overflow-y:auto;padding-right:4px">${emojiGrid}</div>
        </div>
        <div>
          <label class="field-label" style="display:block;margin-bottom:4px">Tip / consejo del día</label>
          <textarea id="dTip" class="field-input" rows="2" style="resize:vertical"
            placeholder="Consejo para este entrenamiento…">${escHtml(d.tip)}</textarea>
        </div>
      </div>`,
    preConfirm: () => {
      const name = document.getElementById('dN').value.trim();
      if (!name) { Swal.showValidationMessage('El nombre es obligatorio'); return false; }
      const emoji = document.getElementById('dEmVal').value || '💪';
      // shortName: last part after — or first word
      const shortName = name.includes('—') ? name.split('—').pop().trim() : name.split(' ').slice(0,2).join(' ');
      return {
        name, shortName,
        day: document.getElementById('dDay').value,
        emoji,
        tip: document.getElementById('dTip').value.trim(),
      };
    }
  });

  if (!result) return;
  const allData = getData();
  if (isNew) {
    // auto-assign color cycling through palette
    const color = DAY_COLORS[allData.routines.length % DAY_COLORS.length].val;
    allData.routines.push({ ...result, color, type: 'custom', exercises: [] });
  } else {
    Object.assign(allData.routines[dayIdx], result);
  }
  saveData(allData);
  if (activeDayIdx >= allData.routines.length) activeDayIdx = 0;
  renderRoutineTab();
  renderConfigTab();
  toast(isNew ? 'Día agregado' : 'Día actualizado', 'success');
}

async function deleteDay(dayIdx) {
  const data = getData();
  if (data.routines.length <= 1) return toast('Debe haber al menos un día', 'warning');
  const { isConfirmed } = await Swal.fire({
    title: '¿Eliminar este día?',
    text: `"${data.routines[dayIdx].name}" y todos sus ejercicios serán eliminados.`,
    showCancelButton: true,
    confirmButtonText: 'Eliminar',
    cancelButtonText: 'Cancelar',
    confirmButtonColor: '#e85c38'
  });
  if (!isConfirmed) return;
  data.routines.splice(dayIdx, 1);
  if (activeDayIdx >= data.routines.length) activeDayIdx = data.routines.length - 1;
  saveData(data);
  renderRoutineTab();
  renderConfigTab();
  toast('Día eliminado', 'success');
}

function moveDay(dayIdx, dir) {
  const data = getData();
  const newIdx = dayIdx + dir;
  if (newIdx < 0 || newIdx >= data.routines.length) return;
  [data.routines[dayIdx], data.routines[newIdx]] = [data.routines[newIdx], data.routines[dayIdx]];
  if (activeDayIdx === dayIdx) activeDayIdx = newIdx;
  else if (activeDayIdx === newIdx) activeDayIdx = dayIdx;
  saveData(data);
  renderRoutineTab();
  renderConfigTab();
}

async function resetRoutines() {
  const { isConfirmed } = await Swal.fire({
    title: '¿Restablecer rutinas?',
    text: 'Se perderán todos los cambios que hiciste a los ejercicios.',
    showCancelButton: true,
    confirmButtonText: 'Restablecer',
    cancelButtonText: 'Cancelar',
    confirmButtonColor: '#e85c38'
  });
  if (!isConfirmed) return;
  const data = getData();
  data.routines = JSON.parse(JSON.stringify(DEFAULT_ROUTINES));
  saveData(data);
  activeDayIdx = 0;
  renderRoutineTab();
  renderConfigTab();
  toast('Rutinas restablecidas', 'success');
}

async function clearWorkoutHistory() {
  const { isConfirmed } = await Swal.fire({
    title: '¿Eliminar historial?',
    text: 'Se borrarán todos los entrenamientos registrados. Esta acción no se puede deshacer.',
    showCancelButton: true,
    confirmButtonText: 'Eliminar',
    cancelButtonText: 'Cancelar',
    confirmButtonColor: '#e85c38'
  });
  if (!isConfirmed) return;
  const data = getData();
  data.workoutHistory = [];
  saveData(data);
  renderHeroStats();
  renderHeroSummary(data);
  renderPerfilTab();
  toast('Historial eliminado', 'success');
}

function exportData() {
  const data = getData();
  const date = new Date().toISOString().slice(0, 10);
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'fitnesspro_backup_' + date + '.json';
  a.click(); URL.revokeObjectURL(url);
}

function importData() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json,application/json';
  input.onchange = async () => {
    const file = input.files[0];
    if (!file) return;
    const text = await file.text();
    let imported;
    try { imported = JSON.parse(text); } catch { return toast('Archivo inválido', 'error'); }
    if (!imported.routines || !imported.settings) return toast('El archivo no es un backup válido de FitnessPro', 'error');
    const { isConfirmed } = await Swal.fire({
      title: '¿Importar datos?',
      text: 'Esto reemplazará todos tus datos actuales.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, importar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#e85c38'
    });
    if (!isConfirmed) return;
    // Preserve profile name if backup has none
    if (!imported.profile?.name) imported.profile = getData().profile;
    saveData(imported);
    toast('Datos importados correctamente', 'success');
    showApp();
    renderConfigTab();
  };
  input.click();
}

// ════════════════════════════════════════════════════════
// USER MENU
// ════════════════════════════════════════════════════════
async function editProfile() {
  const data = getData();
  const { value } = await Swal.fire({
    title: 'Editar perfil',
    showCancelButton: true,
    confirmButtonText: 'Guardar',
    cancelButtonText: 'Cancelar',
    html: `
      <div style="text-align:left;display:flex;flex-direction:column;gap:12px">
        <div>
          <label class="field-label" style="display:block;margin-bottom:4px">Nombre</label>
          <input id="pName" class="field-input" value="${escHtml(data.profile.name)}" placeholder="Tu nombre">
        </div>
      </div>`,
    preConfirm: () => {
      const name = document.getElementById('pName').value.trim();
      if (!name) { Swal.showValidationMessage('El nombre no puede estar vacío'); return false; }
      return { name };
    }
  });
  if (!value) return;
  data.profile.name = value.name;
  saveData(data);
  showApp();
  if (document.getElementById('tab-perfil').classList.contains('active')) renderPerfilTab();
  toast('Perfil actualizado', 'success');
}

// ════════════════════════════════════════════════════════
// UTILITIES
// ════════════════════════════════════════════════════════
function toast(msg, icon = 'success') {
  if (typeof Swal !== 'undefined') {
    Swal.fire({ toast: true, position: 'top-end', icon, title: msg, showConfirmButton: false, timer: 2500, timerProgressBar: true });
  } else {
    // Fallback nativo cuando Swal no está disponible
    const colors = { success: '#5ce838', error: '#e85c38', warning: '#e8a838', info: '#38a8e8' };
    const el = document.createElement('div');
    el.textContent = msg;
    el.style.cssText = `position:fixed;top:20px;right:20px;z-index:9999;padding:12px 20px;
      border-radius:12px;background:#1a1a1a;color:#f0f0f0;font-size:14px;font-weight:600;
      border-left:4px solid ${colors[icon]||'#e8a838'};box-shadow:0 4px 20px rgba(0,0,0,.5);
      max-width:300px;animation:none`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2500);
  }
}

function formatDate(iso, short = false) {
  const d = new Date(iso);
  if (short) return d.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit' });
  return d.toLocaleDateString('es-AR', { day: 'numeric', month: 'short', year: 'numeric' });
}

function escHtml(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ════════════════════════════════════════════════════════
// EXERCISE PROGRESS CHART
// ════════════════════════════════════════════════════════
let exProgressChartInstance = null;

function _parseReps(reps) {
  if (!reps) return null;
  const s = String(reps);
  const range = s.match(/^(\d+)-(\d+)/);
  if (range) return Math.round((+range[1] + +range[2]) / 2);
  const num = s.match(/^(\d+)/);
  return num ? +num[1] : null;
}

function populateExProgressSelect() {
  const data = getData();
  const select = document.getElementById('exProgressSelect');
  if (!select) return;
  // Incluir TODOS los ejercicios que aparezcan en el historial
  const names = new Set();
  (data.workoutHistory || []).forEach(entry => {
    (entry.exercises || []).forEach(ex => names.add(ex.name));
  });
  const current = select.value;
  select.innerHTML = '<option value="">— Seleccioná un ejercicio —</option>' +
    [...names].sort((a, b) => a.localeCompare(b, 'es'))
      .map(n => `<option value="${escHtml(n)}"${n === current ? ' selected' : ''}>${escHtml(n)}</option>`)
      .join('');
}

function renderExProgressChart() {
  const select = document.getElementById('exProgressSelect');
  const canvas = document.getElementById('exProgressChart');
  const emptyEl = document.getElementById('exProgressEmpty');
  if (!select || !canvas) return;
  if (exProgressChartInstance) { exProgressChartInstance.destroy(); exProgressChartInstance = null; }
  const exName = select.value;
  if (!exName) { canvas.style.display = 'none'; emptyEl.style.display = 'none'; return; }

  const data = getData();
  const weightPts = [], durationPts = [], repsPts = [];

  // Del más viejo al más nuevo
  ;[...(data.workoutHistory || [])].reverse().forEach(entry => {
    (entry.exercises || []).forEach(ex => {
      if (ex.name !== exName) return;
      const date = entry.date;
      if (ex.weight != null && ex.weight !== 'PC' && typeof ex.weight === 'number') {
        weightPts.push({ date, value: Math.round(ex.weight * 100) / 100 });
      } else if (ex.duration) {
        durationPts.push({ date, value: ex.duration });
      } else {
        const repsNum = _parseReps(ex.reps);
        if (repsNum && ex.sets) repsPts.push({ date, value: ex.sets * repsNum });
      }
    });
  });

  // Elegir el tipo de datos disponible
  let pts, color, bgColor, yLabel;
  if (weightPts.length) {
    pts = weightPts; color = '#38a8e8'; bgColor = 'rgba(56,168,232,0.1)';
    yLabel = v => (+v.toFixed(2)) + ' kg';
  } else if (durationPts.length) {
    pts = durationPts; color = '#5ce838'; bgColor = 'rgba(92,232,56,0.1)';
    yLabel = v => v + ' seg';
  } else if (repsPts.length) {
    pts = repsPts; color = '#e8a838'; bgColor = 'rgba(232,168,56,0.1)';
    yLabel = v => v + ' reps';
  } else {
    canvas.style.display = 'none'; emptyEl.style.display = 'block'; return;
  }

  canvas.style.display = 'block';
  emptyEl.style.display = 'none';
  exProgressChartInstance = new Chart(canvas, {
    type: 'line',
    data: {
      labels: pts.map(p => formatDate(p.date, true)),
      datasets: [{
        data: pts.map(p => p.value),
        borderColor: color, backgroundColor: bgColor,
        borderWidth: 2, pointBackgroundColor: color, pointRadius: 5,
        fill: true, tension: 0.3
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { color: '#888', font: { size: 11 } }, grid: { color: '#2a2a2a' } },
        y: { ticks: { color: '#888', font: { size: 11 }, callback: yLabel }, grid: { color: '#2a2a2a' } }
      }
    }
  });
}

// ════════════════════════════════════════════════════════
// SHARE WORKOUT
// ════════════════════════════════════════════════════════
async function shareWorkout() {
  const data = getData();
  const routine = data.routines[state.routineIdx];
  const elapsed = Math.round((Date.now() - state.startTime) / 60000);
  const muscles = [...new Set(routine.exercises.flatMap(e => e.muscles?.primary || []))];

  // Calcular peso total
  const totalKg = routine.exercises.reduce((sum, ex, i) => {
    const w = state.sessionWeights[i];
    if (!w || w === 'PC' || typeof w !== 'number') return sum;
    return sum + ex.sets * (parseFloat(ex.reps) || 0) * w;
  }, 0);
  const kgLabel = totalKg > 0
    ? (totalKg >= 1000 ? (totalKg / 1000).toFixed(1) + ' t' : Math.round(totalKg) + ' kg')
    : null;

  // ── Canvas card ──────────────────────────────────────
  const W = 640, H = 380, PAD = 48;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Fondo
  ctx.fillStyle = '#111111';
  ctx.fillRect(0, 0, W, H);

  // Borde superior con color de la rutina
  ctx.fillStyle = routine.color || '#e8a838';
  ctx.fillRect(0, 0, W, 7);

  // Línea divisora inferior de branding
  ctx.fillStyle = '#1e1e1e';
  ctx.fillRect(0, H - 44, W, 44);

  // Nombre de rutina
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 30px system-ui, -apple-system, sans-serif';
  ctx.fillText(routine.name, PAD, 68);

  // Fecha
  ctx.fillStyle = '#666666';
  ctx.font = '15px system-ui, -apple-system, sans-serif';
  ctx.fillText(new Date().toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' }), PAD, 96);

  // Separador
  ctx.strokeStyle = '#2a2a2a';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(PAD, 118); ctx.lineTo(W - PAD, 118); ctx.stroke();

  // Stats
  const accentColor = routine.color || '#e8a838';
  const stats = [
    { val: String(state.totalSets), label: 'SERIES' },
    { val: elapsed + ' min', label: 'DURACIÓN' },
  ];
  if (kgLabel) stats.push({ val: kgLabel, label: 'PESO TOTAL' });

  const colW = (W - PAD * 2) / stats.length;
  stats.forEach((s, i) => {
    const x = PAD + i * colW;
    ctx.fillStyle = accentColor;
    ctx.font = 'bold 40px system-ui, -apple-system, sans-serif';
    ctx.fillText(s.val, x, 178);
    ctx.fillStyle = '#666666';
    ctx.font = '12px system-ui, -apple-system, sans-serif';
    ctx.fillText(s.label, x, 200);
  });

  // Músculos
  if (muscles.length) {
    ctx.fillStyle = '#555555';
    ctx.font = '11px system-ui, -apple-system, sans-serif';
    ctx.fillText('MÚSCULOS', PAD, 240);
    ctx.fillStyle = '#cccccc';
    ctx.font = '14px system-ui, -apple-system, sans-serif';
    // Dibujar chips de músculos
    let chipX = PAD, chipY = 258;
    muscles.forEach(m => {
      const tw = ctx.measureText(m).width + 20;
      if (chipX + tw > W - PAD) { chipX = PAD; chipY += 28; }
      ctx.fillStyle = 'rgba(255,255,255,0.07)';
      ctx.beginPath();
      ctx.roundRect(chipX, chipY - 16, tw, 22, 11);
      ctx.fill();
      ctx.fillStyle = '#aaaaaa';
      ctx.fillText(m, chipX + 10, chipY);
      chipX += tw + 8;
    });
  }

  // Branding
  ctx.fillStyle = '#444444';
  ctx.font = 'bold 13px system-ui, -apple-system, sans-serif';
  ctx.fillText('FitnessPro', PAD, H - 15);
  ctx.fillStyle = '#333333';
  ctx.font = '12px system-ui, -apple-system, sans-serif';
  ctx.fillText('¡Seguí entrenando! 💪', W - PAD - ctx.measureText('¡Seguí entrenando! 💪').width, H - 15);

  // ── Compartir ────────────────────────────────────────
  const blob = await new Promise(res => canvas.toBlob(res, 'image/png'));
  const file = new File([blob], 'entrenamiento.png', { type: 'image/png' });

  const shareText = `🏋️ ${routine.name}\n✅ ${state.totalSets} series · ⏱ ${elapsed} min${kgLabel ? ' · 🏆 ' + kgLabel : ''}${muscles.length ? '\n💪 ' + muscles.join(', ') : ''}\n\n#FitnessPro`;

  if (navigator.share && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ title: `¡Completé ${routine.name}!`, text: shareText, files: [file] });
      return;
    } catch (e) { if (e.name === 'AbortError') return; }
  }
  if (navigator.share) {
    try {
      await navigator.share({ title: `¡Completé ${routine.name}!`, text: shareText });
      return;
    } catch (e) { if (e.name === 'AbortError') return; }
  }
  // Fallback: clipboard
  try {
    await navigator.clipboard.writeText(shareText);
    toast('Texto copiado al portapapeles 📋', 'success');
  } catch (e) {
    toast('No se pudo compartir', 'warning');
  }
}

// ════════════════════════════════════════════════════════
// SERVICE WORKER REGISTRATION
// ════════════════════════════════════════════════════════
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(err => {
      console.warn('SW registration failed:', err);
    });
  });
}

// ════════════════════════════════════════════════════════
// START
// ════════════════════════════════════════════════════════
init().catch(e => { console.error('init failed:', e); try { showApp(); } catch(e2) {} });
