import Navbar from './componenets/Navbar'

import { Route,Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CourseDetails from './pages/CourseDetails'
import AddCoursePage from './pages/AddCoursePage'
import CoursePage from './pages/CoursePage'
import EditCourse from './pages/EditCourse'
import NotFoundPage from './pages/NotFoundPage'

const App = () => {
  return (
  <>
<Navbar/>
<Routes>
  <Route path='/' element={<HomePage/>}/>
  <Route path='/courses' element={<CoursePage/>}/>
    <Route path='/courses/:id' element={<CourseDetails/>}/>
    <Route path='/addcourse' element={<AddCoursePage/>}/>
    <Route path='/editcourse/:id' element={<EditCourse />}/>
    <Route path='*' element={<NotFoundPage />}/>
</Routes>
  
  </>
  )
}

export default App