export {};

declare global {
  interface Window {
    MathJax: any; // 👈 ab TS ko pata chalega ki window.MathJax exist karta hai
  }
}
