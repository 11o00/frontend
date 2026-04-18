/** 管理后台列表：搜索与时间筛选共用工具 */

export const ADMIN_SEARCH_DEBOUNCE_MS = 300

export function normalizeSearchKeyword(keyword) {
  return String(keyword || '').toLowerCase().trim()
}

export function splitSearchTerms(keyword) {
  return normalizeSearchKeyword(keyword)
    .split(/\s+/)
    .filter(Boolean)
}

/** 手机号：去空格后子串匹配（不区分大小写仅对数字无意义，保留接口一致） */
export function matchPhoneDigits(phone, keyword) {
  const p = String(phone || '').replace(/\s/g, '')
  const k = String(keyword || '').replace(/\s/g, '')
  if (!k) return true
  return p.includes(k)
}

/** 昵称类字段：模糊、不区分大小写 */
export function matchNickname(nickname, keywordNorm) {
  if (!keywordNorm) return true
  return String(nickname || '').toLowerCase().includes(keywordNorm)
}

/** 任意文本字段：子串、不区分大小写 */
export function matchText(str, keywordNorm) {
  if (!keywordNorm) return true
  return String(str || '').toLowerCase().includes(keywordNorm)
}

function matchSingleField(field, term) {
  const normalizedField = normalizeSearchKeyword(field)
  if (!normalizedField) return false

  const compactField = normalizedField.replace(/\s/g, '')
  const compactTerm = String(term || '').replace(/\s/g, '')

  if (/^\d+$/.test(compactTerm)) {
    return compactField.includes(compactTerm)
  }

  return normalizedField.includes(term) || compactField.includes(compactTerm)
}

export function matchSearchFields(fields, keyword) {
  const terms = splitSearchTerms(keyword)
  if (!terms.length) return true

  const sourceFields = Array.isArray(fields) ? fields : []

  return terms.every(term =>
    sourceFields.some(field => matchSingleField(field, term))
  )
}

export function scoreSearchFields(fields, keyword) {
  const terms = splitSearchTerms(keyword)
  if (!terms.length) return 0

  const sourceFields = Array.isArray(fields) ? fields : []

  if (!matchSearchFields(sourceFields, terms.join(' '))) {
    return -1
  }

  return terms.reduce((totalScore, term) => {
    let bestTermScore = 0

    sourceFields.forEach((field, index) => {
      const normalizedField = normalizeSearchKeyword(field)
      if (!normalizedField) return

      const compactField = normalizedField.replace(/\s/g, '')
      const compactTerm = String(term || '').replace(/\s/g, '')
      const priorityWeight = Math.max(1, sourceFields.length - index)
      let baseScore = 0

      if (/^\d+$/.test(compactTerm)) {
        if (compactField === compactTerm) {
          baseScore = 120
        } else if (compactField.startsWith(compactTerm)) {
          baseScore = 95
        } else if (compactField.includes(compactTerm)) {
          baseScore = 70
        }
      } else if (normalizedField === term) {
        baseScore = 120
      } else if (normalizedField.startsWith(term)) {
        baseScore = 95
      } else if (normalizedField.includes(term)) {
        baseScore = 70
      } else if (compactField.includes(compactTerm)) {
        baseScore = 55
      }

      bestTermScore = Math.max(bestTermScore, baseScore * priorityWeight)
    })

    return totalScore + bestTermScore
  }, 0)
}

/** 注册/创建时间字符串 `yyyy-MM-dd HH:mm` 是否在时间范围内 */
export function withinTimeRange(dateStr, timeFilterKey) {
  if (!timeFilterKey) return true
  const registerDate = new Date(String(dateStr || '').replace(' ', 'T'))
  if (Number.isNaN(registerDate.getTime())) return true
  const now = new Date()
  const from = new Date(now)
  switch (timeFilterKey) {
    case '7d':
      from.setDate(now.getDate() - 7)
      break
    case '30d':
      from.setDate(now.getDate() - 30)
      break
    case '90d':
      from.setDate(now.getDate() - 90)
      break
    case '365d':
      from.setFullYear(now.getFullYear() - 1)
      break
    default:
      return true
  }
  return registerDate >= from
}
