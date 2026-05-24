import { BrowserRouter, Routes, Route } from 'react-router';

import { HomePage } from '../pages/index';

export const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
};
