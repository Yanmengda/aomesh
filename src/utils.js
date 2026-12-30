// 共享格式化工具
export function fmt(num, decimals = 2) {
  if (num === null || num === undefined || isNaN(num)) return '—'
  return Number(num).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  })
}

export function currency(num, symbol = '$') {
  if (num === null || num === undefined || isNaN(num)) return '—'
  return symbol + Number(num).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })
}

export function parseNum(v) {
  const n = parseFloat(v)
  return isNaN(n) ? 0 : n
}
