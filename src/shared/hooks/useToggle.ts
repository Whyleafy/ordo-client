import { useCallback, useState } from "react";

export function useToggle(
  initialState = false
): [boolean, () => void, (arg0: boolean) => void] {
  const [state, setState] = useState<boolean>(initialState);

  const toggle = useCallback(() => {
    setState((prevState) => !prevState);
  }, []);

  return [state, toggle, setState];
}
