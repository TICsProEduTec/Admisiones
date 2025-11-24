// Nota: Esta es una lista parcial para demostración.
// En un proyecto real, deberías completarla con todos los datos.

export const regiones = ["Costa", "Sierra", "Oriente", "Insular"] as const;

export const provinciasPorRegion = {
  Costa: ["El Oro", "Esmeraldas", "Guayas", "Los Ríos", "Manabí", "Santa Elena", "Santo Domingo de los Tsáchilas"],
  Sierra: ["Azuay", "Bolívar", "Cañar", "Carchi", "Cotopaxi", "Chimborazo", "Imbabura", "Loja", "Pichincha", "Tungurahua"],
  Oriente: ["Morona Santiago", "Napo", "Orellana", "Pastaza", "Sucumbíos", "Zamora Chinchipe"],
  Insular: [    ],
};

export const cantonesPorProvincia = {
  // --- COSTA ---
  Guayas: ["Guayaquil", "Durán", "Milagro", "Samborondón"],
  Manabí: ["Manta", "Portoviejo", "Chone", "Jipijapa"],
  Esmeraldas: ["Esmeraldas", "Atacames", "Eloy Alfaro", "Muisne", "Quinindé", "Rioverde", "San Lorenzo"],
  'Los Ríos':["Babahoyo", "Baba", "Buena Fe", "Mocache", "Montalvo", "Palenque","Puebloviejo", "Quevedo", "Quinsaloma", "Urdaneta", "Valencia", "Ventanas", "Vinces"],
  'Santa Elena': ["Santa Elena", "La Libertad", "Salinas"],
  'Santo Domingo de los Tsáchilas': ["Santo Domingo", "La Concordia"],
  // --- SIERRA ---
  Pichincha: ["Quito", "Cayambe", "Mejía", "Rumiñahui"],
  Azuay: ["Cuenca", "Gualaceo", "Paute"],
  Bolívar: ["Guaranda", "Caluma", "Chillanes", "Chimbo", "Echeandía", "Las Naves", "San Miguel"],
  Cañar: ["Azogues", "Biblián", "Cañar", "Déleg", "El Tambo", "La Troncal", "Suscal"],
  Carchi: ["Tulcán", "Bolívar", "Espejo", "Huaca", "Mira", "Montúfar", "San Pedro de Huaca"],
  Cotopaxi: ["Latacunga", "La Maná", "Pangua", "Pujilí", "Salcedo", "Saquisilí", "Sigchos"],
  Chimborazo: ["Riobamba", "Alausí", "Chambo", "Chunchi", "Colta", "Cumandá", "Guamote","Guano", "Pallatanga", "Penipe"],
  Imbabura: ["Ibarra", "Antonio Ante", "Cotacachi", "Otavalo", "Pimampiro", "Urcuquí"],
  Loja: ["Loja", "Calvas", "Catamayo", "Celica", "Chaguarpamba", "Espíndola", "Gonzanamá","Macará", "Olmedo", "Paltas", "Pindal", "Puyango", "Quilanga", "Saraguro", "Sozoranga", "Zapotillo"],
  Tungurahua: ["Ambato", "Baños de Agua Santa", "Cevallos", "Mocha", "Patate", "Pelileo", "Píllaro", "Quero", "Tisaleo"],
  // --- ORIENTE ---
  Orellana: ["Francisco de Orellana (Coca)", "La Joya de los Sachas"],
  'Morona Santiago': ["Macas", "Gualaquiza", "Huamboya", "Limón Indanza", "Logroño", "Morona", "Pablo Sexto","Palora", "San Juan Bosco", "Sucúa", "Taisha", "Tiwintza"],
  Napo: ["Tena", "Archidona", "Carlos Julio Arosemena Tola", "El Chaco", "Quijos"],
  Pastaza: ["Puyo", "Arajuno", "Mera", "Santa Clara"],
  Sucumbíos: ["Nueva Loja", "Cascales", "Cuyabeno", "Gonzalo Pizarro", "Lago Agrio","Putumayo", "Shushufindi", "Sucumbíos"],
  'Zamora Chinchipe': ["Zamora", "Centinela del Cóndor", "Chinchipe", "El Pangui", "Nangaritza","Palanda", "Paquisha", "Yacuambi", "Yantzaza"],
  // --- INSULAR ---
  Galápagos: ["San Cristóbal", "Isabela", "Santa Cruz"],
  'El Oro': ["Machala", "Arenillas", "Atahualpa", "Balsas", "Chilla", "El Guabo","Huaquillas", "Las Lajas", "Marcabelí", "Pasaje", "Piñas", "Portovelo", "Santa Rosa", "Zaruma"],
};