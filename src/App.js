import React, { useState } from 'react'
import './App.css'
import Header from './components/Header'
import CategoryFilter from './components/CategoryFilter'
import BlogPosts from './components/BlogPosts'
import BlogList from './components/BlogsList.js'

const App = () => {
  const [category, setCategory] = useState('All Categories');
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState('');

  const filteredPosts = BlogList.filter(blogs => {
    const matchesCategory = category === "All Categories" || blogs.category === category;
    const matchesSearch = blogs.title.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      <Header
        search={search}
        setSearch={setSearch}
     />
      <CategoryFilter
        category={category}
        setCategory={setCategory}
        setCurrentPage={setCurrentPage}
      />
      <BlogPosts
      filteredPosts={filteredPosts}
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      />
    </div>
  )
}

export default App