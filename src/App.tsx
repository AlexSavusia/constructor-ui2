import { BrowserRouter, Route, Routes } from 'react-router-dom';
import InternalErrorPage from './pages/InternalErrorPage.tsx';
import ForbiddenErrorPage from './pages/ForbiddenErrorPage.tsx';
import NotFoundErrorPage from './pages/NotFoundErrorPage.tsx';
import DefaultLayout from './layouts/DefaultLayout.tsx';
import CalculationsPage from './pages/Calculations';
import CalculationsEditPage from './pages/Calculations/edit.tsx';
import DictionariesPage from './pages/Dictionaries';
import ProgramsPage from './pages/Programs';
import CreateProgramsPage from './pages/Programs/create.tsx';
import HomePage from './pages/HomePage.tsx';
import EditProgramPage from "./pages/Programs/edit.tsx";


function App() {
  return (
      <BrowserRouter>
        <Routes>
          <Route path="/505" element={<InternalErrorPage />} />
          <Route path="/403" element={<ForbiddenErrorPage />} />
          <Route path="/404" element={<NotFoundErrorPage />} />
          <Route
              path="/"
              element={
                  <DefaultLayout />
              }
          >
            <Route path="" element={<HomePage />} />
            <Route path="calculations" element={<CalculationsPage />} />
            <Route path="calculations/:id" element={<CalculationsEditPage />} />
            <Route path="dictionaries" element={<DictionariesPage />}></Route>
            <Route path="programs" element={<ProgramsPage />} />
            <Route path="programs/create" element={<CreateProgramsPage />} />
            <Route path="programs/:id" element={<EditProgramPage />} />
          </Route>
          <Route path="*" element={<NotFoundErrorPage />} />
        </Routes>
      </BrowserRouter>
  );
}

export default App;
