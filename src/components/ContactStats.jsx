import React from 'react'

export default function ContactStats({contacts}) {

    const totalContacts = contacts.length
    const totalFavorites = contacts.filter(contact => contact.isFavorite).length
    const totalFriends = contacts.filter(contact => contact.category === "Friends").length
    const totalFamily = contacts.filter(contact => contact.category === "Family").length
    const totalWork = contacts.filter(contact => contact.category === "Work").length



  return (
    <div className='stats-container'>

        <div className='stat-card'>
    <h3>Total contacts</h3>
    <p>{totalContacts}</p>
        </div>

         <div className='stat-card'>
    <h3>Total Favorites</h3>
    <p>{totalFavorites}</p>
        </div>

         <div className='stat-card'>
    <h3>Friends</h3>
    <p>{totalFriends}</p>
        </div>

         <div className='stat-card'>
    <h3>Family</h3>
    <p>{totalFamily}</p>
        </div>

         <div className='stat-card'>
    <h3>Work</h3>
    <p>{totalWork}</p>
        </div>


    </div>
  )
}
