import React from "react";

interface ModalProps{
    open: boolean;
    onClose: () => void;
}

const ModalVerificacion: React.FC<ModalProps> = ({open, onClose}) => {
    return(
        <div style={{display: open ? 'flex' : 'none'}}>
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                <div className="bg-white p-6 rounded shadow-lg">
                    <button className="bg-red-600 p-4 rounded-md absolute top-2 right-2" onClick={onClose}>
                        X
                    </button>
                    <div>
                        <h2>Este es un mensaje de prueba</h2>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ModalVerificacion;
