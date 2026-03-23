import { useEffect } from "react";
import { useOutletContext } from "react-router-dom";

export default function usePageTitle(title) {
  const { setNavTitle } = useOutletContext();

  useEffect(() => {
    setNavTitle(title);
  }, [title, setNavTitle]);
}