"use client"
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

function ModalBox({children, label, icon, title, variant}) {
  const [show, setShow] = useState(false);

  return (
    <>
      <Button variant={variant} onClick={() => setShow(true)}>
        {icon} {" "} {label}
      </Button>

      <Modal
        show={show}
        onHide={() => setShow(false)}
        fullscreen
        aria-labelledby="example-custom-modal-styling-title"
      >
        <Modal.Header closeButton>
          <Modal.Title id="example-custom-modal-styling-title">
            {title}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
         {children}
        </Modal.Body>
      </Modal>
    </>
  );
}

export default ModalBox;