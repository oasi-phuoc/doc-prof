import { cartecours } from './cartecours'
import { retrait } from './retrait'
import { homonymes } from './homonymes'
import { agesport } from './agesport'
import { attestation } from './attestation'

export const identity = { cartecours, retrait, homonymes, agesport, attestation }
export type IdentityId = keyof typeof identity
export function isIdentity(id:string):id is IdentityId {
  return Object.hasOwn(identity,id)
}
