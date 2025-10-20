import React from 'react'

const CategoryFilter = ({category,setCategory,setCurrentPage}) => {
    const categoryNavs= ['All Categories', 'Tech', 'Travel', 'Food'];
        function handleSetCategory(e){
            setCategory(e.target.textContent)
            setCurrentPage(1);
        }
    return (
    <div>
        <ul className='category-list'>
        {categoryNavs.map((categoryNav,index)=>{
            return(
                <li
                key={index}
                onClick={handleSetCategory}
                className={category===categoryNav?'activeCategory':''}
                >
                    {categoryNav}
                </li>
            )
        })}
        </ul>
    </div>
  )
}

export default CategoryFilter