"use client";
import { cn } from "@/lib/utils";
import { IconMenu2, IconX } from "@tabler/icons-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";

import React, { useRef, useState } from "react";

import { Button } from "../retroui/Button";


interface NavbarProps {
  children: React.ReactNode;
  className?: string;
}

interface NavBodyProps {
  children: React.ReactNode;
  className?: string;
  visible?: boolean;
}

interface NavItemsProps {
  items: {
    name: string;
    link: string;
  }[];
  className?: string;
  onItemClick?: () => void;
}

interface MobileNavProps {
  children: React.ReactNode;
  className?: string;
  visible?: boolean;
}

interface MobileNavHeaderProps {
  children: React.ReactNode;
  className?: string;
}

interface MobileNavMenuProps {
  children: React.ReactNode;
  className?: string;
  isOpen: boolean;
  onClose: () => void;
}

export const Navbar = ({ children, className }: NavbarProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const [visible, setVisible] = useState<boolean>(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 100) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  });

  return (

    
    <motion.div
      ref={ref}
      className={cn("sticky inset-x-0 top-4 z-40 w-full px-4", className)}
    >
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(
              child as React.ReactElement<{ visible?: boolean }>,
              { visible },
            )
          : child,
      )}
    </motion.div>
  );
};

export const NavBody = ({ children, className, visible }: NavBodyProps) => {
  return (
    <motion.div
      animate={{
        backdropFilter: visible ? "blur(16px)" : "blur(0px)",
        boxShadow: visible
          ? "0 0 24px rgba(34, 42, 53, 0.06), 0 1px 1px rgba(0, 0, 0, 0.05), 0 0 0 1px rgba(34, 42, 53, 0.04), 0 0 4px rgba(34, 42, 53, 0.08), 0 16px 68px rgba(47, 48, 55, 0.05), 0 1px 0 rgba(255, 255, 255, 0.1) inset"
          : "none",
        width: visible ? "65%" : "100%",
        y: visible ? 16 : 0,
      }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 50,
      }}
      style={{
        minWidth: "680px",
      }}
      className={cn(
        "relative z-[60] mx-auto hidden w-full max-w-9xl flex-row items-center justify-between self-start rounded-2xl px-6 py-3 shadow-md lg:flex pointer-events-auto bg-[#fff9f0]",
        visible
          ? "border-2 border-black "
          : "border border-transparent",
        className,
      )}
    >
      {children}
    </motion.div>
  );
};

export const NavItems = ({ items, className, onItemClick }: NavItemsProps) => {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="flex-1 flex justify-center">
      <motion.div
        onMouseLeave={() => setHovered(null)}
        className={cn(
          "flex items-center gap-3 lg:gap-2",
          className,
        )}
      >
        {items.map((item, idx) => (
          <a
            onMouseEnter={() => setHovered(idx)}
            onClick={onItemClick}
            className="relative px-4 py-2 text-sm font-head tracking-tight text-black"
            key={`link-${idx}`}
            href={item.link}
          >
            <span>{item.name}</span>
            {hovered === idx && (
              <motion.div
                layoutId="underline"
                className="absolute bottom-1.5 left-1/2 h-[3px] w-8 -translate-x-1/2 rounded-full bg-primary"
              />
            )}
          </a>
        ))}
      </motion.div>
    </div>
  );
};

export const MobileNav = ({ children, className, visible }: MobileNavProps) => {
  return (
    <motion.div
      animate={{
        y: visible ? 10 : 0,
      }}
      className={cn(
        "relative z-50 mx-auto flex w-full max-w-[calc(100vw-2rem)] flex-col items-center justify-between rounded-2xl border-2 border-black  px-5 py-3 shadow-md lg:hidden bg-[#fff9f0]",
        visible && "backdrop-blur-md",
        className,
      )}
    >
      {children}
    </motion.div>
  );
};

export const MobileNavHeader = ({
  children,
  className,
}: MobileNavHeaderProps) => {
  return (
    <div
      className={cn(
        "flex w-full flex-row items-center justify-between",
        className,
      )}
    >
      {children}
    </div>
  );
};

export const MobileNavMenu = ({
  children,
  className,
  isOpen,
  onClose,
}: MobileNavMenuProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className={cn(
            "absolute inset-x-0 top-[68px] z-50 w-full rounded-3xl border-2 border-black  p-8 shadow-xl bg-[#fff9f0]",
            className,
          )}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const MobileNavToggle = ({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) => {
  return isOpen ? (
    <IconX className="text-black dark:text-white" onClick={onClick} />
  ) : (
    <IconMenu2 className="text-black dark:text-white" onClick={onClick} />
  );
};

export const NavbarLogo = () => {
  return (
    <>
      <link
        href="https://fonts.cdnfonts.com/css/agustina"
        rel="stylesheet"
      />
      <a
        href="/"
        className="relative z-20 flex items-center"
      >
        <span style={{ fontFamily: 'serif' }} className="text-black/40 font-bold italic text-xl sm:text-2xl lg:text-3xl">{"< "}</span>
        <span style={{ fontFamily: 'Agustina' }} className="text-black mx-1 text-xl sm:text-2xl lg:text-3xl">Atharv Patil</span>
        <span style={{ fontFamily: 'serif' }} className="text-black/40 font-bold italic text-xl sm:text-2xl lg:text-3xl">{" />"}</span>
      </a>
    </>
  );
};
