import React, { useState } from "react";
import "./App.css";

const data = [
  {
    name: "React",
    type: "Library",
    description:
      "A JavaScript library for building user interfaces, known for its component-based architecture and virtual DOM.",
  },
  {
    name: "Angular",
    type: "Framework",
    description:
      "A comprehensive, TypeScript-based framework developed by Google for building complex, enterprise-level applications.",
  },
  {
    name: "Vue.js",
    type: "Framework",
    description:
      "A progressive framework that is easy to learn and integrate, offering a balance of simplicity and power for building single-page applications and UIs.",
  },
  {
    name: "Svelte",
    type: "Framework",
    description:
      "A modern framework that compiles code into small, efficient JavaScript bundles, eliminating the need for a virtual DOM and resulting in high performance.",
  },
  {
    name: "Ember.js",
    type: "Framework",
    description:
      "A framework focused on convention over configuration, designed for building ambitious single-page applications with a rich user interface.",
  },
  {
    name: "jQuery",
    type: "Library",
    description:
      "A fast, small, and feature-rich JavaScript library that simplifies DOM manipulation, event handling, and AJAX.",
  },
  {
    name: "Backbone.js",
    type: "Library",
    description:
      "A lightweight library that provides minimal structure for web applications, offering a RESTful JSON interface.",
  },
  {
    name: "Preact",
    type: "Library",
    description:
      "A fast and compact alternative to React with a similar API, prioritizing performance and small file size.",
  },
  {
    name: "Semantic UI",
    type: "Framework",
    description:
      "A development framework that uses human-friendly HTML to create responsive and customizable layouts.",
  },
];

export default function App() {
  const [search, setSearch] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredData = data.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <div className="header">Searchbar & Sliding Panel</div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search cards..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="card-grid">
        {filteredData.map((item, idx) => (
          <div
            key={idx}
            className="card"
            onClick={() => setSelectedItem(item)}
          >
            <span className={`tag ${item.type.toLowerCase()}`}>
              {item.type}
            </span>
            <h3>{item.name}</h3>
            <p>{item.description.substring(0, 100)}...</p>
          </div>
        ))}
      </div>

      {/* Sliding Panel */}
      <div className={`panel ${selectedItem ? "open" : ""}`}>
        <button className="close-btn" onClick={() => setSelectedItem(null)}>
          ✕
        </button>
        {selectedItem && (
          <div className="panel-content">
            <h2>{selectedItem.name}</h2>
            <span className={`tag ${selectedItem.type.toLowerCase()}`}>
              {selectedItem.type}
            </span>
            <p>{selectedItem.description}</p>
          </div>
        )}
      </div>

      <div className="footer">
        Copyright © 2025. All rights reserved.
      </div>
    </div>
  );
}
