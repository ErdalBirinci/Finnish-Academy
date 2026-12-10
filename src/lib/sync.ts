// Eşitleme kararı: iki kopyadan hangisi tutulacak?
// Kural: daha çok XP biriktiren kopya kazanır. Eşitlikte bulut kopyası seçilir.
// Kullanıcı yine de "Şimdi eşitle" veya "Buluttan getir" ile kararı değiştirebilir.
import type { UserData } from '../types'

export type SnapshotChoice = 'local' | 'remote' | 'none'

export function chooseSnapshot(
  local: Pick<UserData, 'xp'> | null,
  remote: { xp: number } | null,
): SnapshotChoice {
  if (!remote) return local ? 'local' : 'none'
  if (!local) return 'remote'
  return local.xp > remote.xp ? 'local' : 'remote'
}
