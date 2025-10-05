import * as React from 'react'
import { ChoiceButton } from '../../style'
import { OptionActionKind } from '../../context/contextTypes'
import { useOptions } from '../../context/optionsContext'

type HandSelectionsProps = {
  name: string
  icon: React.JSX.Element
  handChoiceIndex: number
}

const HandSelections: React.FC<HandSelectionsProps> = ({
  name,
  icon,
  handChoiceIndex,
}) => {
  const [handPressed, setHandPressed] = React.useState<boolean>(false)
  const { dispatch, state } = useOptions()

  const selectedHandIndex = state.playerHand

  const selectOption = (index: number) => {
    dispatch({
      type: OptionActionKind.UPDATE_PLAYER_CHOICE,
      payload: index,
    })
    setHandPressed(true)
  }

  return (
    <>
      <ChoiceButton
        onClick={() => selectOption(handChoiceIndex)}
        $handChoiceIndex={
          handPressed && handChoiceIndex === selectedHandIndex
            ? handChoiceIndex
            : ''
        }
        className={
          handChoiceIndex === selectedHandIndex
            ? `${handChoiceIndex}`
            : undefined
        }
      >
        {name}
        {icon}
      </ChoiceButton>
    </>
  )
}

export default HandSelections
