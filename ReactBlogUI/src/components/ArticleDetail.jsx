import { useEffect, useState } from "react"
import { useParams, useNavigate, Link } from "react-router-dom"
import axios from "axios"

function ArticleDetail() {
  const { id } = useParams()
  useEffect(() => {     // 디버깅
    if (id) {
      console.log("params id:", id)
    }
  }, [id])
  const navigate = useNavigate()
  const [article, setArticle] = useState(null)

  useEffect(() => {
    if (!id) return;  
    axios.get(`/api/articles/${id}`)
      .then(res => setArticle(res.data))
      .catch(err => console.error(err))
  }, [id])

  const handleDelete = () => {
    axios.delete(`/api/articles/${id}`)
      .then(() => {
        alert("삭제 완료")
        navigate("/")
      })
  }

  if (!article) return <div>Loading...</div>
  return (
    <div>
      <h2>{article.title}</h2>
      <p>{article.content}</p>
      <button onClick={() => navigate(`/edit/${id}`)}>수정</button>
      <button onClick={handleDelete}>삭제</button>
      <br/>
      <Link to="/">목록으로</Link>
    </div>
  )
}

export default ArticleDetail
