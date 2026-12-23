export function createPlayer({
  total,
  onChange,
  intervalMs = 900,
  pauseBefore = () => false,
  setTimer = (fn, ms) => setTimeout(fn, ms),
  clearTimer = (id) => clearTimeout(id),
}) {
  let cursor = 0;
  let timer = null;
  let speed = 1;

  const emit = () => onChange({ cursor, total, playing: timer !== null, speed });
  const stop = () => {
    if (timer !== null) {
      clearTimer(timer);
      timer = null;
    }
  };
  const schedule = () => {
    timer = setTimer(tick, intervalMs / speed);
  };

  function tick() {
    timer = null;
    if (cursor >= total || pauseBefore(cursor)) return emit();
    cursor += 1;
    if (cursor < total) schedule();
    emit();
  }

  const clamp = (i) => Math.max(0, Math.min(total, i));

  return {
    get cursor() {
      return cursor;
    },
    play() {
      if (timer !== null) return;
      if (cursor >= total) cursor = 0;
      cursor += 1;
      if (cursor < total) schedule();
      emit();
    },
    pause() {
      stop();
      emit();
    },
    next() {
      stop();
      cursor = clamp(cursor + 1);
      emit();
    },
    prev() {
      stop();
      cursor = clamp(cursor - 1);
      emit();
    },
    seek(i) {
      stop();
      cursor = clamp(i);
      emit();
    },
    reset() {
      this.seek(0);
    },
    setSpeed(x) {
      speed = x;
      if (timer !== null) {
        stop();
        schedule();
      }
      emit();
    },
  };
}
