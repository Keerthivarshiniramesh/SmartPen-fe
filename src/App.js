import { Route, Routes } from 'react-router-dom';
import './css/App.css';
import Login from './components/pages/Login';
import Register from './components/pages/Register';
import { useContext } from 'react';
import { DContext } from './context/Datacontext';
import LoadingPage from './components/pages/Loading';
import { Home } from './components/pages/Home';
import Header from './components/blocks/Header';
import Footer from './components/blocks/Footer';
import { ViewHistory } from './components/pages/ViewHistory';
import { StudentDashboard } from './components/pages/StudentDashboard';
import InstitutionDashboard from './components/pages/InstitutionDashboard';
import { NotificationPage } from './components/pages/Notification';
import { StudentView } from './components/pages/StudentView';

function App() {

  const { isAuth, currentUser } = useContext(DContext)

  if (isAuth === null || !currentUser) {
    return <LoadingPage />
  }

  const renderHomepage = () => {
    if (isAuth) {
      if (currentUser.role === 'hod') {
        return <InstitutionDashboard />
      }
      else if (currentUser.role === 'student') {
        return <Home />
      }
    }
    return <Login />
  }

  return (
    <div className="container-fluid p-0">
      <Header />
      <Routes>
        <Route path="/" element={renderHomepage()} />
        {/* <Route path="/dashboard" element={<Home/>} /> */}
        <Route path="/login" element={isAuth ? renderHomepage() : <Login />} />
        <Route path='/register' element={isAuth ? renderHomepage() : <Register />} />
        <Route path='/notification' element={isAuth ? <NotificationPage /> : <Login />} />
        <Route path='/student-data/:id' element={isAuth ? <StudentView /> : <Login />} />
        <Route path='/view-history' element={<ViewHistory />} />
        <Route path='/test' element={<LoadingPage />} />
      </Routes>
      {/* <Footer/> */}
    </div>
  );
}

export default App;
