import {useDispatch} from 'react-redux'
import {selectCategory} from '../../actions/blogActions'
import './index.css'

const BlogCategorySelector = () => {
  const dispatch = useDispatch()

  const handleCategoryChange = e => {
    dispatch(selectCategory(e.target.value))
  }

  return (
    <div className="category-selector">
      <h2 className="heading-text">Select Category</h2>
      <select className="selector" onChange={handleCategoryChange}>
        <option value="">All Categories</option>
        <option value="Education">Education</option>
        <option value="Entertainment">Entertainment</option>
        <option value="Sports">Sports</option>
      </select>
    </div>
  )
}

export default BlogCategorySelector
