import { describe, expect, it, vi } from 'vitest'

vi.mock('../lib/supabase', () => ({ callEdgeFunction: vi.fn() }))

import { sendSummary } from './SystemPushTab'

describe('sendSummary', () => {
  it('explains failures caused by phones without notifications', () => {
    const text = sendSummary({ success: true, campaignId: 'c1', sent: 3, failed: 12, notSubscribed: 10 })
    expect(text).toContain('成功 3 人')
    expect(text).toContain('未送達 12 人')
    expect(text).toContain('其中 10 人的手機沒有開啟通知')
  })

  it('stays short when every failure has another cause', () => {
    const text = sendSummary({ success: true, campaignId: 'c1', sent: 5, failed: 1 })
    expect(text).toBe('發送完成：成功 5 人，未送達 1 人，活動 ID: c1')
  })
})
