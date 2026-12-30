import type { ProblemId } from '@/lib/site'

export const FINDER_SELECT_EVENT = 'finder:select-problem'

// Permite que os cards de serviço pré-selecionem o problema no assistente sem estado global.
export function selectProblemInFinder(problem: ProblemId) {
  window.dispatchEvent(new CustomEvent<ProblemId>(FINDER_SELECT_EVENT, { detail: problem }))
  document.getElementById('seletor')?.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    block: 'start',
  })
}
