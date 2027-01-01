import { useEffect, useEffectEvent, useState } from 'react'
import { ACCESS_DOMAIN_OPTIONS } from '@/access'
import { prepareDomains } from '@/banks/load'
import { OperationProgressDialog } from '@/components/OperationProgressDialog'
import type { Domain } from '@/math/types'
import { waitForProgressPaint } from './progress-paint'

type Props = {
  domain: Domain
  onCancel?: () => void
  onReady: () => void
  onError: () => void
}

// Isoler les mises à jour de progression du calcul et de l’aperçu de la fiche.
export function DomainLoadingDialog({ domain, onCancel, onReady, onError }: Props) {
  const [percent, setPercent] = useState<number>()
  const loading = !!onCancel
  const finish = useEffectEvent(onReady)
  const fail = useEffectEvent(onError)
  useEffect(() => {
    let active = true
    const paint = waitForProgressPaint()
    const banks = loading && prepareDomains([domain], fraction => {
      if (active && fraction > 0 && fraction < 1) setPercent(Math.round(100 * fraction))
    })
    void Promise.all([paint, banks]).then(() => {
      if (active) finish()
    }, () => {
      if (active) fail()
    })
    return () => { active = false }
  }, [domain, loading])

  const name = ACCESS_DOMAIN_OPTIONS.find(option => option.id === domain)?.label ?? domain
  return <OperationProgressDialog animated title="Changement de domaine" progressLabel="Ouverture du domaine"
    progress={{
      label: (loading ? 'Chargement' : 'Affichage') + ' · ' + name,
      value: percent === undefined ? undefined : loading ? percent : 100,
    }} onCancel={onCancel} />
}
