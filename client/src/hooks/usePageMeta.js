import { useEffect } from "react";

// Sets the tab title and meta description. `exact` uses the title as given (the SEO titles from the content brief).
export function usePageMeta(title, description, exact = false) {
  useEffect(() => {
    document.title = exact ? title : `${title} | DPDP Edge`;
    if (description) document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description, exact]);
}
