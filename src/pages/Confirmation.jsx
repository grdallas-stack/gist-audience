import { supabase } from '../supabase'

function Confirmation({ session }) {
  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  return (
    <div className="container">
      <h1>You're all set.</h1>
      <p>Your responses have been submitted. Thank you.</p>
      <button className="secondary" onClick={handleLogout}>Log out</button>
    </div>
  )
}

export default Confirmation
