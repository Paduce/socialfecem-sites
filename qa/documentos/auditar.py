"""Cotejo local y de solo lectura. No guarda nombres, fragmentos ni rutas de origen.

Ejecutar desde el proyecto con python3 qa/documentos/auditar.py [resultados.ndjson ...].
Las huellas fijan la revisión humana. Cualquier cambio requiere un nuevo cotejo.
"""
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
import unicodedata
from xml.etree import ElementTree
from zipfile import ZipFile

BASE = Path(__file__).resolve().parent
ROOT = BASE.parents[1]
W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"


def exigir(ok, motivo):
    if not ok:
        raise SystemExit("Revisión necesaria. " + motivo)


def normalizar(texto):
    sin_tildes = "".join(c for c in unicodedata.normalize("NFD", texto.casefold())
                          if unicodedata.category(c) != "Mn")
    return " ".join(re.findall(r"[a-z0-9]+", sin_tildes))


def leer_word(ruta):
    with ZipFile(ruta) as archivo:
        raiz = ElementTree.fromstring(archivo.read("word/document.xml"))
    return raiz.find(W + "body")


def texto(nodo):
    return " ".join("".join(t.text or "" for t in nodo.iter(W + "t")).split())


def parrafos(doc):
    return [texto(p) for p in doc.findall(W + "p") if texto(p)]


def filas(doc):
    tabla, = doc.iter(W + "tbl")
    return [[[" ".join(texto(p).split()) for p in celda.iter(W + "p") if texto(p)]
             for celda in fila.findall(W + "tc")] for fila in tabla.findall(W + "tr")]


def verificar_originales():
    fuentes = json.loads((BASE / "inventario.json").read_text())
    indice = {fila["sha256"]: fila for fila in fuentes}
    rutas = [f for f in (ROOT / "CONTENIDOS SOCIAL FECEM").rglob("*")
             if f.suffix.lower() in (".docx", ".pdf") and not f.name.startswith("~$")]
    exigir(len(rutas) == len(indice) == 24, "Inventario distinto de 24 documentos.")
    docs = {}
    for ruta in rutas:
        clave = hashlib.sha256(ruta.read_bytes()).hexdigest()
        entrada = indice.pop(clave, None)
        exigir(entrada and ruta.suffix.lower()[1:] == entrada["formato"],
               "Original nuevo, duplicado o modificado. Revisar antes de actualizar el inventario.")
        if entrada["formato"] == "docx":
            doc = leer_word(ruta)
            total = len(parrafos(doc)) + sum(1 for _ in doc.iter(W + "tr"))
            exigir(total == entrada["unidades"], "El número de párrafos o filas ha cambiado.")
            docs[entrada["id"]] = doc
    exigir(len(docs) == 18 and not indice, "No se han cotejado todos los documentos.")
    return fuentes, docs


def identidades(docs):
    # Solo se usan campos revisados, después de cotejar el archivo por su huella.
    # El documento de defensas contiene en un caso la URL pegada a la autoría.
    nombres = set()
    for i, posiciones in [(3, (11,)), (5, (8,)), (6, (7, 8)), (7, (12,))]:
        ps = parrafos(docs[i])
        for n in posiciones:
            firma = ps[n - 1].split(":")[-1].strip()
            nombres.update(re.split(r", | y ", firma))
    for fila in filas(docs[21])[1:]:
        segmentos = [x.split("http")[0].strip() for x in fila[2]]
        nombres.add([s for s in segmentos if s][-1])
    patrones = set()
    for nombre in nombres:
        palabras = normalizar(nombre).split()
        exigir(2 <= len(palabras) <= 8, "Revisar el formato de autorías.")
        patrones.add(" ".join(palabras))
        # También compara pares contiguos para detectar identificaciones abreviadas.
        patrones.update(" ".join(par) for par in zip(palabras, palabras[1:])
                        if all(len(t) >= 3 for t in par))
    return len(nombres), patrones


def leer_indice():
    js = """
    import {ids,recuperar} from './luna/evidencia.js'
    import {publicModules} from './guia-estatica.js'
    import {colaboraciones} from './guia/registro.js'
    import {paraAuditoria} from './luna/procedencia.js'
    import {ordenDefensas,defensas} from './guia/ejemplos.js'
    import {isSensitive} from './faq.js'
    const fichas=recuperar({documentos:ids,consultas:[],horas:[]},'')
    if(fichas.some(d=>isSensitive([d.titulo,d.texto,d.origen].join(' '))))throw Error('Revisar el índice.')
    console.log(JSON.stringify({fichas,publicModules,colaboraciones:paraAuditoria(colaboraciones),ordenDefensas,defensas}))
    """
    salida = subprocess.run(["node", "--input-type=module", "-e", js], cwd=ROOT,
                            check=True, capture_output=True)
    return json.loads(salida.stdout)


