import ScrollOrb from "../components/ui/ScrollOrb"
import ObservationScene from "../components/scenes/ObservationScene"
import ConflictScene from "../components/scenes/ConflictScene"
import ShadowScene from "../components/scenes/ShadowScene"
import RevealScene from "../components/scenes/RevealScene"
import ChaosScene from "../components/scenes/ChaosScene"

export default function App() {
  return (
    <main className="bg-black text-white">
      <ScrollOrb />
      <ChaosScene />
      <ObservationScene />
      <ConflictScene />
      <ShadowScene />
      <RevealScene />
    </main>
  )
}
