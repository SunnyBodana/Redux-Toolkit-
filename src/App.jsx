import React from 'react'
import UsersApp from './Feachers/users/UsersApp'

// STEP 5: Main app component - sab kuch wrap karta hai
const App = () => {
  return (
    <div>
      {/* STEP 6: UsersApp component render karna */}
      <UsersApp></UsersApp>
    </div>
  )
}

export default App