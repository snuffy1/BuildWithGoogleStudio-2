import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    
    if (!cursor || !follower) return;

    const onMouseMove = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: 'power2.out'
      });
      
      gsap.to(follower, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.5,
        ease: 'power2.out'
      });

      const target = e.target as HTMLElement;
      const isProjectItem = target.closest('.project-item');
      
      if (isProjectItem) {
        gsap.to(follower, { 
          scale: 3, 
          backgroundColor: 'rgba(0, 255, 0, 0.1)', 
          border: 'none', 
          duration: 0.3 
        });
        gsap.to(cursor, { scale: 0, duration: 0.3 });
        if (follower) follower.innerHTML = '<span class="font-mono text-[4px] uppercase tracking-widest">View</span>';
      } else {
        gsap.to(follower, { 
          scale: 1, 
          backgroundColor: 'transparent', 
          border: '1px solid black', 
          duration: 0.3 
        });
        gsap.to(cursor, { scale: 1, duration: 0.3 });
        if (follower) follower.innerHTML = '';
      }
    };

    const onMouseDown = () => {
      gsap.to([cursor, follower], { scale: 0.8, duration: 0.2 });
    };

    const onMouseUp = () => {
      gsap.to([cursor, follower], { scale: 1, duration: 0.2 });
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-3 h-3 bg-accent rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2"
      />
      <div
        ref={followerRef}
        className="fixed top-0 left-0 w-12 h-12 border border-black rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
      />
    </>
  );
};
