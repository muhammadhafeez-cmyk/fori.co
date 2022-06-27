import {useEffect, useState, useMemo} from 'react';


// function to see if is in view port
function useIsInViewport(ref) {
    const [isIntersecting, setIsIntersecting] = useState(false);
  
    const observer = useMemo(
      () =>
        new IntersectionObserver(([entry]) =>
          setIsIntersecting((prev)=>{
            return entry.isIntersecting
          }),
        ),
      [],
    );
  
  
  
  
  
  
  
  //  USeEffect
    useEffect(() => {
      observer.observe(ref.current);
  
      return () => {
        observer.disconnect();
      };
    }, [ref, observer]);
  
    return isIntersecting;
  }
  
export default  useIsInViewport;