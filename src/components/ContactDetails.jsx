import React from 'react'

export default function ContactDetails({contact,onClose}) {
    if(!contact) return null

  return (
    <>
    <div className='contact-details'>
        <h2>Contact Details</h2>

        <p><strong>Name: </strong>{contact.name}</p>
        <p><strong>Phone: </strong>{contact.phone}</p>
        <p><strong>Email: </strong>{contact.email}</p>
        <p><strong>Category: </strong>{contact.category}</p>

        <p>
            <strong>Favorite: </strong>{" "}
            {contact.isFavorite ? "Yes ★" : "No ☆"}
        </p>

        <button onClick={onClose}>Close</button>
    </div>
    </>
  )
}
