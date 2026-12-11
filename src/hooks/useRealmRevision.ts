import { useCallback, useEffect, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { useRealm } from '@realm/react';

/**
 * Naik tiap realm.write dan tiap layar fokus.
 * Pakai sebagai dep useMemo supaya angka saldo tidak tertahan snapshot lama.
 */
export function useRealmRevision(): number {
  const realm = useRealm();
  const [rev, setRev] = useState(0);
  const bump = useCallback(() => setRev((n) => n + 1), []);

  useEffect(() => {
    realm.addListener('change', bump);
    return () => {
      try {
        realm.removeListener('change', bump);
      } catch {
        // Realm sudah ditutup.
      }
    };
  }, [realm, bump]);

  useFocusEffect(
    useCallback(() => {
      bump();
    }, [bump]),
  );

  return rev;
}
