(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  // Keep every lazy load on this tab's release, including offline fallback pages.
  const gameRoot = new URL('.', document.currentScript.src);
  const portraitRoot = new URL('art/portraits/', gameRoot);
  const { t, message, bind } = window.gameLanguage;
  const story = window.romance;
  const music = window.dateMusic;
  const pictureSource = document.createElement('canvas');
  pictureSource.width = 400;
  pictureSource.height = 225;
  const ctx = pictureSource.getContext('2d');
  const viewport = window.gameViewport.create($('world'),pictureSource,$('dock'),layoutSpots);
  const panel = $('panel');
  const trial = ['127.0.0.1', 'localhost'].includes(location.hostname) &&
    new URLSearchParams(location.search).get('thu') === '1';
  const slot = trial ? 'film:preview' : 'film:current';
  const weddingPart = story.scenes.findIndex(s => s.place === 'wedding');
  const firstLine = part => story.lines.findIndex(l => l.part === part);
  let actor, liveActor;
  let positionKey, lastPosition;
  let state = story.start();
  let ready = false, busy = false, account = false, readOnly = false;
  let replay = null, guest = null, scene, line;
  const atWedding = () => line.part >= weddingPart;
  const viewing = () => replay ?? state.at;
  const controls = ['album','options','wishes','resume','again','restart','import','encore'];
  const status = (text, error = false) => {
    message($('saved'), text, trial ? 'Bản thử · ' : '');
    $('warning').hidden = !error;
    message($('warning'), error ? text : '');
  };

  // Eden's location and the hand clasp follow the scene, the line and this
  // shared offset. Keep movement local, independent of story/cloud revisions.
  function restorePosition() {
    const part = story.lines[state.at].part;
    let position;
    if (!readOnly && part < weddingPart) {
      try {
        lastPosition = localStorage.getItem(positionKey);
        const saved = JSON.parse(lastPosition);
        if (saved?.code === story.encode(state)) position = saved;
      } catch { /* Missing or damaged coordinates must not block the story. */ }
    }
    liveActor = window.pixelScene.createMotion(story.scenes[part].place, position);
  }

  function savePosition(committed = false) {
    if (readOnly || !liveActor) return;
    const { x, y } = liveActor;
    try {
      // The last movement wins across tabs reading the same line and branch.
      // A stale tab must not move the characters in a different story state.
      const code = story.encode(state);
      if (!committed) {
        const current = localStorage.getItem(positionKey);
        if (current !== lastPosition && JSON.parse(current)?.code !== code) return;
      }
      const data = JSON.stringify({ code, x, y });
      localStorage.setItem(positionKey, data);
      lastPosition = data;
    } catch {
      status('Không lưu được vị trí đứng trên trình duyệt này.', true);
    }
  }

  function button(label, click) {
    const b = document.createElement('button');
    b.textContent = t(label);
    b.onclick = click;
    return b;
  }

  const markers = [$('left-item'), $('talk'), $('right-item')];
  let aside = null, spots = [], frame;
  function layoutSpots(box) {
    frame = box;
    if ($('explore').hidden) return;
    // Keep a full touch target even when Eden walks up to the piano.
    const project = x => (box.x + x) * box.scale;
    const edge = box.w * box.scale - 23;
    const left = Math.max(23, project(spots[0].x));
    const right = Math.min(edge, project(spots[2].x));
    const center = Math.max(left + 46, Math.min(right - 46, project(spots[1].x)));
    const positions = [left,center,right];
    spots.forEach(({y}, i) => {
      const b = markers[i];
      const dy = i === 1 ? 32 * box.scale + Math.max(16,13 * box.scale) : Math.max(22,22 * box.scale);
      const xPos = Math.round(positions[i]) + 'px';
      const yPos = Math.max(24,Math.round((box.y + y) * box.scale - dy)) + 'px';
      if (b.style.left !== xPos) b.style.left = xPos;
      if (b.style.top !== yPos) b.style.top = yPos;
    });
  }
  function explore(i) {
    if (!ready || busy || panel.open || guest || aside || !spots[i]) return;
    const item = spots[i];
    aside = {item, current:item.start};
    music.chime(['notes','light','water'].includes(item.effect) ? item.effect : 'choice');
    showLine();
  }
  function leaveMoment() {
    aside = null;
    showLine(true);
  }
  function nextMoment(answer) {
    const {item,current} = aside;
    if (current.choices && !current.choices[answer]) return;
    if (!aside.rest) aside.rest = item.reply(answer);
    if (!aside.rest.length) return leaveMoment();
    aside.current = aside.rest.shift();
    showLine();
  }
  markers.forEach((b,i)=>{ b.onclick=()=>explore(i); });
  $('leave-moment').onclick = leaveMoment;
  $('dialogue').onclick = e => {
    if (!ready || e.target.closest('button') || !$('choices').hidden || (line.end && !aside && !guest)) return;
    void advance();
  };
  $('world').onclick = e => {
    if (!frame || busy || !ready || aside || panel.open) return;
    const r=$('world').getBoundingClientRect();
    const x=(e.clientX-r.left)*frame.w/r.width-frame.x;
    const y=(e.clientY-r.top)*frame.h/r.height-frame.y;
    if (atWedding() && !line.choices) {
      const friend=window.weddingGuests.find(p=>Math.abs(x-p.x)<18 && Math.abs(y-p.y)<22);
      if (friend) return listen(friend.name);
    }
    if (guest) return;
    const i=spots.findIndex((s,k)=>Math.abs(s.x-x)<(k===1?24:18) && Math.abs(s.y-y)<(k===1?32:16));
    if (i>=0) return explore(i);
    if (atWedding()) {
      if (Math.abs(x-200)<48 && Math.abs(y-126)<48) explore(1);
    } else {
      const {left,foot}=window.pixelScene.anchors(scene.place,actor.x,actor.y,line.close);
      if (Math.abs(x-left)<24 && y<foot && y>foot-62) explore(1);
    }
  };

  function draw() {
    const time = 0;
    if (atWedding()) {
      window.paintWedding(ctx, time, {
        party: line.party, flowers: state.answers[0], guest, kiss: line.kiss, ring: line.ring, still: true,
      });
    } else {
      const pose = { x: actor.x, y: actor.y };
      window.pixelScene.paint(ctx, time, scene.place, { ...pose, close: line.close, heart: line.heart });
    }
    if (aside) window.dateMoments.paint(ctx,time,aside.item,line.part);
    else if (!guest) spots = window.dateMoments.targets(line.part,actor,line,scene.place);
    viewport.paint(line.party ? 'party' : scene.place,state.answers[0]);
  }
  // Ảnh gốc từng Anh Kiệt. Các số lần lượt là tâm x, tâm y, cạnh khung,
  // chiều rộng ảnh và chiều cao ảnh. Hai ảnh đầu vào nhỏ có tỉ lệ khác.
  const portraits = {
    Kevin: [114, 164, 124, 316, 632], Elysia: [361, 591, 493],
    Aponia: [420, 665, 438], Eden: [360, 618, 399],
    'Vill-V': [424, 676, 618], Kalpas: [382, 574, 422],
    Su: [70, 76, 67, 152, 304], Sakura: [356, 589, 655],
    Kosma: [345, 585, 502], Mobius: [448, 604, 566],
    Griseo: [433, 627, 489], Hua: [378, 637, 519],
    Pardofelis: [327, 621, 431],
  };
  function fitFace(el, name) {
    const [x, y, w, width = 1000, height = 2167] = portraits[name];
    const picture = new URL(name.toLowerCase() + '.png', portraitRoot);
    el.style.backgroundImage = 'url("' + picture.href + '")';
    el.style.backgroundSize = (100 * width / w) + '% auto';
    el.style.backgroundPosition = (100 * (x - w / 2) / (width - w)) + '% ' +
      (100 * (y - w / 2) / (height - w)) + '%';
  }
  function portrait(name) {
    const face = $('portrait');
    if (name && (atWedding() || story.wishes[name]) && Object.hasOwn(portraits, name)) {
      window.drawWeddingPortrait(face, name, state.answers[0]);
      return;
    }
    if (face.width !== 32) face.width = face.height = 32;
    window.pixelScene.drawPortrait(name);
  }

  function showLine(returning = false) {
    const prev = scene;
    line = story.current({ at: viewing(), answers: state.answers });
    scene = story.scenes[line.part];
    if (replay === null) {
      actor = liveActor;
    } else if (!aside && !returning && (actor === liveActor || prev !== scene || line.close)) {
      // Reading a chapter has its own movement, even within the current scene.
      actor = window.pixelScene.createMotion();
    }
    if (prev !== scene) {
      music.scene(atWedding() ? 'wedding' : scene.place === 'stream' ? 'longing' : 'date');
      $('progress').replaceChildren(...story.scenes.map((s, i) => {
        const mark = document.createElement('i');
        mark.className = i < line.part ? 'read' : i === line.part ? 'now' : '';
        return mark;
      }));
    }
    if (prev !== scene || returning) {
      $('progress').title = t('Chương ') + (line.part + 1) + ' / ' + story.scenes.length + ' · ' + t(scene.title);
      $('progress').setAttribute('aria-label', $('progress').title);
      $('place').textContent = t(scene.location);
      $('moment').textContent = t(scene.time);
      $('world').setAttribute('aria-label', atWedding() ? t('Hai cô dâu và mười một Anh Kiệt dưới vòm hoa bên hồ') :
        (scene.place === 'stream' ? t('Elysia gọi điện cho Eden') : t('Elysia và Eden')) + ' · ' + t(scene.location));
    }
    if (!aside && !returning && !guest) {
      if (line.photo) music.chime('photo');
      if (line.ring) music.chime('ring');
    }
    $('explore').hidden = Boolean(guest || aside);
    if (!$('explore').hidden) {
      window.dateMoments.chapters[line.part].forEach((item,i) => markers[i].setAttribute('aria-label',t(item.label)));
    }
    $('leave-moment').hidden = !aside;
    $('dialogue').dataset.side = aside ? 'yes' : 'no';
    $('speaker').dataset.moment = t(aside?.item.label || '');
    draw();
    const shown = aside?.current || line;
    const name = guest || shown.by || shown.speaker;
    $('dialogue').dataset.wedding = atWedding() ? 'yes' : 'no';
    $('explore').dataset.wedding = atWedding() ? 'yes' : 'no';
    let heading = line.opening ? t('Chương ') + (line.part + 1) + ' · ' + t(scene.title) : t(scene.title);
    if (line.end && !name) {
      const portrait = $('portrait');
      portrait.width = portrait.height = 112;
      portrait.getContext('2d').drawImage(pictureSource,144,62,112,112,0,0,112,112);
    } else if (line.photo && !name) {
      window.filmAlbum.draw($('portrait'), line.part, state.answers);
      heading = t('Tấm ảnh thứ ') + (line.part + 1) + ' · ' + t(scene.title);
    } else portrait(name);
    $('speaker').textContent = name || (line.end ? t('Hết · Elysia & Eden') : heading);
    $('words').textContent = t(guest ? story.wishes[guest] : shown.text);
    $('dialogue').dataset.voice = name || '';
    const choosing = Boolean(shown.choices && !guest && (aside || replay === null));
    const ending = !aside && line.end && !guest;
    $('dialogue').dataset.advance = choosing || ending ? 'no' : 'yes';
    $('choices').hidden = !choosing;
    $('choices').replaceChildren();
    if (choosing) {
      shown.choices.forEach((label, i) => {
        const b = button(label, () => advance(i));
        const n = document.createElement('b');
        n.textContent = i + 1;
        b.prepend(n);
        $('choices').append(b);
      });
    } else if (!guest && !aside && line.choices) {
      const before = story.lines.slice(0, replay).filter(l => l.choices).length;
      $('words').textContent += '\n♡ ' + t(line.choices[state.answers[before]]);
    }
    $('resume').hidden = replay === null;
    $('wishes').hidden = Boolean(aside) || !atWedding() || Boolean(choosing);
    $('end').hidden = !ending;
  }

  // Chỉ chuyển sang câu tiếp theo khi giao dịch lưu đã hoàn tất.
  async function commit(next, persist, advancing = false) {
    if (busy || !ready) return false;
    busy = true;
    try {
      if (readOnly) throw new Error('unavailable');
      const code = story.encode(next);
      if (persist) await persist(code);
      else if (account) await window.accountJournal.save(code);
      else await window.journalStorage.write(code, slot);
      status('Đã lưu trên máy');
    } catch (err) {
      if (err.message === 'stale-journal') {
        status('Tiến trình đã đổi ở thẻ khác. Hãy tải lại trang.', true);
        return false;
      }
      if (persist || account) {
        status('Lưu thất bại. Hãy thử lại.', true);
        return false;
      }
      readOnly = true;
      status('Chưa lưu được · Hãy sao chép mã tiến trình', true);
    } finally {
      busy = false;
    }
    const target = story.lines[next.at];
    if (!advancing || target.part !== line.part || (target.close && !line.close)) {
      liveActor = window.pixelScene.createMotion();
    }
    state = next;
    savePosition(true);
    aside = replay = guest = null;
    if (panel.open) panel.close();
    showLine();
    return true;
  }

  async function advance(choice) {
    if (!ready || busy || panel.open) return;
    if (aside) return nextMoment(choice);
    if (guest) {
      guest = null;
      showLine();
      return;
    }
    if (replay !== null) {
      replay = replay + 1 >= state.at ? null : replay + 1;
      showLine();
      return;
    }
    const next = story.next(state, choice);
    if (next === state) return;
    if (await commit(next, null, true) && choice !== undefined) music.chime('choice');
  }

  function readFrom(part) {
    const index = firstLine(part);
    if (index > state.at) return;
    aside = guest = null;
    replay = index === state.at ? null : index;
    panel.close();
    showLine();
  }
  function listen(name) {
    aside = null;
    guest = name;
    panel.close();
    showLine();
  }
  function openView(id, title) {
    if (!ready || busy) return;
    $('album').setAttribute('aria-expanded',String(id !== 'prefs'));
    $('options').setAttribute('aria-expanded',String(id === 'prefs'));
    message($('panel-title'), title);
    for (const name of ['prefs', 'friends', 'memories','cast','pattern']) $(name).hidden = name !== id;
    if (!panel.open) panel.showModal();
    panel.scrollTop = 0;
  }
  $('album').onclick = () => {
    const photos = story.lines.slice(0, state.at + 1).filter(l => l.photo);
    $('film-count').textContent = photos.length + ' / ' + story.scenes.length + t(' ảnh');
    $('chapters').replaceChildren(...story.scenes.map((part, i) => {
      const unlocked = firstLine(i) <= state.at;
      const row = button(t('Chương ') + (i + 1) + ' · ' + (unlocked ? t(part.title) : t('Chưa mở')), () => readFrom(i));
      const shot = document.createElement('canvas');
      shot.setAttribute('aria-hidden', 'true');
      window.filmAlbum.draw(shot, photos.some(p => p.part === i) ? i : -1, state.answers);
      row.prepend(shot);
      row.disabled = !unlocked;
      const detail = document.createElement('b');
      detail.textContent = !unlocked ? '◇' : story.lines[state.at].part === i && !story.lines[state.at].end ? t('Đang đọc') : t('Đọc lại');
      row.append(detail);
      return row;
    }));
    openView('memories', 'Nhật ký');
  };
  const cast = Object.keys(portraits);
  const numbers = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII'];
  let actorIndex = 1;
  function seeActor(index) {
    actorIndex = (index + cast.length) % cast.length;
    const name = cast[actorIndex];
    $('actor-name').textContent = numbers[actorIndex] + ' · ' + name;
    fitFace($('original'), name);
    window.pixelPatterns.drawActor($('sprite').getContext('2d'),name);
    for (const [i, item] of [...$('cast-tabs').children].entries()) {
      item.setAttribute('aria-pressed', String(i === actorIndex));
    }
  }
  $('cast-link').onclick = () => {
    $('cast-tabs').replaceChildren(...cast.map((name,i) => button(name, () => seeActor(i))));
    openView('cast', '13 Anh Kiệt');
    seeActor(actorIndex);
    $('next-actor').focus({preventScroll:true});
  };
  $('next-actor').onclick = () => seeActor(actorIndex + 1);
  $('previous-actor').onclick = () => seeActor(actorIndex - 1);
  $('back-to-album').onclick = () => {
    openView('memories', 'Nhật ký');
    $('cast-link').focus({preventScroll:true});
  };
  function viewPattern(index) {
    actorIndex = (index + cast.length) % cast.length;
    const name = cast[actorIndex];
    const canvas = $('chart');
    const {cols,rows,palette} = window.pixelPatterns.paint(canvas.getContext('2d'),name);
    $('pattern-name').textContent = name + ' · ' + cols + ' × ' + rows + ' · ' + palette.length + t(' màu');
    canvas.setAttribute('aria-label',t('Lưới pixel ') + $('pattern-name').textContent);
    $('paper').scrollTo(0,0);
  }
  $('open-pattern').onclick = () => {
    openView('pattern','Lưới pixel');
    $('paper').classList.remove('zoomed');
    $('zoom').setAttribute('aria-pressed','false');
    $('zoom').textContent = t('Phóng to');
    viewPattern(actorIndex);
    $('zoom').focus({preventScroll:true});
  };
  $('prev-pattern').onclick = () => viewPattern(actorIndex-1);
  $('next-pattern').onclick = () => viewPattern(actorIndex+1);
  $('back-to-cast').onclick = () => {
    $('cast-link').click();
    $('open-pattern').focus({preventScroll:true});
  };
  $('zoom').onclick = $('chart').onclick = event => {
    const paper = $('paper');
    const box = $('chart').getBoundingClientRect();
    const pointer = event.target === $('chart');
    const x = pointer ? (event.clientX-box.left)/box.width : .5;
    const y = pointer ? (event.clientY-box.top)/box.height : .35;
    const enlarged = paper.classList.toggle('zoomed');
    $('zoom').setAttribute('aria-pressed',String(enlarged));
    $('zoom').textContent = enlarged ? t('Thu nhỏ') : t('Phóng to');
    paper.scrollTo(enlarged ? x*paper.scrollWidth-paper.clientWidth/2 : 0,
      enlarged ? y*paper.scrollHeight-paper.clientHeight/2 : 0);
  };
  function savePattern(grid) {
    const name = cast[actorIndex];
    const image = grid ? $('chart') : document.createElement('canvas');
    if (!grid) window.pixelPatterns.paint(image.getContext('2d'),name,false);
    const link = document.createElement('a');
    link.download = name + (grid ? '-luoi.png' : '-pixel.png');
    link.href = image.toDataURL('image/png');
    link.click();
  }
  $('save-pattern').onclick = () => savePattern(true);
  $('save-pixel').onclick = () => savePattern(false);
  panel.addEventListener('keydown', e => {
    if (!['ArrowRight','ArrowLeft'].includes(e.key)) return;
    const next = actorIndex + (e.key === 'ArrowRight' ? 1 : -1);
    if (!$('cast').hidden) seeActor(next);
    else if (!$('pattern').hidden && e.target !== $('paper')) viewPattern(next);
    else return;
    e.preventDefault();
  });
  $('wishes').onclick = () => {
    $('names').replaceChildren(...cast.filter(name => Object.hasOwn(story.wishes,name)).map(name => {
      const card = button(name, () => listen(name));
      const icon = document.createElement('canvas');
      icon.className = 'face';
      icon.setAttribute('aria-hidden', 'true');
      window.drawWeddingPortrait(icon, name, state.answers[0]);
      card.prepend(icon);
      return card;
    }));
    openView('friends', 'Lời chúc của các Anh Kiệt');
  };
  $('resume').onclick = () => {
    aside = guest = replay = null;
    panel.close();
    showLine();
  };
  $('options').onclick = () => {
    $('code').value = story.encode(state);
    message($('notice'), 'Mã chuyển máy giữ câu thoại và lựa chọn. Vị trí đứng chỉ lưu trên trình duyệt này.');
    openView('prefs', 'Cài đặt');
  };
  $('dismiss').onclick = () => panel.close();
  panel.addEventListener('click', e => {
    if (e.target !== panel) return;
    const r = panel.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX >= r.right || e.clientY < r.top || e.clientY >= r.bottom) panel.close();
  });
  panel.addEventListener('close', () => {
    $('album').setAttribute('aria-expanded','false');
    $('options').setAttribute('aria-expanded','false');
  });
  $('copy-code').onclick = async () => {
    const code = story.encode(state);
    $('code').value = code;
    try {
      await navigator.clipboard.writeText(code);
      message($('notice'), 'Đã sao chép mã tiến trình.');
    } catch {
      $('code').select();
      message($('notice'), 'Nhấn Ctrl + C để sao chép mã đã chọn.');
    }
  };
  $('import').onclick = () => {
    const next = story.decode($('code').value.trim());
    if (!next) {
      message($('notice'), 'Hãy dùng mã HEVH2 của truyện 10 chương. Bản lưu cũ được giữ riêng.');
      return;
    }
    const target = story.scenes[story.lines[next.at].part].title;
    if (!state.at || confirm(t('Thay tiến trình hiện tại bằng bản lưu ở chương “') + t(target) + '”?')) void commit(next);
  };
  $('restart').onclick = $('again').onclick = () => {
    if (!state.at || confirm(t('Chơi lại từ chương 1 và thay tiến trình hiện tại? Bạn có thể sao chép mã tiến trình trong Cài đặt trước khi chơi lại.'))) {
      void commit(story.start());
    }
  };
  $('encore').onclick = () => readFrom(weddingPart);
  function weddingPhoto(animated = false) {
    const picture = document.createElement('canvas');
    picture.width = 1280;
    picture.height = 836;
    const g = picture.getContext('2d');
    g.imageSmoothingEnabled = false;
    g.fillStyle = '#fff1d8';
    g.fillRect(0, 0, picture.width, picture.height);
    g.fillStyle = '#8c4757';
    g.fillRect(35, 35, 1210, 685);
    // Capture the player's bouquet once, independent of the static scene on screen.
    const shot = document.createElement('canvas');
    shot.width = 400;
    shot.height = 225;
    const scene = shot.getContext('2d', { willReadFrequently: animated });
    const options = { party: true, flowers: state.answers[0], still: !animated, loop: animated };
    const paint = time => window.paintWedding(scene, time, options);
    paint(0);
    g.drawImage(shot, 40, 40, 1200, 675);
    g.textAlign = 'center';
    g.font = 'italic 600 44px Lora, serif';
    g.fillText(t('Elysia & Eden  ·  Hẹn Em Dưới Vòm Hoa'), 640, 788);
    return { picture, scene, paint };
  }
  function downloadPhoto(url, format) {
    const link = document.createElement('a');
    link.download = 'Elysia-va-Eden.' + format;
    link.href = url;
    link.click();
    music.chime('photo');
  }
  $('photo').onclick = () => {
    downloadPhoto(weddingPhoto().picture.toDataURL('image/png'), 'png');
  };
  const gifButton = $('wedding-gif');
  gifButton.onclick = async () => {
    if (gifButton.disabled) return;
    gifButton.disabled = true;
    const progress = percent => { gifButton.textContent = t('Đang tạo GIF') + ' ' + percent + '%'; };
    progress(0);
    try {
      const photo = weddingPhoto(true);
      const { encodeWedding } = await import(new URL('wedding-gif.js', gameRoot).href);
      const url = URL.createObjectURL(await encodeWedding(photo, progress));
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      downloadPhoto(url, 'gif');
      message(gifButton, 'Lưu ảnh cưới GIF');
    } catch (error) {
      console.error('Wedding GIF', error);
      message(gifButton, 'Thử lưu lại GIF');
    } finally {
      gifButton.disabled = false;
    }
  };
  let pianoOn = false;
  function renderSound(on) {
    $('sound').setAttribute('aria-pressed', String(on));
    $('sound').title = on ? t('Tắt nhạc piano') : t('Bật nhạc piano');
    $('sound-label').textContent = $('sound').title;
  }
  $('sound').onclick = () => {
    pianoOn = music.toggle();
    renderSound(pianoOn);
  };
  $('fullscreen').hidden = !document.fullscreenEnabled;
  function renderFullscreen() {
    $('fullscreen').textContent = document.fullscreenElement ? t('Thoát toàn màn hình') : t('Toàn màn hình');
  }
  document.addEventListener('fullscreenchange', renderFullscreen);
  bind(() => {
    renderSound(pianoOn);
    renderFullscreen();
    if (ready) showLine(true);
  });
  $('fullscreen').onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
      panel.close();
    } catch { message($('notice'), 'Trình duyệt chưa cho phép toàn màn hình. Bạn có thể dùng F11.'); }
  };
  const directions = {w:'w',a:'a',s:'s',d:'d',arrowup:'w',arrowleft:'a',arrowdown:'s',arrowright:'d'};
  // One press, one position. No gait, easing or follow-up frames.
  function step(dir) {
    if (!window.pixelScene.step(actor, scene.place, dir)) return;
    if (actor === liveActor) savePosition();
    draw();
  }
  window.addEventListener('keydown', e => {
    if (e.altKey || e.metaKey || e.ctrlKey || !ready || e.isComposing) return;
    const key = e.key.toLowerCase();
    if (panel.open) {
      if (key === 'j' && $('prefs').hidden && !e.repeat) {
        e.preventDefault();
        panel.close();
      }
      return;
    }
    const dir = directions[key];
    if (key === 'j' || key === 'escape') {
      e.preventDefault();
      if (e.repeat) return;
      if (key === 'j') $('album').click();
      else if (aside) leaveMoment();
      else if (guest || replay !== null) {
        if (guest) guest = null;
        else replay = null;
        showLine();
      } else $('options').click();
    } else if (['q','e','r'].includes(key)) {
      e.preventDefault();
      if (!e.repeat) explore(['q','e','r'].indexOf(key));
    } else if (dir) {
      e.preventDefault();
      if (aside) return;
      if (e.repeat) return;
      if (!atWedding() && !busy) step(dir);
      else if (atWedding() && !busy && $('choices').hidden) {
        const guests = window.weddingGuests;
        const i = guests.findIndex(person => person.name === guest);
        const forward = dir === 'd' || dir === 's';
        const next = i < 0 ? (forward ? 0 : guests.length-1) : (i+guests.length+(forward ? 1 : -1)) % guests.length;
        listen(guests[next].name);
      }
    } else if (key === 'f' || key === 'enter' || key === ' ') {
      if (key !== 'f' && e.target.closest('button:focus-visible')) return;
      e.preventDefault();
      if (!e.repeat && key === 'f' && markers.includes(e.target)) e.target.click();
      else if (!e.repeat && !aside && line.end && !guest) $('wishes').click();
      else if (!e.repeat) void advance();
    } else if (!e.repeat && (key === '1' || key === '2') && !$('choices').hidden) {
      void advance(Number(key) - 1);
    }
  });

  async function start() {
    controls.forEach(id => { $(id).disabled = true; });
    try {
      const local = await window.journalStorage.read(slot);
      if (local != null) {
        if (!story.decode(local)) throw new Error('invalid-save');
        state = story.decode(local);
      }
      const result = await window.accountJournal.start(state.at ? story.encode(state) : null, async (code, persist) => {
        const next = code === null ? story.start() : story.decode(code);
        return Boolean(next) && commit(next, persist);
      });
      account = result.active;
      positionKey = 'hen-em-duoi-vom-hoa:position:' + (result.slot || slot);
      if (account) {
        state = result.code == null ? story.start() : story.decode(result.code);
        if (!state) { state = story.start(); throw new Error('invalid-save'); }
      }
      status(state.at ? 'Đã lưu trên máy' : 'Tự động lưu');
    } catch {
      readOnly = true;
      status('Không đọc được bản lưu · Hãy giữ mã tiến trình', true);
    }
    if (trial) message($('account-status'), 'Bản thử trong VS Code lưu riêng với tiến trình chính.');
    controls.forEach(id => { $(id).disabled = false; });
    restorePosition();
    ready = true;
    showLine();
  }
  void start();
})();
