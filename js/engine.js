export function stateAt(steps, rawCursor) {
  const cursor = Math.max(0, Math.min(steps.length, rawCursor));
  const done = steps.slice(0, cursor);
  const current = cursor > 0 ? steps[cursor - 1] : null;

  const chat = done.filter((s) => s.chat).map((s) => ({ stepN: s.n, ...s.chat }));

  let sessionOwner = null;
  for (const s of done) if (s.affinity) sessionOwner = s.affinity;

  return {
    cursor,
    total: steps.length,
    done,
    current,
    chat,
    sessionOwner,
    activeParticipants: new Set(current ? [current.from, current.to] : []),
    awaitingReply: chat.length > 0 && chat[chat.length - 1].role === 'user',
    finished: cursor >= steps.length,
  };
}
