import { RelierDeux } from '../../supports/RelierDeux'
import type {ReactNode} from 'react'

type Props={
  supports:[ReactNode,ReactNode]
  etiquettes:[string,string]
  correction:boolean
  inverse?:boolean
}

export function RelierAchats({supports,etiquettes,correction,inverse}:Props){
  return <RelierDeux gauche={supports} droite={etiquettes} {...{correction,inverse}} offre/>
}
