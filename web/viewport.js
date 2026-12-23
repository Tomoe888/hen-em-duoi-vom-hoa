// The 400 × 225 stage is the source of truth for photos and scene framing.
// Frame it in square logical pixels. The extra foreground fits under the dialogue.
(() => {
  function frame(width,height,available,wedding,min=192) {
    const ratio = width / Math.max(1,available);
    // Keep the flower crown and both guest rows in view above the dialogue.
    const minWidth = wedding ? 400 : min;
    const w = Math.round(Math.max(minWidth, Math.min(400,ratio*211),ratio*(wedding ? 197 : 155)));
    const h = Math.round(height*w/width);
    const visible = Math.round(available*w/width);
    const x = Math.round((w-400)/2);
    const y = visible >= 225 ? Math.round((visible-225)*.52) : Math.min(0,visible-(wedding ? 195 : 207));
    return {w,h,x,y};
  }

  function create(canvas,source,dock,layout) {
    const screen = canvas.getContext('2d');
    const surround = document.createElement('canvas');
    const scenery = surround.getContext('2d');
    let box, key, last, pending = true;
    const observer = new ResizeObserver(() => {
      pending = true;
      if (last) paint(...last);
    });
    observer.observe(canvas);
    observer.observe(dock);

    function paint(place,flowers) {
      if (pending || last?.[0] !== place || last?.[1] !== flowers) {
        pending = false;
        last = [place,flowers];
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) { pending = true; return; }
        const wedding = place === 'wedding' || place === 'party';
        const available = Math.max(rect.height*.42,dock.getBoundingClientRect().top-rect.top);
        box = frame(rect.width,rect.height,available,wedding,place === 'porch' ? 346 : 282);
        box.scale = rect.width / box.w;
        const {w,h,x,y} = box;
        const next = [place,flowers,w,h,x,y].join('/');
        if (key !== next) {
          key = next;
          canvas.width = surround.width = w;
          canvas.height = surround.height = h;
          scenery.imageSmoothingEnabled = screen.imageSmoothingEnabled = false;
          window.extendScene(scenery,source,place,x,y,flowers);
        }
      }
      screen.drawImage(surround,0,0);
      screen.drawImage(source,box.x,box.y);
      layout?.(box);
    }
    return {paint};
  }
  window.gameViewport = {frame,create};
})();
