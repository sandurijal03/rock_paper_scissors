import * as React from 'react'
import { FaRegHandPaper } from 'react-icons/fa'
import { render, screen } from '@testing-library/react'
import user from '@testing-library/user-event'

import HandSelections from '..'
import OptionsProvider from '../../../context/optionsContext'

describe('Hand selection', () => {
  it('should render the hand selection component with the right props', () => {
    render(
      <HandSelections
        name='hand1'
        icon={<FaRegHandPaper data-testid='paper' />}
        handChoiceIndex={2}
      />,
    )

    const hand = screen.getByText(/hand1/i)
    const icon = screen.getByTestId('paper')

    expect(hand).toBeInTheDocument()
    expect(icon).toBeVisible()
  })

  it('should render the hand selection component with the right props', async () => {
    render(
      <OptionsProvider>
        <HandSelections
          name='hand1'
          icon={<FaRegHandPaper data-testid='paper' />}
          handChoiceIndex={1}
        />
      </OptionsProvider>,
    )

    const hand = screen.getByText(/hand1/i)

    await user.click(hand)

    expect(hand).toHaveClass('1')
  })
})
