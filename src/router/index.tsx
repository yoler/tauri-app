import { createHashRouter } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';
import Workspace from '../pages/Workspace';

export const router = createHashRouter([
  {
    path: "/",
    element: <Dashboard />,
  },
  {
    path: "/workspace",
    element: <Workspace />,
  }
]);
