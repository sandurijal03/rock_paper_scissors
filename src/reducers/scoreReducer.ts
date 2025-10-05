import {
  InitialState,
  ActionTypes,
  OptionActionKind,
} from '../context/contextTypes'

export const scoreReducer = (state: InitialState, action: ActionTypes) => {
  const { payload, type } = action
  switch (type) {
    case OptionActionKind.UPDATE_PLAYER_CHOICE:
      return {
        ...state,
        playerHand: payload,
        results: {
          winner: '',
          message: '',
        },
      }
    case OptionActionKind.UPDATE_COMPUTER_CHOICE:
      return {
        ...state,
        computerHand: payload,
        results: {
          winner: '',
          message: '',
        },
      }
    case OptionActionKind.RUN_TIMER:
      return {
        ...state,
        runTimer: payload,
      }
    case OptionActionKind.DRAW:
      return {
        ...state,
        results: {
          winner: 'No one',
          message: payload,
        },
      }
    case OptionActionKind.PLAYER_WINS:
      return {
        ...state,
        score: {
          ...state.score,
          player: state.score.player + 1,
        },
        results: {
          ...state.results,
          winner: 'Player',
          message: payload,
        },
      }
    case OptionActionKind.COMPUTER_WINS:
      return {
        ...state,
        score: {
          ...state.score,
          computer: state.score.computer + 1,
        },
        results: {
          ...state.results,
          winner: 'Computer',
          message: payload,
        },
      }
    default:
      return {
        ...state,
        results: {
          winner: 'error',
          message: 'we have an error',
        },
      }
  }
}
