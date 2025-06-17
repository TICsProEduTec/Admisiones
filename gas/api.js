const getSheetData = (name) => {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  const dataRange = sheet.getDataRange();
  const data = dataRange.getDisplayValues();
  const heads = data.shift();
  const obj = data.map((r) =>
    heads.reduce((o, k, i) => ((o[k] = r[i] || ""), o), {})
  );
  return JSON.stringify(obj);
};

const getSheetNamesAndHeaders = () => {
  const sheets = SpreadsheetApp.getActiveSpreadsheet().getSheets();
  const sheetNames = sheets.map((sheet) => sheet.getName());
  
  const headers = sheets.map((sheet) => {
    const dataRange = sheet.getDataRange();
    const headers = dataRange.getValues()[0];
    return { [sheet.getName()]: headers };
  });
  return { sheetNames, headers };
}
/*------Buscar Prospectos-------*/
function verificacionNum(numero) {
  const numStr = numero.toString();
  if (numStr.startsWith("593")) {
      const result = data(numStr); // Convertir el número a tipo numérico
      return JSON.stringify(result);
  } else {
      return "No empieza por +593";
  }
}
function binarySearch(array, l, r, x) {
  while (l <= r) {
      const m = Math.floor((l + r) / 2);
      
      if (array[m].value === x) {
          return array[m].index; // Devolver el índice original
      }
      
      if (array[m].value < x) {
          l = m + 1;
      } else {
          r = m - 1;
      }
  }
  return -1; // No encontrado
}
function data(x) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("SEGUIMIENTO");
  let array = sheet.getRange(`H3:H${sheet.getLastRow()}`).getValues();
  // Crear un array de objetos con el valor y el índice original
  const indexedArray = array.map((row, index) => ({
      value: String(row[0]),
      index: index + 3 // +3 para ajustar a la fila real (M3 es la fila 3)
  }));
  
  // Ordenar el array de objetos
  indexedArray.sort((a, b) => {
      return (typeof a.value === 'number' && typeof b.value === 'number') ? 
          a.value - b.value : 
          (typeof a.value === 'string' && typeof b.value === 'string') ? 
          a.value.localeCompare(b.value) : 
          (typeof a.value === 'number' ? -1 : 1);
  });
  
  const resultIndex = binarySearch(indexedArray, 0, indexedArray.length - 1, x);
  
  if (resultIndex === -1) {
      return "Numero no encontrado"; // Retornar nulls si no se encuentra
  }
  const numP = sheet.getRange(`H${resultIndex}`).getValue();
  const nomA = sheet.getRange(`I${resultIndex}`).getValue();
  const fecha = sheet.getRange(`B${resultIndex}`).getValue();
  const estado = sheet.getRange(`L${resultIndex}`).getValue();
  // Retornar los valores de las columnas correspondientes
  return {
      numP,
      nomA,
      fecha,
      estado
  };
}
/*--------Login--------*/
function checkLogin(username) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('CREDENCIALES');
  var getLastRow = sheet.getLastRow();
  for (var i = 1; i <= getLastRow; i++) {
      if (sheet.getRange(i, 2).getValue().toUpperCase() == username.toUpperCase()) {
          return 'TRUE';
      }
  }
  return 'FALSE';
}
/*--------Enviar listado por idAsesora--------*/
function filtrarEstudiantesPorNombre(nombreEstudiante, ofertaFiltro) {
   // Abre la hoja de cálculo activa
  var hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("SEGUIMIENTO");
  if (!hoja) {
    Logger.log("La hoja 'SEGUIMIENTO' no existe.");
    return JSON.stringify([]);
  }

  // Obtiene todos los datos de la hoja
  var datos = hoja.getDataRange().getValues();

  // Crea un arreglo para almacenar los resultados filtrados
  var resultadosFiltrados = [];

  // Recorre los datos comenzando desde la segunda fila (suponiendo que la primera fila tiene encabezados)
  for (var i = 1; i < datos.length; i++) {
    var nombreEnFila = datos[i][8]; // columna I (índice 8)
    var ofertaEnFila = datos[i][2]; // columna C (índice 2)

    // Comparación flexible (ignorando mayúsculas/minúsculas y espacios)
    if (
      nombreEnFila.toLowerCase().trim() === nombreEstudiante.toLowerCase().trim() &&
      ofertaEnFila.toLowerCase().trim() === ofertaFiltro.toLowerCase().trim()
    ) {
      // Crea un objeto para cada resultado
      var resultado = {
        nombreProspecto: datos[i][0],
        fechaIngreso: datos[i][1],
        oferta: datos[i][2],
        canalesDifusion: datos[i][4],
        numeroCedula: datos[i][5],
        ciudad: datos[i][6],
        celular: datos[i][7],
        observacion: datos[i][10],
        estado: datos[i][11],
      };
      resultadosFiltrados.push(resultado);
    }
  }

  // Si no hay resultados, muestra un mensaje
  if (resultadosFiltrados.length === 0) {
    Logger.log("No se encontraron estudiantes con el nombre '" + nombreEstudiante + "' y oferta '" + ofertaFiltro + "'.");
  }

  // Retorna los resultados filtrados como un JSON string
  return JSON.stringify(resultadosFiltrados);
}
/*--------Enviar listado por idAsesora--------*/
function filtrarEstudiantesMatriculadosPorNombre(nombreEstudiante, ofertaSeleccionada) {
  var hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("MATRICULADOS");
  var rangoDatos = hoja.getDataRange();
  var datos = rangoDatos.getValues();

  var resultadosFiltrados = [];

  for (var i = 2; i < datos.length; i++) {
    var nombreFila = datos[i][21].toLowerCase(); // columna 22
    var ofertaFila = datos[i][2].toLowerCase();  // columna 3

    // Compara ambos parámetros
    if (nombreFila === nombreEstudiante.toLowerCase() && ofertaFila === ofertaSeleccionada.toLowerCase()) {
      var resultado = {
        marcaTempporal: datos[i][0],
        oferta: datos[i][2],  
        nombrEstudiante: datos[i][3],   
        numeroCedula: datos[i][4],
        curso: datos[i][6],
        genero: datos[i][8],
        nacionalidad: datos[i][9],
        ciudad: datos[i][10],
        direccion: datos[i][11],
        nombrePadres: datos[i][12],
        cedulaPadres: datos[i][13],
        celularEstudiante: datos[i][14],
        correo: datos[i][15],
        parentesco: datos[i][16],
        celularPadres: datos[i][20],
      };
      resultadosFiltrados.push(resultado);
    }
  }

  if (resultadosFiltrados.length === 0) {
    Logger.log("No se encontraron estudiantes con el nombre '" + nombreEstudiante + "' y la oferta '" + ofertaSeleccionada + "'");
  }

  return JSON.stringify(resultadosFiltrados);
}
/*---Retornar el nombre de asesora---*/
function getNameAsesor(username) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('CREDENCIALES');
  var getLastRow = sheet.getLastRow();
  for (var i = 1; i <= getLastRow; i++) {
      if (sheet.getRange(i, 2).getValue().toUpperCase() == username.toUpperCase()) {
          return sheet.getRange(i,1).getValue();
      }
  }
  return 'FALSE';
}
/*---Retornar los matriculados----*/
function getNamesMatriculados(dato, nameSheet){
  if(nameSheet === "MATRICULADOS"){
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(nameSheet);
    var rango = sheet.getRange(`O2:O${sheet.getLastRow()}`).getValues();
    var rango2 =  sheet.getRange(`U2:U${sheet.getLastRow()}`).getValues();
    rango = rango.map(row=>String(row[0]));
    rango2 = rango2.map(row=>row[0]);
    rango.sort();
    rango2.sort();
    if(busquedaBinaria(rango, dato) !== -1){
      return true
    }else if(busquedaBinaria(rango2, dato) !== -1){
      return true
    }else{
      return false
    };
  }else if(nameSheet === "PAGOS"){
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(nameSheet);
    var rango = sheet.getRange(`A2:A${sheet.getLastRow()}`).getValues();
    rango = rango.map(row=>String(row[0]));
    rango.sort();
    if(busquedaBinaria(rango, dato) !== -1){
      return true
    }else{
      return false
    }
  }
}
function busquedaBinaria(arr, objetivo) {
    let izquierda = 0;
    let derecha = arr.length - 1;

    while (izquierda <= derecha) {
        let medio = Math.floor((izquierda + derecha) / 2);

        if (arr[medio] === objetivo) {
            return medio; // Elemento encontrado, devolver índice
        } else if (arr[medio] < objetivo) {
            izquierda = medio + 1; // Buscar en la mitad derecha
        } else {
            derecha = medio - 1; // Buscar en la mitad izquierda
        }
    }
    return -1; // Elemento no encontrado
  }
