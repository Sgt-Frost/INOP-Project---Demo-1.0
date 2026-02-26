// chapters-data.js — datos embebidos, sin import/export

const CHAPTERS_INDEX = [
    { id: "chapter-1", title: "El Impacto de Zeledón", year: 1912, thumbnail: "assets/images/chapter1-thumb.jpg" },
    { id: "chapter-2", title: "La Forja en México", year: 1921, thumbnail: "assets/images/chapter2-thumb.jpg" },
    { id: "chapter-3", title: "El Alzamiento en San Albino", year: 1926, thumbnail: "assets/images/chapter3-thumb.jpg" },
    { id: "chapter-4", title: "La Semilla de Resistencia", year: 1927, thumbnail: "assets/images/chapter4-thumb.jpg" },
    { id: "chapter-5", title: "El Magnicidio y Legado", year: 1934, thumbnail: "assets/images/chapter5-thumb.jpg" }
];

const CHAPTERS_DATA = {

    "chapter-1": {
        id: "chapter-1",
        title: "1912 – El Impacto de Zeledón: La Semilla de la Resistencia",
        scenes: [
            {
                id: "scene-01",
                background: "data/imagen/cap,1/cap 1.jpeg",
                dialogue: [
                    { speaker: "Narrador", text: "1912. Niquinohomo. Augusto Nicolás Calderón Sandino tiene apenas 17 años." },
                    { speaker: "Sandino Joven", text: "El ruido de las carretas... algo está pasando en el pueblo. Dicen que los Marines traen un trofeo de guerra.", portrait: "data/imagen/cap,1/sandino joven.jpeg" }
                ],
                choices: [{ text: "Acercarse a ver el espectáculo.", nextSceneId: "scene-02-zeledon", effect: { courage: 1 } }]
            },
            {
                id: "scene-02-zeledon",
                background: "data/imagen/cap,1/cap 1.jpeg",
                dialogue: [
                    { speaker: "Narrador", text: "Sandino presencia un espectáculo dantesco: el cadáver del General Benjamín Zeledón es arrastrado en una carreta por los Marines tras la Batalla de Coyotepe." },
                    { speaker: "Sandino Joven", text: "¡Es el General Zeledón! Lo exhiben como un animal para asustarnos... ver a un compatriota humillado así por extranjeros me quema por dentro.", portrait: "data/imagen/cap,1/sandino joven.jpeg" },
                    { speaker: "Narrador", text: "En este momento, algo se quiebra y se forja a la vez en el corazón del joven Augusto." }
                ],
                choices: [
                    { text: "Comprender que la soberanía se defiende con la vida.", nextSceneId: "scene-03-awakening", effect: { wisdom: 2, patriotism: 2 } }
                ]
            },
            {
                id: "scene-03-awakening",
                background: "data/imagen/cap,1/cap 1.jpeg",
                dialogue: [
                    { speaker: "Sandino Joven", text: "La soberanía no es un concepto abstracto. Es algo por lo cual debemos estar dispuestos a morir.", portrait: "data/imagen/cap,1/sandino joven.jpeg" },
                    { speaker: "Sistema", text: "Capítulo 1 completado. Has presenciado el 'despertar de conciencia' que marcará el destino de Nicaragua." }
                ],
                choices: [{ text: "Continuar hacia el exilio.", nextSceneId: "END_CHAPTER", effect: {} }]
            }
        ]
    },

    "chapter-2": {
        id: "chapter-2",
        title: "1921 - 1926 – El Exilio y la Forja Ideológica en México",
        scenes: [
            {
                id: "scene-01",
                background: "data/imagen/cap.2/cap 2.jpeg",
                dialogue: [
                    { speaker: "Narrador", text: "Tras un incidente en su pueblo, Sandino recorre Centroamérica y termina trabajando en las zonas petroleras de la Huasteca, México." },
                    { speaker: "Sandino Obrero", text: "Este país está en llamas con su propia Revolución. Aquí se respira lucha y justicia social.", portrait: "data/imagen/cap.2/sandino obrero .jpeg" }
                ],
                choices: [{ text: "Empaparse de las corrientes revolucionarias.", nextSceneId: "scene-02-ideology", effect: { wisdom: 2 } }]
            },
            {
                id: "scene-02-ideology",
                background: "data/imagen/cap.2/cap 2.jpeg",
                dialogue: [
                    { speaker: "Narrador", text: "Sandino escucha a líderes anarcosindicalistas y antiimperialistas en las minas y campos petroleros." },
                    { speaker: "Sandino Obrero", text: "No basta con expulsar al invasor. Debemos soñar con una justicia profunda para los campesinos y obreros.", portrait: "data/imagen/cap.2/sandino obrero .jpeg" },
                    { speaker: "Narrador", text: "Su voluntad se estructura: Nicaragua necesita más que un cambio de gobierno." }
                ],
                choices: [
                    { text: "Preparar el regreso con ahorros y un ideal claro.", nextSceneId: "scene-03-decision", effect: { wisdom: 1, courage: 1 } }
                ]
            },
            {
                id: "scene-03-decision",
                background: "data/imagen/cap.2/cap 2.jpeg",
                dialogue: [
                    { speaker: "Sandino Obrero", text: "He ahorrado cada centavo. Mi patria me llama, y esta vez no volveré solo a trabajar.", portrait: "data/imagen/cap.2/sandino obrero .jpeg" },
                    { speaker: "Sistema", text: "Capítulo 2 completado. La forja ideológica ha terminado; el líder ha nacido." }
                ],
                choices: [{ text: "Volver a Nicaragua.", nextSceneId: "END_CHAPTER", effect: {} }]
            }
        ]
    },

    "chapter-3": {
        id: "chapter-3",
        title: "1926 – El Regreso y el Alzamiento en San Albino",
        scenes: [
            {
                id: "scene-01",
                background: "data/imagen/cap.3/cap3.jpeg",
                dialogue: [
                    { speaker: "Narrador", text: "1926. Sandino consigue empleo en las minas de oro de San Albino con sus propios ahorros." },
                    { speaker: "Sandino Minero", text: "Tengo unos 500 dólares ahorrados. Es hora de comprar armas a los contrabandistas hondureños.", portrait: "data/imagen/cap.3/sandino lider minero .jpeg" }
                ],
                choices: [{ text: "Organizar a los mineros.", nextSceneId: "scene-02-miners", effect: { leadership: 2 } }]
            },
            {
                id: "scene-02-miners",
                background: "data/imagen/cap.3/cap3.jpeg",
                dialogue: [
                    { speaker: "Narrador", text: "Sandino convence a un grupo de mineros para levantarse en armas contra el régimen títere." },
                    { speaker: "Sandino Minero", text: "Somos 29... pero con nosotros viene la razón. Estos cerros serán testigos de nuestra voluntad.", portrait: "data/imagen/cap.3/sandino lider minero .jpeg" }
                ],
                choices: [
                    { text: "Atacar el cuartel más cercano.", nextSceneId: "scene-03-victory", effect: { courage: 2 } }
                ]
            },
            {
                id: "scene-03-victory",
                background: "data/imagen/cap.3/cap3.jpeg",
                dialogue: [
                    { speaker: "Sandino Líder", text: "Nuestra lucha es por la nación, no por los partidos. ¡A las armas!", portrait: "data/imagen/cap.3/sandino lider minero .jpeg" },
                    { speaker: "Sistema", text: "Capítulo 3 completado. Los '29 mineros' han dado el primer paso hacia la gloria." }
                ],
                choices: [{ text: "Hacia la resistencia en las montañas.", nextSceneId: "END_CHAPTER", effect: {} }]
            }
        ]
    },

    "chapter-4": {
        id: "chapter-4",
        title: "1927 - 1932 – La Guerra de Guerrillas y el EDSN",
        scenes: [
            {
                id: "scene-01",
                background: "data/imagen/cap.4/cap4.jpeg",
                dialogue: [
                    { speaker: "Narrador", text: "1927. El General Moncada acepta el Pacto del Espino Negro para desarmarse ante EE. UU. a cambio de prebendas." },
                    { speaker: "Sandino Rebelde", text: "¿Desarmarnos por unos pesos? ¡Yo no me vendo ni me rindo!", portrait: "data/imagen/cap.4/sandino general hombres libres.jpeg" }
                ],
                choices: [{ text: "Rebelarse contra el pacto y retirarse a las montañas.", nextSceneId: "scene-02-guerrilla", effect: { honor: 5, courage: 3 } }]
            },
            {
                id: "scene-02-guerrilla",
                background: "data/imagen/cap.4/cap4.jpeg",
                dialogue: [
                    { speaker: "Narrador", text: "Funda el Ejército Defensor de la Soberanía Nacional (EDSN) en 'El Chipote'. Comienza la guerra de guerrillas." },
                    { speaker: "Sandino General", text: "Ataques rápidos, 'bombas de pedal'. Usamos chatarra y dinamita... el invasor se empantana en nuestras montañas.", portrait: "data/imagen/cap.4/sandino general hombres libres.jpeg" },
                    { speaker: "Narrador", text: "El mundo empieza a llamarlo el 'General de Hombres Libres'." }
                ],
                choices: [
                    { text: "Mantener la moral alta pese a la persecución.", nextSceneId: "scene-03-victory", effect: { leadership: 2, courage: 2 } }
                ]
            },
            {
                id: "scene-03-victory",
                background: "data/imagen/cap.4/cap4.jpeg",
                dialogue: [
                    { speaker: "Sandino General", text: "1933. El desgaste y la crisis en su país obligan a los Marines a abandonar Nicaragua. ¡Lo logramos!", portrait: "data/imagen/cap.4/sandino general hombres libres.jpeg" },
                    { speaker: "Sistema", text: "Capítulo 4 completado. Las tropas extranjeras se retiran ante la dignidad de un pueblo." }
                ],
                choices: [{ text: "Buscar la paz definitiva.", nextSceneId: "END_CHAPTER", effect: {} }]
            }
        ]
    },

    "chapter-5": {
        id: "chapter-5",
        title: "1933 - 1934 – El Retiro de los Marines y la Traición de Somoza",
        scenes: [
            {
                id: "scene-01",
                background: "data/imagen/cap.5/cap5.jpeg",
                dialogue: [
                    { speaker: "Narrador", text: "1933. Sandino ha logrado lo imposible: el último Marine abandona suelo nicaragüense. Se firman los convenios de paz." },
                    { speaker: "Sandino General", text: "Mi deber era sacar al invasor. Ahora, lo que queda es trabajar la tierra en cooperativas.", portrait: "data/imagen/cap.5/sandino en el palacio .jpeg" }
                ],
                choices: [{ text: "Viajar a Managua para la cena de paz.", nextSceneId: "scene-02-betrayal", effect: { diplomacy: 2 } }]
            },
            {
                id: "scene-02-betrayal",
                background: "data/imagen/cap.5/cap5.jpeg",
                dialogue: [
                    { speaker: "Narrador", text: "21 de febrero de 1934. Tras cenar en el Palacio Presidencial, el auto de Sandino es detenido por la Guardia Nacional bajo órdenes de Anastasio Somoza García." },
                    { speaker: "Somoza García", text: "Vayan y asesinen a Sandino. No podemos permitir que su sombra siga creciendo.", portrait: "data/imagen/cap.5/el traidor somoza.jpeg" },
                    { speaker: "Narrador", text: "Sandino, sus generales y su hermano son fusilados esa misma noche en La Loma." }
                ],
                choices: [
                    { text: "Ver la semilla del legado.", nextSceneId: "scene-03-legend", effect: { wisdom: 3 } }
                ]
            },
            {
                id: "scene-03-legend",
                background: "data/imagen/cap.5/cap5.jpeg",
                dialogue: [
                    { speaker: "Sandino Paz", text: "Muero, pero mi causa vivirá... Nicaragua recordará quiénes la amaron y quiénes la vendieron.", portrait: "data/imagen/cap.5/sandino en el palacio .jpeg" },
                    { speaker: "Narrador", text: "Fusilaron al hombre, pero sembraron al mito. El General de Hombres Libres es hoy el símbolo de la dignidad nicaragüense." },
                    { speaker: "Sistema", text: "Historia completada. Has recorrido el camino de Sandino: de la chispa al legado eterno." }
                ],
                choices: [{ text: "Volver al Inicio", nextSceneId: "END_CHAPTER", effect: {} }]
            }
        ]
    }

};
