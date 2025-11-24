// Simulación de datos que vendrían de una base de datos o API
export const studentsByCourse = {
  "OCTAVO DE BÁSICA": ["García, Ana Lucía", "Pérez, Juan Carlos", "Martínez, Sofía Isabel"],
  "NOVENO DE BÁSICA": ["López, Mateo Sebastián", "González, Camila Valentina", "Romero, David Alejandro"],
  "DÉCIMO DE BÁSICA": ["Sánchez, Valeria Nicole", "Ramírez, Diego Fernando", "Torres, Isabella"],
  "PRIMERO DE BACHILLERATO": ["Flores, Daniel Esteban", "Acosta, Emily Samantha", "Benítez, José Luis"],
  "SEGUNDO DE BACHILLERATO": ["Medina, María Paula", "Castillo, Andrés Felipe", "Rojas, Gabriela"],
  "TERCERO DE BACHILLERATO": ["Herrera, Sebastián Andrés", "Mora, Valentina Sofía", "Paredes, Ricardo Javier"],
};

export const accountsByBank = {
  "Banco pichincha": [
    "Cuenta Corriente: 2100332405",
    "Cuenta Corriente: 2100294004",
    "Cuenta Ahorro: 2207567001",
    "Cuenta Ahorro: 2205295387",
    "Cuenta Ahorro: 2213038194"
  ],
  "Banco guayaquil":[
    "Cuenta Corriente: 44508559",
    "Cuenta Ahorro: 44620868"
  ]
};
export const asesores = [
    "PATTY CORDOVA", 
    "MARIA JOSE", 
    "C.A. CUENCA", 
    "C.A. STO DOMINGO", 
    "C.A. QUITO-TUMBACO", 
    "C.A. IBARRA", 
    "C.A. LOJA", 
    "C.A. GUAYAQUIL", 
    "C.A. LOS RIOS - MANABÍ", 
    "C.A. RUMIÑAHUI", 
    "PRUEBA", 
    "KAROL PUGACHI", 
    "KAREN PUGACHI",
    "MATRIZ ORELLANA", 
    "BEATRIZ PARRA", 
    "CARLOS SANCHEZ", 
    "ANDREA PALOMINO", 
    "SHIRLEY VALENCIA",
    "LUIS CAICEDO", 
    "DARWIN SANXHEZ"
]
// Para que sea más fácil de usar en los <select>
export const courses = Object.keys(studentsByCourse);
export const banks = Object.keys(accountsByBank);
export const asesorNames = asesores;