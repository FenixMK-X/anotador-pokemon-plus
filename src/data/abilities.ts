export interface Ability {
  id: string;
  name: string;
  nameEs: string;
  description: string;
  isHidden?: boolean;
}

export const ABILITIES: Ability[] = [
  // Habilidades comunes
  { id: 'overgrow', name: 'Overgrow', nameEs: 'Espesura', description: 'Potencia los movimientos de tipo Planta cuando los PS son bajos.' },
  { id: 'blaze', name: 'Blaze', nameEs: 'Mar Llamas', description: 'Potencia los movimientos de tipo Fuego cuando los PS son bajos.' },
  { id: 'torrent', name: 'Torrent', nameEs: 'Torrente', description: 'Potencia los movimientos de tipo Agua cuando los PS son bajos.' },
  { id: 'swarm', name: 'Swarm', nameEs: 'Enjambre', description: 'Potencia los movimientos de tipo Bicho cuando los PS son bajos.' },
  
  // Habilidades de clima
  { id: 'drizzle', name: 'Drizzle', nameEs: 'Llovizna', description: 'Invoca lluvia al entrar en combate.' },
  { id: 'drought', name: 'Drought', nameEs: 'Sequía', description: 'Invoca sol intenso al entrar en combate.' },
  { id: 'sand-stream', name: 'Sand Stream', nameEs: 'Chorro Arena', description: 'Invoca tormenta de arena al entrar en combate.' },
  { id: 'snow-warning', name: 'Snow Warning', nameEs: 'Nevada', description: 'Invoca granizo al entrar en combate.' },
  { id: 'electric-surge', name: 'Electric Surge', nameEs: 'Electrogénesis', description: 'Crea un campo eléctrico al entrar en combate.' },
  { id: 'psychic-surge', name: 'Psychic Surge', nameEs: 'Psicogénesis', description: 'Crea un campo psíquico al entrar en combate.' },
  { id: 'grassy-surge', name: 'Grassy Surge', nameEs: 'Herbogénesis', description: 'Crea un campo de hierba al entrar en combate.' },
  { id: 'misty-surge', name: 'Misty Surge', nameEs: 'Nebulogénesis', description: 'Crea un campo de niebla al entrar en combate.' },
  
  // Habilidades de inmunidad
  { id: 'levitate', name: 'Levitate', nameEs: 'Levitación', description: 'Inmune a movimientos de tipo Tierra.' },
  { id: 'flash-fire', name: 'Flash Fire', nameEs: 'Absorbe Fuego', description: 'Inmune al tipo Fuego y potencia movimientos de Fuego propios.' },
  { id: 'water-absorb', name: 'Water Absorb', nameEs: 'Absorbe Agua', description: 'Recupera PS al recibir movimientos de tipo Agua.' },
  { id: 'volt-absorb', name: 'Volt Absorb', nameEs: 'Absorbe Elec', description: 'Recupera PS al recibir movimientos de tipo Eléctrico.' },
  { id: 'lightning-rod', name: 'Lightning Rod', nameEs: 'Pararrayos', description: 'Atrae movimientos Eléctricos y sube Ataque Especial.' },
  { id: 'storm-drain', name: 'Storm Drain', nameEs: 'Colector', description: 'Atrae movimientos de Agua y sube Ataque Especial.' },
  { id: 'motor-drive', name: 'Motor Drive', nameEs: 'Electromotor', description: 'Inmune a Eléctrico y sube Velocidad.' },
  { id: 'sap-sipper', name: 'Sap Sipper', nameEs: 'Herbívoro', description: 'Inmune a Planta y sube Ataque.' },
  
  // Habilidades de batalla
  { id: 'intimidate', name: 'Intimidate', nameEs: 'Intimidación', description: 'Baja el Ataque del rival al entrar en combate.' },
  { id: 'moxie', name: 'Moxie', nameEs: 'Autoestima', description: 'Sube el Ataque al derrotar a un rival.' },
  { id: 'beast-boost', name: 'Beast Boost', nameEs: 'Ultraimpulso', description: 'Sube la estadística más alta al derrotar a un rival.' },
  { id: 'speed-boost', name: 'Speed Boost', nameEs: 'Impulso', description: 'Sube la Velocidad cada turno.' },
  { id: 'huge-power', name: 'Huge Power', nameEs: 'Potencia', description: 'Duplica el Ataque.' },
  { id: 'pure-power', name: 'Pure Power', nameEs: 'Energía Pura', description: 'Duplica el Ataque.' },
  { id: 'adaptability', name: 'Adaptability', nameEs: 'Adaptable', description: 'Aumenta la bonificación STAB de 1.5x a 2x.' },
  { id: 'technician', name: 'Technician', nameEs: 'Experto', description: 'Potencia movimientos de 60 de potencia o menos.' },
  { id: 'sheer-force', name: 'Sheer Force', nameEs: 'Potencia Bruta', description: 'Aumenta daño de movimientos con efectos secundarios, pero los anula.' },
  { id: 'tough-claws', name: 'Tough Claws', nameEs: 'Garra Dura', description: 'Potencia movimientos de contacto.' },
  { id: 'strong-jaw', name: 'Strong Jaw', nameEs: 'Mandíbula Fuerte', description: 'Potencia movimientos de mordisco.' },
  { id: 'iron-fist', name: 'Iron Fist', nameEs: 'Puño Férreo', description: 'Potencia movimientos de puñetazo.' },
  { id: 'reckless', name: 'Reckless', nameEs: 'Audaz', description: 'Potencia movimientos con retroceso.' },
  { id: 'hustle', name: 'Hustle', nameEs: 'Entusiasmo', description: 'Aumenta Ataque pero baja Precisión.' },
  { id: 'guts', name: 'Guts', nameEs: 'Agallas', description: 'Sube Ataque al tener un estado alterado.' },
  { id: 'marvel-scale', name: 'Marvel Scale', nameEs: 'Escama Especial', description: 'Sube Defensa al tener un estado alterado.' },
  { id: 'quick-feet', name: 'Quick Feet', nameEs: 'Pies Rápidos', description: 'Sube Velocidad al tener un estado alterado.' },
  
  // Habilidades defensivas
  { id: 'multiscale', name: 'Multiscale', nameEs: 'Multiescamas', description: 'Reduce el daño recibido con los PS al máximo.' },
  { id: 'sturdy', name: 'Sturdy', nameEs: 'Robustez', description: 'No puede ser noqueado de un golpe con PS llenos.' },
  { id: 'magic-guard', name: 'Magic Guard', nameEs: 'Muro Mágico', description: 'Solo recibe daño de ataques directos.' },
  { id: 'wonder-guard', name: 'Wonder Guard', nameEs: 'Superguarda', description: 'Solo recibe daño de movimientos supereficaces.' },
  { id: 'magic-bounce', name: 'Magic Bounce', nameEs: 'Espejo Mágico', description: 'Refleja movimientos de estado.' },
  { id: 'unaware', name: 'Unaware', nameEs: 'Ignorante', description: 'Ignora los cambios de estadísticas del rival.' },
  { id: 'regenerator', name: 'Regenerator', nameEs: 'Regeneración', description: 'Recupera 1/3 de PS al retirarse.' },
  { id: 'natural-cure', name: 'Natural Cure', nameEs: 'Cura Natural', description: 'Cura estados al retirarse.' },
  { id: 'immunity', name: 'Immunity', nameEs: 'Inmunidad', description: 'Inmune a envenenamiento.' },
  { id: 'limber', name: 'Limber', nameEs: 'Flexibilidad', description: 'Inmune a parálisis.' },
  { id: 'insomnia', name: 'Insomnia', nameEs: 'Insomnio', description: 'Inmune a sueño.' },
  { id: 'vital-spirit', name: 'Vital Spirit', nameEs: 'Espíritu Vital', description: 'Inmune a sueño.' },
  { id: 'own-tempo', name: 'Own Tempo', nameEs: 'Ritmo Propio', description: 'Inmune a confusión.' },
  { id: 'oblivious', name: 'Oblivious', nameEs: 'Despistado', description: 'Inmune a enamoramiento e intimidación.' },
  { id: 'inner-focus', name: 'Inner Focus', nameEs: 'Foco Interno', description: 'Inmune a retroceso e intimidación.' },
  { id: 'clear-body', name: 'Clear Body', nameEs: 'Cuerpo Puro', description: 'Impide que le bajen las estadísticas.' },
  { id: 'white-smoke', name: 'White Smoke', nameEs: 'Humo Blanco', description: 'Impide que le bajen las estadísticas.' },
  { id: 'full-metal-body', name: 'Full Metal Body', nameEs: 'Metálico', description: 'Impide que le bajen las estadísticas.' },
  { id: 'shadow-tag', name: 'Shadow Tag', nameEs: 'Sombra Trampa', description: 'Impide que el rival huya o se retire.' },
  { id: 'arena-trap', name: 'Arena Trap', nameEs: 'Trampa Arena', description: 'Impide huir a Pokémon terrestres.' },
  { id: 'magnet-pull', name: 'Magnet Pull', nameEs: 'Imán', description: 'Impide huir a Pokémon de tipo Acero.' },
  
  // Habilidades de prioridad
  { id: 'prankster', name: 'Prankster', nameEs: 'Bromista', description: 'Da prioridad +1 a movimientos de estado.' },
  { id: 'gale-wings', name: 'Gale Wings', nameEs: 'Alas Vendaval', description: 'Da prioridad +1 a movimientos Volador con PS llenos.' },
  { id: 'triage', name: 'Triage', nameEs: 'Triaje', description: 'Da prioridad +3 a movimientos curativos.' },
  
  // Habilidades de tipo
  { id: 'protean', name: 'Protean', nameEs: 'Mutatipo', description: 'Cambia al tipo del movimiento usado.' },
  { id: 'libero', name: 'Libero', nameEs: 'Líbero', description: 'Cambia al tipo del movimiento usado.' },
  { id: 'pixilate', name: 'Pixilate', nameEs: 'Piel Feérica', description: 'Convierte movimientos Normal a Hada y los potencia.' },
  { id: 'aerilate', name: 'Aerilate', nameEs: 'Piel Celeste', description: 'Convierte movimientos Normal a Volador y los potencia.' },
  { id: 'refrigerate', name: 'Refrigerate', nameEs: 'Piel Helada', description: 'Convierte movimientos Normal a Hielo y los potencia.' },
  { id: 'galvanize', name: 'Galvanize', nameEs: 'Piel Eléctrica', description: 'Convierte movimientos Normal a Eléctrico y los potencia.' },
  { id: 'normalize', name: 'Normalize', nameEs: 'Normalidad', description: 'Todos los movimientos se vuelven de tipo Normal.' },
  
  // Habilidades de contacto
  { id: 'static', name: 'Static', nameEs: 'Elec Estática', description: 'Puede paralizar al contacto.' },
  { id: 'poison-point', name: 'Poison Point', nameEs: 'Punto Tóxico', description: 'Puede envenenar al contacto.' },
  { id: 'flame-body', name: 'Flame Body', nameEs: 'Cuerpo Llama', description: 'Puede quemar al contacto.' },
  { id: 'effect-spore', name: 'Effect Spore', nameEs: 'Efecto Espora', description: 'Puede causar parálisis, sueño o veneno al contacto.' },
  { id: 'rough-skin', name: 'Rough Skin', nameEs: 'Piel Tosca', description: 'Daña al rival que hace contacto.' },
  { id: 'iron-barbs', name: 'Iron Barbs', nameEs: 'Punta Acero', description: 'Daña al rival que hace contacto.' },
  { id: 'cute-charm', name: 'Cute Charm', nameEs: 'Encanto', description: 'Puede enamorar al contacto.' },
  
  // Habilidades especiales
  { id: 'skill-link', name: 'Skill Link', nameEs: 'Encadenado', description: 'Los movimientos multi-golpe siempre golpean 5 veces.' },
  { id: 'compound-eyes', name: 'Compound Eyes', nameEs: 'Ojo Compuesto', description: 'Aumenta la Precisión.' },
  { id: 'no-guard', name: 'No Guard', nameEs: 'Indefenso', description: 'Todos los movimientos aciertan, propios y del rival.' },
  { id: 'serene-grace', name: 'Serene Grace', nameEs: 'Dicha', description: 'Duplica la probabilidad de efectos secundarios.' },
  { id: 'super-luck', name: 'Super Luck', nameEs: 'Afortunado', description: 'Aumenta ratio de golpe crítico.' },
  { id: 'sniper', name: 'Sniper', nameEs: 'Francotirador', description: 'Potencia los golpes críticos.' },
  { id: 'analytic', name: 'Analytic', nameEs: 'Cálculo Final', description: 'Potencia el movimiento si el usuario ataca último.' },
  { id: 'contrary', name: 'Contrary', nameEs: 'Respondón', description: 'Invierte los cambios de estadísticas.' },
  { id: 'simple', name: 'Simple', nameEs: 'Simple', description: 'Duplica los cambios de estadísticas.' },
  { id: 'moody', name: 'Moody', nameEs: 'Veleta', description: 'Sube mucho una estadística y baja otra cada turno.' },
  { id: 'trace', name: 'Trace', nameEs: 'Calco', description: 'Copia la habilidad del rival.' },
  { id: 'imposter', name: 'Imposter', nameEs: 'Impostor', description: 'Se transforma en el rival al entrar.' },
  { id: 'illusion', name: 'Illusion', nameEs: 'Ilusión', description: 'Aparece como el último Pokémon del equipo.' },
  { id: 'forecast', name: 'Forecast', nameEs: 'Predicción', description: 'Cambia de tipo según el clima.' },
  { id: 'flower-gift', name: 'Flower Gift', nameEs: 'Don Floral', description: 'Potencia Ataque y Def. Esp. del equipo con sol.' },
  { id: 'solar-power', name: 'Solar Power', nameEs: 'Poder Solar', description: 'Sube Ataque Esp. con sol pero pierde PS.' },
  { id: 'chlorophyll', name: 'Chlorophyll', nameEs: 'Clorofila', description: 'Duplica Velocidad con sol.' },
  { id: 'swift-swim', name: 'Swift Swim', nameEs: 'Nado Rápido', description: 'Duplica Velocidad con lluvia.' },
  { id: 'sand-rush', name: 'Sand Rush', nameEs: 'Ímpetu Arena', description: 'Duplica Velocidad con tormenta de arena.' },
  { id: 'slush-rush', name: 'Slush Rush', nameEs: 'Quitanieves', description: 'Duplica Velocidad con granizo.' },
  { id: 'rain-dish', name: 'Rain Dish', nameEs: 'Cura Lluvia', description: 'Recupera PS con lluvia.' },
  { id: 'dry-skin', name: 'Dry Skin', nameEs: 'Piel Seca', description: 'Recupera PS con lluvia, pierde PS con sol. Inmune a Agua.' },
  { id: 'ice-body', name: 'Ice Body', nameEs: 'Gélido', description: 'Recupera PS con granizo.' },
  { id: 'hydration', name: 'Hydration', nameEs: 'Hidratación', description: 'Cura estados con lluvia.' },
  { id: 'leaf-guard', name: 'Leaf Guard', nameEs: 'Defensa Hoja', description: 'Previene estados alterados con sol.' },
  
  // Habilidades ocultas populares
  { id: 'protean', name: 'Protean', nameEs: 'Mutatipo', description: 'Cambia al tipo del movimiento usado.', isHidden: true },
  { id: 'hidden-power', name: 'Multiscale', nameEs: 'Multiescamas', description: 'Reduce daño con PS llenos.', isHidden: true },
  { id: 'unburden', name: 'Unburden', nameEs: 'Liviano', description: 'Duplica Velocidad al perder el objeto equipado.' },
  { id: 'harvest', name: 'Harvest', nameEs: 'Cosecha', description: 'Puede recuperar bayas consumidas.' },
  { id: 'pickpocket', name: 'Pickpocket', nameEs: 'Hurto', description: 'Roba el objeto del rival al contacto.' },
  { id: 'magician', name: 'Magician', nameEs: 'Prestidigitador', description: 'Roba el objeto del rival al atacar.' },
  { id: 'defiant', name: 'Defiant', nameEs: 'Competitivo', description: 'Sube Ataque x2 cuando le bajan estadísticas.' },
  { id: 'competitive', name: 'Competitive', nameEs: 'Tenacidad', description: 'Sube Ataque Esp. x2 cuando le bajan estadísticas.' },
  
  // Habilidades de forma/mega
  { id: 'mega-launcher', name: 'Mega Launcher', nameEs: 'Megadisparador', description: 'Potencia movimientos de aura y pulso.' },
  { id: 'parental-bond', name: 'Parental Bond', nameEs: 'Amor Filial', description: 'Ataca dos veces por turno.' },
  { id: 'aerilate', name: 'Aerilate', nameEs: 'Piel Celeste', description: 'Convierte Normal a Volador y potencia.' },
  { id: 'dark-aura', name: 'Dark Aura', nameEs: 'Aura Oscura', description: 'Potencia movimientos Siniestro de todos.' },
  { id: 'fairy-aura', name: 'Fairy Aura', nameEs: 'Aura Feérica', description: 'Potencia movimientos Hada de todos.' },
  
  // Nuevas habilidades Gen 8+
  { id: 'intrepid-sword', name: 'Intrepid Sword', nameEs: 'Espada Indomable', description: 'Sube Ataque al entrar en combate.' },
  { id: 'dauntless-shield', name: 'Dauntless Shield', nameEs: 'Escudo Recio', description: 'Sube Defensa al entrar en combate.' },
  { id: 'neutralizing-gas', name: 'Neutralizing Gas', nameEs: 'Gas Reactivo', description: 'Anula las habilidades de todos en el campo.' },
  { id: 'gorilla-tactics', name: 'Gorilla Tactics', nameEs: 'Monotema', description: 'Sube Ataque pero solo puede usar un movimiento.' },
  { id: 'mirror-armor', name: 'Mirror Armor', nameEs: 'Coraza Reflejo', description: 'Refleja bajadas de estadísticas al rival.' },
  { id: 'ice-scales', name: 'Ice Scales', nameEs: 'Escama de Hielo', description: 'Reduce daño de movimientos especiales a la mitad.' },
  { id: 'ice-face', name: 'Ice Face', nameEs: 'Cara de Hielo', description: 'Bloquea un ataque físico una vez.' },
  { id: 'libero', name: 'Libero', nameEs: 'Líbero', description: 'Cambia al tipo del movimiento usado.' },
];
