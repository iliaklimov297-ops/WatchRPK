export function buildObstacles(lv, levelLen) {
  const list = []
  let id = 1
  let x = 480
  let seed = (lv + 1) * 193
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280
    return seed / 233280
  }
  const addSpike = (px, py) => {
    list.push({ id: id++, t: 's', x: px, sx: px, y: py - 14, w: 26, h: 14, cls: 'spike-base' })
    list.push({ id: id++, t: 'd', x: px + 7, sx: px + 7, y: py - 28, w: 12, h: 14, cls: 'spike-tip' })
  }
  while (x < levelLen - 320) {
    const r = rnd()
    if (r < 0.25) {
      addSpike(x, 322)
      x += 250
    } else if (r < 0.45 && lv >= 1) {
      addSpike(x, 322)
      addSpike(x + 28, 322)
      x += 290
    } else if (r < 0.70) {
      list.push({ id: id++, t: 'b', x: x, sx: x, y: 286, w: 84, h: 36, cls: 'block' })
      list.push({ id: id++, t: 'b', x: x + 115, sx: x + 115, y: 250, w: 84, h: 36, cls: 'block' })
      if (lv >= 2) addSpike(x + 150, 250)
      x += 320
    } else if (r < 0.85) {
      list.push({ id: id++, t: 'p', x: x, sx: x, y: 312, w: 34, h: 10, cls: 'pad' })
      list.push({ id: id++, t: 'b', x: x + 70, sx: x + 70, y: 240, w: 84, h: 36, cls: 'block' })
      addSpike(x + 75, 322)
      addSpike(x + 105, 322)
      x += 290
    } else {
      addSpike(x, 322)
      list.push({ id: id++, t: 'o', x: x + 36, sx: x + 36, y: 235, w: 26, h: 26, cls: 'orb', u: false })
      addSpike(x + 72, 322)
      x += 310
    }
  }
  return list
}
