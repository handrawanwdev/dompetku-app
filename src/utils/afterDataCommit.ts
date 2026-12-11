/**
 * realm.write sinkron; re-render React dari listener dijadwalkan.
 * Pindah layar di frame berikutnya supaya angka baru sudah terpasang.
 */
export function afterDataCommit(fn: () => void) {
  requestAnimationFrame(() => {
    requestAnimationFrame(fn);
  });
}
