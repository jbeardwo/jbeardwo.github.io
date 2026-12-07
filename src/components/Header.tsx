import { useState, useEffect } from 'react';
import { motion, type Variants, type Transition } from 'framer-motion';
import './Header.css';

interface HeaderProps {
  shouldAnimateFanOut?: boolean;
  onPortraitClick: () => void;
}

function Header({ shouldAnimateFanOut = false, onPortraitClick }: HeaderProps) {
  const [animateIcons, setAnimateIcons] = useState(false);

  useEffect(() => {
    const iconTimer = setTimeout(() => {
      setAnimateIcons(true);
    }, 900);

    return () => {
      clearTimeout(iconTimer);
    };
  }, [shouldAnimateFanOut]);

  //states for icons' hover text
  const hoverTextVariants: Variants = {
    rest: { opacity: 0, y: -5, transition: { duration: 0.2, ease: "easeOut" } },
    hover: { opacity: 1, y: 0, transition: { duration: 0.2, ease: "easeIn" } }
  };

  const ovalContainerProps = shouldAnimateFanOut
    ? {
      initial: { width: 45, x: -3 },
      animate: animateIcons ? { width: 247, x: "-3px" } : undefined,
      transition: { type: "spring", duration: .5, bounce: 0 } as Transition
    }
    : {
      initial: { width: 247, x: -3 },
    };

  const getIconProps = (initialXOffset: string) => {
    return shouldAnimateFanOut
      ? {
        initial: { x: initialXOffset },
        animate: animateIcons ? { x: "0px" } : undefined,
        transition: {
          type: "spring",
          stiffness: 200,
          damping: 15,
          bounce: 0
        } as Transition
      }
      : {
        initial: { x: "0px" },
      };
  };

  return (
    <motion.div
      className="page-header"
    >
      <motion.div
        className="oval-container"
        {...ovalContainerProps}
      >

        {/* portrait */}
        <motion.div
          className="icon-hover-wrapper portrait-description"
          whileHover="hover"
          initial="rest"
          onClick={onPortraitClick}
        >
          <motion.img src="/images/me-square.jpg"
            className="icon portrait"
            {...getIconProps("96px")}
          ></motion.img>
          <motion.p
            className="icon-description"
            variants={hoverTextVariants}
          >
            About me!
          </motion.p>
        </motion.div>

        {/* github */}
        <a href="https://github.com/jbeardwo" target="_blank" rel="noopener noreferrer">
          <motion.div
            className="icon-hover-wrapper"
            whileHover="hover"
            initial="rest"
          >
            <motion.img src="/github-fill.svg"
              className="icon"
              {...getIconProps("46px")}
            ></motion.img>
            <motion.p
              className="icon-description"
              variants={hoverTextVariants}
            >
              GitHub Profile
            </motion.p>
          </motion.div>
        </a>

        {/* linkedin */}
        <a href="https://www.linkedin.com/in/john-beardwood/" target="_blank" rel="noopener noreferrer">
          <motion.div
            className="icon-hover-wrapper"
            whileHover="hover"
            initial="rest"
          >
            <motion.img src="/linkedin-box-fill.svg"
              className="icon"
              {...getIconProps("-2px")}
            ></motion.img>
            <motion.p
              className="icon-description"
              variants={hoverTextVariants}
            >
              LinkedIn Profile
            </motion.p>
          </motion.div>
        </a>

        {/* Resume */}
        <a href="/John-Beardwood-Resume.pdf" target="_blank" rel="noopener noreferrer">
          <motion.div
            className="icon-hover-wrapper"
            whileHover="hover"
            initial="rest"
          >
            <motion.img src="/file-pdf-2-fill.svg"
              className="icon"
              {...getIconProps("-50px")}
            ></motion.img>
            <motion.p
              className="icon-description"
              variants={hoverTextVariants}
            >
              Professional Resume
            </motion.p>
          </motion.div>
        </a>

        {/* email */}
        <a href="mailto:jfwbeardwood@gmail.com">
          <motion.div
            className="icon-hover-wrapper"
            whileHover="hover"
            initial="rest"
          >
            <motion.img src="/mail-fill.svg"
              className="icon"
              {...getIconProps("-98px")}
            ></motion.img>
            <motion.p
              className="icon-description"
              variants={hoverTextVariants}
            >
              jfwbeardwood@gmail.com
            </motion.p>
          </motion.div>
        </a>
      </motion.div>

    </motion.div>
  );
}

export default Header;
