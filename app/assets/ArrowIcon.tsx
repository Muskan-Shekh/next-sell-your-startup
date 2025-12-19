import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const RightArrowIcon: React.FC = () => {
  useEffect(() => {
    gsap.fromTo(
      '#rightArrow',
      { y: '100vh' },
      {
        y: '0',
        scrollTrigger: {
          trigger: '#header', // Arrow stops when the header starts
          start: 'top bottom',
          end: 'top top',
          scrub: true,
        },
      }
    );
  }, []);

  return (
    <svg
      id="rightArrow"
      xmlns="http://www.w3.org/2000/svg"
      width="947"
      height="4418"
      viewBox="0 0 947 4418"
      fill="none"
    >
      <path
        opacity="0.2"
        d="M434.402 4311.49H1162V4413.51L434.402 4417.51C232.792 4396.33 122.574 4206.52 122.574 4104.5V371.799L0 370.818L228 0C230.288 295.935 235.56 3946.19 228.5 4100.01C259.094 4255.4 377.527 4305.6 434.402 4311.49Z"
        fill="#324A8D"
      />
    </svg>
  );
};

const LeftArrowIcon: React.FC = () => {
  useEffect(() => {
    gsap.fromTo(
      '#leftArrow',
      { y: '100vh' },
      {
        y: '0',
        scrollTrigger: {
          trigger: '#header',
          start: 'top bottom',
          end: 'top top',
          scrub: true,
        },
      }
    );
  }, []);

  return (
    <svg
      id="leftArrow"
      xmlns="http://www.w3.org/2000/svg"
      width="949"
      height="4415"
      viewBox="0 0 949 4415"
      fill="none"
      className='absolute'
    >
      <path
        opacity="0.2"
        d="M514.598 4312.48H-213L-210.255 4414.5H514.598C716.208 4393.31 826.426 4207.51 826.426 4105.49V371.799L949 370.818L721 0C718.712 295.935 714.44 3946.68 721.5 4100.5C690.906 4255.89 571.473 4306.59 514.598 4312.48Z"
        fill="#9CD0E6"
      />
    </svg>
  );
};

export { RightArrowIcon, LeftArrowIcon };
