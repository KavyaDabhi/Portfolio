import { useEffect, useRef } from 'react';

function CustomCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;

    if (!cursor) {
      return undefined;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const supportsFinePointer = window.matchMedia('(pointer: fine)').matches;

    if (prefersReducedMotion || !supportsFinePointer) {
      return undefined;
    }

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let frameId = 0;

    const onMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      cursor.classList.add('is-visible');
    };

    const onDown = () => cursor.classList.add('is-pressed');
    const onUp = () => cursor.classList.remove('is-pressed');
    const onLeave = () => cursor.classList.remove('is-visible');
    const onEnterInteractive = () => cursor.classList.add('is-active');
    const onLeaveInteractive = () => cursor.classList.remove('is-active');

    const animate = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      frameId = window.requestAnimationFrame(animate);
    };

    const interactiveElements = Array.from(
      document.querySelectorAll('a, button, [data-cursor="focus"]'),
    );

    interactiveElements.forEach((element) => {
      element.addEventListener('mouseenter', onEnterInteractive);
      element.addEventListener('mouseleave', onLeaveInteractive);
    });

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);
    frameId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      interactiveElements.forEach((element) => {
        element.removeEventListener('mouseenter', onEnterInteractive);
        element.removeEventListener('mouseleave', onLeaveInteractive);
      });
    };
  }, []);

  return (
    <div className="custom-cursor" ref={cursorRef}>
      <span className="custom-cursor__core" />
    </div>
  );
}

export default CustomCursor;
