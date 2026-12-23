window.accountJournal = (() => {
  const { t, message } = window.gameLanguage;
  const status = document.querySelector('#account-status');
  const signIn = document.querySelector('#journal-sign-in');
  const signOut = document.querySelector('#journal-sign-out');
  const email = document.querySelector('#journal-email');
  const copy = document.querySelector('#journal-copy-guest');
  const retry = document.querySelector('#journal-retry');
  const useCloud = document.querySelector('#journal-use-cloud');
  const keepLocal = document.querySelector('#journal-keep-local');
  let identity;
  let cached;
  let conflict;
  let guestCode;
  let queue = Promise.resolve();
  let sending = false;
  let changeInProgress = false;
  let connectionError = '';
  let signedOut = false;
  let switchSave;

  function canCopyGuest() {
    return identity && guestCode && guestCode !== 'HEVH2-0-' && (!cached?.code || cached.code === 'HEVH2-0-');
  }

  function render() {
    signIn.hidden = Boolean(identity && !signedOut);
    signOut.hidden = !identity;
    email.textContent = identity?.email ?? '';
    copy.hidden = !canCopyGuest();
    retry.hidden = !cached?.pending || !connectionError || Boolean(conflict) || signedOut;
    useCloud.hidden = keepLocal.hidden = !conflict;
    copy.disabled = retry.disabled = useCloud.disabled = keepLocal.disabled = changeInProgress || sending;
    message(status, conflict ? 'Tiến trình đã thay đổi trên thiết bị khác. Chọn bản bạn muốn dùng.'
      : connectionError || (sending ? 'Đang lưu vào tài khoản…'
        : cached?.code ? 'Đã lưu vào tài khoản.'
        : identity ? 'Tiến trình sẽ được lưu vào tài khoản.'
        : 'Chơi khách · Tự lưu trên trình duyệt này.'));
  }

  async function request(method = 'GET', input) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6500);
    try {
      return await fetch('/api/journal?story=2', {
        method, credentials: 'same-origin', cache: 'no-store', signal: controller.signal,
        headers: input ? { 'Content-Type': 'application/json' } : undefined,
        body: input ? JSON.stringify(input) : undefined,
      });
    } finally { clearTimeout(timer); }
  }

  function cache(update) {
    const operation = queue.then(async () => {
      const next = update(cached);
      await window.journalStorage.write(next, 'film:account:' + identity.account);
      cached = next;
    });
    queue = operation.catch(() => {});
    return operation;
  }

  async function flush() {
    if (!identity || sending || conflict || !cached?.pending || signedOut) return;
    sending = true;
    connectionError = '';
    render();
    const candidate = cached;
    let committed = false;
    try {
      const response = await request('PUT', { account: identity.account, code: candidate.code, revision: candidate.revision });
      if (response.status === 401) {
        signedOut = true;
        connectionError = 'Phiên đăng nhập đã hết hạn. Đăng nhập lại để đồng bộ tiến trình.';
        return;
      }
      if (response.status === 409) {
        const remoteResponse = await request();
        if (!remoteResponse.ok) throw new Error('Cannot read account journal');
        const remote = await remoteResponse.json();
        if (remote.account !== identity.account) throw new Error('Account changed');
        if (remote.code !== candidate.code) {
          conflict = remote;
          return;
        }
        await cache(current => ({ code: current.code, revision: remote.revision, pending: current.code !== candidate.code }));
      } else {
        if (!response.ok) throw new Error('Cannot save account journal');
        const { revision } = await response.json();
        await cache(current => ({ code: current.code, revision, pending: current.code !== candidate.code }));
      }
      committed = true;
    } catch {
      connectionError = 'Đã lưu trên máy này. Hãy thử đồng bộ lại khi có kết nối.';
    } finally {
      sending = false;
      render();
      if (committed && cached.pending) void flush();
    }
  }

  async function save(code) {
    await cache(current => ({ code, revision: current.revision, pending: true }));
    render();
    void flush();
  }

  async function start(guest, loadIntoGame) {
    if (['localhost', '127.0.0.1', ''].includes(location.hostname)) {
      message(status, 'Bản cục bộ · Tự lưu trên trình duyệt này.');
      return { active: false };
    }
    guestCode = guest;
    switchSave = loadIntoGame;
    try {
      const response = await request();
      if (response.status === 401 || response.status === 404) {
        render();
        return { active: false };
      }
      if (!response.ok) throw new Error('Account endpoint unavailable');
      const remote = await response.json();
      const local = await window.journalStorage.read('film:account:' + remote.account);
      identity = remote;
      if (local?.pending && local.code !== remote.code) {
        cached = local;
        if (local.revision !== remote.revision) conflict = remote;
        else void flush();
      } else {
        cached = { code: remote.code, revision: remote.revision, pending: false };
      }
      render();
      return { active: true, code: cached.code, slot: 'film:account:' + identity.account };
    } catch {
      connectionError = 'Không kết nối được tài khoản. Bạn có thể chơi khách hoặc thử tải lại trang.';
      render();
      return { active: false };
    }
  }

  copy.onclick = async () => {
    if (!canCopyGuest() || changeInProgress ||
        !window.confirm(t('Chép tiến trình chơi khách trên trình duyệt này vào tài khoản?'))) return;
    await switchSave(guestCode, save);
  };
  retry.onclick = flush;
  useCloud.onclick = async () => {
    if (!conflict || changeInProgress ||
        !window.confirm(t('Mở bản trên tài khoản và thay bản đang chơi trên máy này?'))) return;
    changeInProgress = true;
    render();
    try {
      const remote = conflict;
      if (await switchSave(remote.code, code => cache(() => ({ code, revision: remote.revision, pending: false })))) {
        conflict = null;
        connectionError = '';
      }
    } catch {
      connectionError = 'Chưa mở được bản lưu. Hãy thử lại.';
    } finally {
      changeInProgress = false;
      render();
    }
  };
  keepLocal.onclick = async () => {
    if (!conflict || changeInProgress ||
        !window.confirm(t('Dùng bản đang chơi trên máy này để thay bản trên tài khoản?'))) return;
    changeInProgress = true;
    render();
    try {
      await cache(current => ({ ...current, revision: conflict.revision, pending: true }));
      conflict = null;
      void flush();
    } catch {
      connectionError = 'Chưa lưu được tiến trình. Hãy thử lại.';
    } finally {
      changeInProgress = false;
      render();
    }
  };
  window.addEventListener('online', flush);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && connectionError) void flush();
  });

  return { start, save };
})();
