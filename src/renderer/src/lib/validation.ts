import { useMemo } from 'react'
import { validateCached, type Issue } from '@shared/engine'
import type { Project } from '@shared/model'
import { useUiStore } from '../store/ui'

// Interruttore della validazione (Prefs.validation): spenta, non si calcola nulla e non si mostra nessun problema.

const NONE: Issue[] = []

/** Problemi del progetto, oppure nessuno (senza calcolare) se la validazione è spenta. */
export function useIssues(p: Project | null): Issue[] {
  const on = useUiStore((s) => s.validation)
  return useMemo(() => (on && p ? validateCached(p) : NONE), [on, p])
}

/** Attiva o disattiva la validazione (si salva con le preferenze dell'app). */
export function setValidation(on: boolean): void {
  useUiStore.getState().setPrefs({ validation: on })
}

export const toggleValidation = () => setValidation(!useUiStore.getState().validation)
