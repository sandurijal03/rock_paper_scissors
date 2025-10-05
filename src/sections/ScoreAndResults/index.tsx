import * as React from 'react'
import {
  ScoreContainer,
  Score,
  PlayerHand,
  ResultsContainer,
  ComputerHand,
  MidColumn,
  Timer,
  Winner,
  Message,
  PlayerShake,
  ComputerShake,
} from '../../style'
import { useOptions } from '../../context/optionsContext'
import { OptionActionKind } from '../../context/contextTypes'
import { checkWinner } from '../../utils/checkWinner'

const ScoreAndResults = () => {
  const [timer, setTimer] = React.useState<number>(3)
  const {
    state: {
      runTimer,
      playerHand,
      computerHand,
      score: { player, computer },
      results: { message, winner },
    },
    options,
    dispatch,
  } = useOptions()

  const playerHandIndex = playerHand
  const playerHandName = options[playerHandIndex].name
  const playerHandIcon = options[playerHandIndex].icon

  const computerHandIndex = computerHand
  const computerHandName = options[computerHandIndex].name
  const computerHandIcon = options[computerHandIndex].icon

  React.useEffect(() => {
    if (runTimer) {
      const newInterValId = setInterval(() => {
        setTimer((prev) => {
          if (prev === 1) {
            clearInterval(newInterValId)
          }
          return prev - 1
        })
      }, 1000)
    }
  }, [runTimer])

  React.useEffect(() => {
    if (timer === 0) {
      setTimer(3)
      dispatch({
        type: OptionActionKind.RUN_TIMER,
        payload: false,
      })
      checkWinner(dispatch, playerHandName, computerHandName)
    }
  }, [timer])

  return (
    <>
      <ScoreContainer>
        <Score>
          <h3>Score</h3>
          <p>Player: {player}</p>
        </Score>
        <Score>
          <h3>Score</h3>
          <p data-testid='computerScore'>Computer:{computer}</p>
        </Score>
      </ScoreContainer>
      <ResultsContainer>
        <PlayerHand
          $winner={winner === 'Player'}
          data-testid={winner === 'Player' ? 'Player' : ''}
        >
          {runTimer && (
            <PlayerShake data-testid='playerShake'>
              {options[0].icon}
            </PlayerShake>
          )}
          {!runTimer && winner && (
            <>
              <div>{playerHandIcon}</div>
              <p>{playerHandName}</p>
            </>
          )}
        </PlayerHand>
        <MidColumn>
          {runTimer && <Timer data-testid='timer'>{timer}</Timer>}
          {!runTimer && winner && <Winner>{winner} wins!</Winner>}
          {!runTimer && winner && <Message>{message}</Message>}
        </MidColumn>
        <ComputerHand
          $winner={winner === 'Computer'}
          data-testid={winner === 'Computer' ? 'Computer' : ''}
        >
          {runTimer && (
            <ComputerShake data-testid='computerShake'>
              {options[0].icon}
            </ComputerShake>
          )}
          {!runTimer && winner && (
            <>
              <div>{computerHandIcon}</div>
              <p>{computerHandName}</p>
            </>
          )}
        </ComputerHand>
      </ResultsContainer>
    </>
  )
}

export default ScoreAndResults
