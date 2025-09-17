import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import axios from "axios"

function ArticleForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")

  // 수정 모드일 때 기존 데이터 불러오기
  useEffect(() => {
    if (id) {
      axios.get(`/api/articles/${id}`)
        .then(res => {
          setTitle(res.data.title)
          setContent(res.data.content)
        })
    }
  }, [id])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (id) {
      // 수정
      axios.put(`/api/articles/${id}`, { title, content })
        .then(() => {
          alert("수정 완료")
          navigate(`/articles/${id}`)
        })
    } else {
      // 등록
      axios.post("/api/articles", { title, content })
        .then(() => {
          alert("등록 완료")
          navigate("/")
        })
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{id ? "글 수정" : "새 글 작성"}</h2>
      <div>
        <input
          type="text"
          placeholder="제목"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div>
        <textarea
          placeholder="내용"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>
      <button type="submit">{id ? "수정" : "등록"}</button>
    </form>
  )
}

export default ArticleForm
