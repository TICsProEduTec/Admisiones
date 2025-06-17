export function getSheetData(sheetName) {
  return new Promise((resolve, reject) => {
    google.script.run
      .withSuccessHandler((res) => {
        console.log(res);
        resolve(res);
      })
      .withFailureHandler((msg) => {
        console.log(msg);
        reject(msg);
      })
      .getSheetData(sheetName);
  });
}

export function anotherFunction() {
  // Function implementation
}

export function yetAnotherFunction() {
  // Function implementation
}
export function verificacionNum(number){
  return new Promise((resolve, reject) => {
    google.script.run
      .withSuccessHandler(resolve)
      .withFailureHandler(reject)
      .verificacionNum(number);
  })
}
export function checkLogin(username) {
  return new Promise((resolve, reject) => {
    google.script.run
      .withSuccessHandler(resolve)
      .withFailureHandler(reject)
      .checkLogin(username);
  })
}
export function filtrarEstudiantesPorNombre(nombreEstudiante,ofertaFiltro){
  return new Promise((resolve, reject) => {
    google.script.run
      .withSuccessHandler(resolve)
      .withFailureHandler(reject)
      .filtrarEstudiantesPorNombre(nombreEstudiante, ofertaFiltro);
  })
}
export function getNameAsesor(username){
  return new Promise((resolve, reject) => {
    google.script.run
      .withSuccessHandler(resolve)
      .withFailureHandler(reject)
      .getNameAsesor(username);
  })
}
export function getNamesMatriculados(dato, nameSheet){
  return new Promise((resolve, reject) => {
    google.script.run
      .withSuccessHandler(resolve)
      .withFailureHandler(reject)
      .getNamesMatriculados(dato, nameSheet);
  })
}
export function retornarObservacion(x,text, asesor){
  return new Promise((resolve, reject) => {
    google.script.run
      .withSuccessHandler(resolve)
      .withFailureHandler(reject)
      .retornarObservacion(x,text,asesor);
  })
}
export function cambioEstadoAutomatico(num, automatico){
  return new Promise((resolve, reject) => {
    google.script.run
      .withSuccessHandler(resolve)
      .withFailureHandler(reject)
      .cambioEstadoAutomatico(num, automatico)
  })
}
export function cambioEstadoPerdido(num, texto){
  return new Promise((resolve, reject) => {
    google.script.run
      .withSuccessHandler(resolve)
      .withFailureHandler(reject)
      .cambioEstadoPerdido(num, texto)
  })
}
export function getAllMatriculados(){
  return new Promise((resolve, reject) => {
    google.script.run
      .withSuccessHandler(resolve)
      .withFailureHandler(reject)
      .getAllMatriculados()
  })
}
export function getAllPagos(){
  return new Promise((resolve, reject)=> {
    google.script.run
      .withSuccessHandler(resolve)
      .withFailureHandler(reject)
      .getAllPagos()
  })
}
export function reinsertarProspecto(numP, asesor){
  return new Promise((resolve, reject)=> {
    google.script.run
      .withSuccessHandler(resolve)
      .withFailureHandler(reject)
      .reinsertarProspecto(numP, asesor)
  })
}

export function filtrarEstudiantesMatriculadosPorNombre(nombreEstudiante, ofertaSeleccionada){
  return new Promise((resolve, reject) => {
    google.script.run
      .withSuccessHandler(resolve)
      .withFailureHandler(reject)
      .filtrarEstudiantesMatriculadosPorNombre(nombreEstudiante, ofertaSeleccionada);
  })
}
export function generarCertificadoPorCedula(cedulaBuscada){
  return new Promise((resolve, reject) => {
    google.script.run
      .withSuccessHandler(resolve)
      .withFailureHandler(reject)
      .generarCertificadoPorCedula(cedulaBuscada);
  })
}

export function generarCredencialesPorCedula(cedulaBuscada){
  return new Promise((resolve, reject) => {
    google.script.run
      .withSuccessHandler(resolve)
      .withFailureHandler(reject)
      .generarCredencialesPorCedula(cedulaBuscada);
  })
}
export function verificarCedulaYRegistrar(cedulaBuscada, name){
  return new Promise((resolve,reject) => {
    google.script.run
      .withSuccessHandler(resolve)
      .withFailureHandler(reject)
      .verificarCedulaYRegistrar(cedulaBuscada,name)
  })
}