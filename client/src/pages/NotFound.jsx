import Button from "../components/ui/Button.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";

export default function NotFound() {
  usePageMeta("Page not found", "The page you were looking for does not exist.");
  return (
    <>
      <main id="main" className="notfound">
        <div>
          <h1>Page not found.</h1>
          <p>The page you are looking for has moved or does not exist.</p>
          <Button to="/">Back to home</Button>
        </div>
      </main>
    </>
  );
}
