import { useState, useEffect } from 'react'

export const useAnimation = (initialState = true) => {
  const [isAnimating, setIsAnimating] = useState(initialState)
  const [animationStyle, setAnimationStyle] = useState('bounce')
  const [animationSpeed, setAnimationSpeed] = useState(1)

  const toggleAnimation = () => {
    setIsAnimating(prev => !prev)
  }

  const changeAnimationStyle = (style) => {
    setAnimationStyle(style)
  }

  const changeAnimationSpeed = (speed) => {
    setAnimationSpeed(speed)
  }

  useEffect(() => {
    const handleKeyPress = (event) => {
      // 입력 필드에서 키 입력 시 무시
      if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
        return
      }

      switch (event.code) {
        case 'Space':
          event.preventDefault()
          toggleAnimation()
          break
        case 'Digit1':
          event.preventDefault()
          changeAnimationStyle('bounce')
          break
        case 'Digit2':
          event.preventDefault()
          changeAnimationStyle('wiggle')
          break
        case 'Digit3':
          event.preventDefault()
          changeAnimationStyle('spin')
          break
        case 'Digit4':
          event.preventDefault()
          changeAnimationStyle('pulse')
          break
        case 'Equal':
        case 'NumpadAdd':
          event.preventDefault()
          setAnimationSpeed(prev => Math.min(prev + 0.5, 2))
          break
        case 'Minus':
        case 'NumpadSubtract':
          event.preventDefault()
          setAnimationSpeed(prev => Math.max(prev - 0.5, 0.5))
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [])

  // 동적으로 CSS 변수 업데이트
  useEffect(() => {
    document.documentElement.style.setProperty('--animation-speed', `${2 / animationSpeed}s`)
  }, [animationSpeed])

  return {
    isAnimating,
    animationStyle,
    animationSpeed,
    toggleAnimation,
    changeAnimationStyle,
    changeAnimationSpeed
  }
}