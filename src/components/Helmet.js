import { useEffect } from "react";

export default function Helmet({ children }) {
  useEffect(() => {
    const elements = [];

    // Loop through children and append to head
    children.forEach((child) => {
      if (!child) return;

      const el = document.createElement(child.type);

      // Set attributes
      if (child.props) {
        Object.keys(child.props).forEach((key) => {
          if (key === "children") {
            el.textContent = child.props.children;
          } else {
            el.setAttribute(key, child.props[key]);
          }
        });
      }

      document.head.appendChild(el);
      elements.push(el);
    });

    // Cleanup on unmount
    return () => {
      elements.forEach((el) => el.remove());
    };
  }, [children]);

  return null; // Nothing rendered in body
}
