// export * from "./app";

import React from "react";
import ReactDOM from "react-dom/client";
import "@/styles/globals.css";

function App() {
  return <div className="text-3xl text-red-500 font-bold">App123</div>
}

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

root.render(<App />);
