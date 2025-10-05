import * as React from 'react'
import { render, screen } from '@testing-library/react'
import OptionsProvider, { useOptions } from '../optionsContext'

const TestingComponent = () => {
  const optionsContext = useOptions()
  return (
    <>
      <p>playerhand: {optionsContext.state.playerHand}</p>
      <p>computerHand: {optionsContext.state.computerHand}</p>
      <p>winner: {optionsContext.state.results.winner}</p>
    </>
  )
}

describe('OptionsContext', () => {
  it('should render the component with the context initial values', () => {
    render(
      <OptionsProvider>
        <TestingComponent />
      </OptionsProvider>,
    )

    expect(screen.getByText(/playerhand: 0/i)).toBeInTheDocument()
    expect(screen.getByText(/computerHand: 0/i)).toBeInTheDocument()
    expect(screen.getByText(/winner:/i)).toHaveTextContent('winner:')
  })
})
