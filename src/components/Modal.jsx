import React from 'react'

export default function Modal({children,onClose,title}) {
    const hansdleBackdropClick = (e) =>{
        if(e.target === e.currentTarget){
            onClose()
        }
    }
  return (
    <>
        <div className='modal-backdrop' onClick={hansdleBackdropClick}>
            <div className='modal-content' role="dialog" aria-modal="true" aria-label={title}>
                <div className='modal-header'>
                    <h2>{title}</h2>
                    <button type='button' onClick={onClose}>x</button>
                </div>
                {children}
            </div>
        </div>
    </>
    
  )
}
