import React, { useState } from 'react';

export default function Blog({ resume }) {
  if (!resume) return <div className="loading">Loading...</div>;

  const [expandedPosts, setExpandedPosts] = useState({});

  const toggleExpanded = (postId) => {
    setExpandedPosts(prev => ({
      ...prev,
      [postId]: !prev[postId]
    }));
  };

  const blogPosts = [
    {
      id: 1,
      title: "Introduction to MERN Stack",
      date: "2025-01-15",
      excerpt: "Explore the power of MongoDB, Express.js, React.js, and Node.js in building full-stack web applications.",
      content: "The MERN stack is a popular choice for developers looking to build dynamic web applications. MongoDB provides a flexible NoSQL database, Express.js handles server-side logic, React.js creates interactive user interfaces, and Node.js powers the backend. This combination allows for rapid development and scalable solutions."
    },
    {
      id: 2,
      title: "Java Best Practices for Modern Development",
      date: "2025-01-10",
      excerpt: "Learn essential Java programming practices to write clean, efficient, and maintainable code.",
      content: "Java remains a cornerstone of enterprise development. Key practices include using object-oriented principles, proper exception handling, leveraging collections effectively, and implementing debugging techniques. Following these practices ensures code that is robust, scalable, and easy to maintain."
    },
    {
      id: 3,
      title: "Building Real-Time Applications with Web Technologies",
      date: "2025-01-05",
      excerpt: "Discover how to create responsive and interactive web apps that update in real-time.",
      content: "Real-time applications enhance user experience by providing instant updates. Technologies like WebSockets, Server-Sent Events, and frameworks like Socket.io enable bidirectional communication between client and server. This is crucial for applications requiring live data, chat features, or collaborative tools."
    }
  ];

  return (
    <div className="page blog" aria-labelledby="blog-heading">
      <section className="blog-section fade-in">
        <h1 id="blog-heading" className="blog-title">Blog</h1>
        <p className="blog-intro">Sharing insights on software development, technology trends, and personal experiences in the world of programming.</p>
        <div className="blog-posts">
          {blogPosts.map(post => (
            <article key={post.id} className={`blog-post glass-card ${expandedPosts[post.id] ? 'expanded' : ''}`}>
              <h2 className="post-title">{post.title}</h2>
              <time className="post-date" dateTime={post.date}>{new Date(post.date).toLocaleDateString()}</time>
              <p className="post-excerpt">{post.excerpt}</p>
              <button onClick={() => toggleExpanded(post.id)} className="read-more-btn">
                {expandedPosts[post.id] ? 'Read Less' : 'Read More'}
              </button>
              <div className="post-content" aria-hidden={!expandedPosts[post.id]}>
                <p>{post.content}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
