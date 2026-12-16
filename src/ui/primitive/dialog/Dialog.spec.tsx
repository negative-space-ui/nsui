import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'

import { Dialog } from './Dialog'

const mockUseNSUI = jest.fn()
const mockDialogStyles = jest.fn()

jest.mock('@/provider/useNSUI', () => ({
  useNSUI: () => mockUseNSUI()
}))

jest.mock('./Dialog.styles', () => ({
  dialogStyles: (...args: unknown[]) => mockDialogStyles(...args)
}))

describe('<Dialog />', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockDialogStyles.mockReturnValue('dialog-base')
    mockUseNSUI.mockReturnValue({ application: { transitionColor: true } })
  })

  it('renders a dialog with the children and the base classes', () => {
    render(<Dialog aria-label="Settings">Content</Dialog>)

    const dialog = screen.getByRole('dialog', { name: 'Settings' })

    expect(dialog).toHaveTextContent('Content')
    expect(dialog).toHaveClass('dialog-base')
  })

  it('merges a custom className', () => {
    render(
      <Dialog aria-label="Settings" className="my-class">
        Content
      </Dialog>
    )

    expect(screen.getByRole('dialog')).toHaveClass('dialog-base', 'my-class')
  })

  it('resolves transitionColor from the provider and lets the prop override it', () => {
    const { rerender } = render(<Dialog aria-label="Settings">Content</Dialog>)

    expect(mockDialogStyles).toHaveBeenLastCalledWith({ transitionColor: true })

    rerender(
      <Dialog aria-label="Settings" transitionColor={false}>
        Content
      </Dialog>
    )

    expect(mockDialogStyles).toHaveBeenLastCalledWith({ transitionColor: false })
  })

  it('does not crash when the provider has no configuration', () => {
    mockUseNSUI.mockReturnValue({ application: undefined })

    expect(() => render(<Dialog aria-label="Settings">Content</Dialog>)).not.toThrow()
    expect(mockDialogStyles).toHaveBeenCalledWith({ transitionColor: undefined })
  })

  it('forwards the ref to the dialog element', () => {
    const ref = createRef<HTMLDivElement>()

    render(
      <Dialog aria-label="Settings" ref={ref}>
        Content
      </Dialog>
    )

    expect(ref.current).toBe(screen.getByRole('dialog'))
  })
})
