import { RootProviders } from '../src/system'

export function GlobalProvider({ children }: { children?: React.ReactNode }) {
  return <>{children}</>
}
export function CanvasProvider({ children }: { children?: React.ReactNode }) {
  return (
    <RootProviders>
      {children}
      <ambientLight color="#936a1e" intensity={0.5} />
    </RootProviders>
  )
}
