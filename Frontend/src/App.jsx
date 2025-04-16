
// import React from 'react';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import Header from './Components/Header/Header';
// import Footer from './Components/Footer/footer';
// import Not_Found from './Components/Not_Found/Not_Found';
// import Home from './Pages/Home/Home';
// import Gathering from './Pages/Event/Gathering';
// import Farewell from './Pages/Event/Farewell';
// import Others from './Pages/Event/Others';
// import Freshar from './Pages/Event/Freshar';

// import About from './Pages/About/About';
// import TeachingStaff from './Pages/Staff/TeachingStaff';
// import NonTeachingStaff from './Pages/Staff/NonTeachingStaff';
// import Registration from './Pages/Registration/Registration';
// import Contact from './Pages/Contact/Contact';
// import Facilities from './Pages/About/Facilities';
// import Free_coures from './Pages/Free_coures/Free_coures';
// import Paper from './Pages/About/Paper';
// import Result from './Pages/Result/Result';
// import Image from './Pages/Single_image/Image';
// import Javacode from './Pages/Free_coures/Javacode';
// import Teacher_detail from './Pages/Staff/Teacher_detail';
// import RegisteredUsers from './Pages/Registration/RegisteredUsers';
// import "react-toastify/dist/ReactToastify.css";
// import { AuthProvider } from './Pages/Free_coures/AuthContext'; 



// const App = () => {
//   return (
//     <AuthProvider>
//       <BrowserRouter>
//         <Header />
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path='/gathering' element={<Gathering />} />
//           <Route path='/*' element={<Not_Found />} />
//           <Route path='/freshar' element={<Freshar />} />
//           <Route path="/farewell" element={<Farewell />} />
//           <Route path="/image/:imageId" element={<Image />} />
//           <Route path='/other' element={<Others />} />
//           <Route path='/about' element={<About />} />
//           <Route path='/teachingStaff' element={<TeachingStaff />} />
//           <Route path='/nonTeachingStaff' element={<NonTeachingStaff />} />
//           <Route path='/registration' element={<Registration />} />
//           <Route path='/contact' element={<Contact />} />
//           <Route path='/freecoures' element={<Free_coures />} />
        
//           <Route path='/paper' element={<Paper />} />
//           <Route path='/facility' element={<Facilities />} />
//           <Route path='/result' element={<Result />} />
//           <Route path='/javacode/:id' element={<Javacode/>} />
//           <Route path='/teacher/:id' element={<Teacher_detail />} />
//           <Route path='/regiteruser' element={<RegisteredUsers />} />
//         </Routes>
//         <Footer />
//       </BrowserRouter>
//     </AuthProvider>
//   );
// };

// export default App;
// -----------------------------
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
 import Header from './Components/Header/Header';
import Footer from './Components/Footer/footer';
import Not_Found from './Components/Not_Found/Not_Found';
import Home from './Pages/Home/Home';
import Gathering from './Pages/Event/Gathering';
import Farewell from './Pages/Event/Farewell';
import Others from './Pages/Event/Others';
import Freshar from './Pages/Event/Freshar';  {/* Corrected import */}

import About from './Pages/About/About';
import TeachingStaff from './Pages/Staff/TeachingStaff';
import NonTeachingStaff from './Pages/Staff/NonTeachingStaff';
import Registration from './Pages/Registration/Registration';
import Contact from './Pages/Contact/Contact';
import Facilities from './Pages/About/Facilities';
import Free_coures from './Pages/Free_coures/Free_coures';
import Paper from './Pages/About/Paper';
import Result from './Pages/Result/Result';
import Image from './Pages/Single_image/Image';
import Javacode from './Pages/Free_coures/Javacode';
import Teacher_detail from './Pages/Staff/Teacher_detail';
import RegisteredUsers from './Pages/Registration/RegisteredUsers';
import "react-toastify/dist/ReactToastify.css";

// Import UserContext and AuthProvider
// import { AuthProvider } from './Pages/Free_coures/AuthContext'; 

const App = () => {
  return (
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path='/gathering' element={<Gathering />} />
          <Route path='/*' element={<Not_Found />} />
          <Route path='/freshar' element={<Freshar />} />  {/* Corrected route */}
          <Route path="/farewell" element={<Farewell />} />
          <Route path="/image/:imageId" element={<Image />} />
          <Route path='/other' element={<Others />} />
          <Route path='/about' element={<About />} />
          <Route path='/teachingStaff' element={<TeachingStaff />} />
          <Route path='/nonTeachingStaff' element={<NonTeachingStaff />} />
          <Route path='/registration' element={<Registration />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/freecoures' element={<Free_coures />} />
          <Route path='/paper' element={<Paper />} />
          <Route path='/facility' element={<Facilities />} />
          <Route path='/result' element={<Result />} />
          <Route path='/javacode/:id' element={<Javacode />} />
          <Route path='/teacher/:id' element={<Teacher_detail />} />
          <Route path='/regiteruser' element={<RegisteredUsers />} /> 
        </Routes>
        <Footer />
      </BrowserRouter>
  );
};

export default App;
