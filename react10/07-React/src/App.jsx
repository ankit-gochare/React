import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {

  const users =[
  {
    img: 'https://s3.ap-south-1.amazonaws.com/awsimages.imagesbazaar.com/900x600/19239/220-SM908263.jpg',
    intro: 'Prime customers, that have access to bank credit and are satisfied with the current product',
    color: 'blue',
    tag: 'Satisfied'
  },
  {
    img: 'https://s3.ap-south-1.amazonaws.com/awsimages.imagesbazaar.com/900x600/21367/8-SM1113743.jpg',
    intro: 'Customers who qualify for prime banking but still feel their financial needs are not fully met',
    color: 'green',
    tag: 'Underserved'
  },
  {
    img: 'https://s3.ap-south-1.amazonaws.com/awsimages.imagesbazaar.com/900x600/14577/220-SM544562.jpg',
    intro: 'Individuals with limited financial access who rely on basic banking services for daily needs',
    color: 'orange',
    tag: 'Underbanked'
  },
  {
    img: 'https://s3.ap-south-1.amazonaws.com/awsimages.imagesbazaar.com/900x600/21370/399-SM1113839.jpg',
    intro: 'Long-term customers who actively use banking products and show high satisfaction levels',
    color: 'purple',
    tag: 'Satisfied'
  },
  {
    img: 'https://s3.ap-south-1.amazonaws.com/awsimages.imagesbazaar.com/900x600/11376/19-SM333355.jpg',
    intro: 'Young professionals exploring advanced financial tools to improve their savings and investments',
    color: 'teal',
    tag: 'Emerging'
  },
  {
    img: 'https://s3.ap-south-1.amazonaws.com/awsimages.imagesbazaar.com/900x600/15717/20-SM643420.jpg',
    intro: 'Self-employed workers with irregular income patterns who seek flexible borrowing options',
    color: 'red',
    tag: 'Unstable Credit'
  },
  {
    img: 'https://s3.ap-south-1.amazonaws.com/awsimages.imagesbazaar.com/900x600/15717/220-SM643404.jpg',
    intro: 'New borrowers building their credit reputation and learning to manage financial products',
    color: 'yellow',
    tag: 'New to Credit'
  },
  {
    img: 'https://s3.ap-south-1.amazonaws.com/awsimages.imagesbazaar.com/900x600/13184/1-SM454649.jpg',
    intro: 'Rural individuals adopting digital finance slowly but still dependent on basic banking systems',
    color: 'brown',
    tag: 'Rural Segment'
  },
  {
    img: 'https://s3.ap-south-1.amazonaws.com/awsimages.imagesbazaar.com/900x600/20731/19-SM1072210.jpg',
    intro: 'Students beginning their financial journey and looking for easy-to-use banking solutions',
    color: 'pink',
    tag: 'Youth'
  },
  {
    img: 'https://s3.ap-south-1.amazonaws.com/awsimages.imagesbazaar.com/900x600/15903/220-SM659606.jpg',
    intro: 'Young individuals entering the workforce seeking simple and affordable financial tools',
    color: 'cyan',
    tag: 'Youth'
  }
];



  return (
    <div>
      <Section1 users={users} />
      <Section2 />
    </div>
  )
}

export default App
