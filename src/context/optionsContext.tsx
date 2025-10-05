import * as React from 'react'
import {
  FaRegHandPaper,
  FaRegHandRock,
  FaRegHandScissors,
} from 'react-icons/fa'
import {
  OptionsContextProps,
  Options,
  HandOption,
  OptionsProviderProps,
  InitialState,
} from './contextTypes'
import { scoreReducer } from '../reducers/scoreReducer'

export const initialState: InitialState = {
  playerHand: 0,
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
}

const OptionsContext = React.createContext<OptionsContextProps>({
  options: [],
  state: initialState,
  dispatch: () => {},
})

const options: Options[] = [
  {
    name: HandOption.rock,
    icon: <FaRegHandRock size={60} data-testid='rock' />,
  },
  {
    name: HandOption.paper,
    icon: <FaRegHandPaper size={60} data-testid='paper' />,
  },
  {
    name: HandOption.scissors,
    icon: <FaRegHandScissors size={60} data-testid='scissors' />,
  },
]

const OptionsProvider: React.FC<OptionsProviderProps> = ({ children }) => {
  const [state, dispatch] = React.useReducer(scoreReducer, initialState)

  const contextValue = {
    options,
    state,
    dispatch,
  }
  return (
    <OptionsContext.Provider value={contextValue}>
      {children}
    </OptionsContext.Provider>
  )
}

export const useOptions = () => {
  const context = React.useContext(OptionsContext)
  return context
}

export default OptionsProvider
