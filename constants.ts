import { Animal, TeamMember, DonationMethod } from './types';
import { RATONA_MYSTERY_IMAGE } from './data/mysteryCat';

export const ANIMALS: Animal[] = [
  {
    id: '1',
    name: 'Maíz',
    species: 'Perro',
    breed: 'Mestizo',
    age: '4 años',
    gender: 'Macho',
    size: 'Grande',
    imageUrl: 'https://raw.githubusercontent.com/CColladoR/apa/refs/heads/main/Maiz.jpg',
    description: 'Maíz es un perro súper casero que busca urgentemente un hogar. Ha trabajado mucho sus miedos y es un perro agradecido y listo para aprender.',
    story: 'Maíz es un perro super casero, se fue adoptado con 3 meses (en 2021) y lo devolvieron en otoño de 2023 con un cuadro de ansiedad importante. La familia no supo educarle y en lugar de trabajar con el desde una parte positiva, lo hicieron con castigos, encierros y ansiedad. Eso provocó que Maíz volviera muy vulnerable, sin entender nada y que estuviera varios meses en shock, apático y llorando de pena💔\n\nDesde que nos lo devolvieron, se encuentra en una residencia canina donde hemos trabajado con especialistas sus miedos y su frustración, además de que le han enseñado muchos trucos que le motivan en el día a día y hacen su estancia más amena. De hecho, vuelve a ser el perrito contento que era, pero no deja de estar en una residencia...es decir, como perro que siempre ha vivido en una casa, le esta afectando el vivir en un chenil 😞\n\nSabemos que por tamaño y por no ser "un bebé pequeño" sus solicitudes de adopción o acogida temporal son NULAS. Pero no por ello vamos a dejar de intentarlo, así que: buscamos sacarlo de allí bien como casa de acogida o bien con adopción definitiva 🙏🏻\n\nEsto no es un juego, hablamos de una vida que, a su corta edad, ya ha sido dañada. Los casi de perros devueltos a las protectoras son muy sensibles puesto que el animal es muy consciente del abandono y, siendo totalmente casero, tiene que pasar a vivir en un chenil de una residencia canina donde se pierden todas las comodidades de un hogar, generando en ellos un shock y adaptación brutal. Necesitamos que las personas que estén interesadas en ayudar tengan muy claro que se necesita paciencia y conectar desde el cariño con el animal para poco a poco ir enseñándole que no volverá a pasar por ese shock, que no todos somos malos y que puede llevar de nuevo una vida feliz 🥹',
    status: 'Busca acogida urgente',
    secondaryStatuses: ['En Adopción', 'En residencia'],
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'No',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Sí'
    }
  },
  {
    id: '2',
    name: 'Brie',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Siamés',
    age: '1.5 años',
    gender: 'Hembra',
    size: '3kg',
    imageUrl: 'https://raw.githubusercontent.com/CColladoR/apa/refs/heads/main/Brie.jpg',
    description: 'Actualmente me encuentro en una casa de acogida en Madrid. ¡Ya estoy lista para encontrar a mi familia definitiva!',
    story: 'Brie llegó a nosotras pesando solamente 1kg (siendo gata adulta) en un estado límite rozando la muerte, de hecho, un día más en la calle y no lo hubiera contado. Fue rociada con veneno/gasolina por todo el cuerpo y eso le causó inflamación y quemaduras en la boca y vías respiratorias causándole muchísima mucosidad y dificultad para respirar😭\n\nHace un mes de su tan sonada operación de boca, donde se removió cielo y tierra para conseguirlo. Y sí, aquí estamos, habiendo dado un paso gigante en su calidad de vida. Después de pasar por la operación de odontología, donde pudieron extraerle todas las piezas y curar las úlceras, Brie a día de hoy, está mucho más tranquila: come que da gusto, no tiene dolor e incluso se le ha bajado un poco la inflamación de las vías altas. \n\nActualmente, gracias a toda vuestra ayuda, hemos recorrido la mitad del camino, solo nos queda el final. Nuestras veterinarias están intentando mantener esos mocos con un tratamiento diario y así intentar que siga ganando peso, pero la realidad es que, en breves, habrá que realizarle un TAC para estudiar la causa que provoca que esos mocos no cesen y encontrar la solución para que pueda respirar con normalidad sin necesidad de aerosoles and humidificador. Asimismo, queremos recordar el hecho de que ella es + inmuno, por lo que sus defensas siempre van a estar más bajitas y el tiempo de recuperación se ralentiza más 🥹.\n\nEsto es un pacto entre ella y Apa Myanimalsm, no vamos a dejarla sola y el reto es terminar encontrándole un hogar cuando esté totalmente recuperada. Seguimos yendo a por todas, gracias infinitas a quienes nos habéis ayudado y pusisteis vuestro granito de arena, esto es una cadena...¡seguimos! ❤️',
    status: 'Adoptada',
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Positivo (FIV)',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Sí'
    },
    updates: [
      {
        date: '17/05/2026',
        content: `¡¡¡No os lo vais a creer: Brie ya pesa 3.7kg 🥳🥳🥳y tenemos el visto bueno para esterilizar!!!

Brie llegó a nosotras en el verano 2025, pesando solamente 1kg (siendo gata adulta) en un estado límite rozando la muerte, de hecho, un día más en la calle y no lo hubiera contado. Fue rociada con veneno/gasolina por todo el cuerpo y eso le causó inflamación y quemaduras en la boca y vías respiratorias causándole muchísima mucosidad y dificultad para respirar😭

Tras estabilizar su situación y conseguir una analítica con valores en rango, en noviembre 2025, con la ayuda de todxs vosotrxs, pasó por quirófano de odontología para extraerle todas las piezas y curarle las úlceras ocasionadas en toda la boca ❤️🩹

Actualmente, con mucho esfuerzo, ayuda económica y el amor de su casa de acogida, se han conseguido estabilizar los mocos, las vías altas y la dificultad respiratoria que traía producida por toda la terrible mierd* que vivió en la calle y lo que le hicieron 😡 Parecía casi imposible, pero esto es un paso gigantesco en su calidad de vida (foto 2)🥹❤️🩹 ¿Próxima meta? La esterilización la semana que viene 🤞🏻🤞🏻🤞🏻🤞🏻

Asimismo, queremos recordar el hecho de que ella es + inmuno, por lo que sus defensas siempre van a estar más bajitas y el tiempo de recuperación se ralentiza más 🥹.

Esto es un pacto entre ella y Apa Myanimalsm, no vamos a dejarla sola y el reto es terminar encontrándole un hogar cuando esté totalmente recuperada. Vamos a por todas, gracias infinitas a quienes nos ayudáis, seguimos necesitando granitos de arena, esto es una cadena ❤️❤️❤️`
      }
    ]
  },
  {
    id: '3',
    name: 'Omega',
    species: 'Perro',
    breed: 'Mestizo de Pastor Alemán',
    age: '4 años',
    gender: 'Macho',
    size: 'Grande',
    imageUrl: 'https://raw.githubusercontent.com/CColladoR/apa/refs/heads/main/Omega.jpg',
    description: 'Las dos plazas de la residencia nos cuestan 350€ al mes. Necesitamos tu ayuda 🙏',
    story: 'Con 3 mesecitos se fueron adoptados, el que era su dueño pasó todos nuestros procesos de adopción, teníamos un buen seguimiento de como iban evolucionando y creciendo felices en la que parecía que sería su familia definitiva... Un año después nos dimos cuenta de que no fueron más que un capricho.\n\nLos dos hermanos que nos devolverlos al ser descubiertos por la policía porque su dueño los tenían en pésimas condiciones (mintieron lo más grande y los usaban como perros guardianes de una finca). \n\nActualmente se encuentran en una residencia canina especializada y trabajan para mejorar su conducta y comportamiento, ya que arrastras traumas por falta de atención, ansiedad, agresividad con otros animales y muestran indicios de maltrato. Llevan ya 3 años con nosotras y aún falta mucho progreso por delante. \n\nNow solo esperamos que descansen y vuelvan a ser los perros felices y nobles que eran cuando se marcharon. Como decimos y repetiremos siempre, aquí estamos por y para ellos ✨\n\nTiempo, paciencia, trabajo y a buscar lo mejor para ellos siempre... ❤️‍🩹',
    status: 'En residencia'
  },
  {
    id: '4',
    name: 'Delta',
    species: 'Perro',
    breed: 'Mestizo de Pastor Alemán',
    age: '4 años',
    gender: 'Macho',
    size: 'Grande',
    imageUrl: 'https://raw.githubusercontent.com/CColladoR/apa/refs/heads/main/Delta.jpg',
    description: 'Las dos plazas de la residencia nos cuestan 350€ al mes. Necesitamos tu ayuda 🙏',
    story: 'Con 3 mesecitos se fueron adoptados, el que era su dueño pasó todos nuestros procesos de adopción, teníamos un buen seguimiento de como iban evolucionando y creciendo felices en la que parecía que sería su familia definitiva... Un año después nos dimos cuenta de que no fueron más que un capricho.\n\nLos dos hermanos que nos devolverlos al ser descubiertos por la policía porque su dueño los tenían en pésimas condiciones (mintieron lo más grande y los usaban como perros guardianes de una finca). \n\nActualmente se encuentran en una residencia canina especializada y trabajan para mejorar su conducta y comportamiento, ya que arrastras traumas por falta de atención, ansiedad, agresividad con otros animales y muestran indicios de maltrato. Llevan ya 3 años con nosotras y aún falta mucho progreso por delante. \n\nNow solo esperamos que descansen y vuelvan a ser los perros felices y nobles que eran cuando se marcharon. Como decimos y repetiremos siempre, aquí estamos por y para ellos ✨\n\nTiempo, paciencia, trabajo y a buscar lo mejor para ellos siempre... ❤️‍🩹',
    status: 'En residencia'
  },
  {
    id: '5',
    name: 'Sidra',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Blanco y Negro',
    age: '1 año',
    gender: 'Hembra',
    size: '3 kg',
    imageUrl: 'https://raw.githubusercontent.com/CColladoR/apa/refs/heads/main/Sidra.jpg',
    description: 'Sidra fue adoptada en adopción conjunta con su compañera inseparable Cava. Rescatadas de una colonia en Toledo, ¡hoy disfrutan juntas de su hogar definitivo! ❤️',
    story: '¡Final feliz para Sidra y Cava! 🐾❤️\n\nHace un tiempo publicamos la necesidad urgente de rescate para Cava y Sidra, dos hembras jóvenes ultra sociables que sobrevivían en una colonia feral descontrolada en un pueblo de Toledo, comiendo como podían y pasando las noches a la intemperie.\n\nObviamente fruto del abandono, era evidente que ambas habían convivido antes en un hogar por sus mimos, ronroneos y gran saber estar. Iniciaron su cuarentena en casa de acogida y completaron con éxito todo su protocolo veterinario.\n\n🎉 ¡ADOPCIÓN CONJUNTA CONSEGUIDA!\nCava y Sidra eran inseparables desde la calle y no podían romper ese lazo tan especial: ¡su maravillosa familia definitiva las adoptó juntas! Hoy viven felices, seguras, queridas y sin volver a pasar frío jamás ❤️',
    status: 'Adoptada',
    bondedWithId: '6',
    isJointAdoption: true,
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Sí'
    }
  },
  {
    id: '6',
    name: 'Cava',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Blanco y Negro',
    age: '1 año',
    gender: 'Hembra',
    size: '3 kg',
    imageUrl: 'https://raw.githubusercontent.com/CColladoR/apa/refs/heads/main/Cava.jpg',
    description: 'Cava fue adoptada en adopción conjunta con su compañera inseparable Sidra. Rescatadas de una colonia en Toledo, ¡hoy disfrutan juntas de su hogar definitivo! ❤️',
    story: '¡Final feliz para Cava y Sidra! 🐾❤️\n\nHace un tiempo publicamos la necesidad urgente de rescate para Cava y Sidra, dos hembras jóvenes ultra sociables que sobrevivían en una colonia feral descontrolada en un pueblo de Toledo, comiendo como podían y pasando las noches a la intemperie.\n\nObviamente fruto del abandono, era evidente que ambas habían convivido antes en un hogar por sus mimos, ronroneos y gran saber estar. Iniciaron su cuarentena en casa de acogida y completaron con éxito todo su protocolo veterinario.\n\n🎉 ¡ADOPCIÓN CONJUNTA CONSEGUIDA!\nCava y Sidra eran inseparables desde la calle y no podían romper ese lazo tan especial: ¡su maravillosa familia definitiva las adoptó juntas! Hoy viven felices, seguras, queridas y sin volver a pasar frío jamás ❤️',
    status: 'Adoptada',
    bondedWithId: '5',
    isJointAdoption: true,
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Sí'
    }
  },
  {
    id: '7',
    name: 'Jengibre',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Siamés',
    age: '10 meses',
    gender: 'Macho',
    size: '2.8kg',
    imageUrl: 'https://raw.githubusercontent.com/CColladoR/apa/refs/heads/main/Jengibre.jpg',
    description: 'Jengibre se recupera actualmente en una casa de acogida en Toledo. Está en proceso de sociabilización y valoración veterinaria tras ser rescatado de la calle.',
    story: 'Fui rescatado de una zona peligrosa donde corría riesgo de atropello. Vivía con Cava y Sidra, que fueron sacadas de la colonia unos pocos días antes que yo. En cuanto ellas no estuvieron, los vecinos dejaron desatendida la colonia y de repente no tenía comida ni agua. Dormía en la calle y cuando el frío llegó mi estado de salud peoró drásticamente. Además, estoy cojito. Las chicas que me rescataron me llevaron al veterinario y parece que tengo una fractura en la cadera que se está valorando a día de hoy por el equipo de Traumatólogos. \n\nEstoy ubicado en una casa de acogida en Toledo. Están sociabilizando conmigo para que empiece a confiar en las personas y pueda llevar una vida feliz cuando esté totalmente recuperada.',
    status: 'Adoptado',
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Pte',
      vaccination: 'Pte',
      microchip: 'Pte',
      sterilization: 'Pte'
    }
  },
  {
    id: '8',
    name: 'Ana Mena',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Carey',
    age: '2.5 meses',
    gender: 'Hembra',
    size: '2kg',
    imageUrl: 'https://raw.githubusercontent.com/CColladoR/apa/refs/heads/main/AnaMena.jpg',
    description: 'Actualmente, las chicas me han trasladado a una casa de acogida estable en Madrid, en la que también tengo otros compañeros gatunos que me están ayudando en todo el proceso de adaptación.\n\n¡La bebé ya ha finalizado todo el protocolo veterinario y está lista! Busco un hogar donde me quieran mucho.',
    story: 'Aparecí una mañana en una colonia controlada en un pueblo de Toledo. Las chicas que alimentaban a todos los compis gatunos que estaban allí me vieron enseguida y supieron que me habían dejado allí, abandonada, a -3º toda la noche.\n\nMe rescataron de inmediato y ahora estoy segura, caliente y en proceso de recuperación. ¡La bebé ha finalizado todo el protocolo veterinario y está lista!',
    status: 'Adoptada',
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '9',
    name: 'Romeo',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Atigrado',
    age: '7 meses',
    gender: 'Macho',
    size: '3kg',
    imageUrl: 'https://raw.githubusercontent.com/CColladoR/apa/refs/heads/main/IMG_20260119_190406_308%7E2.jpg',
    description: '',
    story: 'Me llaman Romeo y es un placer conocerte :P\n\nLlevo tan solo unos días en la protectora. Anteriormente, me había tenido una familia durante varias semanas, aparecí en la puerta de su casa, al principio pensaron que podría tener familia pero cuando las horas pasaban y yo no me alejaba de allí, decidieron llevarme al veterinario. No tenía microchip pero estaba muy limpito y sanito y por mi aspecto el veterinario dijo que quizás podría tener familia.\n\nMe publicaron, me difundieron y mi familia nunca apareció, tampoco nadie que me quisiera así que empezaron a contactar con asociaciones para entregarme en una de ellas.\n\nDe casualidad y en el último momento, justo antes de que valorasen el soltarme de nuevo en la calle, aparecieron estos chicos tan majos, con los que vivo actualmente en Toledo. Me están cuidando y dicen que tengo que ir al veterinario pronto y si todo está bien, podré estar oficialmente en adopción.',
    status: 'Adoptado',
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Sí'
    }
  },
  {
    id: '10',
    name: 'Coral',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Tricolor',
    age: '5 años',
    gender: 'Hembra',
    size: 'Mediano',
    imageUrl: 'https://raw.githubusercontent.com/CColladoR/apa/refs/heads/main/Coral.jpg',
    description: '¡Coral ha encontrado su hogar definitivo! Después de una larga espera, esta gata dulce y cariñosa ya disfruta de su nueva familia y de muchos ronroneos en su sofá definitivo. 💓',
    story: 'Septiembre de 2020, cuando Apa Myanimalsm se estaba formando, sacamos a la camada de "Las Piedras Preciosas" del patio de un instituto de La Sagra. Las primeras acogidas que confiaron en nosotras aceptaron cuidar a las 5 hermanas hasta salir en adopción, de hecho, ahí fue el momento donde empezamos a hacer equipo y cadena solidaria felina 🥹 Jade y Coral fueron adoptadas juntas a las pocas semanas y fue una gran celebración, ya que era de las primeras adopciones conjuntas que conseguíamos ✨\n\nEn 2023, tres años después de su adopción, la que era su familia, alegando problemas médicos y familiares, recurre a nosotras para devolverlas😡 Llegando Jade y Coral en shock a su nueva acogida, donde estuvieron más de dos meses escondidas debajo de la cama porque no se fiaban de nadie y con mucha pena, puesto que sacar a dos animales del que ha sido su hogar toda su vida también les duele y afecta. Ambas pobres estuvieron con signos de estrés y estereotipias el primer año de vuelta a Apa Myanimalsm 😭\n\nDurante estos 3 años, hemos trabajado muy despacito la adaptación y confianza de ambas. Pero, lamentablemente, la realidad es que ya es difícil una adopción conjunta de dos cachorros, imaginaos la de dos adultas...💔\n\nDespués de mucho valorarlo y ver cómo ellas, a día de hoy, no son dependientes la una de la otra, al revés, se relacionan con todo ser: gatos, perros, humanos, llega el momento de separarlas para buscarles en este 2026 su hogar definitivo, el que tanto se merecen.\n\n¡Y el sueño se ha cumplido! Coral ya ha sido adoptada y vive feliz con su nueva familia. Es el final feliz que tanto esperábamos para ella. 💓',
    status: 'Adoptada',
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Sí'
    }
  },
  {
    id: '11',
    name: 'Jade',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Tricolor',
    age: '5 años',
    gender: 'Hembra',
    size: 'Mediano',
    imageUrl: 'https://raw.githubusercontent.com/CColladoR/apa/refs/heads/main/Jade2.jpg',
    description: 'Ella es una gata tímida, pero la más noble y bella del mundo. Actualmente se está recuperando de un pico de estrés para estar pronto en adopción.',
    story: 'Septiembre de 2020, cuando Apa Myanimalsm se estaba formando, sacamos a la camada de "Las Piedras Preciosas" del patio de un instituto de La Sagra. Las primeras acogidas que confiaron en nosotras aceptaron cuidar a las 5 hermanas hasta salir en adopción, de hecho, ahí fue el momento donde empezamos a hacer equipo y cadena solidaria felina 🥹 Jade y Coral fueron adoptadas juntas a las pocas semanas y fue una gran celebración, ya que era de las primeras adopciones conjuntas que conseguíamos ✨\n\nEn 2023, tres años después de su adopción, la que era su familia, alegando problemas médicos y familiares, recurre a nosotras para devolverlas😡 Llegando Jade y Coral en shock a su nueva acogida, donde estuvieron más de dos meses escondidas debajo de la cama porque no se fiaban de nadie y con mucha pena, puesto que sacar a dos animales del que ha sido su hogar toda su vida también les duele y afecta. Ambas estuvieron con signos de estrés y estereotipias el primer año de vuelta a Apa Myanimalsm 😭\n\nDurante estos 3 años, hemos trabajado muy despacito la adaptación y confianza de ambas. Pero, lamentablemente, la realidad es que ya es difícil una adopción conjunta de dos cachorros, imaginaos la de dos adultas...💔\n\nDespués de mucho valorarlo y ver cómo ellas, a día de hoy, no son dependientes la una de la otra, al revés, se relacionan con todo ser: gatos, perros, humanos, llega el momento de separarlas para buscarles en este 2026 su hogar definitivo, el que tanto se merecen.\n\nEn el caso de Jade, después de su cambio de acogida, ha vuelto a tener un pico de estrés. En la analítica salen los valores un poquito alterados, por lo que toca estar un tiempo con inmunoestimuladores hasta estabilizarla. Ella es una gata tímida, pero la más noble y bella del mundo. Sabemos que superará el bache y pronto estará en adopción, iremos informando.',
    status: 'En Adopción',
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Sí'
    }
  },
  {
    id: '12',
    name: 'Matilde',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Negra y Blanca',
    age: '1 año',
    gender: 'Hembra',
    size: 'Pequeño',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/IMG20260407173318.jpg',
    description: 'Matilde es la nueva integrante de la familia. Apareció famélica y con heridas debajo de un coche, pero ya está a salvo iniciando su recuperación en cuarentena.',
    story: 'Bienvenida, Matilde 🥹💕\n\nNo estábamos económicamente bien para aceptar nuevos casos, pero durante un paseo no pudimos mirar hacia otro lado 💔\n\nEsta bebé de unos 7 meses apareció ayer debajo de un coche, al lado de una de nuestras colonias controladas de Toledo, maullando y llamando nuestra atención. Como siempre, nos paramos y ella no dudó ni un instante en acercarse corriendo a saludar y a pedir ayuda. Nos dimos la vuelta a por latita, pero nos siguió hasta la puerta de casa y obviamente no iba a quedarse ahí. \n\nEstá famélica, todo un saquito de huesos, llena de heridas de pulgas y garrapatas y con signos de haber sido maltratada. Tiene gestos y reacciones de no haber sido una gatita querida 😔\n\nOs presentamos a Matilde, la nueva integrante de la familia 🌷\n \n💉 Inicia su protocolo veterinario con una buena desparasitación y queda en cuarentena para su recuperación. \n\n🆘 Necesitamos la ayuda de todxs vosotrxs para su manutención y futuras visitas veterinarias.\n\nPuedes ayudarnos con sus gastos mediante:\n💍PayPal myanimalsm@gmail.com\n💍Bizum: 04872 (sección donativos de la app)\n💍Openbank: APA. Myanimalsm | ES69 0073 0100 5205 0607 9064',
    status: 'Adoptada',
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Pte',
      microchip: 'Sí',
      sterilization: 'Sí'
    }
  },
  {
    id: '13',
    name: 'Susi',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Atigrada',
    age: '2 meses',
    gender: 'Hembra',
    size: 'Pequeño',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/Screenshot_2026-06-21-13-55-58-51_1c337646f29875672b5a61192b9010f9.jpg',
    description: 'Susi es una de las tres hermanitas rescatadas de una parcela. Una bebé con un carácter muy extrovertido y explorador. ¡Felizmente adoptada! ❤️',
    story: 'Como sabéis, la época de camadas es el terror para toda protectora. Actualmente, la mayoría de casos no provienen de las propias colonias felinas ferales que controlamos, eso es un mito, los casos que se presentan vienen por la irresponsabilidad de los "propietarios" que NO esterilizan a sus gatas (y encima las dejan salir al exterior). La gran mayoría son camadas no deseadas y su "solución" es la brillante idea de dejarlos debajo de un coche, en una caja o bolsa en la basura o no permiten que la madre de a luz en casa y la dejan a su suerte para que se busque la vida😡. \n\n¿Sabéis cuántos bebés no llegan a contarlo? Muchísimos mueren sin ser rescatados por asfixia, infección, hambre o la propia violencia humana. ¿Sabéis cuál es la solución más sencilla? ESTERILIZAR. Sí, esterilizar es uno de los mayores actos de amor que podrás hacer por tu peludo y para apoyar el cambio.\n\nNow bien, aceptamos hace unas semanas a estos 3 hermanitos que estaban en una parcela solitos: Tomás, Susi y Nora. Tuvimos que hacer malabares porque no es nuestro mejor momento y tampoco contábamos con casas de acogida con experiencia en bebés. Finalmente, gracias a las que siempre están ahí, se pudo aceptar el caso y actuar de inmediato porque venían muy muy débiles y Tomas casi no lo cuenta.\n\nDespués de unas semanas de cuarentena, con hidratación, suplementos para coger peso y comida apta para babycat, podemos decir que hemos superado la primera etapa de estos bebés 🎉 Susi tiene un carácter muy extrovertido y explorador, la hermana más fuerte de la camada💪🏻 En cuanto cumplan los 2.5 meses, empezarán su protocolo veterinario para buscar su posterior adopción 💗\n\n🎉 ¡ADOPTADA!\nSusi ya ha encontrado a su familia definitiva y disfruta de su merecido final feliz ❤️\n\nPor favor, tenemos dos camadas bajo nuestra tutela, te necesitamos para poder sacarlos adelante, echanos una patita 🙏\n\n🌸PayPal myanimalsm@gmail.com\n🌸Bizum: 04872 (sección donativos de la app)\n🌸Openbank: APA. Myanimalsm | ES69 0073 0100 5205 0607 9064\n\n⚠️ IMPORTANTE: se dará primerísima prioridad a aquellas familias que opten por la adopción conjunta y, en segundo lugar, las adopciones individuales siempre que en casa haya otro compi felino⚠️',
    status: 'Adoptada',
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '14',
    name: 'Tomás',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Negra',
    age: '2 meses',
    gender: 'Macho',
    size: 'Pequeño',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/Screenshot_2026-06-21-13-56-40-20_1c337646f29875672b5a61192b9010f9.jpg',
    description: 'Tomás es uno de los tres hermanitos rescatados de una parcela. Un bebé luchador, travieso y con muchísima fuerza.',
    story: 'Como sabéis, la época de camadas es el terror para toda protectora. Actualmente, la mayoría de casos no provienen de las propias colonias felinas ferales que controlamos, eso es un mito, los casos que se presentan vienen por la irresponsabilidad de los "propietarios" que NO esterilizan a sus gatas (y encima las dejan salir al exterior). La gran mayoría son camadas no deseadas y su "solución" es la brillante idea de dejarlos debajo de un coche, en una caja o bolsa en la basura o no permiten que la madre de a luz en casa y la dejan a su suerte para que se busque la vida😡. \n\n¿Sabéis cuántos bebés no llegan a contarlo? Muchísimos mueren sin ser rescatados por asfixia, infección, hambre o la propia violencia humana. ¿Sabéis cuál es la solución más sencilla? ESTERILIZAR. Sí, esterilizar es uno de los mayores actos de amor que podrás hacer por tu peludo y para apoyar el cambio.\n\nNow bien, aceptamos hace unas semanas a estos 3 hermanitos que estaban en una parcela solitos: Tomás, Susi y Nora. Tuvimos que hacer malabares porque no es nuestro mejor momento y tampoco contábamos con casas de acogida con experiencia en bebés. Finalmente, gracias a las que siempre están ahí, se pudo aceptar el caso y actuar de inmediato porque venían muy muy débiles y Tomas casi no lo cuenta.\n\nDespués de unas semanas de cuarentena, con hidratación, suplementos para coger peso y comida apta para babycat, podemos decir que hemos superado la primera etapa de estos bebés 🎉 Aunque Tomás sigue yendo más despacio que sus hermanas, tiene muchísima fuerza y lo vamos a conseguir 💪🏻 En cuanto cumplan los 2.5 meses, empezarán su protocolo veterinario para buscar su posterior adopción 💗 \n\nPor favor, tenemos dos camadas bajo nuestra tutela, te necesitamos para poder sacarlos adelante, echanos una patita 🙏\n\n🌸PayPal myanimalsm@gmail.com\n🌸Bizum: 04872 (sección donativos de la app)\n🌸Openbank: APA. Myanimalsm | ES69 0073 0100 5205 0607 9064\n\n⚠️ IMPORTANTE: se dará primerísima prioridad a aquellas familias que opten por la adopción conjunta y, en segundo lugar, las adopciones individuales siempre que en casa haya otro compi felino⚠️',
    status: 'Adoptado',
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '15',
    name: 'Nora',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Atigrada',
    age: '2 meses',
    gender: 'Hembra',
    size: 'Pequeño',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/Screenshot_2026-06-21-13-56-27-79_1c337646f29875672b5a61192b9010f9.jpg',
    description: 'Nora es una de las tres hermanitas rescatadas de una parcela. Una auténtica personaja, muy alegre y juguetona.',
    story: 'Como sabéis, la época de camadas es el terror para toda protectora. Actualmente, la mayoría de casos no provienen de las propias colonias felinas ferales que controlamos, eso es un mito, los casos que se presentan vienen por la irresponsabilidad de los "propietarios" que NO esterilizan a sus gatas (y encima las dejan salir al exterior). La gran mayoría son camadas no deseadas y su "solución" es la brillante idea de dejarlos debajo de un coche, en una caja o bolsa en la basura o no permiten que la madre de a luz en casa y la dejan a su suerte para que se busque la vida😡. \n\n¿Sabéis cuántos bebés no llegan a contarlo? Muchísimos mueren sin ser rescatados por asfixia, infección, hambre o la propia violencia humana. ¿Sabéis cuál es la solución más sencilla? ESTERILIZAR. Sí, esterilizar es uno de los mayores actos de amor que podrás hacer por tu peludo y para apoyar el cambio.\n\nNow bien, aceptamos hace unas semanas a estos 3 hermanitos que estaban en una parcela solitos: Tomás, Susi y Nora. Tuvimos que hacer malabares porque no es nuestro mejor momento y tampoco contábamos con casas de acogida con experiencia en bebés. Finalmente, gracias a las que siempre están ahí, se pudo aceptar el caso y actuar de inmediato porque venían muy muy débiles y Tomas casi no lo cuenta.\n\nDespués de unas semanas de cuarentena, con hidratación, suplementos para coger peso y comida apta para babycat, podemos decir que hemos superado la primera etapa de estos bebés 🎉 Como veís, Nora es una auténtica personaja, una bebé muy alegre 💪🏻 En cuanto cumplan los 2.5 meses, empezarán su protocolo veterinario para buscar su posterior adopción 💗 \n\nPor favor, tenemos dos camadas bajo nuestra tutela, te necesitamos para poder sacarlos adelante, echanos una patita 🙏\n\n🌸PayPal myanimalsm@gmail.com\n🌸Bizum: 04872 (sección donativos de la app)\n🌸Openbank: APA. Myanimalsm | ES69 0073 0100 5205 0607 9064\n\n⚠️ IMPORTANTE: se dará primerísima prioridad a aquellas familias que opten por la adopción conjunta y, en segundo lugar, las adopciones individuales siempre que en casa haya otro compi felino⚠️',
    status: 'Adoptada',
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '16',
    name: 'Selva',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Gris',
    age: '2 meses',
    gender: 'Hembra',
    size: 'Pequeño',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/IMG-20260618-WA0019.jpg',
    description: 'Selva fue adoptada conjuntamente con su hermana inseparable Irati. Rescatadas de debajo de un coche, ¡hoy disfrutan juntas de su merecido final feliz! ❤️',
    story: '¡Final feliz para Selva e Irati! 🐾❤️\n\nAceptamos hace unas semanas a estas 2 hermanitas que aparecieron junto a sus otros 4 hermanos debajo de un coche en un pueblo de Toledo. En cuanto recibimos el aviso abrimos nuestras puertas para ellas.\n\nEn el caso de Selva, su ojito llegó con una cicatriz en la córnea, pero tras su tratamiento veterinario y semanas de cariño en acogida, se recuperó por completo y demostró ser una bebé extrovertida, activa y juguetona.\n\n🎉 ¡ADOPCIÓN CONJUNTA CONSEGUIDA!\nSelva e Irati eran inseparables desde el primer día y han sido adoptadas juntas por una maravillosa familia definitiva donde continúan creciendo unidas y felices ❤️',
    status: 'Adoptada',
    bondedWithId: '17',
    isJointAdoption: true,
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '17',
    name: 'Irati',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Atigrada',
    age: '2 meses',
    gender: 'Hembra',
    size: 'Pequeño',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/IMG-20260618-WA0016.jpg',
    description: 'Irati fue adoptada conjuntamente con su hermana inseparable Selva. Dos pequeñas guerreras que superaron todo juntas y ya viven su final feliz. ❤️',
    story: '¡Final feliz para Irati y Selva! 🐾❤️\n\nAceptamos hace unas semanas a estas 2 hermanitas que aparecieron junto a sus otros 4 hermanos debajo de un coche en un pueblo de Toledo. En cuanto recibimos el aviso abrimos nuestras puertas para ellas.\n\nEn el caso de Irati, su ojito llegó con una infección que le produjo una perforación. Con tratamiento intensivo y cuidados constantes, su ojito sanó y epitelizó perfectamente. Irati fue ganando confianza día a día gracias al apoyo incondicional de su hermana Selva.\n\n🎉 ¡ADOPCIÓN CONJUNTA CONSEGUIDA!\nAmbas guerreras demostraron un vínculo único y encontraron su hogar definitivo juntas, donde ya no les faltará nunca amor ni mimos ❤️',
    status: 'Adoptada',
    bondedWithId: '16',
    isJointAdoption: true,
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '18',
    name: 'Ona',
    species: 'Gato',
    breed: 'Común Europeo',
    age: '3 meses',
    gender: 'Hembra',
    size: 'Pequeño',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/P1490534.jpg',
    description: 'Ona fue adoptada en adopción conjunta con su hermana inseparable Brisa. Encontradas en una caja de cartón con 5 días, ¡hoy viven su sueño juntas! ❤️',
    story: '¡Final feliz para Ona y Brisa! 🐾🤍\n\nCon tan solo 5 días de vida, Ona y su hermana Brisa aparecieron abandonadas en una caja de cartón junto a sus otros dos hermanos 💔. Gracias a la dedicación y amor de su casa de acogida, salieron adelante con biberón, creciendo fuertes, sanas y llenas de energía.\n\n🎉 ¡ADOPCIÓN CONJUNTA CONSEGUIDA!\nOna y Brisa compartieron cada etapa de su vida y no podían separarse: su familia definitiva apostó por una adopción doble y hoy disfrutan juntas de un hogar lleno de amor, juegos y tranquilidad ❤️',
    status: 'Adoptada',
    bondedWithId: '19',
    isJointAdoption: true,
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '19',
    name: 'Brisa',
    species: 'Gato',
    breed: 'Común Europeo',
    age: '3 meses',
    gender: 'Hembra',
    size: 'Pequeño',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/P1490559.jpg',
    description: 'Brisa fue adoptada en adopción conjunta con su hermana inseparable Ona. Encontradas en una caja de cartón con 5 días, ¡hoy viven su sueño juntas! ❤️',
    story: '¡Final feliz para Brisa y Ona! 🐾🤍\n\nCon tan solo 5 días de vida, Brisa y su hermana Ona aparecieron abandonadas en una caja de cartón junto a sus otros dos hermanos 💔. Gracias a la dedicación y amor de su casa de acogida, salieron adelante con biberón, creciendo fuertes, sanas y llenas de energía.\n\n🎉 ¡ADOPCIÓN CONJUNTA CONSEGUIDA!\nBrisa y Ona eran uña y carne desde recién nacidas. Su familia definitiva decidió adoptarlas juntas para que nunca tuvieran que separarse, regalándoles el final feliz más bonito que podían soñar ❤️',
    status: 'Adoptada',
    bondedWithId: '18',
    isJointAdoption: true,
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '20',
    name: 'Lorca',
    species: 'Gato',
    breed: 'Común Europeo',
    age: '4.5 meses',
    gender: 'Macho',
    size: '2.5 kg',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/Screenshot_2026-09-06-16-26-16-60_1c337646f29875672b5a61192b9010f9%7E3.jpg',
    description: 'Lorca es un bebechín de 4.5 meses rescatado en una colonia de Toledo. Altamente sociable y juguetón, busca un hogar definitivo con más compis felinos.',
    story: 'Lorca es un bebechín que nos dejaron/apareció en una de nuestras colonias controladas de Toledo solito 🥹 Llegó fastidiado de la barriguita y con parásitos internos, nada que con una buena pauta de desparasitación y probióticos no se pudiera solucionar 🤞🏻 Además, continúa aprendiendo a autorregularse con la comida, porque venía con mucha ansiedad por comer (típico de gatos que han vivido en la calle)💔\n\nDurante su estancia en la casa de acogida, nos hemos dado cuenta de que es un gato altamente sociable y juguetón, busca muchísimo el contacto felino y no le gusta estar solito 🥲 Así pues, en su futuro hogar deberá haber más compis gatunos para que pueda relacionarse y crecer equilibradamente, se lo hemos prometido ❤️\n\nHoy hemos tenido la última revisión y celebramos que todo ha salido genial 🥳🥳 es negativo a leucemia e inmunodeficiencia, tiene un peso correcto y se le ha vacunado, solo falta encontrar su hogar definitivo 🤭 ¿Te animas?\n\nSexo: macho ♂️\nEdad: 4.5 meses\nDesparasitación: completa \nTest FELV/FIV: negativo \nVacuna: trivalente \nChip: si\n\nPuedes ayudarnos con sus gastos mediante:\n\n💕PayPal myanimalsm@gmail.com\n💕Bizum: 04872 (sección donativos de la app)\n💕Openbank: APA. Myanimalsm | ES69 0073 0100 5205 0607 9064',
    status: 'Adoptado',
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '21',
    name: 'Luci',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Tricolor',
    age: '2.5 meses',
    gender: 'Hembra',
    size: '1.3 kg',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/Screenshot_2026-09-06-16-37-05-56_1c337646f29875672b5a61192b9010f9.jpg',
    description: 'Luci es una gatita increíblemente sociable, ronroneadora y cariñosa. ¡Tiene todo su protocolo veterinario al día y ya está felizmente adoptada! ❤️',
    story: 'Luci Lucifer es una bebé todoterreno: sociable, súper ronroneadora, cariñosa y muy juguetona 😍\n\nLlegó con parásitos internos y externos, pero tras su cuarentena y cuidados en casa de acogida lo ha superado todo con sobresaliente. ¡Ya tiene todo su protocolo veterinario al día (desparasitada, test FeLV/FIV negativo, vacunada y con microchip)! Únicamente queda pendiente su esterilización cuando cumpla la edad recomendada.\n\n🎉 ¡ADOPTADA!\nLuci Lucifer ya disfruta de su final feliz junto a su familia definitiva ❤️\n\nPuedes seguir colaborando con el resto de nuestros casos mediante donativo o apadrinamiento 💌\n\n🌞PayPal myanimalsm@gmail.com\n🌞Bizum: 04872 (sección donativos de la app)\n🌞Openbank: APA. Myanimalsm | ES69 0073 0100 5205 0607 9064',
    status: 'Adoptada',
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '22',
    name: 'Nikki',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Siamés',
    age: '2 meses',
    gender: 'Hembra',
    size: 'Cachorro',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/IMG-20260907-WA0007.jpg',
    description: 'Nuestra ratona siamesa de 2 meses rescatada en Toledo. ¡Adoptada y felizmente en su nuevo hogar!',
    story: 'Nuestra ratona apareció a finales de agosto en un pueblo de Toledo sola, sin mami ni hermanos y, por su estado físico y comportamiento con nosotras desde el primer momento, todo apunta a un abandono más. Esta gata había estado en un hogar tan solo unas horas antes de encontrarla 💔.\n\nLlegó siendo una bebita pachucha con mucho susto y, después de todo este tiempo en su acogida, se ha convertido en una belleza sanita que está a punto de finalizar su protocolo veterinario. En cuanto esté lista, valoraremos todas las solicitudes para dar con la mejor de las familias 😻 Es una gatita súper loquita, muy demandante de la compañía felina y altamente mimosa y sociable: un bollito de crema pa comérsela a besos ☺️🥐\n\nDesde su bienvenida a la protectora, hemos recibido más de 40 solicitudes de adopción para ella, ojalá que todxs aquellxs que estáis interesadxs en ella no lo sea porque es una bebé siamesa. Asimismo, esperamos que tengáis las mismas ganas de adoptar a cualquier otro bebé que tengamos si no sois elegidos como hogar para Nikki😅\n\nAprovechamos este post para agradecer enormemente a las nuevas casas de acogida que abren sus hogares a esta experiencia, como la de Nikki ❤️🩹 Sin vosotrxs nada de esto sería posible. Gracias por vuestro amor, cariño y cuidado incondicional hacia ellos 🫂\n\nNikki es una gata sana y, aunque ha salido + a inmunodeficiencia felina, eso no impide que tenga una vida totalmente plena, normal y acompañada de otros gatos❤️🩹\n\nSexo: hembra ♀️\nEdad: 2 meses\nDesparasitación: completa\nTest FELV FIV: negativa a leucemia y + a inmunodeficiencia felina\nVacunas: trivalente\nChip: sí\n\n⚠️ IMPORTANTE: se dará primerísima prioridad a aquellas familias que opten por la adopción conjunta y, en segundo lugar, las adopciones individuales siempre que en casa haya otro compi felino⚠️\n\nPuedes ayudarnos con sus gastos mediante:\n🌸PayPal: myanimalsm@gmail.com\n🌸Bizum: 04872 (sección donativos de la app)\n🌸Openbank: APA. Myanimalsm | ES69 0073 0100 5205 0607 9064',
    status: 'Adoptada',
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Positivo (FIV)',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '24',
    name: 'Marimar',
    species: 'Gato',
    breed: 'Común Europeo (Carey)',
    age: '2 meses',
    gender: 'Hembra',
    size: 'Cachorro',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/Screenshot_2026-09-09-18-43-09-42_1c337646f29875672b5a61192b9010f9.jpg',
    description: 'Esta salerosa carey sevillana que se roba el show allá por donde va ya tiene su protocolo veterinario al día y ¡ha sido felizmente adoptada! ❤️',
    story: 'Teníamos muchísimas ganas de presentaros a esta carey sevillana que se roba el show allá por donde va🤭🤭 \n\nMarimar (en Sevilla la llamaban Évole) fue un golpe de suerte: apareció con 10 dias de vida tirada al lado de una piscina, ni rastro de mamá o hermanos, solo ella siendo una lactante con los ojitos aún sin abrir 💔 Sin embargo, allí estaba @noacow yendo sin pensárselo a recogerla. Gracias a ella y a su red de acogidas, Marimar tuvo una segunda oportunidad, siendo una bebé criada con mucho amor y con muchas ganas de vivir ✨ *podéis ver el inicio de su historia en el perfil de @noacow y echarle una patita para los otros casos que lleva sola*\n\nAhora que ha cumplido los 2 meses, Marimar ha viajado como una señorita carey desde Sevilla a Madrid para encontrar a su familia ideal. Desde ahora, pasa a formar parte de Apa Myanimalsm donde nos está deleitando con su arte y chispa (es una gata muuuu salá) mientras completaba su protocolo veterinario ❣️\n\nYa sabéis que las gatas careys son mágicas, traen suerte y esta niña la va repartiendo allá por donde va 🧡 Es un rayito de sol, super juguetona, activa y apta con gatos y perros, no te la puedes perder 😂\n\n🎉 ¡ADOPTADA!\nMarimar ya disfruta de su final feliz junto a su familia definitiva ❤️\n\nEdad: 2 meses\nSexo: hembra ♀️\nDesparasitación: completa (al día) \nTest FELV/FIV: negativo \nVacunas: al día \nChip: sí \nEsterilización: pendiente (se realizará a los 6 meses)\n\nPuedes ayudarnos con el resto de nuestros casos mediante:\n💌PayPal myanimalsm@gmail.com\n💌Bizum: 04872 (sección donativos de la app)\n💌Openbank: APA. Myanimalsm | ES69 0073 0100 5205 0607 9064',
    status: 'Adoptada',
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '25',
    name: 'Tom Holland',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Atigrada',
    age: '2 años',
    gender: 'Macho',
    size: 'Mediano',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/IMG20261003150322.jpg',
    description: 'Tom Holland apareció en una piscina municipal escalando como un spidercat en busca de mimos. Es un gato joven de 2 años, mansísimo, calmado y ¡oficialmente en adopción!',
    story: 'Vamos a poneros en situación: finales de agosto, en las instalaciones de la piscina municipal, aparece con su personalidad arrolladora un gato CASERO llorando suplicando atención. Aunque estaba desnutrido, no quería comer ni beber, solo caricias y ronronear bien fuerte 😭\n\nNo hace falta ser muy experto para saber que los gatos con ese comportamiento tienen un pasado hogareño. ¿Fue un abandono aprovechando el momento? ¿Se escapó? ¿Era gato paseante? Nunca lo sabremos puesto que nadie lo ha reclamado, tampoco tenía chip, aunque no nos sorprende... Lo que sí es evidente es que llevaba bastante fuera de su casa y que se moría de ganas por una buena ración de mimos. El pobre estaba tan loco por conseguir contacto humano que se dedicaba a trepar y escalar como un spidercat los accesos a la piscina 💔 Y con motivo de esa hazaña, entra a Apa Myanimalsm llamándose Tom Holland 🤭\n\nDespués de finalizar su cuarentena en una acogida temporal, ha pasado hoy por el vet para una última revisión y es que el tío está perfecto ❤️❤️❤️ Por cómo tiene de bien la boquita y su tamaño, le calculan unos 2 años aproximadamente, es un gato joven. Además, es mansísimo, calmado, apto con otros gatos y perros (con buenas presentaciones) y con muchísimas ganas de seguir disfrutando de una familia😸\n\n⚠️ Sabemos que con tanto michi bebe de por medio será un poquito difícil que te fijes en el, pero, de verdad, dale una oportunidad a un gato adulto y tanto él como tú lo agradeceréis toda la vida ❤️🩹 ¡ESCRÍBENOS, CORRE!\n\nSexo: macho ♂️\nEdad: 2 años \nDesparasitación: completa \nTest FELV FIV: negativo \nEsterilización: sí \nVacuna: trivalente \nChip: sí \n\nPuedes ayudarnos con sus gastos mediante:\n🥐PayPal myanimalsm@gmail.com\n🥐Bizum: 04872 (sección donativos de la app)\n🥐Openbank: APA. Myanimalsm | ES69 0073 0100 5205 0607 9064',
    status: 'En Adopción',
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Sí'
    }
  },
  {
    id: '26',
    name: 'Mariah Carey',
    species: 'Gato',
    breed: 'Común Europeo (Carey)',
    age: '2 meses',
    gender: 'Hembra',
    size: 'Cachorro',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/Screenshot_2026-10-04-15-33-02-19_1c337646f29875672b5a61192b9010f9%7E2.jpg',
    description: 'Mariah Carey es una hermosa y cariñosa gatita carey de 2 meses rescatada en Ciudad Real. ¡Felizmente adoptada con su familia definitiva! 💫❤️',
    story: '¡Final feliz para Mariah Carey! 💫❤️\n\nEsta bolita con ojazos viene de un CES (control de colonias felinas) de Ciudad Real. La persona que dió el aviso se encargó de esterilizar a su mamá y los gatos de la zona, pero quedaba esta bebita con un alto potencial para ser sociable y futura gata manta🥹. De modo que, gracias a las adopciones recientes, pudimos hacer hueco y traerla directamente con nosotras ❣️\n\nLa micha se adaptó de maravilla a la vida en un hogar, disfrutando muchísimo de la compañía y los mimos.\n\n🎉 ¡ADOPTADA!\nMariah Carey ya disfruta de su hogar definitivo de forma individual junto a su maravillosa familia ❤️\n\nSexo: hembra ♀️\nEdad: 2 meses\nDesparasitación: completa\nTest FELV FIV: sí, negativo\nVacuna: sí\nChip: sí',
    status: 'Adoptada',
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '27',
    name: 'Cheddar',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Atigrado Naranja',
    age: '2 meses',
    gender: 'Macho',
    size: 'Cachorro',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/IMG20261102173459.jpg',
    imagePosition: '50% 30%',
    description: 'Cheddar es un gatito naranja alegre, curioso y súper cariñoso de la camada "Tres salsas". ¡Felizmente adoptado con su familia definitiva! 🧀🐾',
    story: '¡Final feliz para Cheddar! 🧀🐾\n\nCheddar es un precioso bebé atigrado naranja de la camada "Tres salsas". Es un gatito dulce, alegre y juguetón al que le encanta estar con personas, jugar y recibir mimos sin parar.\n\nEs un pequeño muy sociable, sano y cariñoso que ha conquistado a su familia definitiva para toda la vida.\n\n🎉 ¡ADOPTADO!\nCheddar ya disfruta de su nuevo hogar de forma individual, rodeado de amor, juegos y latitas para siempre ❤️\n\n🩺 Protocolo veterinario al día:\nTest FELV/FIV negativo, desparasitación completa, vacunas y microchip.',
    status: 'Adoptado',
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '28',
    name: 'Brava',
    species: 'Gato',
    breed: 'Común Europeo',
    age: '2 meses',
    gender: 'Hembra',
    size: 'Cachorro',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/Screenshot_2026-10-25-13-07-07-99_1c337646f29875672b5a61192b9010f9.jpg',
    description: 'Brava es la princesa de la camada "Tres salsas" (2 meses). ¡Adoptada y feliz en su hogar definitivo!',
    story: 'Brava adoptada 🔥🐾\n\nContactaron con nosotras a finales de septiembre porque habían atrop3llado a una mamá gata 💔 y esta había dejado a sus tres retoños viviendo entre escondites y rodeados de peligros 🥹 Los tres bebés estaban bastante desnutridos, con un miedo horrible a las personas y con los ojitos bastante pochos.\n\nLlegamos a tiempo y los tres se reubicaron de inmediato en una de nuestras acogidas aprendiendo a perder el miedo y animándose, cada día a más, a jugar y a vivir tranquilos 😍 Han finalizado su tratamiento y tienen todo su protocolo veterinario al día, con test FELV/FIV negativo. ¡Brava ya tiene su final feliz y vive con su maravillosa familia definitiva!\n\n💗 Les prometimos una vida llena de amor, con muchísimas latitas y churus para que no pasen hambre nunca más, ¡y hoy es una realidad!\n\nSexo: hembra ♀️\nEdad: 2 meses\nDesparasitación: completa\nTest FELV FIV: negativo\nVacunas: sí\nChip: Sí\n\nPuedes ayudarnos con sus gastos mediante:\n🍟PayPal: myanimalsm@gmail.com\n🍟Bizum: 04872 (sección donativos de la app)\n🍟Openbank: APA. Myanimalsm | ES69 0073 0100 5205 0607 9064',
    status: 'Adoptada',
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '29',
    name: 'Alioli',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Atigrada',
    age: '2 meses',
    gender: 'Macho',
    size: 'Cachorro',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/Screenshot_2026-10-25-12-54-17-36_1c337646f29875672b5a61192b9010f9.jpg',
    description: 'Alioli forma parte de la camada "Tres salsas" (2 meses). ¡Adoptado y disfrutando de su nueva vida en familia!',
    story: 'Alioli adoptado 🍟🐾\n\nContactaron con nosotras a finales de septiembre porque habían atrop3llado a una mamá gata 💔 y esta había dejado a sus tres retoños viviendo entre escondites y rodeados de peligros 🥹 Los tres bebés estaban bastante desnutridos, con un miedo horrible a las personas y con los ojitos bastante pochos.\n\nLlegamos a tiempo y los tres se reubicaron de inmediato en una de nuestras acogidas aprendiendo a perder el miedo y animándose, cada día a más, a jugar y a vivir tranquilos 😍 Han finalizado su tratamiento y tienen todo su protocolo veterinario al día, con test FELV/FIV negativo. ¡Alioli ya ha encontrado su hogar definitivo y vive felizmente adoptado!\n\n💗 Les prometimos una vida llena de amor, con muchísimas latitas y churus para que no pasen hambre nunca más, ¡y hoy es una realidad!\n\nSexo: macho ♂️\nEdad: 2 meses\nDesparasitación: completa\nTest FELV FIV: negativo\nVacunas: sí\nChip: Sí\n\nPuedes ayudarnos con sus gastos mediante:\n🍟PayPal: myanimalsm@gmail.com\n🍟Bizum: 04872 (sección donativos de la app)\n🍟Openbank: APA. Myanimalsm | ES69 0073 0100 5205 0607 9064',
    status: 'Adoptado',
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '30',
    name: 'Daiquiri',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Blanca (Sordo)',
    age: '2 meses',
    gender: 'Macho',
    size: 'Cachorro',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/IMG20261027181043.jpg',
    description: 'Daiquiri y Ron han sido adoptados juntos. Dos preciosos hermanitos blancos (sordos) de 2 meses rescatados en Toledo que ya disfrutan de su hogar definitivo juntos. 🤍🐾',
    story: '¡Final feliz para Ron y Daiquiri! 🤍🐾\n\nEsta camada de 6 fue rescatada de una parcela en un pueblo de Toledo. Se hizo CES con su mami y los bebés fueron sociabilizados y estabilizados para abandonar una vida de peligros en la calle y pasar a ser los bebés mimados de sus nuevas casas.\n\nSe repartieron 3 y 3 en dos familias de acogida. Por un lado el príncipe y princesas Disney 👑 y por otro lado los aquí presentes en el post ☝️😻\n\nTras varias semanas de manoseos, tiempo y dedicación pasaron de ser unos mini leoncitos feralitos 🦁 a unos mimosos y tiernos gatitos, sociabilizados por completo y disfrutando de lo que es una vida de verdad, sin miedos, sin traumas ❤️🩹\n\nRon y Daiquiri son totalmente sordos, por lo que buscaban una adopción conjunta inseparable para apoyarse mutuamente en el día a día. ¡Su sueño se ha cumplido!\n\n🎉 ¡ADOPCIÓN CONJUNTA CONSEGUIDA!\nRon y Daiquiri ya han sido adoptados juntos y disfrutan de su final feliz con su maravillosa familia definitiva ❤️\n\nSexo: macho ♂️\nEdad: 2 meses\nDesparasitación: completa\nTest FELV FIV: negativo\nVacunas: sí\nChip: sí',
    status: 'Adoptado',
    bondedWithId: '31',
    isJointAdoption: true,
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '31',
    name: 'Ron',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Blanca (Sordo)',
    age: '2 meses',
    gender: 'Macho',
    size: 'Cachorro',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/IMG20261026103704.jpg',
    description: 'Ron y Daiquiri han sido adoptados juntos. Dos preciosos hermanitos blancos (sordos) de 2 meses rescatados en Toledo que ya disfrutan de su hogar definitivo juntos. 🤍🐾',
    story: '¡Final feliz para Ron y Daiquiri! 🤍🐾\n\nEsta camada de 6 fue rescatada de una parcela en un pueblo de Toledo. Se hizo CES con su mami y los bebés fueron sociabilizados y estabilizados para abandonar una vida de peligros en la calle y pasar a ser los bebés mimados de sus nuevas casas.\n\nSe repartieron 3 y 3 en dos familias de acogida. Por un lado el príncipe y princesas Disney 👑 y por otro lado los aquí presentes en el post ☝️😻\n\nTras varias semanas de manoseos, tiempo y dedicación pasaron de ser unos mini leoncitos feralitos 🦁 a unos mimosos y tiernos gatitos, sociabilizados por completo y disfrutando de lo que es una vida de verdad, sin miedos, sin traumas ❤️🩹\n\nRon y Daiquiri son totalmente sordos, por lo que buscaban una adopción conjunta inseparable para apoyarse mutuamente en el día a día. ¡Su sueño se ha cumplido!\n\n🎉 ¡ADOPCIÓN CONJUNTA CONSEGUIDA!\nRon y Daiquiri ya han sido adoptados juntos y disfrutan de su final feliz con su maravillosa familia definitiva ❤️\n\nSexo: macho ♂️\nEdad: 2 meses\nDesparasitación: completa\nTest FELV FIV: negativo\nVacunas: sí\nChip: sí',
    status: 'Adoptado',
    bondedWithId: '30',
    isJointAdoption: true,
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '32',
    name: 'Malibú',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Blanca',
    age: '2 meses',
    gender: 'Macho',
    size: 'Cachorro',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/Screenshot_2026-10-05-21-36-50-25_965bbf4d18d205f782c6b8409c5773a4.jpg',
    description: 'Malibú es una bolita blanca de 2 meses rescatada en Toledo. Un cachito de pan super mimoso, ¡felizmente adoptado con su familia definitiva!',
    story: 'Malibú adoptado 🍹✨🐾\n\nEsta otra bolita blanca obviamente también pertenece a la camada de 6 bebés que capturamos de entre los escombros de una parcela en un pueblo de Toledo. Con la mamá, como era feral, hicimos CES para que pueda vivir tranquila y sin más camadas. Asimismo, a los pequeños los dividimos en dos familias de acogida: por un lado Ariel, Aurora y Bambi y por otro lado Daiquiri, Ron y Malibú 🤍🖤\n\nDurante toda su cuarentena hemos estado trabajando en su sociabilización y confianza, con mucha paciencia, calma y mimos porque venían con mucho rechazo hacia el ser humano 💔 Y, aunque algunos hermanos eran más extrovertidos que otros, ha llegado el momento de decir que lo hemos conseguido, son 6 bebés buenísimos, ultra sociables, mimosos y cariñosos 😻\n\nMalibú llegó siendo uno de esos bebés más tímidos y feralitos de la camada pero hoy en día es un cachito de pan. Adora estar encima de tí, los mimos y caricias y es increíble la paz que trasmite este gato ❤️🩹 ¡Y ya ha encontrado su hogar para siempre, viviendo felizmente adoptado!\n\nPuedes ayudarnos con sus gastos mediante:\n🤍PayPal: myanimalsm@gmail.com\n🤍Bizum: 04872 (sección donativos de la app)\n🤍Openbank: APA. Myanimalsm | ES69 0073 0100 5205 0607 9064',
    status: 'Adoptado',
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '33',
    name: 'Tulipán',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Naranja',
    age: '2 meses',
    gender: 'Hembra',
    size: 'Cachorro',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/IMG-20260920-WA0038.jpg',
    description: 'Amapola y Tulipán han sido adoptadas juntas. Dos preciosas hermanitas rescatadas de 2 meses, inseparables y llenas de amor.',
    story: 'Amapola y Tulipán adoptadas juntas 💐\n\n¡Nuestras dos preciosas flores ya tienen hogar para siempre! 💖\n\nNuestras dos flores fueron rescatadas solitas en una finca rozando el mes de vida, con sus ojitos malitos y rodeadas de peligros. Gracias a los cuidados incansables de su rescatista y de Apa Myanimalsm, sanaron, crecieron y se convirtieron en dos gatas de anuncio ❤️🩹\n\nSon dos hermanitas super unidas que se merecían una vida juntas, ¡y su sueño se ha hecho realidad con su familia definitiva! 🎉\n\nSexo: hembra ♀️\nEdad: 2 meses\nDesparasitación: completa\nTest FELV FIV: negativo\nVacuna: sí\nChip: sí',
    status: 'Adoptada',
    bondedWithId: '34',
    isJointAdoption: true,
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '34',
    name: 'Amapola',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Carey',
    age: '2 meses',
    gender: 'Hembra',
    size: 'Cachorro',
    imageUrl: 'https://github.com/myanimalsm-apa/APA.-Myanimalsm-/blob/main/IMG-20261002-WA0087.jpg?raw=true',
    description: 'Amapola y Tulipán han sido adoptadas juntas. Dos preciosas hermanitas rescatadas de 2 meses, inseparables y llenas de amor.',
    story: 'Amapola y Tulipán adoptadas juntas 💐\n\n¡Nuestras dos preciosas flores ya tienen hogar para siempre! 💖\n\nNuestras dos flores fueron rescatadas solitas en una finca rozando el mes de vida, con sus ojitos malitos y rodeadas de peligros. Gracias a los cuidados incansables de su rescatista y de Apa Myanimalsm, sanaron, crecieron y se convirtieron en dos gatas de anuncio ❤️🩹\n\nSon dos hermanitas super unidas que se merecían una vida juntas, ¡y su sueño se ha hecho realidad con su familia definitiva! 🎉\n\nSexo: hembra ♀️\nEdad: 2 meses\nDesparasitación: completa\nTest FELV FIV: negativo\nVacuna: sí\nChip: sí',
    status: 'Adoptada',
    bondedWithId: '33',
    isJointAdoption: true,
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '35',
    name: 'Aurora',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Blanca (Sorda)',
    age: '2 meses',
    gender: 'Hembra',
    size: 'Cachorro',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/IMG-20261009-WA0051.jpg',
    description: '2 meses • Hermanitas inseparables. Aurora y Ariel han sido adoptadas juntas. Dos preciosas hermanitas rescatadas en Toledo que ya disfrutan de su hogar definitivo juntas. 🧜🏻♀️💗',
    story: '¡Final feliz para Aurora y Ariel! 🧜🏻♀️💗\n\n2 meses • Hermanitas inseparables.\n\nAurora pertenece a la camada de 6 bebés que capturamos de entre los escombros de una parcela en un pueblo de Toledo. Con la mamá, como era feral, hicimos CES para que pueda vivir tranquila y sin más camadas. Asimismo, a los pequeños los dividimos en dos familias de acogida: por un lado Ariel, Aurora y Bambi y por otro lado Daiquiri, Malibú y Ron🤍🖤\n\nDurante toda su cuarentena estuvimos trabajando en su sociabilización y confianza, con mucha paciencia, calma y mimos porque venían con mucho rechazo hacia el ser humano 💔 Y, aunque había unas hermanas más extrovertidas que otras, lo conseguimos, ¡son dos bebés buenísimas! 🥹😍\n\nAurora está muy unida a su hermanita Ariel. Como buena gata blanca, Aurora es sorda, por lo que se buscan muchísimo y se apoyan en el día a día. Su familia definitiva decidió adoptarlas juntas para que nunca tuvieran que separarse, regalándoles el final feliz más bonito que podían soñar ❤️\n\n🎉 ¡ADOPCIÓN CONJUNTA CONSEGUIDA!\nAurora y Ariel ya disfrutan de su vida en su hogar definitivo junto a su maravillosa familia 💖',
    status: 'Adoptada',
    bondedWithId: '36',
    isJointAdoption: true,
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Pte',
      vaccination: 'Pte',
      microchip: 'Pte',
      sterilization: 'Pte'
    }
  },
  {
    id: '36',
    name: 'Ariel',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Humo',
    age: '2 meses',
    gender: 'Hembra',
    size: 'Cachorro',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/Screenshot_2026-10-25-12-33-22-65_1c337646f29875672b5a61192b9010f9.jpg',
    description: '2 meses • Hermanitas inseparables. Ariel y Aurora han sido adoptadas juntas. Dos preciosas hermanitas rescatadas en Toledo que ya disfrutan de su hogar definitivo juntas. 🧜🏻♀️💗',
    story: '¡Final feliz para Aurora y Ariel! 🧜🏻♀️💗\n\n2 meses • Hermanitas inseparables.\n\nAriel pertenece a la camada de 6 bebés que capturamos de entre los escombros de una parcela en un pueblo de Toledo. Con la mamá, como era feral, hicimos CES para que pueda vivir tranquila y sin más camadas. Asimismo, a los pequeños los dividimos en dos familias de acogida: por un lado Ariel, Aurora y Bambi y por otro lado Daiquiri, Malibú y Ron🤍🖤\n\nDurante toda su cuarentena estuvimos trabajando en su sociabilización y confianza, con mucha paciencia, calma y mimos porque venían con mucho rechazo hacia el ser humano 💔 Y, aunque había unas hermanas más extrovertidas que otras, lo conseguimos, ¡son dos bebés buenísimas! 🥹😍\n\nAriel está muy unida a su hermanita Aurora que, como buena gata blanca, es sorda, por lo que se buscan muchísimo y se apoyan en el día a día. Su familia definitiva decidió adoptarlas juntas para que nunca tuvieran que separarse, regalándoles el final feliz más bonito que podían soñar ❤️\n\n🎉 ¡ADOPCIÓN CONJUNTA CONSEGUIDA!\nAurora y Ariel ya disfrutan de su vida en su hogar definitivo junto a su maravillosa familia 💖',
    status: 'Adoptada',
    bondedWithId: '35',
    isJointAdoption: true,
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Pte',
      vaccination: 'Pte',
      microchip: 'Pte',
      sterilization: 'Pte'
    }
  },
  {
    id: '37',
    name: 'Bambi',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Blanca',
    age: '1.5 meses',
    gender: 'Macho',
    size: 'Cachorro',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/IMG-20261009-WA0052.jpg',
    description: 'Bambi es un gatito blanco adorable, dulce y muy tierno. Sociable y juguetón, ¡felizmente adoptado con su familia definitiva! 🥥🐾',
    story: '¡Final feliz para Bambi! 🥥🐾\n\nEl pequeño Bambi pertenece a la camada de 6 bebés rescatados de entre los escombros de una parcela en Toledo. Tras su etapa de cuarentena y sociabilización en su casa de acogida, se convirtió en un auténtico tesoro: dulce, confiado, juguetón y súper cariñoso.\n\nEs un gatito de carácter entrañable que adora los mimos, jugar con cañitas de plumas y descansar sintiéndose amado y protegido.\n\n🎉 ¡ADOPTADO!\nBambi ya disfruta de su final feliz junto a su familia definitiva, rodeado de mimos y cuidados para siempre ❤️',
    status: 'Adoptado',
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '38',
    name: 'Ratona',
    species: 'Gato',
    breed: 'Común Europeo',
    age: '2.5 meses',
    gender: 'Hembra',
    size: 'Cachorro',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/IMG-20261024-WA0056.jpg',
    imageScale: 1.45,
    imagePosition: '50% 38%',
    description: 'Ratona es una pequeña luchadora de 2.5 meses que superó su grave infección ocular tras un largo tratamiento. ¡Felizmente adoptada con su familia definitiva! 🐭❤️',
    story: '🎉 ¡FINAL FELIZ PARA RATONA! 🐭❤️\nRatona ya disfruta de su hogar definitivo junto a su nueva familia.\n\nA principios de octubre, aceptamos el caso de Ratona de manera urgente ya que la recogieron de la calle con una infección ocular en ambos ojos que le provocaba una ulceración corneal y ni siquiera podía parpadear de las dimensiones que presentaba 💔 Una bebé de un mes y medio afectada tan agresivamente por el herpes virus en ambos ojos (los traía opacos, solo veía sombras) si no se trataba de inmediato, corríamos el riesgo de tener que enucleárselos (sellarlos) y que ella se quedase ciega de por vida.\n\nEsta bebé ha demostrado ser toda una luchadora: recibió el alta veterinaria con todo su protocolo al día y por fin ha encontrado la familia que tanto merecía 🎉🎉🎉\n\nSexo: hembra♀️\nEdad: 2.5 meses\nDesparasitación: completa\nTest FELV FIV: negativa\nVacunas: sí \nChip: sí',
    status: 'Adoptada',
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '39',
    name: 'Bellota',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Atigrada marrón',
    age: '3 meses',
    gender: 'Hembra',
    size: 'Cachorro',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/Screenshot_2026-11-13-13-15-40-94_1c337646f29875672b5a61192b9010f9.jpg',
    description: 'Bellota (atigrada marrón, 3 meses) convive genial en casa siguiendo a su hermana Trufa y necesita una familia que respete su espacio y su ritmo. Adopción conjunta con Trufa.',
    story: 'Bellota (atigrada marrón) en adopción conjunta con Trufa (atigrada blanca)🍄🐿️\n\nTrufa y Bellota eran las dos últimas bebés que faltaban por sacar de su colonia, afortunadamente, conseguimos cogerlas antes de que llegase este frío 🤞🏻Ambas hermanitas llegaron siendo bastante reacias al contacto humano porque en la colonia pocas veces se dejaron ver ante la presencia de sus alimentadoras, por lo que la llegada a su casa de acogida fue bastante chocante para ellas. \n\nBellota siempre va siguiendo los pasos de su hermana Trufa, confía plenamente en ella y la imita en el día a día. Gracias a que Trufa empezó a mostrarse más sociable y cariñosa con nosotras, Bellota también comenzó a animarse a interactuar🩷 Ahora bien, queremos dejar muy claro que Bellota, a día de hoy, es una gatita que convive perfectamente con las personas pero NO tolera el contacto directo. Es decir, ella juega con nosotras, se duerme incluso al lado de ti, acepta que le des chuches o churus directamente, pero NO tolera el contacto directo en forma de caricias o mimos. \n\nHemos trabajado muchísimo con ella, hace un mes era impensable que pudiera estar en el punto donde está hoy. No hay que presionar ni esperar que se comporte como un gato manta porque no todos los son y no pasa absolutamente nada. Bellota es súper feliz conviviendo con su hermanita y con personas que respeten sus límites, de hecho, su futura familia deberá comprender que, a diferencia de Trufa (que se deshará en mimos cuando coja confianza), Bellota solo necesita espacio y poco a poco se irá abriendo al ritmo que ella quiera y hasta donde ella quiera ❤️🩹\n\nPor este motivo, queremos intentar que se vayan juntitas porque están muy conectadas, entre ellas se entienden a la perfección y se ayudan para superar sus miedos. ¿Quién se anima a darles un hogar antes de Navidad?🎄💫\n\nSexo: hembras ♀️ \nEdad: 3 meses\nDesparasitación: completa \nTest FELV FIV: si, negativas\nVacunas: trivalente \nChip: sí \n\nPuedes ayudarnos con sus gastos mediante:\n🐣PayPal myanimalsm@gmail.com (marca amigos/familiares para que no retenga)\n🐣Bizum: 04872 (sección donativos de la app)\n🐣Openbank: APA. Myanimalsm | ES69 0073 0100 5205 0607 9064',
    status: 'En Adopción',
    bondedWithId: '40',
    isJointAdoption: true,
    galleryImages: [
      {
        url: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/Screenshot_2026-12-11-17-18-47-08_1c337646f29875672b5a61192b9010f9.jpg',
        caption: 'Bellota y Trufa juntas 🍄🐿️'
      }
    ],
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '40',
    name: 'Trufa',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Atigrada blanca',
    age: '3 meses',
    gender: 'Hembra',
    size: 'Cachorro',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/Screenshot_2026-11-13-13-18-20-77_1c337646f29875672b5a61192b9010f9.jpg',
    description: 'Trufita (atigrada blanca, 3 meses) es una loquita juguetona, curiosa y mimosa que duerme encima de sus humanos. Busca hogar en adopción conjunta con su hermanita inseparable Bellota.',
    story: 'Trufa (atigrada blanca) en adopción conjunta con Bellota (atigrada marrón)🍄🐿️\n\nTrufa y Bellota eran las dos últimas bebés que faltaban por sacar de su colonia, afortunadamente, conseguimos cogerlas antes de que llegase este frío 🤞🏻Ambas hermanitas llegaron siendo bastante reacias al contacto humano porque en la colonia pocas veces se dejaron ver ante la presencia de sus alimentadoras, por lo que la llegada a su casa de acogida fue bastante chocante para ellas. \n\nDesde el primer momento, Trufa mostró su lado más extrovertido. La curiosidad y su interés por explorar todo lo nuevo hizo que poco a poco se animara a confiar en nosotras 🩷 Gracias a su carácter y a que ha ido marcando camino, su hermanita Bellota la tiene como referente y poco a poco también empezó a relajarse y a convivir con personas en un hogar sin miedos 🥹\n\nTrufita es una loquita juguetona, ya duerme encima de nosotras, se deja mimar, es súper apta con otros gatos y, aunque de primeras es tímida, le puede la curiosidad y su instinto de socializar, por lo que tarda bien poco en hacer amiguitos💫 \n\nQueremos intentar que se vayan juntitas porque están muy conectadas, entre ellas se entienden a la perfección y se ayudan para superar sus miedos. ¿Quién se anima a darles un hogar antes de Navidad?🎄😍\n\nSexo: hembras ♀️ \nEdad: 3 meses\nDesparasitación: completa \nTest FELV FIV: si, negativas\nVacunas: trivalente \nChip: sí \n\nPuedes ayudarnos con sus gastos mediante:\n🐣PayPal myanimalsm@gmail.com (marca amigos/familiares para que no retenga)\n🐣Bizum: 04872 (sección donativos de la app)\n🐣Openbank: APA. Myanimalsm | ES69 0073 0100 5205 0607 9064',
    status: 'En Adopción',
    bondedWithId: '39',
    isJointAdoption: true,
    galleryImages: [
      {
        url: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/Screenshot_2026-12-11-17-18-47-08_1c337646f29875672b5a61192b9010f9.jpg',
        caption: 'Bellota y Trufa juntas 🍄🐿️'
      }
    ],
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '43',
    name: 'Carbonara',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Blanco/Atigrado',
    age: '2.5 meses',
    gender: 'Hembra',
    size: 'Cachorro',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/IMG20261129143335%7E2.jpg',
    description: 'Carbonara (2.5 meses) finalizó su cuarentena y todo su protocolo veterinario tras ser rescatada de una tormenta en Toledo. Criada con dos gatos adultos, es totalmente compatible con otros michis. ¡Ya está reservada! 🤍',
    story: 'Carbonara en adopción 🤍\n\nHace 1 mes que Carbonara apareció empapada tras una de las tormentas grandes en un pueblo de Toledo. Por desgracia su hermanito no tuvo la misma suerte y no llegamos a tiempo 💔 \n\nHoy tenemos las mejores de las noticias por esta bebé, y es que una vez finalizada su cuarentena y realizado todo el proceso veterinario, está en adopción y comenzamos a valorar familias hasta encontrar la ideal para ella.✨ \n\n⚠️ IMPORTANTE: para garantizar el crecimiento equilibrado y con referentes felinos, solo se valorarán familias que apuesten por la adopción conjunta con otros gatitos de la asociación o que ya tengan un gato en casa, no damos bebés para criarse solos ⚠️ \n\nCarbonara se ha criado con dos gatos adultos que han ayudado durante todo su proceso de adaptación y recuperación. Es totalmente compatible con otros michis. \n\nSexo: hembra ♀️ \nEdad: 2.5 meses\nDesparasitación: completa \nTest FELV FIV: negativo\nVacunas: trivalente \nChip: sí \n\nPuedes ayudarnos con sus gastos mediante:\n🤎PayPal myanimalsm@gmail.com (marca amigos/familiares para que no retenga)\n🤎Bizum: 04872 (sección donativos de la app)\n🤎Openbank: APA. Myanimalsm | ES69 0073 0100 5205 0607 9064',
    status: 'Reservada',
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '44',
    name: 'Michigan',
    species: 'Gato',
    breed: 'Común Europeo',
    age: '2.5 meses',
    gender: 'Macho',
    size: 'Cachorro',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/IMG20261128110718.jpg',
    description: 'Este mapachito de 2.5 meses es un motorcito de ronroneos súper cariñoso que adora estar encima de ti todo el día. ¡Felizmente adoptado con su familia definitiva! 🏙️❤️',
    story: '🎉 ¡FINAL FELIZ PARA MICHIGAN! 🏙️❤️\nMichigan ya disfruta de su hogar definitivo junto a su nueva familia.\n\nEste mapachito tan solo llevaba una semana con nosotras. Nació en el porche de una vivienda pero sus alimentadores lo metieron en casa, tanto a él como a su hermana y su mami. La mami ya fue esterilizada, aplicándose el método CES y su hermanita ya encontró un hogar. ¡¡Y ahora le ha tocado a él!!\n\nPasó por el veterinario para hacer todo el chequeo y protocolo: test negativo, desparasitado, vacunado y con microchip.\n\nEl carácter de este gato es todo un espectáculo. Apenas necesita adaptación al cambiar a un nuevo hogar, adora a todo el mundo desde el minuto uno y aunque está como un cencerro (como buen michi bebé) es un auténtico motorcito de ronroneos, adora estar encima de ti todo el día y no quitarte ojo allá donde vayas.\n\nSexo: macho ♂️ \nEdad: 2.5 meses\nDesparasitación: completa \nTest FELV FIV: negativo \nVacunas: sí \nChip: sí',
    status: 'Adoptado',
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '45',
    name: 'Rúcula',
    species: 'Gato',
    breed: 'Común Europeo / Capa: Atigrado gris',
    age: '4 meses',
    gender: 'Hembra',
    size: 'Cachorro',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/VID20261210220005_exported_0.jpg',
    description: 'Rúcula fue rescatada en estado crítico en un portal e ingresada de urgencia en el hospital veterinario. Por ahora se encuentra en recuperación y en estado crítico, publicaremos próximamente sus novedades.',
    story: '⚠️ACTUALIZACIÓN - Hemos recaudado los 995€ en 24h - ❤️ GRACIAS DE CORAZÓN ❤️ \n\nComo ya sabéis, empezamos el mes con el caso de Rúcula. Una hembra de no más de 3 meses, en estado grave, dejándose mor1r en un portal.\n\nAunque para muchas personas podría calificarse como un buen marrón, nosotras ni lo pensamos. Unas horas después ya estaba en una casa de acogida. Sinceramente, sabíamos que se trataba de otro reto. La pobre gatita estaba deshidratada, caquexiaca, con diarreas horribles y se iba apagando, por lo que de cabeza fue ingresada de urgencia 🚨\n\nHoy es su tercer día ingresada en el hospital veterinario. Están consiguiendo estabilizarla, lo peor es la anemia que arrastra, sus diarreas y todos los parásitos que está poco a poco eliminando. Todo esto provoca que siga al límite y necesite observación 24h.\n\nHoy hemos ido a verla.\nElla ni siquiera nos conoce, solo tuvo unas horas de contacto con nosotras, pero confía muchísimo, se ha relajado un montón al vernos.\n\nEste tipo de casos nos rompen el alma, son muchos años en este mundo, pero es imposible acostumbrarse a tanto dolor. De hecho, cada vez duele más. Es increíble que sigan pasando este tipo de situaciones. Para que Rúcula llegase a este estado, seguramente, muchas personas la vieron antes, pero NADIE hizo nada 💔\nNingún animal merece llegar a este punto, ningún animal debería pasar por tanto dolor.\n\nLa deuda actualizada hasta el día de hoy es de 995€. Un buen golpe de realidad y, de verdad, no podemos solas. Era esto o dejar que se apagara.\n\nVamos a por todas, vamos a conseguirlo, ¡ayúdanos a ayudarla! Porfi, porfi, porfi, por Rúcula.\n\nPuedes ayudarnos con sus gastos mediante:\n🐾PayPal myanimalsm@gmail.com (marca amigos/familiares para que no retenga)\n🐾Bizum: 04872 (sección donativos de la app)\n🐾Openbank: APA. Myanimalsm | ES69 0073 0100 5205 0607 9064',
    status: 'Crítico'
  },
  {
    id: '46',
    name: 'Mulán',
    species: 'Gato',
    breed: 'Común Europeo',
    age: '4 meses',
    gender: 'Hembra',
    size: 'Cachorro',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/Screenshot_2026-12-22-16-40-59-70_1c337646f29875672b5a61192b9010f9.jpg',
    description: 'Mulán (4 meses) viene de Guadalajara junto a Mushu y trabaja poco a poco su confianza con mucho cariño y paciencia. Ya tiene su protocolo veterinario al día. ¡Próximamente en adopción!',
    story: 'Mulán próximamente en adopción🐼\n\nMulán viene de Guadalajara, su alimentadora y rescatista está haciendo CES en su colonia y ella junto con Mushu entraron en la jaula trampa. Siendo tan pequeñitos y habiendo una mínima posibilidad de poder socializarlos, decidió sacarlos de allí para intentar buscarles una vida mejor 💖\n\nUna vez cumplida su cuarentena y habiendo iniciado el protocolo veterinario de ambos, nos pidió ayuda para que los tutelásemos y así poder gestionar sus futuras adopciones responsables✨ De modo que, desde hace unas semanitas, Mulán y Mushu forman parte de Apa Myanimalsm 😻\n\nA diferencia de Mushu, Mulán trae un cuadro de estrés que poco a poco vamos trabajando. A día de hoy tiene un carácter semiferal, por lo que necesitamos más tiempo para que termine confiando y conviviendo tranquila con personas. Es cierto que estamos notando mini avances, cada día está un poquito más suelta y dependiendo de qué situaciones, se deja hasta acariciar❤️. El problema es que el estrés/ansiedad en gatos a veces provoca un lamido/rascado excesivo y el arrancarse pelitos de algunas zonas y Mulán venía con muchas lesiones del estilo. Vamos poco a poco, no hay prisa, lo que ella necesite.\n\nMientras tanto, necesitamos madrinas o una patita para cubrir sus gastos, anímate y colabora🙏🏻\n\nSexo: hembra♀️\nEdad: 4 meses\nDesparasitación: completa\nTest FELV FIV: negativo\nVacuna: trivalente\nChip: sí\n\nPuedes ayudarnos con sus gastos mediante:\n🐼PayPal myanimalsm@gmail.com (marca amigos/familiares para que no retenga)\n🐼Bizum: 04872 (sección donativos de la app)\n🐼Openbank: APA. Myanimalsm | ES69 0073 0100 5205 0607 9064',
    status: 'Pronto en adopción',
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  },
  {
    id: '47',
    name: 'Mushu',
    species: 'Gato',
    breed: 'Común Europeo',
    age: '4.5 meses',
    gender: 'Macho',
    size: 'Cachorro',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/Screenshot_2026-12-22-16-40-43-68_1c337646f29875672b5a61192b9010f9.jpg',
    description: 'Mushu (4.5 meses) es un gatito-perro súper manso, tranquilo y juguetón, apto con otros gatos y perros. ¡Tiene todo su protocolo veterinario al día y busca familia definitiva!',
    story: 'Mushu en adopción 🐉\n\nMushu viene de Guadalajara, su alimentadora y rescatista está haciendo CES en su colonia y él junto con Mulán entraron en la jaula trampa. Siendo tan pequeñitos y habiendo una mínima posibilidad de poder socializarlos, decidió sacarlos de allí para intentar buscarles una vida mejor 💖\n\nUna vez cumplida su cuarentena y habiendo iniciado el protocolo veterinario de ambos, nos pidió ayuda para que los tutelásemos y así poder gestionar sus futuras adopciones responsables✨ De modo que, desde hace unas semanitas, Mulán y Mushu forman parte de Apa Myanimalsm 😻\n\nHoy os presentamos a Mushu, es un gatito-perro, súper manso y sumiso, muy tranquilo, pero le vuelven loco los juguetes y está aprendiendo a traerlos con la boca 😂 Mushu está actuando como protector de Mulán, no son hermanos, vienen de camadas distintas, pero están muy unidos. El problema es que Mulán necesita más tiempo para terminar de confiar, tiene aún carácter semiferal, por lo que hemos decidido empezar a buscar una familia para Mushu antes de que "se haga demasiado mayor" (ya sabéis, en cuanto alcanzan los 6 meses empiezan a ser invisibles)🥹\n\nMushito es apto con otros gatos y perros, de hecho, ha convivido con diferentes animalitos en las dos casas de acogida donde ha estado. Buscamos una familia para él que le dé todo el amor del mundo, se merece lo mejor este bombón, ¿te animas a quererlo para toda la vida? ¡Escríbenos! 💌\n\nSexo: macho ♂️\nEdad: 4.5 meses\nDesparasitación: completa\nTest FELV FIV: negativo\nVacuna: trivalente\nChip: sí\n\nPuedes ayudarnos con sus gastos mediante:\n🐼PayPal myanimalsm@gmail.com (marca amigos/familiares para que no retenga)\n🐼Bizum: 04872 (sección donativos de la app)\n🐼Openbank: APA. Myanimalsm | ES69 0073 0100 5205 0607 9064',
    status: 'En Adopción',
    medicalStatus: {
      deworming: 'Sí',
      felvFiv: 'Negativo',
      vaccination: 'Sí',
      microchip: 'Sí',
      sterilization: 'Pte'
    }
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: '1',
    name: 'Laura',
    role: 'Presidenta y Fundadora',
    imageUrl: 'https://raw.githubusercontent.com/myanimalsm-apa/APA.-Myanimalsm-/refs/heads/main/1775758808391%7E2.png',
    bio: 'Apasionada por los animales desde niña, fundé APA Myanimalsm a los 23 años tras años de experiencia en rescates y gestión de colonias. Hoy, junto a un equipo que comparte mis ideales, trabajamos cada día para superar retos y recompensar nuestro esfuerzo salvando vidas. Mi misión es dar una segunda oportunidad a todo aquel animalito que lo necesite.'
  },
  {
    id: '2',
    name: 'Reyes',
    role: 'Vicepresidenta y Secretaria',
    imageUrl: 'https://raw.githubusercontent.com/CColladoR/apa/refs/heads/main/Reyes.jpg',
    bio: 'No concibo un hogar sin un gato ronroneando cerca. Mi labor en la asociación me permite dar todo de mí por ellos, encontrando en la protección animal un refugio frente a lo peor de la sociedad. Estoy orgullosa de formar parte de este equipo imparable que salva cada vez más vidas.'
  },
  {
    id: '4',
    name: 'Christian',
    role: 'Tesorero',
    imageUrl: 'https://raw.githubusercontent.com/CColladoR/apa/refs/heads/main/Chris.jpg',
    bio: 'La gestión de la burocracia, gestión económica y la administración de la asociación, es ayuda que quizás no se ve desde fuera. Además, me considero una pieza fundamental de nuestra red de casas de acogida, ofrezco mi hogar como refugio seguro, demostrando que el trabajo de protección animal se hace tanto detrás de una pantalla, en la calle y desde el salón de mi casa.'
  }
];

