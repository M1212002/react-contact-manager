import React from 'react'
import ContactCard from './ContactCard'

export default function ContactList({filteredContacts,onToggleFavorite,onEdit,onDelete,onViewDetails}) {
  return (
    <div className='contact-list'>
      {filteredContacts.length > 0 ?   (filteredContacts.map(contact=>(<ContactCard 
      key={contact.id} 
      onEdit={onEdit} 
      onDelete={onDelete} 
      contact={contact} 
      onToggleFavorite={onToggleFavorite} 
      onViewDetails={onViewDetails}/>))) : 
      
      (<p className='no-contacts'>No contacts found!</p>) }
      
    </div>
  )
}
