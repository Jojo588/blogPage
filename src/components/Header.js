import React from 'react'
import {Search} from 'lucide-react'

const Header = ({search,setSearch}) => {
  return (
    <header>
        <h1>
            my blog posts
        </h1>
        <div className='search'>
          <Search />
        <input
        type='text'
        placeholder='search blog posts...'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
       />
        </div>
    </header>
  )
}

export default Header