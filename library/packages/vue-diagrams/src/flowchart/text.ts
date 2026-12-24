import { textWidth } from '../layout'

// Bind closing punctuation to its preceding character before choosing line breaks.
const tokens =
  /([A-Za-z0-9_]+(?:[./-][A-Za-z0-9_]+)*|.)([)）\]】〕〉》」』｝”’，。、；：！？!?,.;:]*)/gsu

export function wrapLabel(value: string, maxWidth: number, size: number): string[] {
  return value.split(/\r\n?|\n/).flatMap((paragraph) => {
    const lines: string[] = []
    let line = ''
    const append = (part: string) => {
      if (line && textWidth(line + part, size) > maxWidth) {
        lines.push(line)
        line = ''
      }
      line += part
    }
    for (const match of paragraph.matchAll(tokens)) {
      const token = match[0]
      if (textWidth(token, size) <= maxWidth) {
        append(token)
        continue
      }
      // An oversized identifier may break, but keep its last character with punctuation.
      const chars = Array.from(match[1]!)
      const suffix = chars.pop()! + match[2]!
      for (const char of chars) append(char)
      if (textWidth(suffix, size) <= maxWidth) append(suffix)
      else for (const char of suffix) append(char)
    }
    lines.push(line)
    return lines
  })
}
