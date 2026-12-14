// Ninguna de estas entradas aporta una clave común que identifique el trabajo.
// El tema o la entidad permiten buscar registros afines, no unirlos como un TFG.
const referencias = [
  {
    ids: ['caso1', 'caso26', 'registro9'],
    limite:
      'Electricidad. La entrada de la Oficina Verde excluye las prácticas en su actividad de energía. Las referencias a edificios y la defensa de Economía no identifican a esa oficina ni precisan si hubo prácticas. Se desconoce si se trata del mismo TFG.',
  },
  {
    ids: ['caso3', 'publicado7'],
    limite:
      'Fundación Isabel Martín. Separa las dos entradas sin fecha y el título fechado. La coincidencia del tema de comercio justo no identifica por sí sola la estancia con prácticas.',
  },
  {
    ids: ['caso4', 'publicado4'],
    limite:
      'A Vecinal. La colaboración de TFG sin tema no identifica el trabajo de Baby Grains. El título de la defensa no menciona la entidad.',
  },
  {
    ids: ['caso20', 'publicado2'],
    limite:
      'Centro de Solidaridad. La colaboración sin tema no identifica un título concreto de la selección publicada.',
  },
]

export function crucesSinConfirmar(ids) {
  const disponibles = new Set(ids)
  return referencias
    .map(({ ids, limite }) => ({ ids: ids.filter((id) => disponibles.has(id)), limite }))
    .filter(({ ids }) => ids.length >= 2)
}
