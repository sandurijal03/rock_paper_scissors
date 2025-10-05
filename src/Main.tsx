import * as React from 'react'
import { Container, Subtitle, Title, TitleContainer } from './style'
import ChooseAndPlay from './sections/ChooseAndPlay'
import ScoreAndResults from './sections/ScoreAndResults'

const Main: React.FC = () => {
  return (
    <Container>
      <TitleContainer>
        <Title>ROCK, PAPER, SCISSORS</Title>
        <Subtitle>React Typescript Game!</Subtitle>
      </TitleContainer>
      <ScoreAndResults />
      <ChooseAndPlay />
    </Container>
  )
}

export default Main
