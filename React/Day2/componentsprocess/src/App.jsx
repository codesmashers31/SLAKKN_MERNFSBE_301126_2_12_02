// import {Component} from 'react'

// class App extends Component {


// render(){
//   return (<>
  
//   <div>
//     This is APP
//   </div>
//   </>)
// }


// }

// export default App

import reactlogo from './assets/download.svg'
import Students from './components/Students';
const App = () => {
  return (
    <>
      <img src="./images/favicon.svg" alt="" />
      
      <img src={reactlogo} alt="" width={100} />

      <Students/>
    </>
  );
};

export default App;