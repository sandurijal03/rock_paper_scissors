import * as React from 'react'

import { ChoiceButtonContainer, PlayButton } from '../../style'
import HandSelections from '../../components/HandSelection'
import { useOptions } from '../../context/optionsContext'
import { generateComputerHand } from '../../utils/randomNumber'
import { OptionActionKind } from '../../context/contextTypes'

const ChooseAndPlay = () => {
  const { dispatch, options } = useOptions()

  const handOptions = options.map(({ icon, name }, index) => {
    return (
      <HandSelections
        key={index}
        icon={icon}
        name={name}
        handChoiceIndex={index}
      />
    )
  })

  const play = () => {
    const randNumber = generateComputerHand()

    dispatch({
      type: OptionActionKind.UPDATE_COMPUTER_CHOICE,
      payload: randNumber,
    })
    dispatch({
      type: OptionActionKind.RUN_TIMER,
      payload: true,
    })
  }
  return (
    <>
      <ChoiceButtonContainer>{handOptions}</ChoiceButtonContainer>
      <PlayButton onClick={play}>Play</PlayButton>
    </>
  )
}

export default ChooseAndPlay
