'use client'

import { useHomeStreams } from '@/features/streams/hooks'
import { StreamsSection } from './index'

export function StreamsSectionAutoFetch() {
  const { data: streams = [] } = useHomeStreams()
  return <StreamsSection streams={streams} />
}
