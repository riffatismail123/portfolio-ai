import React from "react";

export default function Footer() {
  return (
    <footer className="py-8 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        © {new Date().getFullYear()} AI Automation Developer. All rights reserved.
      </div>
    </footer>
  );
}
