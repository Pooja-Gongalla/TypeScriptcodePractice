import React from 'react';
// import Geet from './Components/Geet';
// import Person from './Components/Person';
// import PersonList from './Components/PersonList';
// import Status from './Components/Status';
//import Heading from './Components/Heading';


// function App() {
//   const personName = {
//     first: 'Teja',
//     last: 'Gongalla',
//   }
//   const nameList = [
//     {
//       book: 'pooja',
//       location: 'hyd',
//     },
//     {
//       book: 'Roja',
//       location: 'Landon',
//     },
//     {
//       book: 'Kaja',
//       location: 'Goa',
//     }
//   ]
//   return (
//     <div className="App">
//       <Geet name={10} isLoggedIn={false} />
//       <Person name={personName} />
//       <PersonList names={nameList} />
//       <Status status='loading' />
//       {/* <Heading>The Header</Heading> */}

//     </div>

/*Above code completely for props*/
import { Input } from './Components/Input'; // Named import
import ClassesTest from './Components/ClassesTest';


function App() {
  return (
    <div>
      <Input value="" handleChange={(event) => console.log(event.target.value)} />
      <ClassesTest/>
    </div>
  );
}

export default App;
