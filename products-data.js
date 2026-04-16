// ============ HA STORE - PRODUCTS DATA ============
// Edita este archivo para agregar, quitar o modificar productos.
// Categorías válidas: parlantes, audifonos, airpods, powerbanks, cables, microfonos

const PRODUCTS = [
  {
    id: 'jbl-go-4-pro',
    name: 'JBL Go 4 Pro',
    category: 'parlantes',
    categoryLabel: 'Parlante Bluetooth',
    image: 'Fotos/JBL4.png',
    price: 'S/. 180.00',
    badge: 'Nuevo',
    badgeIcon: 'Fotos/Fire.png',
    shortDesc: 'Sonido Pro Original, estilo ultra-portátil. Batería para todo el día. Resistente al agua.',
    fullDesc: 'El JBL Go 4 Pro lleva el sonido portátil al siguiente nivel. Diseñado para acompañarte donde sea, ofrece un sonido Pure Bass JBL inconfundible en un cuerpo compacto y resistente. Su batería de larga duración te garantiza música todo el día, y su construcción IP67 lo hace resistente al agua y al polvo. Ideal para playa, piscina, viajes o uso diario.',
    features: [
      'Sonido Pure Bass JBL',
      'Resistencia al agua y polvo IP67',
      'Hasta 7 horas de batería',
      'Bluetooth 5.3 estable',
      'Diseño ultra-portátil',
      'Strap integrado para llevar'
    ]
  },
  {
    id: 'airpods-max',  
    name: 'Apple AirPods Max',
    category: 'airpods',
    categoryLabel: 'Audífonos Over-Ear',
    image: 'Fotos/AirPodsMax.png',
    price: 'S/. 119.99 ',
    priceNote: 'precio',
    badge: 'Top Ventas',
    badgeIcon: 'Fotos/Star.png',
    shortDesc: 'Cancelación de ruido activa, audio espacial y confort premium para una experiencia única.',
    fullDesc: 'Los Apple AirPods Max combinan sonido de alta fidelidad con cancelación activa de ruido líder en su categoría. Audio espacial con seguimiento dinámico de la cabeza, materiales premium como aluminio y malla acústica, y una experiencia de confort excepcional para sesiones largas. La elección definitiva para los amantes del audio Apple.',
    features: [
      'Cancelación activa de ruido',
      'Modo de sonido ambiente',
      'Audio espacial personalizado',
      'Chip H1 de Apple',
      'Hasta 20 horas de batería',
      'Materiales premium (aluminio + malla)'
    ]
  },
  {
    id: 'cable-usbc-lightning',
    name: 'Cable USB-C a Lightning 2M',
    category: 'cables',
    categoryLabel: 'Accesorio Apple',
    image: 'Fotos/CableUSB-C.png',
    price: 'S/. 25.00',
    badge: 'Oferta',
    badgeIcon: null,
    shortDesc: 'Diseño original Apple, carga rápida PD, transferencia de datos a alta velocidad. Ultra-resistente.',
    fullDesc: 'Cable USB-C a Lightning de 2 metros con diseño y calidad Apple original. Soporta carga rápida Power Delivery hasta 20W, transferencia de datos de alta velocidad y construcción ultra-resistente para uso diario intensivo. Compatible con todos los iPhone y iPad con puerto Lightning.',
    features: [
      'Carga rápida PD hasta 20W',
      'Longitud generosa de 2 metros',
      'Transferencia de datos USB 2.0',
      'Conectores reforzados',
      'Compatible con iPhone y iPad',
      'Calidad original Apple'
    ]
  },
  {
    id: 'power-bank-premium',
    name: 'Power Bank Premium',
    category: 'powerbanks',
    categoryLabel: 'Cargador Portátil',
    image: 'Fotos/PowerBank.png',
    price: 'Consultar',
    priceNote: 'precio',
    badge: 'Nuevo',
    badgeIcon: 'Fotos/Bateria.png',
    shortDesc: 'Alta capacidad, carga rápida. Energía en tus manos para todo el día.',
    fullDesc: 'Power Bank Premium con alta capacidad para mantener tus dispositivos cargados todo el día. Tecnología de carga rápida, múltiples puertos USB y diseño compacto que cabe en tu bolsillo. Perfecto para viajes, oficina o emergencias. Energía confiable cuando más la necesitas.',
    features: [
      'Alta capacidad mAh',
      'Carga rápida soportada',
      'Múltiples puertos USB',
      'Indicador LED de batería',
      'Diseño compacto y portátil',
      'Protección contra sobrecarga'
    ]
  },
  {
    id: 'jbl-earbuds-pro',
    name: 'JBL Earbuds Pro',
    category: 'audifonos',
    categoryLabel: 'Audífonos In-Ear',
    image: 'Fotos/JBLPods.png',
    price: 'S/. 86.00',
    priceNote: 'precio',
    badge: 'Popular',
    badgeIcon: 'Fotos/Nota.png',
    shortDesc: 'Sonido Pure Bass JBL, comodidad y estilo. Perfecto para tu día a día.',
    fullDesc: 'JBL Earbuds Pro entregan el legendario sonido Pure Bass de JBL en un formato in-ear cómodo y ligero. Conexión Bluetooth estable, micrófono integrado para llamadas claras y una batería que te acompaña durante todo el día. Ideales para deporte, trabajo o uso diario.',
    features: [
      'Sonido JBL Pure Bass',
      'Bluetooth estable',
      'Micrófono integrado',
      'Diseño cómodo in-ear',
      'Batería para todo el día',
      'Estuche de carga incluido'
    ]
  },
  {
    id: 'super-jazz-1',
    name: 'Super Jazz 1',
    category: 'audifonos',
    categoryLabel: 'Audífonos Bluetooth',
    image: 'Fotos/SuperJazz.png',
    price: 'S/. 25.50',
    priceNote: 'precio por mayor desde 3 unidades',
    badge: 'Original',
    badgeIcon: 'Fotos/Nota.png',
    shortDesc: 'Audífonos Bluetooth con diseño de cuello, hasta 20 horas de música y cancelación de ruido ENC.',
    fullDesc: 'Super Jazz 1 es un audífono Bluetooth tipo neckband diseñado para uso diario, deporte y llamadas. Ofrece hasta 20 horas de reproducción, tecnología ENC para cancelación de ruido en llamadas, modo sport, función magnética y sonido con bajos potentes. Un producto original con 6 meses de garantía.',
    features: [
      '20 horas de música',
      'Cancelación de ruido ENC',
      'Modo sport',
      'Llamadas nítidas',
      'Función magnética',
      'Heavy bass',
      'Producto original',
      '6 meses de garantía'
    ]
  },
  {
    id: 'microfono-tx-inalambrico',
    name: 'Micrófono TX Inalámbrico',
    category: 'microfonos',
    categoryLabel: 'Micrófono Inalámbrico',
    image: 'Fotos/microfono1.png',
    price: 'S/. 65.00',
    priceNote: 'precio',
    badge: 'Nuevo',
    badgeIcon: 'Fotos/Nota.png',
    shortDesc: 'Micrófono inalámbrico con reducción de ruido y receptor incluido. Ideal para grabaciones y streaming.',
    fullDesc: 'Micrófono TX inalámbrico diseñado para creadores de contenido, entrevistas y streaming. Incluye transmisores con micrófono integrado y antiviento, receptor plug & play y conexión estable sin cables. Ofrece audio claro con reducción de ruido, batería recargable y compatibilidad con celulares.',
    features: [
      'Conexión inalámbrica estable',
      'Micrófono con filtro antiviento',
      'Reducción de ruido',
      'Receptor plug & play',
      'Audio claro y profesional',
      'Batería recargable',
      'Compatible con celulares',
      'Diseño compacto'
    ]
  },
  {
    id: 'superbuds-19',
    name: 'Superbuds 19',
    category: 'audifonos',
    categoryLabel: 'Audífonos Bluetooth',
    image: 'Fotos/Superbuds19.png',
    price: 'S/. 70.00',
    priceNote: 'Precio por mayor (desde 3 unidades)',
    badge: 'Top Venta',
    badgeIcon: 'Fotos/Nota.png',
    shortDesc: 'Audífonos inalámbricos con doble cancelación de ruido (ANC + ENC), hasta 28 horas de batería y Bluetooth 5.4.',
    fullDesc: 'Los Superbuds 19 son audífonos inalámbricos modernos diseñados para ofrecer una experiencia completa a bajo costo. Incorporan doble cancelación de ruido (ANC para el ambiente y ENC para llamadas), brindando mayor claridad en cualquier situación. Gracias a su Bluetooth 5.4 tendrás conexión rápida y estable. Ofrecen hasta 28 horas de reproducción combinada con su estuche de carga. Ideales para música, gaming casual, trabajo o uso diario. Producto original con garantía de 6 meses.',
    features: [
      'Doble cancelación de ruido (ANC + ENC)',
      'Hasta 28 horas de batería',
      'Bluetooth 5.4 estable y rápido',
      'Llamadas claras con reducción de ruido',
      'Puerto de carga Type-C',
      'Asistente de voz integrado',
      'Resistente a salpicaduras',
      'Batería 30mAh (audífonos) / 250mAh (estuche)',
      'Incluye funda protectora',
      'Producto original',
      '6 meses de garantía'
    ]
  },
  {
    id: 'airpods-4',
    name: 'AirPods 4ta Generación',
    category: 'airpods',
    categoryLabel: 'Selección AirPods',
    image: 'Fotos/AirPods.png',
    price: 'S/. 89.90',
    priceNote: 'precio unitario',
    badge: 'Nuevo',
    badgeIcon: 'Fotos/Star.png',
    shortDesc: 'Audífonos inalámbricos con diseño renovado, sonido mejorado y conexión rápida para uso diario.',
    fullDesc: 'Los AirPods de 4ta generación ofrecen una experiencia mejorada con sonido más claro, bajos más definidos y un diseño más cómodo. Ideales para uso diario, llamadas y entretenimiento, cuentan con conexión Bluetooth estable, integración con asistentes de voz y una batería optimizada para acompañarte todo el día. Una excelente opción si buscas calidad tipo Apple a un precio accesible.',
    features: [
      'Sonido mejorado y equilibrado',
      'Conexión rápida y estable',
      'Diseño cómodo y ligero',
      'Micrófono para llamadas claras',
      'Compatibilidad con asistentes de voz',
      'Batería de larga duración',
      'Estuche de carga compacto',
      'Ideal para uso diario'
    ]
},
{
    id: 'microfono-master',
    name: 'Micrófono Master',
    category: 'microfonos',
    categoryLabel: 'Micrófono Inalámbrico',
    image: 'Fotos/microfono2.png',
    price: 'S/. 80.90',
    priceNote: 'precio por mayor desde 3 unidades',
    badge: 'Original',
    badgeIcon: 'Fotos/Nota.png',
    shortDesc: 'Micrófono inalámbrico Master con cancelación de ruido ANC, audio claro y alcance de hasta 20 metros.',
    fullDesc: 'El Micrófono Master es un sistema inalámbrico diseñado para creadores de contenido, streaming, entrevistas y grabaciones profesionales. Incorpora tecnología de cancelación de ruido ANC para mejorar la claridad de voz incluso en entornos ruidosos. Cuenta con doble micrófono, conexión precisa y un alcance de hasta 20 metros, ideal para grabaciones dinámicas. Su receptor es plug & play y compatible con celulares, brindando una experiencia rápida y sin complicaciones. Incluye garantía de 6 meses.',
    features: [
      'Cancelación de ruido ANC',
      'Sistema de doble micrófono',
      'Alcance de hasta 20 metros',
      'Conexión precisa y estable',
      'Entrada Type-C / iPhone',
      'Ideal para vlogs y streaming',
      'Audio claro y profesional',
      'Producto original',
      '6 meses de garantía'
    ]
},
{
    id: 'microfono-live',
    name: 'Micrófono Live',
    category: 'microfonos',
    categoryLabel: 'Micrófono Inalámbrico',
    image: 'Fotos/microfono3.png',
    price: 'S/. 119.90',
    priceNote: 'precio por mayor desde 3 unidades',
    badge: 'Original',
    badgeIcon: 'Fotos/Nota.png',
    shortDesc: 'Micrófono inalámbrico Live con cancelación de ruido ANC, compacto y perfecto para streaming y grabaciones.',
    fullDesc: 'El Micrófono Live es una solución inalámbrica moderna ideal para creadores de contenido, transmisiones en vivo, entrevistas y grabaciones desde el celular. Cuenta con tecnología ANC para reducir el ruido ambiente y mejorar la claridad de voz. Su diseño compacto, conexión estable y receptor plug & play lo hacen fácil de usar en cualquier momento. Incluye micrófono con filtro antiviento para obtener un audio más limpio incluso en exteriores. Producto confiable con garantía de 6 meses.',
    features: [
      'Cancelación de ruido ANC',
      'Conexión inalámbrica estable',
      'Micrófono con filtro antiviento',
      'Receptor plug & play',
      'Audio claro y profesional',
      'Ideal para streaming y vlogs',
      'Diseño compacto y portátil',
      'Compatible con celulares',
      'Producto original',
      '6 meses de garantía'
    ]
},

{
    id: 'auricular-emociones',
    name: 'Auricular de Emociones',
    category: 'audifonos',
    categoryLabel: 'Audífonos Bluetooth',
    image: 'Fotos/auricularEmociones.png',
    price: 'S/. 55.90',
    priceNote: 'precio por mayor desde 3 unidades',
    badge: 'Tendencia',
    badgeIcon: 'Fotos/Nota.png',
    shortDesc: 'Audífonos Bluetooth con diseño kawaii de emociones, compactos, ligeros y con conexión estable.',
    fullDesc: 'El Auricular de Emociones combina estilo y funcionalidad en un diseño kawaii único. Perfecto para uso diario, ofrece conexión Bluetooth 5.4 estable, sonido claro y controles fáciles de usar. Su tamaño compacto y variedad de modelos lo hacen ideal para jóvenes, regalos o quienes buscan algo diferente y llamativo. Incluye carga rápida mediante Type-C y batería optimizada para acompañarte en todo momento.',
    features: [
      'Bluetooth 5.4 conexión estable',
      'Diseño kawaii de emociones',
      'Sonido claro y equilibrado',
      'Botón multifunción',
      'Carga rápida (1 hora)',
      'Entrada Type-C',
      'Compacto y ligero',
      'Variedad de modelos',
      'Giros libres (cadena giratoria)',
      'Producto original'
    ]
}
];