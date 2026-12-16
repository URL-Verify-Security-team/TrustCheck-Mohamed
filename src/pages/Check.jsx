import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Tabs from "../components/Tabs";
import LinkChecker from "../components/LinkChecker";
import MessageChecker from "../components/MessageChecker";
import ProductChecker from "../components/ProductChecker";
import ScreenshotChecker from "../components/ScreenshotChecker";
import { useLocalStorage } from "../hooks/useLocalStorage";

const tools = [
  { id: "link", name: "Link" },
  { id: "message", name: "Message" },
  { id: "product", name: "Product / Seller" },
  { id: "screenshot", name: "Screenshot" }
];

function Check() {
  const [params] = useSearchParams();
  const startLink = params.get("link") || "";

  const [activeTool, setActiveTool] = useState("link");
  const [history, setHistory] = useLocalStorage("trustcheck_history", []);

  // called by the tools after every check
  function addToHistory(item) {
    const newItem = { ...item, time: new Date().toLocaleString() };
    setHistory([newItem, ...history].slice(0, 6));
  }

  function clearHistory() {
    setHistory([]);
  }

  function getLevelClass(score) {
    if (score < 30) {
      return "low";
    } else if (score < 60) {
      return "medium";
    }
    return "high";
  }

  function showTool() {
    if (activeTool === "link") {
      return <LinkChecker onChecked={addToHistory} startLink={startLink} />;
    } else if (activeTool === "message") {
      return <MessageChecker onChecked={addToHistory} />;
    } else if (activeTool === "product") {
      return <ProductChecker onChecked={addToHistory} />;
    } else {
      return <ScreenshotChecker />;
    }
  }

  return (
    <div className="page">
      <h1>What do you want to check?</h1>

      <div className="check-layout">
        <div>
          <Tabs tabs={tools} activeTab={activeTool} onChange={setActiveTool} />
          <div className="card">{showTool()}</div>
        </div>

        {/* last checks */}
        <aside className="card history">
          <h3>Your last checks</h3>

          {history.length === 0 ? (
            <p className="hint">Nothing yet. Your checks will show here (saved only in this browser).</p>
          ) : (
            <div>
              {history.map((item, index) => (
                <div key={index} className="history-item">
                  <span className={"history-score " + getLevelClass(item.score)}>{item.score}%</span>
                  <div>
                    <p className="history-text">{item.text}</p>
                    <p className="history-time">{item.type} - {item.time}</p>
                  </div>
                </div>
              ))}

              <button className="btn btn-light small" onClick={clearHistory}>Clear</button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

export default Check;
