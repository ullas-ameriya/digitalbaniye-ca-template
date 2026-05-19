import {
  AnimatePresence,
  motion,
} from "framer-motion";

import {
  X,
} from "lucide-react";

import {
  RemoveScroll,
} from "react-remove-scroll";

import type {
  PropsWithChildren,
} from "react";

import { Button } from "./Button";

interface ModalProps
  extends PropsWithChildren {
  open: boolean;
  onClose: () => void;
  title?: string;
}

export function Modal({
  open,
  onClose,
  title,
  children,
}: ModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <RemoveScroll>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="
              fixed
              inset-0
              z-50
              flex
              items-center
              justify-center
              bg-black/50
              p-4
            "
            onClick={onClose}
          >
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.95,
                y: 20,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.95,
                y: 20,
              }}
              transition={{
                duration: 0.2,
              }}
              className="
                relative
                w-full
                max-w-lg
                rounded-lg
                bg-white
                p-6
                shadow-2xl
              "
              onClick={(e) =>
                e.stopPropagation()
              }
            >
              <div
                className="
                  mb-6
                  flex
                  items-center
                  justify-between
                "
              >
                {title && (
                  <h2
                    className="
                      text-2xl
                      font-semibold
                    "
                  >
                    {title}
                  </h2>
                )}

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                >
                  <X size={18} />
                </Button>
              </div>

              {children}
            </motion.div>
          </motion.div>
        </RemoveScroll>
      )}
    </AnimatePresence>
  );
}