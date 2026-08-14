const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
  ImageRun, Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType,
  LevelFormat, PageBreak,
} = require("docx");

const CAP = "/home/user/parcial1/ejercicio_backup/capturas";
const img = (name) => fs.readFileSync(`${CAP}/${name}`);

// ---- helpers ----------------------------------------------------
const AZUL = "1F4E79";
const GRIS = "444444";

function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 260, after: 120 },
    children: [new TextRun({ text, bold: true, color: AZUL, size: 30 })],
  });
}
function p(text, opts = {}) {
  return new Paragraph({
    spacing: { after: 120, line: 276 },
    alignment: opts.center ? AlignmentType.CENTER : AlignmentType.JUSTIFIED,
    children: [new TextRun({ text, size: 22, italics: !!opts.italics, bold: !!opts.bold, color: opts.color })],
  });
}
function bullet(text) {
  return new Paragraph({
    numbering: { reference: "vinetas", level: 0 },
    spacing: { after: 60 },
    children: [new TextRun({ text, size: 22 })],
  });
}
// code block: monospace lines on light-gray shaded paragraphs
function codeBlock(codeText) {
  const lines = codeText.replace(/\n$/, "").split("\n");
  return lines.map((ln, i) =>
    new Paragraph({
      shading: { type: ShadingType.CLEAR, fill: "F2F2F2", color: "auto" },
      spacing: { after: i === lines.length - 1 ? 120 : 0, before: i === 0 ? 60 : 0 },
      indent: { left: 200, right: 200 },
      border: {
        left: { style: BorderStyle.SINGLE, size: 18, color: AZUL, space: 6 },
      },
      children: [new TextRun({ text: ln.length ? ln : " ", font: "Consolas", size: 19, color: "1A1A1A" })],
    })
  );
}
function figure(fileName, w, h) {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 80, after: 60 },
    children: [new ImageRun({ type: "png", data: img(fileName), transformation: { width: w, height: h } })],
  });
}
function caption(text) {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 40 },
    children: [new TextRun({ text, bold: true, size: 20, color: AZUL })],
  });
}
function comentario(text) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { after: 200 },
    children: [
      new TextRun({ text: "Comentario: ", bold: true, size: 20, color: GRIS }),
      new TextRun({ text, italics: true, size: 20, color: GRIS }),
    ],
  });
}

// ---- portada ----------------------------------------------------
const portada = [
  new Paragraph({ spacing: { before: 1400 } }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 200 },
    children: [new TextRun({ text: "Esquema de Seguridad para Copias de Seguridad y Cifrado de Datos", bold: true, size: 44, color: AZUL })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 600 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: AZUL, space: 8 } },
    children: [new TextRun({ text: "Respaldo y cifrado AES-256 aplicado a la información de un servidor", size: 24, italics: true, color: GRIS })],
  }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 120 }, children: [new TextRun({ text: "Seguridad de la Información", size: 24 })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 120 }, children: [new TextRun({ text: "Fecha: 14 de agosto de 2026", size: 22, color: GRIS })] }),
  new Paragraph({ children: [new PageBreak()] }),
];

