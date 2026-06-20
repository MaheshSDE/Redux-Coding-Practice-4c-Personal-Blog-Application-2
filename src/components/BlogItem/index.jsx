import {useDispatch} from 'react-redux'
import {deleteBlogPost} from '../../actions/blogActions'
import './index.css'

const BlogItem = ({post, index}) => {
  const dispatch = useDispatch()

  const handleDelete = () => {
    dispatch(deleteBlogPost(index))
  }

  return (
    <div className="blog-item">
      <img className="blog-item-image" src={post.url} alt={post.title} />
      <h2 className="blog-item-title">{post.title}</h2>
      <h4 className="blog-item-subtitle">{post.subtitle}</h4>
      <p className="blog-item-description">{post.description}</p>
      <p className="blog-item-category">
        <strong>Category:</strong> {post.category}
      </p>
      <button className="blog-item-button" onClick={handleDelete}>
        Delete
      </button>
    </div>
  )
}

export default BlogItem
