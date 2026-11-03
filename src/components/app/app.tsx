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
import {TOffer} from '../../types/offer.ts';
import {Review} from '../../types/review.ts';

interface AppProps {
  offers: TOffer[];
  reviews: Review[];
  locations: string[];
}

export function App({offers, reviews, locations}: AppProps): JSX.Element {
  const isAuth = true;
  const authStatus = isAuth ? AuthorizationStatus.Auth : AuthorizationStatus.NoAuth;
  const [firstOffer] = offers || [];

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
              element={
                <Home
                  locations={locations}
                />
              }
            />
            <Route
              path={AppRoute.Favorites}
              element={
                <PrivateRoute
                  authorizationStatus={authStatus}
                >
                  <Favorites/>
                </PrivateRoute>
              }
            />
            <Route
              path={AppRoute.Login}
              element={<Login/>}
            />
            <Route
              path={AppRoute.Offer}
              element={
                <Offer
                  offer={firstOffer}
                  reviews={reviews}
                  onReviewSend={(review) => console.log(review)}
                />
              }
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
