import { useEffect, useState } from 'react'
import { soundEngine } from '../utils/soundEngine'

export function useSound() {
  const [state, setState] = useState(() => soundEngine.getState())

  useEffect(() => {
    const unsubscribe = soundEngine.subscribe(setState)
    return unsubscribe
  }, [])

  return {
    ...state,
    toggleMute: () => soundEngine.toggleMute(),
    toggleMusic: () => soundEngine.toggleMusic(),
    playClick: () => soundEngine.playClick(),
    playChime: () => soundEngine.playChime(),
    playPop: () => soundEngine.playPop(),
    playDoorFlip: () => soundEngine.playDoorFlip(),
    playGiftShake: (step) => soundEngine.playGiftShake(step),
    playGiftBurst: () => soundEngine.playGiftBurst(),
    playCatchGood: () => soundEngine.playCatchGood(),
    playCatchStar: () => soundEngine.playCatchStar(),
    playCatchCoal: () => soundEngine.playCatchCoal(),
    playGameOver: () => soundEngine.playGameOver(),
  }
}
