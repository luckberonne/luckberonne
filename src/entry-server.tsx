import { renderToString } from 'react-dom/server';
import App from './App.tsx';

/** Used only at build time (scripts/prerender.mjs) to snapshot the page as static HTML. */
export function render() {
  return renderToString(<App />);
}
