const groupCopy = new Map([
  ['Estudié el papel de las tecnologías de la información y comunicación en la sociedad, sus usos responsables y su impacto en la vida cotidiana.', 'Estudiamos el papel de las tecnologías de la información y comunicación en la sociedad, sus usos responsables y su impacto en la vida cotidiana.'],
  ['Identifiqué las partes físicas de una computadora, su relación con el software y los principios de organización de archivos en la nube.', 'Identificamos las partes físicas de una computadora, su relación con el software y los principios de organización de archivos en la nube.'],
  ['Comprendí cómo las plataformas digitales permiten coordinar proyectos, compartir documentos y construir soluciones con otras personas.', 'Comprendimos cómo las plataformas digitales permiten coordinar proyectos, compartir documentos y construir soluciones con otras personas.'],
  ['Exploré las aplicaciones web como herramientas de creación, comunicación y productividad, reconociendo sus ventajas y usos cotidianos.', 'Exploramos las aplicaciones web como herramientas de creación, comunicación y productividad, reconociendo sus ventajas y usos cotidianos.'],
  ['Fortalecí el razonamiento lógico mediante secuencias, decisiones y la resolución estructurada de problemas.', 'Fortalecimos el razonamiento lógico mediante secuencias, decisiones y la resolución estructurada de problemas.'],
  ['Analicé la IA moderna, sus aplicaciones y la importancia de usarla con criterio, ética y pensamiento crítico.', 'Analizamos la IA moderna, sus aplicaciones y la importancia de usarla con criterio, ética y pensamiento crítico.']
]);

const groupWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
let groupNode;
while ((groupNode = groupWalker.nextNode())) {
  const replacement = groupCopy.get(groupNode.nodeValue.trim());
  if (replacement) groupNode.nodeValue = groupNode.nodeValue.replace(groupNode.nodeValue.trim(), replacement);
}
