export const ADD_BLOG_POST = 'ADD_BLOG_POST'
export const DELETE_BLOG_POST = 'DELETE_BLOG_POST'
export const SELECT_CATEGORY = 'SELECT_CATEGORY'

export const addBlogPost = post => ({
  type: ADD_BLOG_POST,
  payload: post,
})

export const deleteBlogPost = index => ({
  type: DELETE_BLOG_POST,
  payload: index,
})

export const selectCategory = category => ({
  type: SELECT_CATEGORY,
  payload: category,
})
