import {
  AnimatePresence,
  motion,
} from "framer-motion";

import {
  X,
} from "lucide-react";

import type {
  NavigationItem,
} from "@/types/navigation.types";

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  items: NavigationItem[];
}

export function MobileDrawer({
  open,
  onClose,
  items,
}: MobileDrawerProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="
              fixed
              inset-0
              z-40
              bg-black/50
            "
            onClick={onClose}
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              duration: 0.25,
            }}
            className="
              fixed
              right-0
              top-0
              z-50
              flex
              h-full
              w-75
              flex-col
              bg-white
              p-6
              shadow-2xl
            "
          >
            <div
              className="
                mb-10
                flex
                justify-end
              "
            >
              <button
                onClick={onClose}
              >
                <X size={28} />
              </button>
            </div>

            <nav
              className="
                flex
                flex-col
                gap-6
              "
            >
              {items.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className="
                    text-lg
                    font-medium
                  "
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}