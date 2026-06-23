import { useStore } from "vuex"

export function useViewer() {
  const store = useStore()
  const viewer = store.state.viewer
  return { viewer }
}
