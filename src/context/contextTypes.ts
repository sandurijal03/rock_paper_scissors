export enum HandOption {
  rock = 'rock',
  paper = 'paper',
  scissors = 'scissors',
}

export type Options = {
  name: HandOption
  icon: React.JSX.Element
}

export type OptionsContextProps = {
  options: Options[]
  state: InitialState
  dispatch: React.ActionDispatch<[action: ActionTypes]>
}

export type OptionsProviderProps = {
  children: React.ReactNode
}

type Score = {
  player: number
  computer: number
}

type Results = {
  winner: string
  message: string
}

export type InitialState = {
  playerHand: number
  computerHand: number
  runTimer: boolean
  score: Score
  results: Results
}

export enum OptionActionKind {
  UPDATE_PLAYER_CHOICE = 'UPDATE_PLAYER_CHOICE',
  UPDATE_COMPUTER_CHOICE = 'UPDATE_COMPUTER_CHOICE',
  RUN_TIMER = 'RUN_TIMER',
  DRAW = 'DRAW',
  COMPUTER_WINS = 'COMPUTER_WINS',
  PLAYER_WINS = 'PLAYER_WINS',
}

type UpdatePlayerChoice = {
  type: OptionActionKind.UPDATE_PLAYER_CHOICE
  payload: number
}

type UpdateComputerChoice = {
  type: OptionActionKind.UPDATE_COMPUTER_CHOICE
  payload: number
}

type RunTimer = {
  type: OptionActionKind.RUN_TIMER
  payload: boolean
}

type Draw = {
  type: OptionActionKind.DRAW
  payload: string
}

type PlayerWins = {
  type: OptionActionKind.PLAYER_WINS
  payload: string
}

type ComputerWins = {
  type: OptionActionKind.COMPUTER_WINS
  payload: string
}

export type ActionTypes =
  | UpdatePlayerChoice
  | UpdateComputerChoice
  | RunTimer
  | Draw
  | PlayerWins
  | ComputerWins
