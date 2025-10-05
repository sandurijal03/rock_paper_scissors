import * as React from 'react'
import { screen, render, act, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import OptionsProvider from '../../../context/optionsContext'
import ScoreAndResults from '..'
import ChooseAndPlay from '../../ChooseAndPlay'

jest.mock('../../../utils/randomNumber', () => ({
  generateComputerHand: () => 0,
}))

describe('ScoreAndResults', () => {
  beforeEach(() => {
    jest.useFakeTimers()
    // Suppress act warnings for setInterval updates
    jest.spyOn(console, 'error').mockImplementation((message) => {
      if (message?.includes?.('not wrapped in act')) return
      console.warn(message)
    })
  })

  afterEach(() => {
    jest.runOnlyPendingTimers()
    jest.useRealTimers()
    jest.restoreAllMocks()
  })

  it('should display 2 seconds on the screen after we wait 1 second', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })

    render(
      <OptionsProvider>
        <ScoreAndResults />
        <ChooseAndPlay />
      </OptionsProvider>,
    )

    const hand = screen.getByText(/paper/i)
    expect(hand).toBeInTheDocument()

    await user.click(hand)
    await user.click(screen.getByText('Play'))

    // Wait for timer to appear
    await waitFor(() => {
      expect(screen.getByTestId('timer')).toBeInTheDocument()
    })

    // Initially should show 3
    expect(screen.getByTestId('timer')).toHaveTextContent('3')

    // Advance 1 second and wait for state update
    await act(async () => {
      jest.advanceTimersByTime(1000)
    })

    // Should now show 2
    expect(screen.getByTestId('timer')).toHaveTextContent('2')
  })
  it('should display 1 seconds on the screen after we wait 1 second', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })

    render(
      <OptionsProvider>
        <ScoreAndResults />
        <ChooseAndPlay />
      </OptionsProvider>,
    )

    const hand = screen.getByText(/paper/i)
    expect(hand).toBeInTheDocument()

    await user.click(hand)
    await user.click(screen.getByText('Play'))

    // Wait for timer to appear
    await waitFor(() => {
      expect(screen.getByTestId('timer')).toBeInTheDocument()
    })

    // Initially should show 3
    expect(screen.getByTestId('timer')).toHaveTextContent('3')

    // Advance 2 seconds and wait for state update
    await act(async () => {
      jest.advanceTimersByTime(2000)
    })

    // Should now show 1
    expect(screen.getByTestId('timer')).toHaveTextContent('1')
  })

  it('should display the Player winner message on the page', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })

    render(
      <OptionsProvider>
        <ScoreAndResults />
        <ChooseAndPlay />
      </OptionsProvider>,
    )

    const hand = screen.getByText(/paper/i)
    expect(hand).toBeInTheDocument()

    await user.click(hand)
    await user.click(screen.getByText('Play'))

    // // Wait for timer to appear
    await waitFor(() => {
      expect(screen.getByTestId('timer')).toBeInTheDocument()
    })

    // Initially should show 3
    expect(screen.getByTestId('timer')).toHaveTextContent('3')

    // Advance 2 seconds and wait for state update
    await act(async () => {
      jest.advanceTimersByTime(3000)
    })

    // Should now show 1
    expect(screen.getByText('Player wins!')).toBeInTheDocument()
    expect(
      screen.getByText('Player wins! Paper beats rock!'),
    ).toBeInTheDocument()
    expect(screen.getByText(/Player: 1/i)).toBeInTheDocument()
    expect(screen.getByTestId(/computerScore/i)).toBeInTheDocument()

    expect(screen.getAllByTestId(/rock/i)[0]).toBeVisible()
    expect(screen.getAllByTestId(/paper/i)[0]).toBeVisible()

    expect(screen.getAllByTestId(/rock/i)).toHaveLength(2)
  })

  it('should display the Computer winner message on the page', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })

    render(
      <OptionsProvider>
        <ScoreAndResults />
        <ChooseAndPlay />
      </OptionsProvider>,
    )

    const hand = screen.getByText(/scissors/i)
    expect(hand).toBeInTheDocument()

    await user.click(hand)
    await user.click(screen.getByText('Play'))

    // // Wait for timer to appear
    await waitFor(() => {
      expect(screen.getByTestId('timer')).toBeInTheDocument()
    })

    // Initially should show 3
    expect(screen.getByTestId('timer')).toHaveTextContent('3')

    // Advance 2 seconds and wait for state update
    await act(async () => {
      jest.advanceTimersByTime(3000)
    })

    // Should now show 1
    expect(screen.getByText('Computer wins!')).toBeInTheDocument()
    expect(
      screen.getByText('Computer wins! Rock beats scissors!'),
    ).toBeInTheDocument()
    expect(screen.getByText(/Player: 0/i)).toBeInTheDocument()
    expect(screen.getByTestId(/computerScore/i)).toHaveTextContent('Computer:1')

    expect(screen.getAllByTestId(/rock/i)[0]).toBeVisible()
    expect(screen.getAllByTestId(/scissors/i)[0]).toBeVisible()

    expect(screen.getAllByTestId(/rock/i)).toHaveLength(2)
  })

  it('should display the Draw message on the page', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })

    render(
      <OptionsProvider>
        <ScoreAndResults />
        <ChooseAndPlay />
      </OptionsProvider>,
    )

    const hand = screen.getAllByText(/rock/i)
    expect(hand[0]).toBeInTheDocument()

    await user.click(hand[0])
    await user.click(screen.getByText('Play'))

    // // Wait for timer to appear
    await waitFor(() => {
      expect(screen.getByTestId('timer')).toBeInTheDocument()
    })

    // Initially should show 3
    expect(screen.getByTestId('timer')).toHaveTextContent('3')

    // Advance 2 seconds and wait for state update
    await act(async () => {
      jest.advanceTimersByTime(3000)
    })

    // Should now show 1
    expect(screen.getByText('We have a draw')).toBeInTheDocument()
    expect(screen.getByText('No one wins!')).toBeInTheDocument()
    expect(screen.getByText(/Player: 0/i)).toBeInTheDocument()
    expect(screen.getByTestId(/computerScore/i)).toHaveTextContent('Computer:0')

    expect(screen.getAllByTestId(/rock/i)[0]).toBeVisible()
    expect(screen.getAllByTestId(/rock/i)[0]).toBeVisible()

    expect(screen.getAllByTestId(/rock/i)).toHaveLength(3)
  })

  it('should display the player and computer hand shake when playing', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })

    render(
      <OptionsProvider>
        <ScoreAndResults />
        <ChooseAndPlay />
      </OptionsProvider>,
    )

    const playerHandShake = screen.queryByTestId('playerShake')
    const computerHandShake = screen.queryByTestId('computerShake')

    expect(playerHandShake).not.toBeInTheDocument()
    expect(computerHandShake).not.toBeInTheDocument()

    const hand = screen.getAllByText(/rock/i)

    await user.click(hand[0])
    await user.click(screen.getByText('Play'))

    // // Wait for timer to appear
    await waitFor(() => {
      expect(screen.getByTestId('timer')).toBeInTheDocument()
    })

    // Initially should show 3
    expect(screen.getByTestId('timer')).toHaveTextContent('3')

    // Advance 2 seconds and wait for state update
    await act(async () => {
      jest.advanceTimersByTime(2000)
    })

    expect(screen.queryByTestId('playerShake')).toBeInTheDocument()
    expect(screen.queryByTestId('computerShake')).toBeInTheDocument()
  })

  it('should display the winner animation for computer', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })

    render(
      <OptionsProvider>
        <ScoreAndResults />
        <ChooseAndPlay />
      </OptionsProvider>,
    )

    const hand = screen.getAllByText(/scissors/i)

    await user.click(hand[0])
    await user.click(screen.getByText('Play'))

    // // Wait for timer to appear
    await waitFor(() => {
      expect(screen.getByTestId('timer')).toBeInTheDocument()
    })

    // Initially should show 3
    expect(screen.getByTestId('timer')).toHaveTextContent('3')

    // Advance 2 seconds and wait for state update
    await act(async () => {
      jest.advanceTimersByTime(3000)
    })

    // expect(screen.queryByTestId('Player')).toBeInTheDocument()
    expect(screen.queryByTestId('Computer')).toBeInTheDocument()
  })

  it('should display the winner animation for player', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })

    render(
      <OptionsProvider>
        <ScoreAndResults />
        <ChooseAndPlay />
      </OptionsProvider>,
    )

    const hand = screen.getAllByText(/paper/i)

    await user.click(hand[0])
    await user.click(screen.getByText('Play'))

    // // Wait for timer to appear
    await waitFor(() => {
      expect(screen.getByTestId('timer')).toBeInTheDocument()
    })

    // Initially should show 3
    expect(screen.getByTestId('timer')).toHaveTextContent('3')

    // Advance 2 seconds and wait for state update
    await act(async () => {
      jest.advanceTimersByTime(3000)
    })

    expect(screen.queryByTestId('Player')).toBeInTheDocument()
  })

  it('should reset the previous message results', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime })

    render(
      <OptionsProvider>
        <ScoreAndResults />
        <ChooseAndPlay />
      </OptionsProvider>,
    )

    const hand = screen.getAllByText(/scissors/i)

    await user.click(hand[0])
    await user.click(screen.getByText('Play'))

    // // Wait for timer to appear
    await waitFor(() => {
      expect(screen.getByTestId('timer')).toBeInTheDocument()
    })

    // Initially should show 3
    expect(screen.getByTestId('timer')).toHaveTextContent('3')

    // Advance 2 seconds and wait for state update
    await act(async () => {
      jest.advanceTimersByTime(3000)
    })

    expect(screen.queryByTestId('Computer')).toBeInTheDocument()
    expect(screen.getAllByText(/Computer wins!/i)[0]).toBeInTheDocument()
    expect(screen.getAllByTestId(/rock/i)[0]).toBeVisible()
    expect(screen.getAllByTestId(/rock/i)).toHaveLength(2)

    await user.click(screen.getByText(/paper/i))
    expect(screen.queryByTestId('Computer')).not.toBeInTheDocument()
    expect(screen.queryByText(/Computer wins!/i)).toBeNull()
    expect(screen.getAllByTestId(/rock/i)).toHaveLength(1)
  })
})
