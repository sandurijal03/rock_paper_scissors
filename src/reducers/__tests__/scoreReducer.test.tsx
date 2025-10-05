import * as React from 'react'
import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import { scoreReducer } from '../scoreReducer'
import { initialState } from '../../context/optionsContext'
import { ActionTypes, OptionActionKind } from '../../context/contextTypes'

jest.mock('../../context/optionsContext', () => {
  return {
    initialState: {
      playerHand: 2,
      computerHand: 0,
      runTimer: false,
      score: {
        player: 0,
        computer: 0,
      },
      results: {
        winner: '',
        message: '',
      },
    },
  }
})

type TestingComponentProps = {
  myaction: ActionTypes
}

const TestingComponent: React.FC<TestingComponentProps> = ({ myaction }) => {
  const [state, dispatch] = React.useReducer(scoreReducer, initialState)

  React.useEffect(() => {
    dispatch(myaction)
  }, [])

  return (
    <>
      <p>playerhand: {state.playerHand}</p>
      <p>computerhand: {state.computerHand}</p>
      <p>winner: {state.results.winner}</p>
      <p>{state.results.message}</p>
    </>
  )
}

describe('scoreReducer', () => {
  it('should update the scoreReducer with the correct playerhand', () => {
    render(
      <TestingComponent
        myaction={{ type: OptionActionKind.UPDATE_PLAYER_CHOICE, payload: 0 }}
      />,
    )

    const text = screen.getByText(/playerhand: 0/i)

    expect(text).toBeInTheDocument()
  })

  it('should update the scoreReducer with the correct computerhand', () => {
    render(
      <TestingComponent
        myaction={{ type: OptionActionKind.UPDATE_COMPUTER_CHOICE, payload: 1 }}
      />,
    )

    const text = screen.getByText(/computerHand: 1/i)

    expect(text).toBeInTheDocument()
  })

  it('should update the scoreReducer with the Player wins', () => {
    render(
      <TestingComponent
        myaction={{
          type: OptionActionKind.PLAYER_WINS,
          payload: 'Rock beats scissors',
        }}
      />,
    )

    expect(screen.getByText(/winner: Player/i)).toBeInTheDocument()
    expect(screen.getByText(/Rock beats scissors/i)).toBeInTheDocument()
  })

  it('should update the scoreReducer with the Computer wins', () => {
    render(
      <TestingComponent
        myaction={{
          type: OptionActionKind.COMPUTER_WINS,
          payload: 'Scissors beats paper',
        }}
      />,
    )

    expect(screen.getByText(/winner: Computer/i)).toBeInTheDocument()
    expect(screen.getByText(/Scissors beats paper/i)).toBeInTheDocument()
  })

  it('should update the scoreReducer with the Draw', () => {
    render(
      <TestingComponent
        myaction={{
          type: OptionActionKind.DRAW,
          payload: 'Its a draw',
        }}
      />,
    )

    expect(screen.getByText(/winner: No one/i)).toBeInTheDocument()
    expect(screen.getByText(/Its a draw/i)).toBeInTheDocument()
  })

  it('should update the scoreReducer with the default case', () => {
    render(
      <TestingComponent
        myaction={{
          type: OptionActionKind['RANDOM'],
          payload: 'We have an error',
        }}
      />,
    )

    expect(screen.getByText(/winner: Error/i)).toBeInTheDocument()
    expect(screen.getByText(/We have an error/i)).toBeInTheDocument()
  })
})
