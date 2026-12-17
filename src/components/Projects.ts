import type { Project } from '../types/project';

export const steelProject: Project = {
  sector: 'Armaduras de acero',
  title: 'Del plano aprobado al camión',
  problem:
    'Una planta de corte y doblado necesitaba un sistema propio que respetara su forma de trabajar y mantuviera la facturación en el ERP.',
  solution:
    'Maximiliano desarrolló el sistema completo de forma individual. Cada orden vincula los planos aprobados con las piezas, las etiquetas y la lista de carga. El sistema distingue los kilos que se fabrican de los que se cobran.',
  screen: 'Secuencias de producción',
  quantity: 'Fabricación',
  samples: [
    {
      code: 'SEC-041',
      name: 'Losa nivel 2',
      amount: '1.485 kg',
      state: 'Etiquetada',
      detail: 'Plano PL-08 aprobado. Los 12 paquetes están identificados para preparar la carga.',
    },
    {
      code: 'SEC-042',
      name: 'Muros eje B',
      amount: '920 kg',
      state: 'En planta',
      detail:
        'Plano PL-12 aprobado. La orden de producción incluye el listado de fabricación de los muros.',
    },
    {
      code: 'SEC-043',
      name: 'Pilares patio',
      amount: '672 kg',
      state: 'Despachada',
      detail:
        'Los 6 paquetes figuran en la lista de carga. Finanzas recibe el desglose de kilos para facturar.',
    },
  ],
};

export const projects: Project[] = [
  steelProject,
  {
    sector: 'Inventario',
    title: 'Stock disponible por talla y reserva',
    problem:
      'Una distribuidora de vestuario técnico necesitaba coordinar pedidos en línea y existencias físicas sin confundir las unidades reservadas con las disponibles.',
    solution:
      'El trabajo combinó la adaptación del ERP y la integración de la tienda con el catálogo. El registro de movimientos permite revisar qué cambió en cada producto y variante.',
    screen: 'Movimientos de bodega',
    quantity: 'Unidades',
    samples: [
      {
        code: 'MOV-031',
        name: 'Chaqueta M',
        amount: '12 un.',
        state: 'Reserva',
        detail:
          'De 32 unidades en bodega, 12 quedaron reservadas. Hay 20 disponibles para nuevos pedidos.',
      },
      {
        code: 'MOV-032',
        name: 'Pantalón L',
        amount: '8 un.',
        state: 'Ingreso',
        detail: 'Las 8 unidades recibidas elevan el stock disponible de 10 a 18.',
      },
      {
        code: 'MOV-033',
        name: 'Polar XL',
        amount: '4 un.',
        state: 'Despacho',
        detail: 'Se despacharon 4 unidades ya reservadas. El stock disponible no vuelve a descontarse.',
      },
    ],
  },
  {
    sector: 'Repuestos automotrices',
    title: 'Un catálogo para repuestos multimarca',
    problem:
      'Una empresa de repuestos gestionaba un catálogo extenso de códigos y datos técnicos para su venta en un marketplace.',
    solution:
      'Se desarrollaron herramientas internas para organizar la información técnica y facilitar la gestión de publicaciones en Mercado Libre.',
    screen: 'Catálogo de repuestos',
    quantity: 'Modelos',
    samples: [
      {
        code: 'FIL-180',
        name: 'Filtro de aire',
        amount: '8',
        state: 'Publicado',
        detail: 'Ficha publicada con código de referencia, dimensiones y 8 modelos compatibles.',
      },
      {
        code: 'FRE-270',
        name: 'Pastillas',
        amount: '3',
        state: 'Revisión',
        detail:
          'Se modificó la lista de compatibilidades. Un responsable debe revisar los datos antes de publicar.',
      },
      {
        code: 'COR-514',
        name: 'Correa',
        amount: '5',
        state: 'Borrador',
        detail: 'Falta confirmar las medidas de la correa para completar la ficha técnica.',
      },
    ],
  },
];
