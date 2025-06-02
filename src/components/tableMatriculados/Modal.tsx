import React, { Dispatch, SetStateAction } from 'react';
import { Button } from "@/components/ui/button";

interface ModalProps {
  open: boolean;
  onClose: () => void;
}

const ModalSendGmail: React.FC<ModalProps> = ({ open, onClose}) => {

  return (
    <div style={{ display: open ? 'flex' : 'none' }}>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white p-6 rounded shadow-lg">
                <button className="absolute top-2 right-2" onClick={onClose}>
                    X
                </button>
                <div className="p-4 text-center">
                    <h2 className="text-lg font-bold text-green-600 mb-2">¡Certificado enviado correctamente!</h2>
                    <p>El certificado ha sido enviado.</p>
                    <Button className="mt-4" onClick={onClose}>
                        Cerrar
                    </Button>
                </div>
            </div>
        </div>
    </div>
    
  );
};

export default ModalSendGmail;