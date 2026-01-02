"use client";

import { Modal, ModalBody, ModalFooter, ModalHeader } from "flowbite-react";
import { useRef } from "react";
import useClickOutside from "../Hooks/useClickOutside";

export default function Model({ open, onClose, title, children, footer, customClass }) {
  const modalRef = useRef(null);

  // ✅ Close modal when clicking outside the content box
  useClickOutside(modalRef, onClose);

  return (
    <Modal
      show={open}
      onClose={onClose}
      dismissible={false}
      className="bg-[#000000bd] flex items-center justify-center p-4"
    >
      <div
        ref={modalRef}
        className={`
          ${customClass}
          rounded-xl 
          shadow-2xl
          max-h-[90vh]
          sm:max-h-[80vh]
          w-full
          max-w-[95%]
          sm:max-w-2xl
          mx-auto
          flex flex-col
          modal-purple-theme
        `}
        style={{
          backgroundColor: 'var(--theme-modal, var(--purple-modal))',
          border: '2px solid var(--theme-border-light, var(--pink-light))',
        }}
      >
        {/* ✅ Header */}
        <ModalHeader 
          className="sticky top-0 z-10 flex items-center justify-between p-4 sm:p-6 border-b border-opacity-30"
          style={{ 
            borderColor: 'var(--theme-border-light, #E0BBE4)',
            backgroundColor: 'var(--theme-modal, var(--purple-modal))'
          }}
        >
          <h2 className="text-lg sm:text-2xl font-bold text-white pr-2">{title}</h2>
          <button
            onClick={onClose}
            className="text-white transition-colors text-2xl sm:text-3xl font-bold leading-none flex-shrink-0"
            style={{ 
              color: 'var(--textcolor)',
              '--hover-color': 'var(--theme-accent-light, var(--pink-light))'
            }}
            onMouseEnter={(e) => e.target.style.color = 'var(--theme-accent-light, var(--pink-light))'}
            onMouseLeave={(e) => e.target.style.color = 'var(--textcolor)'}
            aria-label="Close modal"
          >
            ×
          </button>
        </ModalHeader>

        {/* ✅ Body: Scrollable */}
        <ModalBody 
          className="overflow-y-auto flex-1 p-4 sm:p-6 text-white leading-relaxed text-sm sm:text-base"
          style={{ backgroundColor: 'var(--theme-modal, var(--purple-modal))' }}
        >
          {children}
        </ModalBody>

        {/* ✅ Footer */}
        {footer && (
          <ModalFooter 
            className="sticky bottom-0 z-10 border-t border-opacity-30 p-3 sm:p-4 flex justify-center"
            style={{ 
              borderColor: 'var(--theme-border-light, #E0BBE4)',
              backgroundColor: 'var(--theme-modal, var(--purple-modal))'
            }}
          >
            {footer}
          </ModalFooter>
        )}
      </div>
    </Modal>
  );
}
