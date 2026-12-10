import React from 'react'

export default function ContactCard({contact,onToggleFavorite,onDelete,onEdit,onViewDetails}) {

  const initials = contact.name ?
  contact.name.trim().split(/\s+/)
  .map(word => word[0])
  .join("")
  .toUpperCase() : "?"


  return (
    <>
    <div className='contact-card'>
      <div className='contact-header'>
        <div className='contact-avatar'>
          {initials}
        </div>
        <div className='contact-info'>
           <h3>{contact.name}</h3>
          <span className='category'>{contact.category}</span>
        </div>
         <button onClick={()=>onToggleFavorite(contact.id)} title='Toggle Favorite'>{contact.isFavorite ? '★' : '☆'}</button>
      </div>

      <div className='contact-info-details'>
        <p>☎ {contact.phone}</p>
          <p>✉ {contact.email}</p>
      </div>

      <div className='contact-actions'>

          <button onClick={()=> onViewDetails(contact)}>View Contact</button>

           <button onClick={()=>onEdit(contact)}>Edit</button>

          <button onClick={()=>onDelete(contact.id)}>Delete</button>

      </div>
    </div>
    </>
  )
}
