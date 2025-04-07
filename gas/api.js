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
function filtrarEstudiantesPorNombre(nombreEstudiante) {
  // Abre la hoja de cálculo activa
  var hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("SEGUIMIENTO");
  // Obtiene todos los datos de la hoja
  var rangoDatos = hoja.getDataRange();
  var datos = rangoDatos.getValues();
  // Crea un arreglo para almacenar los resultados filtrados
  var resultadosFiltrados = [];
  // Recorre los datos comenzando desde la segunda fila (suponiendo que la primera fila tiene encabezados)
  for (var i = 2; i < datos.length; i++) {
    // Compara el nombre en la primera columna (índice 0) con el nombre proporcionado
    if (datos[i][8].toLowerCase() === nombreEstudiante.toLowerCase()) {
      // Crea un objeto para cada resultado y lo añade al arreglo
      var resultado = {
        nombreProspecto: datos[i][0],
        fechaIngreso: datos[i][1],  
        oferta: datos[i][2],   
        canalesDifusion: datos[i][4],
        numeroCedula: datos[i][5],
        ciudad:datos[i][6],
        celular:datos[i][7],
        observacion:datos[i][10],
        estado:datos[i][11],
      };
      resultadosFiltrados.push(resultado);
    }
  }
  // Si no hay resultados, muestra un mensaje
  if (resultadosFiltrados.length === 0) {
    Logger.log("No se encontraron estudiantes con el nombre: " + nombreEstudiante);
  } 
  // Retorna los resultados filtrados como un JSON string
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