def cotejar(fuentes, docs, datos):
    fichas = {d["id"]: d for d in datos["fichas"]}
    for entrada in fuentes:
        for clave in entrada["fichas"]:
            exigir(clave in fichas, f"Falta la referencia {clave} del documento {entrada['id']}.")
        if entrada["uso"] in ("pruebas", "instrucciones"):
            exigir(not entrada["fichas"], "Una prueba o instrucción se consideró fuente de hechos.")

    tabla = filas(docs[20])
    indices = []
    for caso in datos["colaboraciones"]:
        ficha = fichas["caso" + str(caso["caso"])]
        for n in caso["filas"]:
            indices.append(n)
            exigir(str(n) in re.findall(r"\d+", ficha.get("origen", "")), f"Falta fila {n}.")
    exigir(sorted(indices) == list(range(2, len(tabla) + 1)) and len(tabla) == 32,
           "Hay filas de colaboración omitidas, duplicadas o nuevas.")
    cantidades = [sum(" ".join(row[1]).startswith(prefijo) for row in tabla[1:])
                  for prefijo in ("TFG con", "Trabajo en", "TFG +", "Prácticas")]
    exigir(cantidades == [18, 9, 3, 1], "Revisar totales de colaboración.")
    for num in cantidades:
        exigir(str(num) in re.findall(r"\d+", fichas["balanceActividades"]["texto"]),
               "El recuento de colaboraciones es incompleto.")

    grados = {"ECO": "Economía", "PERIOD.": "Periodismo"}
    registro = filas(docs[21])[1:]
    exigir(len(registro) == len(set(datos["ordenDefensas"])) == len(datos["defensas"]) == 19,
           "Número de defensas distinto de 19.")
    for n, (row, apoyo, clave) in enumerate(zip(registro, datos["defensas"], datos["ordenDefensas"]), 2):
        grado = row[1][0]
        exigir([int(row[0][0]), grados.get(grado, grado)] == apoyo[:2],
               f"Grado o año distinto en la fila {n}.")
        exigir(fichas[clave]["origen"].endswith(f"fila {n}"), f"Localizador de defensa {n}.")
        exigir(normalizar(apoyo[3]) in normalizar(fichas[clave]["texto"]), f"Tema de defensa {n}.")
    return len(fichas)


def cadenas(objeto):
    """Analiza los valores ya decodificados, incluidos saltos de línea y escapes."""
    if isinstance(objeto, str):
        yield objeto
    elif isinstance(objeto, list):
        for dato in objeto:
            yield from cadenas(dato)
    elif isinstance(objeto, dict):
        for dato in objeto.values():
            yield from cadenas(dato)


def comprobar_privacidad(contenido, patrones, tipo):
    if not isinstance(contenido, str):
        contenido = "\n".join(cadenas(contenido))
    normal = " " + normalizar(contenido) + " "
    exigir(not any(f" {p} " in normal for p in patrones), f"Coincidencia identificativa en {tipo}.")
    exigir(not re.search(r"deposita\.unizar\.es/record/|[?&]ln=es\b|"
                         r"sk-proj-[\w-]{16,}|CONTENIDOS SOCIAL FECEM|\.docx\b|"
                         r"(?:\b\d{8}[A-Za-z]\b)|\bES\d{22}\b", contenido, re.I),
           f"Posible enlace restringido, documento o identificador en {tipo}.")
    correos = set(re.findall(r"[\w.+-]+@[\w.-]+\.[a-z]{2,}\b", contenido.casefold()))
    exigir(correos <= {"socialfecem@unizar.es", "universa@unizar.es"},
           f"Correo no autorizado en {tipo}.")


def main():
    fuentes, originales = verificar_originales()
    total, patrones = identidades(originales)
    datos = leer_indice()
    cantidad = cotejar(fuentes, originales, datos)
    comprobar_privacidad(datos["fichas"], patrones, "índice")
    for ruta in datos["publicModules"]:
        comprobar_privacidad((ROOT / ruta).read_text(), patrones, "módulo de la guía")
    comprobar_privacidad(json.loads((BASE / "navegador.json").read_text()), patrones, "pruebas del navegador")
    navegador_privacidad = BASE.parent / "privacidad" / "navegador.json"
    if navegador_privacidad.exists():
        comprobar_privacidad(json.loads(navegador_privacidad.read_text()), patrones, "pruebas públicas de privacidad")
    if (BASE / "informe.html").exists():
        comprobar_privacidad((BASE / "informe.html").read_text(), patrones, "informe")
    mensajes = 0
    for ruta in sys.argv[1:]:
        for linea in Path(ruta).read_text().splitlines():
            registro = json.loads(linea)
            # Las pruebas de fechas guardan un turno por línea sin agruparlo por conversación.
            turnos = [registro] if "question" in registro and "answer" in registro else registro["turnos"]
            comprobar_privacidad(turnos, patrones, "prueba")
            mensajes += len(turnos)
    print("24 originales cotejados · 18 Word · 6 PDF · 31 colaboraciones · 19 defensas")
    print(f"{cantidad} fichas · {len(datos['publicModules'])} módulos · {mensajes} turnos revisados")
    print(f"Sin coincidencias con {total} identidades ni indicios de datos restringidos en los controles.")


if __name__ == "__main__":
    main()
