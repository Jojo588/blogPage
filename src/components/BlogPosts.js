import React from 'react';

const BlogPosts = ({filteredPosts, currentPage, setCurrentPage}) => {
  const postsPerPage = 6;

  // figure out indexes for slicing
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;

  // slice the BlogList
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  return (
    <div>
      <div className="blog-container">
        {currentPosts.map((blogs, idx) => (
          <div className="blog-card" key={idx}>
            <img src={blogs.image} alt={blogs.title} />
            <div className="blog-content">
              <h3>{blogs.title}</h3>
              <p>{blogs.description}</p>
              <div className="blog-date">
                {blogs.date} | {blogs.category}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* pagination buttons */}
      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={currentPage === i + 1 ? 'activeButton' : ''}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default BlogPosts;