/*----Cambiar la observacion----*/
function retornarObservacion(x,text, asesor){
  const sheet = SpreadsheetApp.openById("1kH96PP7faQailHj6XamT3Gz0x1khYVqrwsM_pQrrGdM");
  const admisiones = sheet.getSheetByName("SEGUIMIENTO ADMISIONES");
  var rango = admisiones.getRange(`H3:H${admisiones.getLastRow()}`).getValues();
  rango = rango.map((row, index) => ({
    value: String(row[0]),
    index:index+3
  }));
  rango.sort((a, b) => {
      return (typeof a.value === 'number' && typeof b.value === 'number') ? 
          a.value - b.value : 
          (typeof a.value === 'string' && typeof b.value === 'string') ? 
          a.value.localeCompare(b.value) : 
          (typeof a.value === 'number' ? -1 : 1);
  });
  const id = binarySearch(rango,0,rango.length -1, String(x));
  admisiones.getRange(`K${id}`).setValue(text);
  //**Historial*//
  try {
        // Generar la fecha actual
        const currentDate = new Date();
        const fecha = `${currentDate.getDate().toString().padStart(2, '0')}/${(currentDate.getMonth() + 1).toString().padStart(2, '0')}/${currentDate.getFullYear()}`; // Formato dd/mm/yyyy
        const historial = sheet.getSheetByName("Historial-Observaciones");

        // Asegúrate de que la hoja existe
        if (!historial) {
            throw new Error("Hoja 'Historial-Observaciones' no encontrada.");
        }

        const ultimahoja = historial.getLastRow() + 1;

        // Establece los valores en la próxima fila disponible
        historial.getRange(`A${ultimahoja}`).setValue(fecha);
        historial.getRange(`B${ultimahoja}`).setValue(String(x));
        historial.getRange(`C${ultimahoja}`).setValue(text);
        historial.getRange(`D${ultimahoja}`).setValue(asesor);

        return "Observacion cambiada";

    } catch (error) {
        Logger.log("Error: " + error.message);
        return "Error al cambiar observación: " + error.message;
    }
}
/*----CAMBIAR ESTADO----*/
function cambioEstadoAutomatico(num, automatico) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) { // Intenta bloquear por 10 segundos
    Logger.log("Otra instancia está ejecutando el script. Cancelando ejecución...");
    return;
  }

  try {
    const sheet = SpreadsheetApp.openById("1kH96PP7faQailHj6XamT3Gz0x1khYVqrwsM_pQrrGdM");
    const admisiones = sheet.getSheetByName("SEGUIMIENTO ADMISIONES");
    const sheetMatriculados = sheet.getSheetByName("MATRICULADOS");
    const sheetPago = sheet.getSheetByName("PAGOS");

    // Obtener datos de todas las hojas de una sola vez
    const datosAdmisiones = admisiones.getRange(`H3:L${admisiones.getLastRow()}`).getValues();
    const datosMatriculados = sheetMatriculados.getRange(`O2:U${sheetMatriculados.getLastRow()}`).getValues();
    const datosPagos = sheetPago.getRange(`A2:A${sheetPago.getLastRow()}`).getValues();

    // Convertir datos a estructuras optimizadas
    const rangoAdmisiones = crearIndice(datosAdmisiones, 0);
    const rangoM1 = crearIndice(datosMatriculados, 0);
    const rangoM2 = crearIndice(datosMatriculados, 6); // Columna U (6 + 0-indexed)
    const rangoPagos = crearIndice(datosPagos, 0);

    // Buscar ID
    const id = binarySearch(rangoAdmisiones, num);
    if (id === -1) return;

    let texto;
    if (automatico !== "") {
      texto = datosAdmisiones[id][4] !== "MATRICULADO" ? "PERDIDO" : "MATRICULADO";
    } else if (binarySearch(rangoM1, num) !== -1 || binarySearch(rangoM2, num) !== -1) {
      texto = binarySearch(rangoPagos, num) !== -1 ? "MATRICULADO" : "PENDIENTE";
    } else {
      texto = "PENDIENTE";
    }

    // Solo escribir si hay cambios
    if (datosAdmisiones[id][4] !== texto) {
      //admisiones.getRange(id + 3, 12).setValue(texto); // Columna L (12)
    }

  } catch (error) {
    Logger.log("Error en cambioEstadoAutomatico: " + error);
  } finally {
    lock.releaseLock();
  }
}

