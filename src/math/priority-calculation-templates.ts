export const PRIORITY_CALCULATION_VARIANTS = {
  parentheses: 'Avec parenthèses',
  crochets: 'Avec crochets',
  accolades: 'Avec accolades',
} as const

export type PriorityCalculationVariant = keyof typeof PRIORITY_CALCULATION_VARIANTS
export const priorityCalculationVariant = (variant?: string): PriorityCalculationVariant =>
  variant === 'crochets' || variant === 'accolades' ? variant : 'parentheses'

// a–h sont des nombres et p–r des fractions. Chaque ? change une vraie opération.
const forms: Record<PriorityCalculationVariant, readonly string[]> = {
  parentheses: [
    '(a + b) ? c', '(a − b) ? c', '(a × b) ? c', '(a ÷ b) ? c',
    'a × (b ? c)', 'a ÷ (b + c) ? d', '(a + b ? c) × d', 'a − (b ? c)',
    '(a + b) × (c ? d)', '(a − b) ? c + d', '(a ? b) × c − d', 'a + b × (c ? d)',
    '(a + b)² ? c', '(a − b)³ ? c', '(a² + b) ? c', 'a³ − (b ? c)', '(a × b)² ? c',
    'a² × (b ? c) + d', '(p + a) ? b', '(a − p) ? b', 'p × (a ? b)', '(p ? q) − a',
    '(a + p) ? q', '(p − q) ? a²', '(a + b) × (p ? q) − c',
  ],
  crochets: [
    'a × [b + (c ? d)]', 'a − [b − (c ? d)]', '[a + (b ? c)] × d', '[a − (b ? c)] ÷ d',
    '[a × (b + c)] ? d', '[a ÷ (b + c)] ? d', 'a + [b × (c ? d)]', 'a × [(b + c) ? d]',
    'a − [(b − c) ? d]', 'a × [b + (c ? d) × e]', '[a + (b − c) ? d] × e',
    '[(a + b) × (c ? d)] − e', '[(a + b)² ? c] × d', 'a − [b² × (c ? d)]',
    '[a + (b − c)³] ? d', 'a × [(b ? c)² + d]', '[a² − (b ? c)] ÷ d', '[(a + b) × c] ? d³',
    '[p + (a ? b)] × c', 'p − [q × (a ? b)]', '[a + (p ? q)] × b',
    '[a × (b + p)] ? q', '[p − (q ? a)] × b', 'a × [(p + q) ? b] + c', '[(p ? q) × a] − b²',
  ],
  accolades: [
    'a × {b + [c × (d ? e)]}', 'a − {b − [c × (d ? e)]}', '{a + [b × (c ? d)]} ÷ e',
    '{a − [b × (c ? d)]} × e', 'a × {b + [(c + d) ? e]}', 'a − {b × [(c − d) ? e]}',
    '{a + [b + (c ? d) × e]} × f', '{a − [b × (c − d) ? e]} + f',
    'a + {b × [(c ? d) + e]}', 'a × {b − [(c ? d) × e]}', '{a × [b + (c ? d)]} − e',
    '{a ÷ [b + (c + d)]} ? e', 'a × {b + [c × (d ? e)²]}', '{a² − [b + (c ? d)]} × e',
    'a − {b × [c + (d ? e)³]}', '{a + [(b + c)² ? d]} × e', '{a × [(b − c)³ ? d]} + e',
    '{a + [b² × (c ? d)]} − e', '{p + [a × (b ? c)]} ÷ d', '{p − [q × (a ? b)]} × c',
    'a × {p + [b × (q ? c)]}', 'p − {a × [(b + q) ? c]}', '{a + [p × (q ? b)]} − c',
    'a × {b + [(p + q) ? c]}', '{p + [a² × (b ? c)]} × d',
  ],
}

const operators = ['+', '−', '×', '÷'] as const

export const priorityCalculationTemplates = Object.fromEntries(
  Object.entries(forms).map(([variant, patterns]) => [variant, patterns.flatMap(pattern =>
    operators.map(operator => pattern.replace('?', operator)))]),
) as Record<PriorityCalculationVariant, string[]>
