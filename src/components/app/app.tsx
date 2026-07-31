import {Home} from '../../pages/home/home.tsx';
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import {Favorites} from '../../pages/favorites/favorites.tsx';
import {Login} from '../../pages/login/login.tsx';
import {Offer} from '../../pages/offer/offer.tsx';
import {NotFound} from '../../pages/not-found/not-found.tsx';
import {AppRoute} from '../../shared/routes.ts';
import {Header} from '../header/header.tsx';
import PrivateRoute from '../private-route/private-route.tsx';
import {AuthorizationStatus} from '../../shared/const.ts';

export function App(): JSX.Element {
  const isAuth = false;
  const authStatus = isAuth ? AuthorizationStatus.Auth : AuthorizationStatus.NoAuth;
  return (
    <BrowserRouter>
      <div className="page page--gray page--main">
        {/*        TODO page--main page--gray page--login depends on route*/}
        <Header/>
        <main className="page__main page__main--index">
          {/*        TODO page__main page__main--index depends on route*/}
          <Routes>
            <Route
              path={AppRoute.Root}
              element={<Home/>}
            />
            <Route
              path={AppRoute.Favorites}
              element={
                <PrivateRoute
                  authorizationStatus={ authStatus }
                >
                  <Favorites />
                </PrivateRoute>
              }
            />
            <Route
              path={AppRoute.Login}
              element={<Login />}
            />
            <Route
              path={AppRoute.Offer}
              element={<Offer/>}
            />
            <Route
              path="*"
              element={<NotFound/>}
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
