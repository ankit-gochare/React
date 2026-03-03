import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div className='parent' >
      
      <Card user='Krishna' img='https://media.istockphoto.com/id/2148393529/photo/vishukani-with-lord-krishna-sculpture.webp?a=1&b=1&s=612x612&w=0&k=20&c=P1aBKyh3WcEV59HZR7a2ASwBvkVAQemab-Xm4d0Uqcg=' about='“Do your duty without attachment.”' />

      <Card user='Ram' img='https://plus.unsplash.com/premium_photo-1719894748846-81e016253702?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8UmFtfGVufDB8fDB8fHww' about='“Truth and dharma are my greatest strength.”' />

      <Card user='Osho' img='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNcbM4ZGOsPAmg41TyO7aiWzbQwYYtv7p7SYcZ5AuP-IbUpMcrbhfbemo&s' about='“Be yourself; that is your only truth.”' />

    </div>
  )
}

export default App