// ---- cuerpo -----------------------------------------------------
const body = [
  h1("1. Objetivo"),
  p("Implementar un esquema sencillo de seguridad que permita proteger la información mediante copias de seguridad y cifrado AES, garantizando la disponibilidad y confidencialidad de los datos."),

  h1("2. Escenario"),
  p("Para este ejercicio se considera un servidor de una empresa que almacena información de clientes y archivos importantes."),
  p("El esquema utilizado es el siguiente:"),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 60, after: 120 },
    shading: { type: ShadingType.CLEAR, fill: "EAF1FB", color: "auto" },
    children: [new TextRun({ text: "Información original  →  Copia de seguridad  →  Cifrado AES-256  →  Almacenamiento seguro", bold: true, size: 22, color: AZUL })],
  }),
  p("De esta manera, si existe pérdida o daño de la información original, se puede recuperar mediante el respaldo. Además, si una persona obtiene el archivo de respaldo sin autorización, no podrá conocer su contenido porque se encuentra cifrado."),

  h1("3. Estrategia de respaldo"),
  p("Se propone realizar:"),
  bullet("Copia diaria de la información importante."),
  bullet("Mantener una copia en el servidor de respaldo."),
  bullet("Mantener otra copia en una ubicación diferente."),
  bullet("Proteger los archivos de respaldo mediante cifrado."),
  bullet("Realizar pruebas periódicas de restauración."),
  p("También se puede aplicar la estrategia 3-2-1, que consiste en mantener tres copias de la información, utilizar dos medios diferentes y guardar una copia en una ubicación externa."),

  h1("4. Cifrado utilizado"),
  p("Se utiliza AES (Advanced Encryption Standard) con una clave de 256 bits. AES es un cifrado simétrico, lo que significa que se utiliza una misma clave para cifrar y posteriormente descifrar la información."),
  p("Para el ejercicio se utilizó Python y la biblioteca cryptography."),
  p("Instalación:", { bold: true }),
  ...codeBlock("pip install cryptography"),

  h1("5. Código de funcionamiento"),
  p("Programa de cifrado (cifrar.py):", { bold: true }),
  ...codeBlock(`from cryptography.fernet import Fernet

# Generar una clave de cifrado
clave = Fernet.generate_key()

# Guardar la clave
with open("clave.key", "wb") as archivo_clave:
    archivo_clave.write(clave)

# Crear objeto de cifrado
cifrado = Fernet(clave)

# Leer archivo original
with open("backup.txt", "rb") as archivo:
    datos = archivo.read()

# Cifrar informacion
datos_cifrados = cifrado.encrypt(datos)

# Guardar archivo cifrado
with open("backup_cifrado.dat", "wb") as archivo:
    archivo.write(datos_cifrados)

print("Backup cifrado correctamente")`),

  p("Código para recuperar la información (descifrar.py):", { bold: true }),
  ...codeBlock(`from cryptography.fernet import Fernet

# Leer clave
with open("clave.key", "rb") as archivo:
    clave = archivo.read()

cifrado = Fernet(clave)

# Leer backup cifrado
with open("backup_cifrado.dat", "rb") as archivo:
    datos_cifrados = archivo.read()

# Descifrar
datos = cifrado.decrypt(datos_cifrados)

# Restaurar archivo
with open("backup_restaurado.txt", "wb") as archivo:
    archivo.write(datos)

print("Backup restaurado correctamente")`),

  h1("6. Prueba realizada"),
  p("Primero se creó el archivo backup.txt con el siguiente contenido:"),
  ...codeBlock(`Informacion confidencial de clientes
Servidor principal de la empresa
Fecha de respaldo: 13/08/2026`),
  p("Posteriormente se ejecutó el programa de cifrado. El sistema generó los archivos clave.key y backup_cifrado.dat."),
  p("Al abrir backup_cifrado.dat, la información ya no puede ser leída directamente. Después se ejecutó el proceso de descifrado y se generó backup_restaurado.txt, cuyo contenido corresponde nuevamente a la información original."),

  h1("7. Capturas de pantalla"),

  caption("Captura 1. Archivo original"),
  figure("cap1_original.png", 520, 190),
  comentario("En esta captura se observa el archivo backup.txt antes de aplicar el proceso de cifrado."),

  caption("Captura 2. Ejecución del cifrado"),
  figure("cap2_cifrado.png", 520, 282),
  comentario('El programa realiza el cifrado y muestra el mensaje "Backup cifrado correctamente", generando un nuevo archivo protegido.'),

  caption("Captura 3. Archivo cifrado"),
  figure("cap3_dat.png", 520, 205),
  comentario("Se puede observar que el contenido ya no es comprensible, evitando que una persona no autorizada pueda conocer la información."),

  caption("Captura 4. Restauración"),
  figure("cap4_restaurar.png", 520, 198),
  comentario('Se ejecutó el descifrado utilizando la clave correspondiente, mostrando el mensaje "Backup restaurado correctamente".'),

  caption("Captura 5. Archivo recuperado"),
  figure("cap5_recuperado.png", 520, 190),
  comentario("El archivo backup_restaurado.txt fue recuperado correctamente y conserva la misma información del archivo original."),

  h1("8. Seguridad de la clave"),
  p("La clave utilizada para el cifrado no debe almacenarse junto con el respaldo cifrado. Si una persona obtiene tanto el archivo como la clave, podría recuperar la información."),
  p("Por este motivo, la clave debe mantenerse en un lugar seguro y únicamente disponible para los administradores autorizados."),

  h1("9. Conclusión"),
  p("La combinación de respaldos y cifrado permite mejorar la seguridad de la información. Las copias de seguridad garantizan la disponibilidad, mientras que el cifrado AES protege la confidencialidad."),
  p("En la prueba realizada se pudo cifrar un archivo, almacenarlo de forma protegida y posteriormente recuperarlo utilizando la clave correcta. De esta manera se demuestra una aplicación práctica del cifrado de datos en un sistema real."),
];

const doc = new Document({
  creator: "Seguridad de la Informacion",
  title: "Esquema de Seguridad para Copias de Seguridad y Cifrado de Datos",
  numbering: {
    config: [{
      reference: "vinetas",
      levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 460, hanging: 260 } } } }],
    }],
  },
  styles: { default: { document: { run: { font: "Calibri", size: 22 } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1200, bottom: 1200, left: 1440, right: 1440 } } },
    children: [...portada, ...body],
  }],
});

Packer.toBuffer(doc).then((buf) => {
  const out = "/home/user/parcial1/ejercicio_backup/Esquema_Seguridad_Backups_Cifrado_AES.docx";
  fs.writeFileSync(out, buf);
  console.log("Documento creado:", out, buf.length, "bytes");
});
