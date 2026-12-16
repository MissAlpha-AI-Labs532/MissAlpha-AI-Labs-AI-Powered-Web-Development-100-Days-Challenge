import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import { useNatureStore } from '../../store/useNatureStore'

function Leaf({ position, rotation = [0, 0, 0], scale = 1, color, split = false }) {
  const ref = useRef()
  const shape = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(0, 0)
    s.bezierCurveTo(split ? 0.38 : 0.55, 0.18, split ? 0.52 : 0.72, 0.86, 0, 1.35)
    s.bezierCurveTo(split ? -0.52 : -0.72, 0.86, split ? -0.38 : -0.55, 0.18, 0, 0)
    return s
  }, [split])
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.z = rotation[2] + Math.sin(clock.elapsedTime * 0.55 + position[0]) * 0.018
  })
  return (
    <group ref={ref} position={position} rotation={rotation} scale={scale}>
      <mesh>
        <shapeGeometry args={[shape, 20]} />
        <meshStandardMaterial color={color} side={THREE.DoubleSide} roughness={0.72} />
      </mesh>
      {split && [-0.22, -0.11, 0.11, 0.22].map((x, i) => (
        <mesh key={i} position={[x, 0.55 + Math.abs(x) * 0.35, 0.01]} rotation={[0, 0, x < 0 ? -0.7 : 0.7]}>
          <capsuleGeometry args={[0.025, 0.42, 4, 6]} />
          <meshStandardMaterial color="#1E4A32" roughness={0.9} />
        </mesh>
      ))}
    </group>
  )
}

function PetalFlower({ position = [0, 0, 0], scale = 1, color = '#E7A9A1', petals = 8 }) {
  return (
    <group position={position} scale={scale}>
      {Array.from({ length: petals }, (_, i) => {
        const a = (i / petals) * Math.PI * 2
        return (
          <mesh key={i} position={[Math.cos(a) * 0.16, Math.sin(a) * 0.16, 0]} rotation={[0, 0, a]} scale={[0.24, 0.38, 0.1]}>
            <sphereGeometry args={[1, 12, 8]} />
            <meshStandardMaterial color={color} roughness={0.75} />
          </mesh>
        )
      })}
      <mesh position={[0, 0, 0.08]}><sphereGeometry args={[0.09, 12, 8]} /><meshStandardMaterial color="#D9A83E" roughness={0.8} /></mesh>
    </group>
  )
}

function Trunk() {
  const points = [
    new THREE.Vector3(0, -1.45, 0),
    new THREE.Vector3(0.08, -0.55, 0),
    new THREE.Vector3(-0.05, 0.35, 0),
    new THREE.Vector3(0.12, 1.25, 0),
  ]
  const curve = new THREE.CatmullRomCurve3(points)
  return (
    <mesh castShadow>
      <tubeGeometry args={[curve, 24, 0.09, 8, false]} />
      <meshStandardMaterial color="#795548" roughness={0.96} />
    </mesh>
  )
}

