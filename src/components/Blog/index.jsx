import {useState} from 'react'
import {useSelector, useDispatch} from 'react-redux'
import {addBlogPost} from '../../actions/blogActions'
import BlogItem from '../BlogItem'
import BlogCategorySelector from '../BlogCategorySelector'
import './index.css'

const Blog = () => {
  const [title, setTitle] = useState('')
  const [subtitle, setSubtitle] = useState('')
  const [url, setUrl] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')
  const [viewPosts, setViewPosts] = useState(false)

  const posts = useSelector(state => state.blog.posts)
  const selectedCategory = useSelector(state => state.category.selectedCategory)
  const dispatch = useDispatch()

  const handlePost = () => {
    const newPost = {title, subtitle, url, description, category}
    dispatch(addBlogPost(newPost))
    setTitle('')
    setSubtitle('')
    setUrl('')
    setDescription('')
    setCategory('')
  }

  const handleViewPosts = () => {
    setViewPosts(!viewPosts)
  }

  const filteredPosts = selectedCategory
    ? posts.filter(post => post.category === selectedCategory)
    : posts

  return (
    <div className="blog-container">
      <div className="blog-form">
        <h1>Create a New Blog Post</h1>
        <input
          type="text"
          className="blog-input"
          placeholder="Enter Post Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <input
          type="text"
          className="blog-input"
          placeholder="Enter Post Subtitle"
          value={subtitle}
          onChange={e => setSubtitle(e.target.value)}
        />
        <input
          type="text"
          className="blog-input"
          placeholder="Enter Image URL"
          value={url}
          onChange={e => setUrl(e.target.value)}
        />
        <textarea
          className="blog-textarea"
          placeholder="Enter Post Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />
        <select
          className="blog-select"
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          <option value="" disabled>
            Select Category
          </option>
          <option value="Education">Education</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Sports">Sports</option>
        </select>
        <div className="blog-button-container">
          <button className="blog-button" onClick={handlePost}>
            Post
          </button>
          <button className="blog-button" onClick={handleViewPosts}>
            {viewPosts ? 'Hide Posts' : 'View Posts'}
          </button>
        </div>
      </div>
      {viewPosts && (
        <div className="content-container">
          <div className="category-section">
            <BlogCategorySelector />
          </div>
          <div className="posts-list">
            {filteredPosts.map((post, index) => (
              <BlogItem key={index} post={post} index={index} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Blog
