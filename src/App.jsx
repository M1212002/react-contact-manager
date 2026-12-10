import { useState, useEffect } from 'react'
import './App.css'
import ContactList from './components/ContactList'
import ContactForm from './components/ContactForm'
import ContactCard from './components/ContactCard'
import ContactStats from './components/ContactStats'
import ContactDetails from './components/ContactDetails'
import Modal from './components/Modal'

const initialContacts = [{id:1, name : "ahmed" , phone:"01025463389" , email:"ahmed@gmail.com", category :"Friends",isFavorite:false},
  {id:2, name : "ali" , phone:"01025467389" , email:"ali@gmail.com", category :"Family",isFavorite:true},
   {id:3, name : "mona" , phone:"01028467389" , email:"mona@gmail.com", category :"Work",isFavorite:false},
   {id:4, name : "sama" , phone:"01028467789" , email:"sama@gmail.com", category :"Friends",isFavorite:false},
   {id:5, name : "amer" , phone:"01028467384" , email:"amer@gmail.com", category :"Family",isFavorite:false},
]

function App() {
  const [contacts, setContacts] = useState(()=>{
    const savedContacts = localStorage.getItem("contacts")

    return savedContacts ? JSON.parse(savedContacts) : initialContacts
  })

  const [showForm,setShowForm] = useState(false)

  const [editingContact,setEditingContact] = useState(null)

  const [searchTerm,setSearchTerm] = useState("")

  const [selectedCategory, setSelectedCategory] = useState("All")

  const [selectedContact,setSelectedContact] = useState(null)

  const [sortBy , setSortBy] = useState("name")

  const [message,setMessage] = useState("")

  useEffect(()=> {
    if(!message) return 

    const timer = setTimeout(()=>{
      setMessage("")
    },3000)
    return ()=> clearTimeout(timer)
  },[message])

  const showMessage = (text)=>{setMessage(text)}

  const handleAddContact = (newContact) =>{
  const contact = {
    id: crypto.randomUUID(),
    ...newContact,
    isFavorite:false,
    createdAt: Date.now()
  }

  setContacts(prev =>[...prev,contact])
  showMessage("Contact added successfully!")
  setShowForm(false)
}

const handleDeleteContact = (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this contact?")
  if (confirmDelete){
    setContacts(prev =>prev.filter(contact=>contact.id !== id))
  }
  showMessage("Contact deleted successfully")
}

const handleEditContact = (contact)=>{
  setEditingContact(contact)
  setShowForm(true)
} 


const handleUpdateContact = (updatedContact) =>{
  setContacts(prev=>prev.map(contact=>contact.id === editingContact.id?{...contact,...updatedContact} : contact)) 
  setEditingContact(null)
  showMessage("Contact updated successfully!")
  setShowForm(false)
}

const handleToggleFavorite = (id) =>{
  setContacts(prev => prev.map(contact => contact.id === id ? {...contact,isFavorite: !contact.isFavorite} : contact))}

  
const filteredContacts = contacts.filter(contact => {
  const search = searchTerm.toLowerCase().trim()

  const matchesSearch =
    contact.name.toLowerCase().includes(search) ||
    contact.phone.includes(search) ||
    contact.email.toLowerCase().includes(search)

  const matchesCategory =
    selectedCategory === "All" ||
    (selectedCategory === "Favorites"
      ? contact.isFavorite
      : contact.category === selectedCategory)

  return matchesSearch && matchesCategory
})

const sortedContacts = [...filteredContacts].sort((a,b) => {
  if (sortBy === "name"){
    return a.name.localeCompare(b.name)
  }

  if(sortBy === "newest"){
    return b.id > a.id ? 1 : -1
  }

   if(sortBy === "oldest"){
    return a.id > b.id ? 1 : -1
  }

  return 0
})

const handleCloseForm = ()=>{
  setShowForm(false)
  setEditingContact(null)
}

useEffect(()=>{
  localStorage.setItem("contacts",JSON.stringify(contacts))},[contacts])

  return (
    <>
    <div className='app-container'>

    
    <h1>Contact Manager</h1>

    {message && (<p className='success-message'>{message}</p>)}

    <ContactStats contacts={contacts}/>

    <div className='toolbar'>

    
    <input type="text"
    placeholder='Search by name , phone or email...'
    value={searchTerm}
    onChange={(e)=> setSearchTerm(e.target.value)}
    />

    <select value={selectedCategory} onChange={(e)=>setSelectedCategory(e.target.value)}>
      <option value="All">All</option>
      <option value="Family">Family</option>
      <option value="Friends">Friends</option>
      <option value="Work">Work</option>
      <option value="Favorites">Favorites</option>
    </select>

     <select value={sortBy} onChange={(e)=>setSortBy(e.target.value)}>
      <option value="name">Name (A-Z)</option>
      <option value="newest">Newest First</option>
      <option value="oldest">Oldest First</option>
    </select>


    <button onClick={()=> {setEditingContact(null); setShowForm(true) }}>Add Contact</button>

    </div>

     {showForm && (<Modal title={editingContact ? "Edit Contact" : "Add Contact"} onClose={handleCloseForm}> <ContactForm key={editingContact?.id ?? "new"} 
     initialData={editingContact} 
     onUpdateContact={handleUpdateContact} 
     onAddContact={handleAddContact} 
     onClose={handleCloseForm} 
     contacts={contacts}/> </Modal>)}

    <ContactList filteredContacts={sortedContacts} onDelete={handleDeleteContact} onEdit={handleEditContact} onToggleFavorite={handleToggleFavorite} onViewDetails={setSelectedContact}/>

    {selectedContact && (<Modal title="contact-details" onClose={()=> setSelectedContact(null)}>
         <ContactDetails contact={selectedContact} onClose={()=>{setSelectedContact(null)}}/>
    </Modal>)}
   
    {/* <ContactCard key={contact.id} onDelete={onDelete} contact={contact}/> */}
   </div>
    </>
  )
}

export default App
