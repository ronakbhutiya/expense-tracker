import { createPortal } from 'react-dom'
import "../Style/ConfirmationModal.css"
const ConfirmationModal = ({title,desc,confirmBtnText,onClose,confirm}) => {
  return createPortal(
   <div className={`modal-backdrop `}>
            <div className={`modal  'bg-modal'}`}>
                <h2>{title}</h2>
                <p>{desc}</p>
                <div className="modal-actions">
                    <button className="btn btn-cancel" onClick={onClose} >Cancel</button>
                    <button className="btn btn-delete"onClick={confirm}>{confirmBtnText}</button>
                </div>
            </div>
        </div>,
        document.getElementById('modal')
  )
}

export default ConfirmationModal
