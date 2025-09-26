import { useAnimation } from '../hooks/useAnimation'
import AnimationControls from './AnimationControls'
import catSvg from '../assets/images/cat.svg'
import './DancingCat.css'

const DancingCat = () => {
  const {
    isAnimating,
    animationStyle,
    animationSpeed,
    toggleAnimation,
    changeAnimationStyle,
    changeAnimationSpeed
  } = useAnimation()

  return (
    <div className="dancing-cat-container">
      <div
        className={`cat-wrapper ${isAnimating ? `dancing-${animationStyle}` : ''}`}
        style={{
          animationDuration: isAnimating ? `var(--animation-speed, ${2 / animationSpeed}s)` : undefined
        }}
      >
        <img src={catSvg} alt="Dancing Cat" className="cat-image" />
      </div>

      <AnimationControls
        isAnimating={isAnimating}
        animationStyle={animationStyle}
        animationSpeed={animationSpeed}
        onToggleAnimation={toggleAnimation}
        onChangeStyle={changeAnimationStyle}
        onSpeedChange={changeAnimationSpeed}
      />
    </div>
  )
}

export default DancingCat