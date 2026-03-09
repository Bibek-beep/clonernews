// Injected as a <style> tag in the root App component.
// Exported as a string so it stays out of component files.

const globalCss = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=IBM+Plex+Mono:wght@400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    background: #090909;
    color: #ddd;
    font-family: 'IBM Plex Mono', 'Courier New', monospace;
    font-size: 13px;
  }

  ::-webkit-scrollbar        { width: 5px; }
  ::-webkit-scrollbar-track  { background: #0a0a0a; }
  ::-webkit-scrollbar-thumb  { background: #222; border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: #333; }

  a { color: inherit; text-decoration: none; }

  @keyframes pulse-dot {
    0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(74,222,128,0.4); }
    50%       { opacity: 0.7; box-shadow: 0 0 0 4px rgba(74,222,128,0); }
  }
  @keyframes slide-in {
    from { opacity: 0; transform: translateY(-8px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fade-up {
    from { opacity: 0; transform: translateY(6px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .post-enter { animation: fade-up 0.25s ease forwards; }

  blockquote { border-left: 2px solid #2a2a2a; padding-left: 12px; color: #666; margin: 8px 0; }
  p          { margin-bottom: 8px; }
  code       { background: #161616; padding: 1px 5px; border-radius: 3px; font-size: 12px; color: #aaa; }
  pre        { background: #0f0f0f; padding: 12px; border-radius: 4px; overflow-x: auto; margin: 8px 0; }
`;

export default globalCss;
