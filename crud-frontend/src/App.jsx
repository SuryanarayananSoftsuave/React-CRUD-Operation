import { useState } from "react";
import CreateTab from "./components/CreateTab";
import ReadTab from "./components/ReadTab";
import UpdateTab from "./components/UpdateTab";
import DeleteTab from "./components/DeleteTab";
import "./App.css";

const tabs = ["Create", "Read", "Update", "Delete"];

function App() {
  const [activeTab, setActiveTab] = useState("Create");

  function renderTab() {
    switch (activeTab) {
      case "Create":
        return <CreateTab />;
      case "Read":
        return <ReadTab />;
      case "Update":
        return <UpdateTab />;
      case "Delete":
        return <DeleteTab />;
    }
  }

  return (
    <div className="app">
      <h1>CRUD Manager</h1>
      <div className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? "tab active" : "tab"}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="tab-body">{renderTab()}</div>
    </div>
  );
}

export default App;
