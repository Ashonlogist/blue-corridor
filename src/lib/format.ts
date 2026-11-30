import type { Indicator } from '@/types';

export function formatValueRange(indicator: Indicator): string {
  if (indicator.value_min === null) return indicator.value_text;
  if (indicator.value_max === null) {
    return `${indicator.value_min.toLocaleString()}${indicator.unit ? ` ${indicator.unit}` : ''}+`;
  }
  if (indicator.value_min === indicator.value_max) {
    return `${indicator.value_min.toLocaleString()}${indicator.unit ? ` ${indicator.unit}` : ''}`;
  }
  return `${indicator.value_min.toLocaleString()}–${indicator.value_max.toLocaleString()}${
    indicator.unit ? ` ${indicator.unit}` : ''
  }`;
}

export function stakeholderLabel(value: string): string {
  const labels: Record<string, string> = {
    miner: 'Miners or former miners',
    farmer: 'Farmers',
    fisher: 'Fishers',
    woman: 'Women',
    youth: 'Youth',
    boat_operator: 'Boat operators',
    community_leader: 'Community leaders',
    researcher: 'Researchers',
    other: 'Other',
    researcher_student: 'Researchers and students',
    student: 'Students',
    partner: 'Partners',
  };
  return labels[value] ?? value.split('_').join(' ');
}
