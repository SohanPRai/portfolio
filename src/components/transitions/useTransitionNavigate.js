import { useTransition } from './TransitionContext'

export function useTransitionNavigate() {
  const { navigateWithTransition } = useTransition()
  return navigateWithTransition
}
