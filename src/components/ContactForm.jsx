import React, { useState } from 'react'

export default function ContactForm({initialData,onUpdateContact,onAddContact,onClose,contacts}) {

    const [formData,setFormData] = useState({
        name: initialData?.name || "",phone:initialData?.phone || "",email:initialData?.email || "",category:initialData?.category || "Friends"
    })

    const [errors,setErrors] = useState({})

    const handleChange = (e)=>{
        const {name,value} = e.target

    setFormData (prev =>({
        ...prev,[name]:value
    }))
}

const validateForm = ()=>{
    const newErrors = {}
    
    if (!formData.name.trim()){
        newErrors.name = "Name is required"
    }

    if(!formData.phone.trim()){
        newErrors.phone = "Phone is required"
    }
    else if(!/^\d{11}$/.test(formData.phone)){
        newErrors.phone = "Phone must contain exactly 11 digits"
    }

    if(!formData.email.trim()){
        newErrors.email = "Email is required"
    }
    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)){
        newErrors.email = "Enter a valid email address"
    }

     const existingPhone = contacts.some(contact => contact.phone === formData.phone && 
        contact.id !== initialData?.id
    )

    if(existingPhone){
        newErrors.phone = "This phone number already exists"
    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0

   
}

const handleSubmit = (e)=>{
    e.preventDefault()

    if(!validateForm()) return 

    if(initialData){
        onUpdateContact(formData)
    }else{
        onAddContact(formData)
    }

    // onAddContact
    // onClose()
}

  return (
    <form className="contact-form" onSubmit={handleSubmit}>

        <h2>{initialData?"Edit Contact" : "Add new contact"}</h2>

        <div className='form-group'>

       <label>Name</label>

        <input
        name="name"
        placeholder='Enter name'
        value={formData.name}
        onChange={handleChange}
        required
        />

        {errors.name && <p className='error'>{errors.name}</p>}
         </div>

          <div className='form-group'>

       <label>Phone</label>

        <input
        type="tel"
        name="phone"
        placeholder='Enter phone number'
        value={formData.phone}
        onChange={handleChange}
        required
        />
         {errors.phone && <p className='error'>{errors.phone}</p>}
        </div>

        
          <div className='form-group'>

       <label>Email</label>

        <input
        name="email"
        placeholder='Enter email'
        value={formData.email}
        onChange={handleChange}
        type="text"
        />
         {errors.email && <p className='error'>{errors.email}</p>}
</div>

<div className='form-group'>

       <label>Category</label>

        

        <select name="category" value={formData.category} onChange={handleChange}>
            <option value="Family">Family</option>
            <option value="Friends">Friends</option>
            <option value="Work">Work</option>
        </select>

        </div>

        <div className='form-buttons'>
            <button type="submit" >{initialData ? "Save changes" : "Add contact"}</button>
            <button type="button" onClick={onClose}>Cancel</button>
        </div>

        

    </form>
  )
}
