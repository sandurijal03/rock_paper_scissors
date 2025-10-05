import styled from 'styled-components'

export const Container = styled.div`
  width: 800px;
`
export const TitleContainer = styled.div`
  background-color: #fff;
  border-radius: 5px;
  padding: 20px 0;
  margin-bottom: 50px;
`

export const Title = styled.h1``

export const Subtitle = styled.p``

export const ScoreContainer = styled.div`
  display: flex;
  justify-content: space-between;

  h3 {
    margin-top: 0;
    padding: 20px 0;
    background-color: #181848;
    color: #fff;
  }

  @keyframes computerShakeAnimation {
    0%,
    100% {
      transform: scaleY(-1) rotate(-80deg);
    }
    50% {
      transform: scaleY(-1) rotate(-100deg);
    }
  }

  @keyframes playerShakeAnimation {
    0%,
    100% {
      transform: rotate(100deg);
    }
    50% {
      transform: rotate(80deg);
    }
  }
`

export const Score = styled.div`
  width: 200px;
  background-color: #fff;
  margin-bottom: 20px;
`

export const ResultsContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 100px;
  height: 200px;

  @keyframes winner {
    30% {
      transform: scale(1.2);
    }
    40%,
    60% {
      transform: rotate(-20deg) scale(1.1);
    }
    50% {
      transform: rotate(20deg) scale(1.1);
    }
    70% {
      transform: rotate(0deg) scale(1.1);
    }
    100% {
      transform: scale(1);
    }
  }
`

export const PlayerHand = styled.div<{ $winner?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  background-color: #fff;
  width: 200px;
  height: 200px;
  border-radius: 5px;
  position: relative;
  animation: ${({ $winner }) =>
    $winner === true ? 'winner 2s ease-in-out' : ''};
`

export const MidColumn = styled.div`
  color: #fff;
  max-width: 400px;
`

export const ComputerHand = styled(PlayerHand)`
  animation: ${({ $winner }) =>
    $winner === true ? 'winner 2s ease-in-out' : ''};
`

export const ChoiceButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 50px;
`

export const PlayButton = styled.button`
  background-color: bisque;
  padding: 10px 30px;
  margin-top: 50px;
  font-weight: bold;
  border: none;
  border-radius: 5px;
`

export const Timer = styled.p`
  color: #fff;
  font-size: 200px;
`

export const Winner = styled.p`
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 50px;
`

export const Message = styled.p`
  font-size: 24px;
`

export const ChoiceButton = styled.button<{
  $handChoiceIndex: string | number
}>`
  display: flex;
  flex-direction: column;
  align-items: center;
  border: none;
  padding: 5px 10px;
  border-radius: 5px;
  cursor: pointer;
  background-color: ${({ $handChoiceIndex }) =>
    typeof $handChoiceIndex === 'number' ? 'orange' : ''};
`

export const PlayerShake = styled.div`
  animation: playerShakeAnimation 0.8s ease-in-out infinite;
`

export const ComputerShake = styled.div`
  animation: computerShakeAnimation 0.8s ease-in-out infinite;
`