function ProceduralPlant({ lab = false }) {
  const group = useRef()
  const state = useNatureStore()
  const season = useNatureStore(s => s.season)
  const species = lab ? state.species : 'Monstera'
  const growth = lab ? state.growthLevel / 100 : 1
  const height = lab ? 1 + state.height * 0.09 : 1.8
  const leafColor = season === 'Winter' ? '#C2CDC7' : season === 'Autumn' ? '#A85F3D' : state.leafColor

  useFrame(({ clock, pointer }) => {
    if (!group.current) return
    group.current.rotation.y += (pointer.x * 0.09 - group.current.rotation.y) * 0.018
    group.current.rotation.x += (-pointer.y * 0.025 - group.current.rotation.x) * 0.018
    group.current.position.y = Math.sin(clock.elapsedTime * 0.42) * 0.018
  })

  const fernLeaves = species === 'Fern'
  const bonsai = species === 'Bonsai'
  const wildflower = species === 'Wildflower'
  const sakura = species === 'Sakura'

  return (
    <group ref={group} scale={0.82 + growth * 0.22}>
      {bonsai ? <Trunk /> : (
        <mesh castShadow position={[0, height * 0.15 - 0.12, 0]}>
          <tubeGeometry args={[new THREE.CatmullRomCurve3([
            new THREE.Vector3(0, -1.42, 0),
            new THREE.Vector3(0.02, -0.15, 0),
            new THREE.Vector3(-0.05, height, 0),
          ]), 20, species === 'Wildflower' ? 0.025 : 0.045, 8, false]} />
          <meshStandardMaterial color={sakura ? '#6B4A3E' : '#344E41'} roughness={0.86} />
        </mesh>
      )}

      {Array.from({ length: lab ? state.leafDensity : 10 }, (_, i) => {
        const y = bonsai ? -0.2 + (i % 4) * 0.42 : -0.85 + i * (height * 0.78 / 9)
        const angle = i * 2.18
        const radius = bonsai ? 0.55 + (i % 3) * 0.22 : 0.38 + (i % 4) * 0.08
        return (
          <Leaf
            key={`leaf-${i}`}
            position={[Math.cos(angle) * radius, y, Math.sin(angle) * radius]}
            rotation={[0.25, angle, angle + (fernLeaves ? 0.65 : 0.15)]}
            scale={fernLeaves ? 0.34 : bonsai ? 0.48 : 0.62}
            color={leafColor}
            split={species === 'Monstera'}
          />
        )
      })}

      {bonsai && Array.from({ length: state.branches }, (_, i) => {
        const angle = i * 1.75
        return (
          <mesh key={`bbranch-${i}`} castShadow position={[Math.cos(angle) * 0.38, 0.55 + (i % 3) * 0.35, Math.sin(angle) * 0.38]} rotation={[0, angle, i % 2 ? 0.72 : -0.72]}>
            <cylinderGeometry args={[0.018, 0.052, 1.05, 7]} />
            <meshStandardMaterial color="#795548" roughness={1} />
          </mesh>
        )
      })}

      {(sakura || wildflower) && Array.from({ length: lab ? state.branches : 7 }, (_, i) => {
        const angle = i * 2.18
        return (
          <PetalFlower
            key={`flower-${i}`}
            position={[Math.cos(angle) * (0.75 + (i % 3) * 0.12), 0.1 + i * 0.24, Math.sin(angle) * 0.7]}
            scale={lab ? state.flowerSize / 24 : 0.7}
            color={sakura ? '#EABFC1' : state.flowerColor}
            petals={sakura ? 5 : 10}
          />
        )
      })}
    </group>
  )
}

function Ground({ season }) {
  const color = season === 'Winter' ? '#DDE5DF' : season === 'Autumn' ? '#6F563D' : season === 'Summer' ? '#4D6743' : '#718466'
  return (
    <group position={[0, -1.58, 0]}>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[3.5, 3.5, 0.12, 48]} />
        <meshStandardMaterial color={color} roughness={1} />
      </mesh>
    </group>
  )
}

function Butterfly({ index = 0 }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.elapsedTime * 0.22 + index * 2
    ref.current.position.set(Math.sin(t) * 2.1, 0.7 + Math.sin(t * 1.5) * 0.45, Math.cos(t) * 1.2)
    ref.current.rotation.y = t
  })
  return (
    <group ref={ref}>
      <mesh scale={[0.11, 0.16, 0.03]}><sphereGeometry args={[1, 8, 6]} /><meshStandardMaterial color="#C7A565" side={THREE.DoubleSide} /></mesh>
      <mesh position={[0.16, 0, 0]} scale={[0.11, 0.16, 0.03]}><sphereGeometry args={[1, 8, 6]} /><meshStandardMaterial color="#C7A565" side={THREE.DoubleSide} /></mesh>
    </group>
  )
}

export function NatureScene({ lab = false, immersive = false }) {
  const season = useNatureStore(s => s.season)
  const { pointer } = useThree()
  const backgrounds = { Spring: '#C9D2C1', Summer: '#A9BDA0', Autumn: '#B9A184', Winter: '#C9D5D3' }
  useFrame(({ camera }) => {
    camera.position.x += (pointer.x * 0.12 - camera.position.x) * 0.012
    camera.position.y += (2.2 + pointer.y * 0.08 - camera.position.y) * 0.012
  })
  return (
    <>
      <color attach="background" args={[immersive ? '#8FA294' : backgrounds[season]]} />
      <fog attach="fog" args={[backgrounds[season], 7, 15]} />
      <ambientLight intensity={0.95} />
      <directionalLight position={[4, 7, 5]} intensity={season === 'Autumn' ? 2.2 : 2.5} castShadow shadow-mapSize={[1024, 1024]} />
      <Float speed={1} floatIntensity={0.05}><ProceduralPlant lab={lab} /></Float>
      <Ground season={season} />
      {season === 'Summer' && <><Butterfly /><Butterfly index={2} /></>}
      <Sparkles count={immersive ? 70 : 32} scale={[7, 4, 5]} size={1.2} speed={0.16} color={season === 'Autumn' ? '#D7A34A' : '#F5F0C9'} />
    </>
  )
}
