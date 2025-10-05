import * as React from 'react'
import { render, screen } from '@testing-library/react'
import { HandOption } from '../../context/contextTypes'
import { checkWinner } from '../checkWinner'
import { scoreReducer } from '../../reducers/scoreReducer'
import { initialState } from '../../context/optionsContext'

jest.mock('../../context/optionsContext', () => {
  return {
    initialState: {
      playerHand: 2,
      computerHand: 5,
      runTimer: false,
      score: {
        player: 3,
        computer: 3,
      },
      results: {
        winner: 'Player',
        message: 'abc',
      },
    },
  }
})

type TestingComponentProps = {
  playerHand: HandOption
  computerHand: HandOption
}

const TestingComponent: React.FC<TestingComponentProps> = ({
  computerHand,
  playerHand,
}) => {
  const [state, dispatch] = React.useReducer(scoreReducer, initialState)

  React.useEffect(() => {
    checkWinner(dispatch, playerHand, computerHand)
  }, [])

  return (
    <>
      <p>playerscore: {state.score.player}</p>
      <p>computerscore: {state.score.computer}</p>
      <p>winner: {state.results.winner}</p>
      <p>message: {state.results.message}</p>
    </>
  )
}

describe('checkWinner', () => {
  it('should update the reducer with the Player wins - Paper beats rock', () => {
    render(
      <TestingComponent
        playerHand={HandOption.paper}
        computerHand={HandOption.rock}
      />,
    )
    expect(
      screen.getByText(/message: Player wins! Paper beats rock!/i),
    ).toBeInTheDocument()
  })

  it('should update the reducer with the Player wins - Scissors beats paper', () => {
    render(
      <TestingComponent
        playerHand={HandOption.scissors}
        computerHand={HandOption.paper}
      />,
    )
    expect(
      screen.getByText(/message: Player wins! Scissors beats paper/i),
    ).toBeInTheDocument()
  })
  it('should update the reducer with the Computer wins - Paper beats rock', () => {
    render(
      <TestingComponent
        playerHand={HandOption.rock}
        computerHand={HandOption.paper}
      />,
    )
    expect(
      screen.getByText(/message: Computer wins! Paper beats rock/i),
    ).toBeInTheDocument()
  })
  it('should update the reducer with the Player wins - Scissors beats paper', () => {
    render(
      <TestingComponent
        playerHand={HandOption.rock}
        computerHand={HandOption.scissors}
      />,
    )
    expect(
      screen.getByText(/message: Player wins! Rock beats scissors/i),
    ).toBeInTheDocument()
    expect(screen.getByText(/playerscore: 4/i)).toBeInTheDocument()
    expect(screen.getByText(/computerscore: 3/i)).toBeInTheDocument()
  })
  it('should update the reducer with the We have a draw', () => {
    render(
      <TestingComponent
        playerHand={HandOption.rock}
        computerHand={HandOption.rock}
      />,
    )
    expect(screen.getByText(/message: We have a draw/i)).toBeInTheDocument()
  })
  it('should update the reducer with Computer wins! Scissors beats paper!', () => {
    render(
      <TestingComponent
        playerHand={HandOption.paper}
        computerHand={HandOption.scissors}
      />,
    )
    expect(
      screen.getByText(/message: Computer wins! Scissors beats paper/i),
    ).toBeInTheDocument()
  })
  it('should update the reducer with We have a draw', () => {
    render(
      <TestingComponent
        playerHand={HandOption.paper}
        computerHand={HandOption.paper}
      />,
    )
    expect(screen.getByText(/message: We have a draw/i)).toBeInTheDocument()
  })

  it('should update the reducer with Computer wins! Rock beats scissors', () => {
    render(
      <TestingComponent
        playerHand={HandOption.scissors}
        computerHand={HandOption.rock}
      />,
    )
    expect(
      screen.getByText(/message: Computer wins! Rock beats scissors!/i),
    ).toBeInTheDocument()
  })
  it('should update the reducer with We have a draw', () => {
    render(
      <TestingComponent
        playerHand={HandOption.scissors}
        computerHand={HandOption.scissors}
      />,
    )
    expect(screen.getByText(/message: We have a draw/i)).toBeInTheDocument()
    expect(screen.getByText(/winner: No one/i)).toBeInTheDocument()
    expect(screen.getByText(/playerscore: 3/i)).toBeInTheDocument()
    expect(screen.getByText(/computerscore: 3/i)).toBeInTheDocument()
  })
})
