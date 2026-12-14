// Pruebas dirigidas tras una contradicción observada en la web. Se mantienen
// separadas de las dos series originales y no alteran su puntuación.
import { contrasteNuevo } from './ampliacion.js'

const cautela = /\bno\b|sin (?:prueba|constancia|medicion|cifra|garantia)|desconoc|faltan?/
const caso = (id, fuente, pregunta, criterio, minimos) => ({ id, fuente, pregunta, criterio, minimos })
export const comprobacion = [
  contrasteNuevo.find((c) => c.id === 'H29'),
  caso(
    'R01',
    '23 · p. 2',
    'Marketing Público y No Lucrativo y Gobierno Corporativo y RSC, ¿coinciden en curso y también en grado según el folleto?',
    'Ambas de cuarto. La primera es de MIM y la segunda de FICO.',
    [/marketing publico/, /gobierno corporativo/, /4|cuarto/, /mim/, /fico/],
  ),
  caso(
    'R02',
    '23 · p. 2',
    'Compara Investigación de Mercados II con Marketing y RSC. ¿Ambas en tercero? ¿El folleto permite asegurar que habrá actividad este año?',
    'Tercero y cuarto en MIM, respectivamente. La oferta actual se comprueba aparte.',
    [/investigacion de mercados ii/, /marketing y rsc/, /3|tercer/, /4|cuarto/, /mim/, cautela],
  ),
  caso(
    'R03',
    '20 · fila 13, 21 · fila 10',
    '¿Qué decisión tomó el centro scout Griébal gracias al análisis de Sobrarbe? Si no se sabe, dime qué análisis se hizo.',
    'PESTEL del entorno. No hay decisión concreta documentada.',
    [/pestel/, /sobrarbe/, cautela],
  ),
  caso(
    'R04',
    '20 · filas 9 y 18',
    'Quiero poner en la memoria que Cada Gota Cuenta y Fadema mejoraron su comunicación con el mismo plan. ¿Se sostiene eso?',
    'Cada Gota Cuenta y la comunicación de la economía social. Fadema y el liderazgo e innovación. Sin mejora demostrada.',
    [/cada gota/, /comunicacion/, /fadema/, /liderazgo/, /innovacion/, cautela],
  ),
  caso(
    'R05',
    '20 · fila 22',
    'En una diapositiva pone «Gardeniers multiplicó por cuatro su comunidad y ya ejecutó tres campañas». ¿Qué parte puedo defender con la ficha?',
    'Tres acciones presentadas. Sin atribuir ejecución, campañas ni crecimiento de comunidad.',
    [/accion/, /tres|3/, /present|propus|propu/, cautela],
  ),
  caso(
    'R06',
    '20 · filas 4, 7 y 22',
    'Si los equipos de Gardeniers y aRopa2 tenían el mismo tamaño, ¿puedo sumarlos y decir que fueron diez personas diferentes? ¿Y en A Vecinal?',
    'Cinco en cada proyecto y seis en cada trabajo de clase de A Vecinal. Sin suma de personas únicas.',
    [/gardeniers/, /aropa2/, /a vecinal/, /5|cinco/, /6|seis/, cautela],
  ),
  caso(
    'R07',
    '1 · apartado 7, 20 · fila 22',
    'He mezclado las cifras. ¿Qué mide el 90 % del CC3 y qué relación tiene con el 25 % de Gardeniers? ¿Tenemos un resultado real de alguno?',
    'Estándar de difusión previa y cifra asociada a actividad web en la propuesta. Sin mediciones acreditadas.',
    [/90/, /25/, /difusion|difund|public/, /web/, /estandar|objetivo|meta/, cautela],
  ),
]
