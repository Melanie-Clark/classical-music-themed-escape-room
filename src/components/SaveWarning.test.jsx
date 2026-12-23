import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import SaveWarning from './SaveWarning'

describe('SaveWarning', () => {
  it('renders nothing when saving works', () => {
    expect(renderToStaticMarkup(<SaveWarning canSave />)).toBe('')
  })

  it('announces when progress cannot be saved', () => {
    const markup = renderToStaticMarkup(<SaveWarning canSave={false} />)

    expect(markup).toContain('role="status"')
    expect(markup).toContain(
      'Your progress can&#x27;t be saved in this browser, so it will be lost when you close this tab.',
    )
  })
})