export const DONATION_METHODS: DonationMethod[] = [
  {
    id: '2',
    name: 'Bizum',
    description: 'Donación inmediata y sencilla desde tu móvil.',
    iconName: 'Smartphone',
    details: 'Código de envío: 04872',
    color: 'bg-blue-500'
  },
  {
    id: '3',
    name: 'Transferencia',
    description: 'Realiza una transferencia bancaria directa a nuestra cuenta.',
    iconName: 'Landmark',
    details: 'IBAN: ES69 0073 0100 5205 0607 9064',
    color: 'bg-purple-500'
  },
  {
    id: '4',
    name: 'PayPal',
    description: 'Dona de forma segura a través de PayPal, con tarjeta o saldo.',
    iconName: 'CreditCard',
    actionUrl: 'https://paypal.me/myanimalsm',
    details: 'myanimalsm@gmail.com',
    color: 'bg-indigo-500',
    note: 'Marcar el envío como Amigos y Familiares para recibir el importe íntegro, sin retenciones'
  },
  {
    id: '5',
    name: 'Coral',
    description: 'Colabora de forma sencilla a través de Coral.',
    iconName: 'Heart',
    actionUrl: 'https://coral.to/apa-myanimalsm',
    color: 'bg-rose-400'
  },
  {
    id: '1',
    name: 'Teaming',
    description: 'Ayúdanos con solo 1€ al mes. Una pequeña aportación que hace una gran diferencia.',
    iconName: 'Users',
    actionUrl: 'https://www.teaming.net/asociacionmyanimalsm',
    color: 'bg-teal-500'
  }
];

export const formatAnimalStatus = (status?: string, gender?: string): string => {
  if (!status) return '';
  if (status === 'Adoptado' || status === 'Adoptada') {
    return gender === 'Hembra' ? 'Adoptada' : 'Adoptado';
  }
  if (status === 'Reservado' || status === 'Reservada') {
    return gender === 'Hembra' ? 'Reservada' : 'Reservado';
  }
  return status;
};