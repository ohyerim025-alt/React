import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import axios from "axios"

function ArticleList() {
  const [articles, setArticles] = useState([])

  useEffect(() => {
    axios.get("/api/articles")
      .then(res => setArticles(res.data))
      .catch(err => console.error(err))
  }, [])

  return (
    <div>
      <h1>Article List</h1>
      <Link to="/new">글 작성하기</Link>
   <ul>
    {articles.map(article => {
      console.log("article:", article) 
      return (
        <li key={article.id}>
          <Link to={`/articles/${article.id}`}>
            {article.title}:  {article.content}
          </Link>
        </li>
      )
    })}
  </ul>
    </div>
  )
}

export default ArticleList
