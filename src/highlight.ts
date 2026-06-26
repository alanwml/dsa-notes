type TokenType = 'comment' | 'string' | 'keyword' | 'number' | 'plain'

type Token = {
  type: TokenType
  value: string
}

const JAVA_KEYWORDS = new Set([
  'public',
  'private',
  'protected',
  'class',
  'static',
  'void',
  'int',
  'long',
  'double',
  'float',
  'boolean',
  'char',
  'String',
  'new',
  'return',
  'if',
  'else',
  'for',
  'while',
  'break',
  'continue',
  'true',
  'false',
  'null',
  'final',
  'import',
  'package',
  'this',
  'try',
  'catch',
  'throw',
  'throws',
  'extends',
  'implements',
  'interface',
  'switch',
  'case',
  'default',
  'ArrayList',
  'List',
  'Stack',
  'Queue',
  'Deque',
  'LinkedList',
  'HashMap',
  'HashSet',
  'Collections',
  'Math',
  'Arrays',
])

const PYTHON_KEYWORDS = new Set([
  'def',
  'class',
  'return',
  'if',
  'elif',
  'else',
  'for',
  'while',
  'break',
  'continue',
  'True',
  'False',
  'None',
  'and',
  'or',
  'not',
  'in',
  'from',
  'import',
  'pass',
  'yield',
  'try',
  'except',
  'raise',
  'with',
  'as',
  'lambda',
  'self',
  'range',
  'len',
  'list',
  'dict',
  'set',
  'deque',
  'sorted',
  'enumerate',
])

const escapeHtml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')

const tokenizeLine = (line: string, language: 'java' | 'python'): Token[] => {
  const tokens: Token[] = []
  const keywordSet = language === 'java' ? JAVA_KEYWORDS : PYTHON_KEYWORDS
  let index = 0

  while (index < line.length) {
    const char = line[index]
    const nextTwo = line.slice(index, index + 2)

    if (
      (language === 'java' && nextTwo === '//') ||
      (language === 'python' && char === '#')
    ) {
      tokens.push({ type: 'comment', value: line.slice(index) })
      break
    }

    if (char === '"' || char === "'") {
      const quote = char
      let end = index + 1
      while (end < line.length) {
        if (line[end] === '\\') {
          end += 2
          continue
        }
        if (line[end] === quote) {
          end += 1
          break
        }
        end += 1
      }
      tokens.push({ type: 'string', value: line.slice(index, end) })
      index = end
      continue
    }

    if (/\d/.test(char)) {
      let end = index + 1
      while (end < line.length && /[\d._]/.test(line[end] ?? '')) {
        end += 1
      }
      tokens.push({ type: 'number', value: line.slice(index, end) })
      index = end
      continue
    }

    if (/[A-Za-z_]/.test(char)) {
      let end = index + 1
      while (end < line.length && /[A-Za-z0-9_]/.test(line[end] ?? '')) {
        end += 1
      }
      const word = line.slice(index, end)
      tokens.push({ type: keywordSet.has(word) ? 'keyword' : 'plain', value: word })
      index = end
      continue
    }

    tokens.push({ type: 'plain', value: char })
    index += 1
  }

  return tokens
}

export const highlightCode = (code: string, language: 'java' | 'python') =>
  code
    .split('\n')
    .map((line) =>
      tokenizeLine(line, language)
        .map((token) => `<span class="token token-${token.type}">${escapeHtml(token.value)}</span>`)
        .join(''),
    )
    .join('\n')
