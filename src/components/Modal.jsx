 
 function Modal({ isOpen, onClose, onConfirm, message }) {
 if (!isOpen) return null;

  return (
    <div className="relative bg-white rounded-xl shadow-md p-6 w-96 mx-auto mt-10">
      <div className="bg-white rounded-xl p-6 w-96">
        <p className="text-gray-800 text-lg mb-4">{message}</p>
        <div className="flex justify-end gap-3">
          <button
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            onClick={onConfirm}
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
}
export default Modal ;