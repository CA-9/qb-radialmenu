export async function fetchNui(eventName, data) {
  const resource = window.GetParentResourceName ? window.GetParentResourceName() : null
  if (!resource) return {}
  try {
    const resp = await fetch(`https://${resource}/${eventName}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    return await resp.json()
  } catch {
    return {}
  }
}
