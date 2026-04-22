export const TmuxWindowRename = async ({ $, client }) => {
  let windowId = null

  if (process.env.TMUX) {
    try {
      const r = await $`tmux display-message -p '#{window_id}'`.quiet()
      windowId = r.text().trim()
    } catch {}
  }

  const rename = async (sessionId) => {
    if (!windowId) return
    try {
      const res = await client.session.get({ path: { id: sessionId } })
      const title = res?.data?.title
      if (title) {
        await $`tmux rename-window -t ${windowId} -- ${title}`.quiet()
      }
    } catch {}
  }

  return {
    event: async ({ event }) => {
      const sid = event.properties?.sessionID || event.properties?.id
      if (!sid) return
      if (
        event.type === "session.created" ||
        event.type === "session.updated" ||
        event.type === "session.status" ||
        event.type === "session.idle"
      ) {
        await rename(sid)
      }
    },
  }
}
