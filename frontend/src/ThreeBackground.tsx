import { useEffect, useRef } from 'react'
import {
  AmbientLight,
  Color,
  DirectionalLight,
  IcosahedronGeometry,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from 'three'

function canUseWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'))
  } catch {
    return false
  }
}

function ThreeBackground() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container || !canUseWebGL()) return

    const reduceMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const renderer = new WebGLRenderer({ alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    const scene = new Scene()
    const camera = new PerspectiveCamera(50, 1, 0.1, 100)
    camera.position.z = 9

    scene.add(new AmbientLight(0xffffff, 0.8))
    const light = new DirectionalLight(0x8b81ff, 2.2)
    light.position.set(4, 5, 6)
    scene.add(light)

    const shapes = [
      { radius: 1.8, x: 3.2, y: 0.8, color: 0x6557ff },
      { radius: 1.1, x: -4, y: -1.6, color: 0x47bfff },
      { radius: 0.7, x: -1.5, y: 2.6, color: 0x58c98a },
    ].map(({ radius, x, y, color }) => {
      const mesh = new Mesh(
        new IcosahedronGeometry(radius, 1),
        new MeshStandardMaterial({
          color: new Color(color),
          wireframe: true,
          transparent: true,
          opacity: 0.55,
        }),
      )
      mesh.position.set(x, y, 0)
      scene.add(mesh)
      return mesh
    })

    const resize = () => {
      const width = container.clientWidth || window.innerWidth
      const height = container.clientHeight || window.innerHeight
      renderer.setSize(width, height)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }
    resize()
    window.addEventListener('resize', resize)

    let frame = 0
    const render = () => {
      shapes.forEach((mesh, index) => {
        mesh.rotation.x += 0.002 * (index + 1)
        mesh.rotation.y += 0.003 * (index + 1)
      })
      renderer.render(scene, camera)
      if (!reduceMotion) frame = requestAnimationFrame(render)
    }
    render()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      shapes.forEach((mesh) => {
        mesh.geometry.dispose()
        ;(mesh.material as MeshStandardMaterial).dispose()
      })
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div aria-hidden="true" className="three-background" ref={containerRef} />
}

export default ThreeBackground
