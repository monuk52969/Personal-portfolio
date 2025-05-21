import React from "react";
import ReactDOM from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import App from "./App";
import "./index.css";
import { checkIsVisited } from "@utils";

document.addEventListener("DOMContentLoaded", () => {
  console.log("[LOG] DOMContentLoaded");

  // Retrieve target nodes to animate
  const loading = document.querySelector(".loading");
  const text1 = loading ? loading.querySelector(".text-1") : null;
  const text2 = loading ? loading.querySelector(".text-2") : null;

  // Get user visited status
  const hasVisited = checkIsVisited();

  // Loading animation function (synchronous execution)
  const playLoadingAnimation = async () => {
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    // Agar loading screen ya texts nahi mile to animation skip karo
    if (!loading || !text1 || !text2) {
      return;
    }

    if (!hasVisited) {
      text1.classList.add("show");
      await wait(1500);
      text1.classList.remove("show");
      await wait(1000);
      text2.classList.add("show");
      await wait(1500);
      text2.classList.remove("show");
      await wait(1000);
    }

    loading.classList.add("hide");
    await wait(1000);
  };

  // Page load handler
  const handlePageLoaded = async () => {
    await playLoadingAnimation();

    ReactDOM.createRoot(document.getElementById("root")).render(
      <>
        <App />
        <Analytics />
      </>
    );
  };

  // Start execution
  handlePageLoaded();
});
