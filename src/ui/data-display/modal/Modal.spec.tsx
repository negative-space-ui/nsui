import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { Dialog } from 'react-aria-components'

import { Modal, type ModalProps } from './Modal'

const mockUseNSUI = jest.fn()
const mockModalStyles = jest.fn()
const mockModalOverlayStyles = jest.fn()

jest.mock('@/provider/useNSUI', () => ({
  useNSUI: () => mockUseNSUI()
}))

jest.mock('./Modal.styles', () => ({
  modalStyles: (...args: unknown[]) => mockModalStyles(...args),
  modalOverlayStyles: (...args: unknown[]) => mockModalOverlayStyles(...args)
}))

const renderModal = (props: Partial<ModalProps> = {}, ref?: React.Ref<HTMLDivElement>) =>
  render(
    <Modal isOpen ref={ref} {...props}>
      <Dialog aria-label="Settings">Content</Dialog>
    </Modal>
  )

const getModal = () => screen.getByRole('dialog').parentElement as HTMLElement
const getOverlay = () => getModal().parentElement as HTMLElement

describe('<Modal />', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockModalStyles.mockImplementation(({ animations }) =>
      animations ? `animation-${animations}` : 'modal-base'
    )
    mockModalOverlayStyles.mockReturnValue('overlay-base')
    mockUseNSUI.mockReturnValue({
      application: { radius: 'md', transitionColor: true },
      components: { modal: { defaultAnimations: ['scale'] } }
    })
  })

  it('renders the children with the base classes on the modal and the overlay', () => {
    renderModal()

    expect(screen.getByText('Content')).toBeInTheDocument()
    expect(getModal()).toHaveClass('modal-base', 'animation-scale')
    expect(getOverlay()).toHaveClass('overlay-base')
  })

  it('renders nothing when closed', () => {
    renderModal({ isOpen: false })

    expect(screen.queryByText('Content')).not.toBeInTheDocument()
  })

  it('merges classNames and applies styles on each slot', () => {
    renderModal({
      classNames: { root: 'my-root', overlay: 'my-overlay' },
      styles: { root: { marginTop: '1px' }, overlay: { marginTop: '2px' } }
    })

    expect(getModal()).toHaveClass('modal-base', 'my-root')
    expect(getModal()).toHaveStyle({ marginTop: '1px' })
    expect(getOverlay()).toHaveClass('overlay-base', 'my-overlay')
    expect(getOverlay()).toHaveStyle({ marginTop: '2px' })
  })

  it('shows the overlay by default and lets showOverlay turn it off', () => {
    const { unmount } = renderModal()

    expect(mockModalOverlayStyles).toHaveBeenLastCalledWith({ showOverlay: true })

    unmount()
    renderModal({ showOverlay: false })

    expect(mockModalOverlayStyles).toHaveBeenLastCalledWith({ showOverlay: false })
  })

  it('resolves radius, transitionColor and animations from the provider', () => {
    renderModal()

    expect(mockModalStyles).toHaveBeenLastCalledWith({
      radius: 'md',
      transitionColor: true
    })
    expect(mockModalStyles).toHaveBeenCalledWith({ animations: 'scale' })
    expect(mockModalStyles).not.toHaveBeenCalledWith({ animations: 'fade' })
  })

  it('lets props replace the provider animations', () => {
    renderModal({ radius: 'full', transitionColor: false, animations: ['fade'] })

    expect(mockModalStyles).toHaveBeenLastCalledWith({
      radius: 'full',
      transitionColor: false
    })
    expect(getModal()).toHaveClass('animation-fade')
    expect(getModal()).not.toHaveClass('animation-scale')
  })

  it('allows disabling all provider animations with an empty array', () => {
    renderModal({ animations: [] })

    expect(getModal()).toHaveClass('modal-base')
    expect(getModal()).not.toHaveClass('animation-scale')
    expect(getModal()).not.toHaveClass('animation-fade')
    expect(mockModalStyles).not.toHaveBeenCalledWith({ animations: 'scale' })
  })

  it('does not crash when the provider has no configuration', () => {
    mockUseNSUI.mockReturnValue({ application: undefined, components: undefined })

    expect(() => renderModal()).not.toThrow()
    expect(mockModalStyles).toHaveBeenLastCalledWith({
      radius: undefined,
      transitionColor: undefined
    })
    expect(mockModalStyles).not.toHaveBeenCalledWith(
      expect.objectContaining({ animations: expect.anything() })
    )
  })

  it('forwards the ref to the modal element and the remaining props to the overlay', () => {
    const ref = createRef<HTMLDivElement>()

    renderModal({ 'data-testid': 'overlay' } as Partial<ModalProps>, ref)

    expect(ref.current).toBe(getModal())
    expect(screen.getByTestId('overlay')).toBe(getOverlay())
  })
})
