import React, { useRef, useEffect, useState } from "react";

const GooeyNav = ({ items, animationTime = 600, particleCount = 15 }) => {
  const navRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleClick = (index) => {
    setActiveIndex(index);
  };

  useEffect(() => {
    // Example effect using useRef and animationTime
    const nav = navRef.current;
    if (!nav) return;

    // Just a simple animation example: highlight active link
    const activeLink = nav.children[activeIndex];
    if (activeLink) {
      activeLink.style.transition = `all ${animationTime}ms ease`;
      activeLink.style.transform = "scale(1.2)";
      const timer = setTimeout(() => {
        activeLink.style.transform = "scale(1)";
      }, animationTime);

      return () => clearTimeout(timer);
    }
  }, [activeIndex, animationTime]);

  return (
    <nav ref={navRef} style={{ display: "flex", gap: "1rem" }}>
      {items.map((item, index) => (
        <a
          key={index}
          href={item.href}
          onClick={() => handleClick(index)}
          style={{
            padding: "0.5rem 1rem",
            borderRadius: "9999px",
            backgroundColor: activeIndex === index ? "white" : "gray",
            color: activeIndex === index ? "black" : "white",
            textDecoration: "none",
            cursor: "pointer",
          }}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
};

export default GooeyNav;
