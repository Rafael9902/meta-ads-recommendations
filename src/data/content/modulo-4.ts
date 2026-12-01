import type { BudgetCalculatorCopy, ClosingBlock, ComparisonBlock, KeyPointsBlock, RecommendationsBlock } from './types';

export const intro =
  'En este módulo aprenderás a definir un presupuesto acorde con las posibilidades de tu restaurante.';

export const budgetTypes: ComparisonBlock = {
  title: 'Tipos de presupuesto',
  columns: ['Presupuesto diario', 'Presupuesto total'],
  rows: [
    {
      label: 'Duración de la campaña',
      cells: ['Continuo, sin fecha fija', 'Con fecha de inicio y fin'],
    },
    {
      label: 'Variación del gasto',
      cells: ['Puede variar entre días', 'Se distribuye en todo el periodo'],
    },
    {
      label: 'Recomendación',
      cells: [
        'Cuando se tiene presencia constante del restaurante.',
        'Para promociones o eventos puntuales.',
      ],
    },
  ],
};

export const keyPoints: KeyPointsBlock = {
  title: 'Qué debes tener en cuenta',
  items: [
    {
      title: 'Define cuánto puedes invertir',
      text: 'Establece un presupuesto que se ajuste a la capacidad económica de tu restaurante.',
      icon: 'savings',
    },
    {
      title: 'Elige el tipo de presupuesto',
      text: 'Puedes establecer un presupuesto diario o uno total para toda la duración de tu campaña.',
      icon: 'account_balance_wallet',
    },
    {
      title: 'Determina el tiempo de duración',
      text: 'Define cuántos días estará activa tu campaña según tus objetivos.',
      icon: 'calendar_month',
    },
    {
      title: 'Monitorea tu inversión',
      text: 'Revisa periódicamente los resultados para identificar si tu presupuesto está generando el rendimiento esperado.',
      icon: 'monitoring',
    },
  ],
};

export const recommendations: RecommendationsBlock = {
  title: 'Recomendaciones',
  items: [
    'Si eliges un presupuesto diario, revisa cuánto representa esa inversión al finalizar la semana o el mes.',
    'Si utilizas un presupuesto total, asegúrate de que el dinero establecido sea suficiente para cubrir todo el tiempo que deseas mantener activa la campaña.',
    'Evita modificar constantemente el presupuesto sin revisar primero cómo está funcionando el anuncio.',
    'No destines todo tu dinero a una sola campaña. Puedes reservar una parte para probar diferentes anuncios y conocer cuáles generan mayor interés.',
    'Ten presente que una mayor inversión no garantiza más ventas ni mejores resultados.',
    'Si una campaña no está dando los resultados esperados, identifica qué puede estar fallando antes de aumentar la inversión.',
  ],
};

export const calculator: BudgetCalculatorCopy = {
  title: 'Calcula tu inversión publicitaria',
  intro:
    'Estima cuánto invertirías en tu campaña según el presupuesto diario y la duración que elijas.',
  dailyLabel: '¿Cuánto quieres invertir al día?',
  daysLabel: '¿Durante cuántos días publicarás tus anuncios?',
  submitLabel: 'Calcular mi inversión',
};

export const closing: ClosingBlock = {
  title: '¡Ya sabes cómo planificar tu inversión publicitaria!',
  text:
    'Recuerda que un presupuesto bien definido te permite administrar mejor los recursos de tu restaurante y tomar decisiones más conscientes.',
};
