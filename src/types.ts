export type TopicId =
  | 'arrays'
  | 'linked-lists'
  | 'stacks-queues'
  | 'trees'
  | 'graphs'
  | 'dynamic-programming'
  | 'recursion-backtracking'
  | 'binary-search'
  | 'greedy'
  | 'mastery'

export type TopicSection = {
  title: string
  body: string
}

export type CodeSample = {
  label: string
  description: string
  language: 'java' | 'python'
  code: string
}

export type Topic = {
  id: TopicId
  title: string
  subtitle: string
  summary: string
  complexity: {
    time: string
    space: string
  }
  whenToUse: string[]
  mistakes: string[]
  sections: TopicSection[]
  codeSamples: CodeSample[]
}
