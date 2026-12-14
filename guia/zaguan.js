// Fichas individuales comprobadas en el repositorio público de la Universidad.
// Se conservan títulos y datos académicos, sin autorías, tutores ni URL de depósito.
export const obras = {
  tfgMercado: {
    ficha: 166971,
    codigo: 'TAZ-TFG-2025-1942',
    grado: 'MIM',
    titulo:
      'Mercado Agroalimentario del Campus San Francisco: Análisis de la demanda de jóvenes universitarios',
  },
  tfgAfda: {
    ficha: 164616,
    codigo: 'TAZ-TFG-2025-3984',
    grado: 'MIM',
    titulo: 'Plan de Fidelización para AFDA',
  },
  tfgFaim: {
    ficha: 167008,
    codigo: 'TAZ-TFG-2025-1859',
    grado: 'MIM',
    titulo:
      'Visibilización de la Infancia Tutelada a través de la Comunicación creada con Inteligencia Artificial: Colaboración de SocialFECEM con FAIM',
  },
  tfgDfa: {
    ficha: 146282,
    codigo: 'TAZ-TFG-2024-3886',
    grado: 'MIM',
    titulo: 'Aplicación de Estrategias de Marketing y Comunicación en el Ámbito Social: SocialFECEM con DFA',
  },
  tfgCadaGota: {
    ficha: 152863,
    codigo: 'TAZ-TFG-2024-2276',
    grado: 'MIM',
    titulo: 'Plan de Comunicación para la Economía Social: Cada Gota Cuenta',
  },
  tfgGriebal: {
    ficha: 152861,
    codigo: 'TAZ-TFG-2024-2281',
    grado: 'Economía',
    titulo: 'Análisis PESTEL de la Comarca de Sobrarbe como entorno del Centro Scout Griébal',
  },
  tfgOficinaVerde: {
    ficha: 147310,
    codigo: 'TAZ-TFG-2024-1625',
    grado: 'Periodismo',
    titulo: 'Estrategia de comunicación para la Oficina Verde de la Universidad de Zaragoza',
  },
  tfgFadema: {
    ficha: 153835,
    codigo: 'TAZ-TFG-2024-2012',
    grado: 'MIM',
    titulo: 'Liderazgo e Innovación Social en Fadema',
  },
  tfgVegano: {
    ficha: 146278,
    codigo: 'TAZ-TFG-2024-3892',
    grado: 'ADE',
    titulo: 'Estrategias de marketing para productos veganos',
  },
  tfgCalamocha: {
    ficha: 129236,
    codigo: 'TAZ-TFG-2023-1723',
    grado: 'MIM',
    titulo:
      'Acciones para aumentar la visibilidad de la Asociación Española Contra el Cáncer en el municipio de Calamocha',
  },
  tfgComercio: {
    ficha: 154922,
    codigo: 'TAZ-TFG-2023-1425',
    grado: 'Economía',
    titulo:
      'Plan de Marketing de la actividad mercantil de importación, distribución y venta mayor y menor de Comercio Justo de la Fundación Isabel Martín',
  },
  tfgProtectora: {
    ficha: 120501,
    codigo: 'TAZ-TFG-2022-3453',
    grado: 'FICO',
    titulo: 'Un análisis de los recursos y capacidades de una protectora de animales',
  },
  tfgPatitas: {
    ficha: 125017,
    codigo: 'TAZ-TFG-2022-3944',
    grado: 'MIM',
    titulo: 'La adopción animal en España: "Asociación Adopciones Patitas"',
  },
  tfgSolidaridad: {
    ficha: 164886,
    codigo: 'TAZ-TFG-2025-2558',
    grado: 'ADE',
    titulo: 'Cuadro de Mando Financiero del Centro de Solidaridad de Zaragoza',
  },
  tfgCadis: {
    ficha: 106973,
    codigo: 'TAZ-TFG-2021-1683',
    grado: 'Economía',
    titulo:
      'Factores socioeconómicos asociados a la percepción de discriminación por personas con discapacidad',
  },
  tfgTextil: {
    ficha: 96327,
    codigo: 'TAZ-TFG-2020-4206',
    grado: 'FICO',
    titulo:
      'Responsabilidad social y buen gobierno mediante el aprendizaje-servicio: Fortalecimiento del reciclaje textil en las entidades sociales',
  },
  tfgVoluntariado: {
    ficha: 101908,
    codigo: 'TAZ-TFG-2020-1654',
    grado: 'ADE',
    titulo: 'Relación del consumo socialmente responsable y el voluntariado',
  },
}

export const enlacesTfg = Object.fromEntries(
  Object.entries(obras).map(([id, obra]) => [
    id,
    [obra.titulo + ' · Zaguán', 'https://zaguan.unizar.es/record/' + obra.ficha],
  ]),
)
