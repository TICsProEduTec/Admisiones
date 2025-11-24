import React, { Dispatch, SetStateAction } from 'react';
import { FaCheckCircle } from "react-icons/fa";
interface ModalProps {
  open: boolean;
  onClose: () => void;
  text: string;
  buttonClick: (value: boolean) => void;
}

const ModalNotificacionEA: React.FC<ModalProps> = ({ open, onClose, text, buttonClick }) => {
    return (
        <div style={{ display: open ? 'flex' : 'none' }}>
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                <div className="bg-white p-6 rounded shadow-lg">
                    <div>
                        <h2 className="text-lg font-bold">Estudiante {text}</h2>
                        <FaCheckCircle color='green' size={44} />
                        <div className="mt-4 flex justify-end">
                            <button
                            type="button"
                            className="bg-gray-500 text-white py-2 px-4 rounded mr-2"
                            onClick={()=>{
                                onClose();
                                buttonClick(true);
                            }}>
                            Listo
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    
  );
};

export default ModalNotificacionEA;