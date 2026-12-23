window.journalStorage = (() => {
  let database;
  const revisions = new Map();

  function open() {
    database ??= new Promise((resolve, reject) => {
      const request = indexedDB.open('hen-em-duoi-vom-hoa', 1);
      request.onupgradeneeded = () => request.result.createObjectStore('journal');
      request.onsuccess = () => {
        request.result.onversionchange = () => request.result.close();
        resolve(request.result);
      };
      request.onerror = () => reject(request.error);
      request.onblocked = () => reject(new Error('Journal database is blocked'));
    });
    return database;
  }

  async function read(key = 'current') {
    const db = await open();
    return new Promise((resolve, reject) => {
      const request = db.transaction('journal').objectStore('journal').get(key);
      request.onsuccess = () => {
        revisions.set(key, request.result?.revision ?? 0);
        resolve(request.result?.state);
      };
      request.onerror = () => reject(request.error);
    });
  }

  async function write(state, key = 'current') {
    const db = await open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('journal', 'readwrite', { durability: 'strict' });
      const journal = transaction.objectStore('journal');
      const current = journal.get(key);
      const revision = revisions.get(key) ?? 0;
      const nextRevision = revision + 1;
      let stale = false;
      current.onsuccess = () => {
        if ((current.result?.revision ?? 0) !== revision) {
          stale = true;
          transaction.abort();
          return;
        }
        journal.put({ state, revision: nextRevision }, key);
      };
      transaction.oncomplete = () => {
        revisions.set(key, nextRevision);
        resolve();
      };
      transaction.onabort = () => reject(stale ? new Error('stale-journal') : transaction.error);
    });
  }

  return { read, write };
})();
