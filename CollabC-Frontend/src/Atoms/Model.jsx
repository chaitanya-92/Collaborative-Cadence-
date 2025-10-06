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
          bg-ccnav 
          border-2 
          border-orange-200
          shadow-lg
          max-h-[80vh]
          w-full
          mx-auto
          flex flex-col
        `}
      >
        {/* ✅ Header */}
        <ModalHeader className="sticky top-0 bg-ccnav z-10">
          <h2 className="text-xl font-semibold text-[#DCDCDC]">{title}</h2>
        </ModalHeader>

        {/* ✅ Body: Scrollable */}
        <ModalBody className="overflow-y-auto flex-1 p-6 text-[#DCDCDC] text-justify leading-relaxed">
          {children}
        </ModalBody>

        {/* ✅ Footer */}
        {footer && (
          <ModalFooter className="sticky bottom-0 bg-ccnav z-10 border-t-2 border-gray-300 p-4">
            {footer}
          </ModalFooter>
        )}
      </div>
    </Modal>
  );
}
