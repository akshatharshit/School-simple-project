import { useEffect, useState, useRef } from "react";

export default function useScrollSpy(sectionIds) {
  const [active, setActive] = useState("");
  
  // Use a ref to store the observer to avoid re-creation
  const observer = useRef(null);

  useEffect(() => {
    // 1. Cleanup previous observer if it exists
    if (observer.current) observer.current.disconnect();

    // 2. Define the observer logic
    observer.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // If the section is intersecting (visible in our defined area)
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        // rootMargin defines the "trigger zone". 
        // "-20% 0% -70% 0%" means the section becomes "active" 
        // when it hits the top 20%-30% of the screen.
        rootMargin: "-25% 0% -65% 0%",
        threshold: 0,
      }
    );

    // 3. Start observing each section
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.current.observe(el);
    });

    // 4. Cleanup on unmount
    return () => {
      if (observer.current) observer.current.disconnect();
    };
  }, [sectionIds]); // Re-run if sectionIds change

  return active;
}