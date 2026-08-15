import { useCallback, useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Cubes({
  gridSize = 8,
  maxAngle = 55,
  radius = 3.5,
  faceColor = '#101b1d',
  rippleColor = '#dcff3f',
}) {
  const sceneRef = useRef(null)
  const frameRef = useRef(null)
  const autoFrameRef = useRef(null)
  const activeRef = useRef(false)
  const positionRef = useRef({ x: 1, y: 1 })
  const targetRef = useRef({ x: 6, y: 6 })

  const tiltAt = useCallback(
    (rowCenter, colCenter) => {
      if (!sceneRef.current) return

      sceneRef.current.querySelectorAll('.cube').forEach((cube) => {
        const distance = Math.hypot(
          Number(cube.dataset.row) - rowCenter,
          Number(cube.dataset.col) - colCenter,
        )
        const angle = distance <= radius ? (1 - distance / radius) * maxAngle : 0

        gsap.to(cube, {
          duration: angle ? 0.3 : 0.6,
          ease: 'power3.out',
          overwrite: true,
          rotateX: -angle,
          rotateY: angle,
        })
      })
    },
    [maxAngle, radius],
  )

  const onPointerMove = useCallback(
    (event) => {
      if (!sceneRef.current) return
      activeRef.current = true
      const rect = sceneRef.current.getBoundingClientRect()
      const col = ((event.clientX - rect.left) / rect.width) * gridSize
      const row = ((event.clientY - rect.top) / rect.height) * gridSize

      cancelAnimationFrame(frameRef.current)
      frameRef.current = requestAnimationFrame(() => tiltAt(row, col))
    },
    [gridSize, tiltAt],
  )

  const onPointerLeave = useCallback(() => {
    activeRef.current = false
  }, [])

  const onClick = useCallback(
    (event) => {
      if (!sceneRef.current) return
      const rect = sceneRef.current.getBoundingClientRect()
      const col = Math.floor(((event.clientX - rect.left) / rect.width) * gridSize)
      const row = Math.floor(((event.clientY - rect.top) / rect.height) * gridSize)

      sceneRef.current.querySelectorAll('.cube').forEach((cube) => {
        const distance = Math.hypot(
          Number(cube.dataset.row) - row,
          Number(cube.dataset.col) - col,
        )
        const faces = cube.querySelectorAll('.cube-face')
        gsap
          .timeline({ delay: distance * 0.04 })
          .to(faces, { backgroundColor: rippleColor, duration: 0.18 })
          .to(faces, { backgroundColor: faceColor, duration: 0.45, delay: 0.18 })
      })
    },
    [faceColor, gridSize, rippleColor],
  )

  useEffect(() => {
    const scene = sceneRef.current
    if (!scene) return undefined

    scene.addEventListener('pointermove', onPointerMove)
    scene.addEventListener('pointerleave', onPointerLeave)
    scene.addEventListener('click', onClick)

    const animate = () => {
      if (!activeRef.current) {
        const pos = positionRef.current
        const target = targetRef.current
        pos.x += (target.x - pos.x) * 0.018
        pos.y += (target.y - pos.y) * 0.018
        tiltAt(pos.y, pos.x)

        if (Math.hypot(pos.x - target.x, pos.y - target.y) < 0.12) {
          targetRef.current = {
            x: Math.random() * gridSize,
            y: Math.random() * gridSize,
          }
        }
      }
      autoFrameRef.current = requestAnimationFrame(animate)
    }
    autoFrameRef.current = requestAnimationFrame(animate)

    return () => {
      scene.removeEventListener('pointermove', onPointerMove)
      scene.removeEventListener('pointerleave', onPointerLeave)
      scene.removeEventListener('click', onClick)
      cancelAnimationFrame(frameRef.current)
      cancelAnimationFrame(autoFrameRef.current)
      gsap.killTweensOf(scene.querySelectorAll('.cube'))
    }
  }, [gridSize, onClick, onPointerLeave, onPointerMove, tiltAt])

  const cells = Array.from({ length: gridSize })

  return (
    <div className="cube-animation" aria-hidden="true">
      <div
        ref={sceneRef}
        className="cube-scene"
        style={{
          gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
          gridTemplateRows: `repeat(${gridSize}, 1fr)`,
          '--cube-face-bg': faceColor,
        }}
      >
        {cells.map((_, row) =>
          cells.map((__, col) => (
            <div
              className="cube"
              data-row={row}
              data-col={col}
              key={`${row}-${col}`}
            >
              <div className="cube-face cube-face--top" />
              <div className="cube-face cube-face--bottom" />
              <div className="cube-face cube-face--left" />
              <div className="cube-face cube-face--right" />
              <div className="cube-face cube-face--front" />
              <div className="cube-face cube-face--back" />
            </div>
          )),
        )}
      </div>
    </div>
  )
}
