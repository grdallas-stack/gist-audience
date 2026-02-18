import { useState, useEffect } from 'react'
import { supabase } from '../supabase'
import { questions } from '../questions'

function Admin() {
  const [responses, setResponses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchResponses = async () => {
      const { data } = await supabase
        .from('responses')
        .select('*')
        .order('created_at', { ascending: false })
      if (data) setResponses(data)
      setLoading(false)
    }
    fetchResponses()
  }, [])

  if (loading) return <div className="container"><p>Loading...</p></div>

  if (responses.length === 0) {
    return <div className="container"><p>No responses yet.</p></div>
  }

  return (
    <div className="admin-container">
      <h1>Responses ({responses.length})</h1>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Email</th>
              {questions.map((q, i) => (
                <th key={i} title={q}>Q{i + 1}</th>
              ))}
              <th>Submitted</th>
            </tr>
          </thead>
          <tbody>
            {responses.map((r) => (
              <tr key={r.id}>
                <td>{r.user_email}</td>
                {[r.q1, r.q2, r.q3, r.q4, r.q5, r.q6, r.q7, r.q8].map((a, i) => (
                  <td key={i} title={a || ''}>{a || ''}</td>
                ))}
                <td>{new Date(r.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Admin
