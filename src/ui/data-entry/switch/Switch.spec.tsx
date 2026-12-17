import '@testing-library/jest-dom'

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { Switch } from './Switch'

const mockUseNSUI = jest.fn()
const mockSwitchStyles = jest.fn()

jest.mock('@/provider/useNSUI', () => ({
  useNSUI: () => mockUseNSUI()
}))

jest.mock('./Switch.styles', () => ({
  switchStyles: (...args: unknown[]) => mockSwitchStyles(...args),
  switchTrackStyles: () => 'switch-track',
  switchThumbStyles: () => 'switch-thumb'
}))

const getParts = () => {
  const root = screen.getByRole('switch').closest('label') as HTMLElement
  const track = root.lastElementChild as HTMLElement
  const thumb = track.firstElementChild as HTMLElement

  return { root, track, thumb }
}

describe('<Switch />', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockSwitchStyles.mockReturnValue('switch-base')
    mockUseNSUI.mockReturnValue({ application: { transitionColor: true } })
  })

  it('renders a switch with the base classes on the root, track and thumb', () => {
    render(<Switch aria-label="Notifications" />)

    const { root, track, thumb } = getParts()

    expect(screen.getByRole('switch', { name: 'Notifications' })).toBeInTheDocument()
    expect(root).toHaveClass('switch-base')
    expect(track).toHaveClass('switch-track')
    expect(thumb).toHaveClass('switch-thumb')
  })

  it('merges classNames and applies styles on each part', () => {
    render(
      <Switch
        aria-label="Notifications"
        classNames={{ root: 'c-root', track: 'c-track', thumb: 'c-thumb' }}
        styles={{
          root: { marginTop: '1px' },
          track: { marginTop: '2px' },
          thumb: { marginTop: '3px' }
        }}
      />
    )

    const { root, track, thumb } = getParts()

    expect(root).toHaveClass('switch-base', 'c-root')
    expect(track).toHaveClass('switch-track', 'c-track')
    expect(thumb).toHaveClass('switch-thumb', 'c-thumb')

    expect(root).toHaveStyle({ marginTop: '1px' })
    expect(track).toHaveStyle({ marginTop: '2px' })
    expect(thumb).toHaveStyle({ marginTop: '3px' })
  })

  it('resolves transitionColor from the provider and lets the prop override it', () => {
    const { rerender } = render(<Switch aria-label="Notifications" />)

    expect(mockSwitchStyles).toHaveBeenLastCalledWith({ transitionColor: true })

    rerender(<Switch aria-label="Notifications" transitionColor={false} />)

    expect(mockSwitchStyles).toHaveBeenLastCalledWith({ transitionColor: false })
  })

  it('does not crash when the provider has no configuration', () => {
    mockUseNSUI.mockReturnValue({ application: undefined })

    expect(() => render(<Switch aria-label="Notifications" />)).not.toThrow()
    expect(mockSwitchStyles).toHaveBeenCalledWith({ transitionColor: undefined })
  })

  it('forwards props to AriaSwitch (toggling and disabled)', async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()

    const { rerender } = render(<Switch aria-label="Notifications" onChange={onChange} />)

    await user.click(screen.getByRole('switch'))

    expect(onChange).toHaveBeenCalledWith(true)
    expect(screen.getByRole('switch')).toBeChecked()

    rerender(<Switch aria-label="Notifications" onChange={onChange} isDisabled />)

    expect(screen.getByRole('switch')).toBeDisabled()
  })
})
