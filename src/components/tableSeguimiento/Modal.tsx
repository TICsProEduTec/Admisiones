import React, { Dispatch, SetStateAction } from 'react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  numCelular: string;
  selectedObservation: string;
  setSelectedObservation: Dispatch<SetStateAction<string | null>>;
  handleChangeObservation: (x: string, text: string) => void;
}

const ModalObservacion: React.FC<ModalProps> = ({ open, onClose, numCelular, selectedObservation, setSelectedObservation, handleChangeObservation }) => {

  return (
    <div style={{ display: open ? 'flex' : 'none' }}>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
        <div className="bg-white p-6 rounded shadow-lg">
          <button className="absolute top-2 right-2" onClick={onClose}>
            X
          </button>
          <div>
            <h2 className="text-lg font-bold">Cambiar observación de : {numCelular}</h2>
            <p className="text-sm mt-2 text-gray-500">Ingrese la nueva observación:</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleChangeObservation(numCelular, selectedObservation || "");
              }}
            >
              <textarea
                className="w-full p-2 border rounded mt-4"
                value={selectedObservation || ""}
                onChange={(e) => setSelectedObservation(e.target.value)}
              />
              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  className="bg-gray-500 text-white py-2 px-4 rounded mr-2"
                  onClick={onClose}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="bg-blue-500 text-white py-2 px-4 rounded"
                >
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
    
  );
};

export default ModalObservacion;