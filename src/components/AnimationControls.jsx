import './AnimationControls.css'

const AnimationControls = ({
  isAnimating,
  animationStyle,
  onToggleAnimation,
  onChangeStyle,
  animationSpeed,
  onSpeedChange
}) => {
  const animationStyles = [
    { name: 'bounce', label: '통통 튀기', emoji: '⬆️' },
    { name: 'wiggle', label: '살랑살랑', emoji: '🌊' },
    { name: 'spin', label: '빙글빙글', emoji: '🌀' },
    { name: 'pulse', label: '두근두근', emoji: '💓' }
  ]

  const speedOptions = [
    { value: 0.5, label: '느림', emoji: '🐌' },
    { value: 1, label: '보통', emoji: '🐱' },
    { value: 1.5, label: '빠름', emoji: '🚀' },
    { value: 2, label: '매우 빠름', emoji: '⚡' }
  ]

  return (
    <div className="animation-controls">
      <div className="main-control">
        <button
          onClick={onToggleAnimation}
          className={`control-button primary ${isAnimating ? 'stop' : 'start'}`}
          aria-label={isAnimating ? '애니메이션 멈추기' : '애니메이션 시작하기'}
        >
          <span className="button-emoji">
            {isAnimating ? '🛑' : '🕺'}
          </span>
          <span className="button-text">
            {isAnimating ? '멈추기' : '춤추기'}
          </span>
        </button>
      </div>

      <div className="control-section">
        <h3 className="section-title">🎭 댄스 스타일</h3>
        <div className="style-grid">
          {animationStyles.map(style => (
            <button
              key={style.name}
              onClick={() => onChangeStyle(style.name)}
              className={`style-card ${animationStyle === style.name ? 'active' : ''}`}
              aria-label={`${style.label} 댄스 선택`}
            >
              <span className="style-emoji">{style.emoji}</span>
              <span className="style-label">{style.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="control-section">
        <h3 className="section-title">⚡ 속도 조절</h3>
        <div className="speed-controls">
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.5"
            value={animationSpeed}
            onChange={(e) => onSpeedChange(parseFloat(e.target.value))}
            className="speed-slider"
            aria-label="애니메이션 속도 조절"
          />
          <div className="speed-indicators">
            {speedOptions.map(option => (
              <button
                key={option.value}
                onClick={() => onSpeedChange(option.value)}
                className={`speed-button ${animationSpeed === option.value ? 'active' : ''}`}
                aria-label={`${option.label} 속도로 설정`}
              >
                <span className="speed-emoji">{option.emoji}</span>
                <span className="speed-label">{option.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="keyboard-shortcuts">
        <h4 className="shortcuts-title">⌨️ 키보드 단축키</h4>
        <div className="shortcuts-list">
          <div className="shortcut-item">
            <kbd>Space</kbd>
            <span>애니메이션 시작/멈춤</span>
          </div>
          <div className="shortcut-item">
            <kbd>1-4</kbd>
            <span>댄스 스타일 변경</span>
          </div>
          <div className="shortcut-item">
            <kbd>+/-</kbd>
            <span>속도 조절</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AnimationControls