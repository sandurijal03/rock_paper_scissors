import * as React from 'react'
import {
  ActionTypes,
  HandOption,
  OptionActionKind,
} from '../context/contextTypes'

export const checkWinner = (
  dispatch: React.ActionDispatch<[action: ActionTypes]>,
  playerHand: HandOption,
  computerHand: HandOption,
) => {
  if (playerHand === HandOption.rock && computerHand === HandOption.rock) {
    dispatch({
      type: OptionActionKind.DRAW,
      payload: 'We have a draw',
    })
  } else if (
    playerHand === HandOption.rock &&
    computerHand === HandOption.paper
  ) {
    dispatch({
      type: OptionActionKind.COMPUTER_WINS,
      payload: 'Computer wins! Paper beats rock!',
    })
  } else if (
    playerHand === HandOption.rock &&
    computerHand === HandOption.scissors
  ) {
    dispatch({
      type: OptionActionKind.PLAYER_WINS,
      payload: 'Player wins! Rock beats scissors!',
    })
  } else if (
    playerHand === HandOption.paper &&
    computerHand === HandOption.rock
  ) {
    dispatch({
      type: OptionActionKind.PLAYER_WINS,
      payload: 'Player wins! Paper beats rock!',
    })
  } else if (
    playerHand === HandOption.paper &&
    computerHand === HandOption.paper
  ) {
    dispatch({
      type: OptionActionKind.DRAW,
      payload: 'We have a draw',
    })
  } else if (
    playerHand === HandOption.paper &&
    computerHand === HandOption.scissors
  ) {
    dispatch({
      type: OptionActionKind.COMPUTER_WINS,
      payload: 'Computer wins! Scissors beats paper!',
    })
  } else if (
    playerHand === HandOption.scissors &&
    computerHand === HandOption.rock
  ) {
    dispatch({
      type: OptionActionKind.COMPUTER_WINS,
      payload: 'Computer wins! Rock beats scissors!',
    })
  } else if (
    playerHand === HandOption.scissors &&
    computerHand === HandOption.paper
  ) {
    dispatch({
      type: OptionActionKind.PLAYER_WINS,
      payload: 'Player wins! Scissors beats paper!',
    })
  } else if (
    playerHand === HandOption.scissors &&
    computerHand === HandOption.scissors
  ) {
    dispatch({
      type: OptionActionKind.DRAW,
      payload: 'We have a draw',
    })
  }
}
