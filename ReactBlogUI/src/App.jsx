import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import ArticleList from "./components/ArticleList"
import ArticleDetail from "./components/ArticleDetail"
import ArticleForm from "./components/ArticleForm"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ArticleList />} />
        <Route path="/articles/:id" element={<ArticleDetail />} />
        <Route path="/new" element={<ArticleForm />} />
        <Route path="/edit/:id" element={<ArticleForm />} />
      </Routes>
    </Router>
  )
}

export default App
