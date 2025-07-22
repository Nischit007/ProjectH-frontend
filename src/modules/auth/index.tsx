import { Route } from 'react-router';
import { LoginPage } from './pages';

function Index() {
  return (
    <Route path={''}>
      <Route path={''} element={<LoginPage />} />
    </Route>
  );
}

export default Index;
