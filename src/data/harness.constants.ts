import type { DetailEntry } from '@/components/ui/DetailList'
import type { Box, SceneSize } from '@/lib/scene'

export const HARNESS_LEAD =
  'A ticket goes in and a verified pull request comes out. Then the harness studies how it went, and the next build starts smarter. Claude agents do the building, and Grok bots run the experiments.'

export const HARNESS_POINTS: DetailEntry[] = [
  {
    term: 'Review, then verify',
    detail:
      'One agent reviews with fresh eyes and has to defend what it finds. Then the work is run, to prove it does what it should.',
  },
  {
    term: 'Learn, then pass it on',
    detail:
      'Every build ends with what it taught us. That lesson goes straight into the next plan.',
  },
  {
    term: 'The graph at the centre',
    detail:
      'Lessons join a knowledge graph: what we know, how sure we are, and how it all connects.',
  },
  {
    term: 'Experiments, run end to end',
    detail:
      'Grok bots take each one from research and ideas through design, build and A/B test to a report, learn from the result, and go again.',
  },
  {
    term: 'Guard rails that hold',
    detail: 'Agents can’t commit to main or delete work that isn’t theirs.',
  },
]

export const RING_SIZE: SceneSize = { width: 680, height: 620 }

export const GEARS: { label: string; box: Box; isLight?: boolean }[] = [
  { label: 'Plan', box: [101, 1, 379, 273] },
  { label: 'Build', box: [292, -8, 588, 282] },
  { label: 'Review', box: [412, 179, 670, 432] },
  { label: 'Verify', box: [299, 336, 586, 623], isLight: true },
  { label: 'Ship', box: [95, 338, 380, 621] },
  { label: 'Learn', box: [-18, 153, 294, 458], isLight: true },
]
