import React from 'react'

export default function SearchBar({searchTerm,onSearch}) {
  return (
    <input type="text"
    placeholder='Search contacts...'
    value={searchTerm}
    onChange={(e)=> onSearch(e.target.value)}
    />
  )
}