/**
 * Crea un índice rápido para búsquedas binarias
 */
function crearIndice(datos, columna) {
  return datos.map((fila, index) => ({
    value: String(fila[columna]),
    index: index
  })).sort((a, b) => a.value.localeCompare(b.value));
}
function cambioEstadoPerdido(num, texto){
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) { // Intenta bloquear por 10 segundos
    Logger.log("Otra instancia está ejecutando el script. Cancelando ejecución...");
    return;
  }
  try{
    const sheet = SpreadsheetApp.openById("1kH96PP7faQailHj6XamT3Gz0x1khYVqrwsM_pQrrGdM");
    const admisiones = sheet.getSheetByName("SEGUIMIENTO ADMISIONES"); 
    const datosAdmisiones = admisiones.getRange(`H3:L${admisiones.getLastRow()}`).getValues();
    const rangoAdmisiones = crearIndice(datosAdmisiones, 0);
    // Buscar ID
    const id = binarySearch(rangoAdmisiones,0,rangoAdmisiones.length-1, String(num));;
    if (id === -1) return;
    admisiones.getRange(id + 3, 12).setValue(texto); // Columna L (12)
  }catch(error){
    return console.log("Error en cambio de estado a perdido: ", error)
  }finally{
    lock.releaseLock();
  }
}
function getAllMatriculados() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("MATRICULADOS");
  var dataColumnO = sheet.getRange(`O2:O${sheet.getLastRow()}`).getValues(); // Columna O
  var dataColumnU = sheet.getRange(`U2:U${sheet.getLastRow()}`).getValues(); // Columna U

  // Combinar ambas columnas en un solo arreglo
  var combinedData = dataColumnO
    .concat(dataColumnU) // Combinar las dos columnas
    .map(row => String(row[0]).trim()) // Convertir todos los valores a cadenas y eliminar espacios
    .filter(value => value); // Eliminar valores vacíos o nulos

  // Eliminar duplicados
  var uniqueData = [...new Set(combinedData)];

  return JSON.stringify(uniqueData); // Retornar como JSON
}
function getAllPagos() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("PAGOS");
  var data = sheet.getDataRange().getValues();
  return JSON.stringify(data.map(row => row[0])); // Suponiendo que el número de celular está en la primera columna
}
function reinsertarProspecto(numP, asesor) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) { // Intenta bloquear por 10 segundos
    Logger.log("Otra instancia está ejecutando el script. Cancelando ejecución...");
    return;
  }

  try {
    const sheet = SpreadsheetApp.openById("1kH96PP7faQailHj6XamT3Gz0x1khYVqrwsM_pQrrGdM");
    const admisiones = sheet.getSheetByName("SEGUIMIENTO ADMISIONES"); 
    const admisionesFormulario = sheet.getSheetByName("Respuestas de formulario 1");
    const datosAdmisiones = admisiones.getRange(`H3:L${admisiones.getLastRow()}`).getValues();
    const datosAdFo = admisionesFormulario.getRange(`L3480:S${admisionesFormulario.getLastRow()}`).getValues();
    const rangoAdmisiones = crearIndice(datosAdmisiones, 0);
    const rangoAdFo = crearIndice(datosAdFo,0);
    console.log(rangoAdFo)
    // Buscar ID
    const id = binarySearch(rangoAdmisiones, 0, rangoAdmisiones.length - 1, String(numP));
    const idFo = binarySearch(rangoAdFo,0,rangoAdFo.length - 1, String(numP));
    console.log(idFo);
    if(idFo === -1) return;
    if (id === -1) return;
    // Crear la fecha actual
    const currentDate = new Date();
    const fecha = `${currentDate.getDate().toString().padStart(2, '0')}/${(currentDate.getMonth() + 1).toString().padStart(2, '0')}/${currentDate.getFullYear()}`; // Formato dd/mm/yyyy

    // Actualizar los valores en la hoja
    admisionesFormulario.getRange(idFo + 3480, 19).setValue(asesor); // Columna I
    admisionesFormulario.getRange(idFo + 3480, 1).setValue(fecha); // Columna B
    admisiones.getRange(id + 3, 12).setValue("PENDIENTE"); // Columna L
  } catch (error) {
    Logger.log("Error en reinsertarProspecto: " + error);
  } finally {
    lock.releaseLock();
  }
}
/*Envio de pdf a correo */
function generarCertificadoPorCedula(cedulaBuscada) {
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("MATRICULADOS");
  const datos = hoja.getRange(2, 1, hoja.getLastRow() - 1, hoja.getLastColumn()).getValues();

  const idPlantilla = '1gll1eYOnqwbwd8t_HYdOid6VuBVSsGo3OAR_-7lRohI'; // Reemplaza con el ID de tu plantilla
  const carpetaDestino = DriveApp.getFolderById('110zJiCa2ACGw_2sdTpNsBIOIyAaC4Fpu'); // Reemplaza con ID de tu carpeta

  // Buscar fila por cédula
  const filaEncontrada = datos.find(fila => fila[4].toString().trim() === cedulaBuscada.toString().trim()); // Columna D → índice 3

  if (!filaEncontrada) {
    return 'Estudiante no encontrado';
  }
  // Extraer datos
  const nombreEst = filaEncontrada[3];  // Columna C
  const cedulaEst = filaEncontrada[4];  // Columna D
  const curso = filaEncontrada[6];      // Columna F
  const fecha = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd"); // Fecha actual
  const nombreRep = filaEncontrada[12]; // Columna L
  const correoRep = filaEncontrada[15]; // Columna P
  const cedulaRep = filaEncontrada[13]; // Columna M
  //Formato de fecha
  if (!fecha) return "";
  const meses = [
      "enero", "febrero", "marzo", "abril", "mayo", "junio",
      "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
  ];
  const [anio, mes, dia] = fecha.split("-");
  if (!anio || !mes || !dia) return fecha;
  const fechaCompleta = `${dia} de ${meses[parseInt(mes, 10) - 1]} de ${anio}`;
  //Curso en formato para el documento
  const cursoDoc = (curso === "OCTAVO DE BÁSICA") ? "8vo AÑO DE EDUCACIÓN GENERAL BÁSICA SUPERIOR" :
                  (curso === "NOVENO DE BÁSICA") ? "9no AÑO DE EDUCACIÓN GENERAL BÁSICA SUPERIOR" :
                  (curso === "DÉCIMO DE BÁSICA") ? "10mo AÑO DE EDUCACIÓN GENERAL BÁSICA SUPERIOR" :
                  (curso === "PRIMERO DE BACHILLERATO") ? "1ro AÑO DE BACHILLERATO" :
                  (curso === "SEGUNDO DE BACHILLERATO") ? "2do AÑO DE BACHILLERATO" :
                  (curso === "TERCERO DE BACHILLERATO") ? "3er AÑO DE BACHILLERATO" : curso;  



  // Crear copia de la plantilla
  const copia = DriveApp.getFileById(idPlantilla).makeCopy(`Certificado - ${nombreEst}`, carpetaDestino);
  const doc = DocumentApp.openById(copia.getId());
  const cuerpo = doc.getBody();

  // Reemplazar campos en la plantilla
  cuerpo.replaceText('{{nombre_estudiante}}', nombreEst);
  cuerpo.replaceText('{{cedula}}', cedulaEst);
  cuerpo.replaceText('{{curso}}', cursoDoc);
  cuerpo.replaceText('{{fecha}}', fechaCompleta);
  cuerpo.replaceText('{{nombre_representante}}', nombreRep);
  cuerpo.replaceText('{{cedula_representante}}', cedulaRep);

  doc.saveAndClose();

  // Convertir el documento a PDF
  const archivoPDF = DriveApp.getFileById(copia.getId()).getAs(MimeType.PDF);

  // Contenido HTML del correo
  const asunto = "Certificado de Matrícula - Unidad Educativa Virtual Rafael Galeth";
  const htmlMensaje = `
    <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
      <div style="text-align: center;">
        <img src="https://colegiopceirafaelgaleth.com/pluginfile.php/1/theme_scholastica/customlogo/1747513975/LOGOTIPO-UNIDAD-EDUCATIVA-RAFAEL-GALETH_3.png" alt="PCEI Rafael Galeth" style="max-height: 100px;"><br>
        <h2 style="color: #004080;">Unidad Educativa Virtual Rafael Galeth</h2>
        <h3 style="color: #555;">Certificado de Matrícula</h3>
      </div>
      <p>Estimado/a <strong>${nombreRep}</strong>,</p>
      <p>Adjunto a este correo encontrará el <strong>certificado de matrícula</strong> correspondiente al estudiante <strong>${nombreEst}</strong>, con número de cédula <strong>${cedulaEst}</strong>, matriculado en el curso <strong>${curso}</strong>.</p>
      <p>Este documento ha sido emitido oficialmente por nuestra institución y tiene validez para fines administrativos y académicos.</p>
      <p>Si tiene alguna pregunta, no dude en contactarnos.</p>
      <br>
      <p style="color: #888;">Atentamente,</p>
      <p><strong>Dirección Académica</strong><br>PCEI Rafael Galeth</p>
      <hr>
      <small style="color: #aaa;">Este correo fue generado automáticamente. Por favor, no responda a este mensaje.</small>
    </div>
  `;

  // Enviar correo con archivo adjunto
  MailApp.sendEmail({
    to: correoRep,
    subject: asunto,
    htmlBody: htmlMensaje,
    attachments: [archivoPDF],
    name: "Unidad Educativa Rafael Galeth"
  });

  return 'Se genero el certificado';
}
/*Envio de credenciales a correo */
function generarCredencialesPorCedula(cedulaBuscada) {
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("MATRICULADOS");
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("SECRETARIA")
  const datos = hoja.getRange(2, 1, hoja.getLastRow() - 1, hoja.getLastColumn()).getValues();
  const datos2  = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();

  const idPlantilla = '1zFpBxBMPW1EOBkNoiSjAcnZinLd7ZyMrdXK753UL0a0'; 
  const carpetaDestino = DriveApp.getFolderById('14b8nGRcj818-a6zm1x2oMnDNn3-BMytn'); // Reemplaza con ID de tu carpeta

  // Buscar fila por cédula
  const filaEncontrada = datos.find(fila => fila[4].toString().trim() === cedulaBuscada.toString().trim()); // Columna D → índice 3
  const filaEncontrada2 = datos2.find(fila => fila[5].toString().trim() === cedulaBuscada.toString().trim()); // Columna D → índice 3

  if (!filaEncontrada) {
    return 'Estudiante no encontrado';
  }
  if(!filaEncontrada2){
    return 'Estudiante no encontrado';
  }
  
  // Extraer datos
  const nombreEst = filaEncontrada[3];  // Columna C
  const cedulaEst = filaEncontrada[4];  // Columna D
  const curso = filaEncontrada[6];      // Columna F
  const nombreRep = filaEncontrada[12]; // Columna L
  const correoRep = filaEncontrada[15]; // Columna P
  const correoInstitucional = filaEncontrada2[8]; // Columna F
  const contrasena = filaEncontrada2[9]; // Columna G

  const cursoDoc = (curso === "OCTAVO DE BÁSICA") ? "8vo AÑO DE EDUCACIÓN GENERAL BÁSICA SUPERIOR" :
                  (curso === "NOVENO DE BÁSICA") ? "9no AÑO DE EDUCACIÓN GENERAL BÁSICA SUPERIOR" :
                  (curso === "DÉCIMO DE BÁSICA") ? "10mo AÑO DE EDUCACIÓN GENERAL BÁSICA SUPERIOR" :
                  (curso === "PRIMERO DE BACHILLERATO") ? "1ro AÑO DE BACHILLERATO" :
                  (curso === "SEGUNDO DE BACHILLERATO") ? "2do AÑO DE BACHILLERATO" :
                  (curso === "TERCERO DE BACHILLERATO") ? "3er AÑO DE BACHILLERATO" : curso;

  // Crear copia de la plantilla
  const copia = DriveApp.getFileById(idPlantilla).makeCopy(`Certificado - ${nombreEst}`, carpetaDestino);
  const doc = DocumentApp.openById(copia.getId());
  const cuerpo = doc.getBody();

  // Reemplazar campos en la plantilla
  cuerpo.replaceText('{{nombre_estudiante}}', nombreEst);
  cuerpo.replaceText('{{cedula}}', cedulaEst);
  cuerpo.replaceText('{{curso}}', cursoDoc);
  cuerpo.replaceText('{{nombre_representante}}', nombreRep);
  cuerpo.replaceText('{{correoInstitucional}}', correoInstitucional);
  cuerpo.replaceText('{{contrasenaInstitucional}}', contrasena);
  //


  doc.saveAndClose();

  // Convertir el documento a PDF
  const archivoPDF = DriveApp.getFileById(copia.getId()).getAs(MimeType.PDF);

  // Contenido HTML del correo
  const asunto = "Credenciales de acceso a Plataforma - Unidad Educativa Virtual Rafael Galeth";
  const htmlMensaje = `
    <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
      <div style="text-align: center;">
        <img src="https://colegiopceirafaelgaleth.com/pluginfile.php/1/theme_scholastica/customlogo/1747513975/LOGOTIPO-UNIDAD-EDUCATIVA-RAFAEL-GALETH_3.png" alt="PCEI Rafael Galeth" style="max-height: 100px;"><br>
        <h2 style="color: #004080;">Unidad Educativa Virtual Rafael Galeth</h2>
        <h3 style="color: #555;">Credenciales de acceso a plataforma</h3>
      </div>
      <p>Estimado/a <strong>${nombreRep}</strong>,</p>
      <p>Adjunto a este correo encontrará el documento de <strong>acceso a la plataforma</strong> correspondiente al estudiante <strong>${nombreEst}</strong>, con número de cédula <strong>${cedulaEst}</strong>, matriculado en el curso <strong>${curso}</strong>.</p>
      <p>Este documento ha sido emitido oficialmente por nuestra institución y tiene validez para fines administrativos y académicos.</p>
      <p>Si tiene alguna pregunta, no dude en contactarnos.</p>
      <br>
      <p style="color: #888;">Atentamente,</p>
      <p><strong>Dirección Académica</strong><br>PCEI Rafael Galeth</p>
      <hr>
      <small style="color: #aaa;">Este correo fue generado automáticamente. Por favor, no responda a este mensaje.</small>
    </div>
  `;

  // Enviar correo con archivo adjunto
  MailApp.sendEmail({
    to: correoRep,
    subject: asunto,
    htmlBody: htmlMensaje,
    attachments: [archivoPDF],
    name: "Unidad Educativa Rafael Galeth"
  });

  return 'Se genero el certificado';
}
/*Verificacion de antiguo y nuevo en pcei */
function verificarCedulaYRegistrar(cedulaBuscada, name) {
  const hojaOrigen = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("PCEI");

  // Obtener desde columna 7 (G) hasta columna 47 (AU) → total 41 columnas
  const datos = hojaOrigen.getRange(2, 7, hojaOrigen.getLastRow() - 1, 47).getValues();

  // Construir array de objetos incluyendo celular (índice 0 = col G, 2 = col I, 40 = col 47)
  const listaCedulas = datos
    .map(fila => ({
      cedula: fila[0].toString().trim(),
      nombre: fila[2],
      celular: fila[40]
    }))
    .filter(obj => obj.cedula !== '');

  // Ordenar por cédula de mayor a menor
  listaCedulas.sort((a, b) => b.cedula.localeCompare(a.cedula));

  // Búsqueda binaria
  let izquierda = 0;
  let derecha = listaCedulas.length - 1;
  const cedulaStr = cedulaBuscada.toString().trim();

  while (izquierda <= derecha) {
    const medio = Math.floor((izquierda + derecha) / 2);
    const actual = listaCedulas[medio].cedula;

    if (actual === cedulaStr) {
      const hojaDestinoId = '1BaOC7__rNmVxzbbd3QgyEUzWNx2dvoQcRaMHF5mm4sA';
      const hojaDestino = SpreadsheetApp.openById(hojaDestinoId).getSheetByName("Respuestas de formulario 1");

      const hojaDestinoId2 = '1Ffby_gFsWWOwj2PUtNKo3UMO7ysVDtwvNl7uoosiZLM';
      const hojaDestino2 = SpreadsheetApp.openById(hojaDestinoId2).getSheetByName("Respuestas de formulario 1");

      const ultimaFila = hojaDestino.getLastRow() + 1;
      const ultimaFila2 = hojaDestino2.getLastRow() + 1;

      const fechaActual = new Date();

      // Hoja 1
      hojaDestino.getRange(ultimaFila, 5).setValue(listaCedulas[medio].cedula); // Columna E
      hojaDestino.getRange(ultimaFila, 9).setValue(listaCedulas[medio].nombre); // Columna I

      // Hoja 2
      hojaDestino2.getRange(ultimaFila2, 1).setValue(fechaActual);
      hojaDestino2.getRange(ultimaFila2, 2).setValue("INTENSIVO VIRTUAL");
      hojaDestino2.getRange(ultimaFila2, 3).setValue("INTENSIVO VIRTUAL");
      hojaDestino2.getRange(ultimaFila2, 4).setValue(listaCedulas[medio].nombre);
      hojaDestino2.getRange(ultimaFila2, 5).setValue(listaCedulas[medio].cedula); // Se corregía aquí (antes sobrescribía en la col 2)
      hojaDestino2.getRange(ultimaFila2, 15).setValue(listaCedulas[medio].celular); // Añadido el celular
      hojaDestino2.getRange(ultimaFila2, 22).setValue(name); // Añadido el celular
      

      Logger.log("Se encontró y se envió a secretaria");

      return true;
    } else if (cedulaStr < actual) {
      izquierda = medio + 1;
    } else {
      derecha = medio - 1;
    }
  }

  Logger.log("No se encontró");
  return false;
}


