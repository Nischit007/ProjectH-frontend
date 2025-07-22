import { Routes } from 'react-router';

import { AuthRoutes } from './modules';

function App() {
  return <Routes>{AuthRoutes()}</Routes>;
}

export default App;
