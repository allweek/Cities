import {Footer} from '../../components/footer/footer.tsx';
import {PlaceCardFavorites} from '../../components/place-card-favorites/place-card-favorites.tsx';
import {placeCardFavorites} from '../../mocks/place-card-favorites.ts';

export function Favorites(): JSX.Element {
  return (
    <>
      <main className="page__main page__main--favorites">
        <div className="page__favorites-container container">
          <section className="favorites">
            <h1 className="favorites__title">Saved listing</h1>
            <ul className="favorites__list">
              <li className="favorites__locations-items">
                <div className="favorites__locations locations locations--current">
                  <div className="locations__item">
                    <a className="locations__item-link" href="#">
                      <span>Amsterdam</span>
                    </a>
                  </div>
                </div>
                <div className="favorites__places">
                  {placeCardFavorites.map((card) =>
                    (
                      <PlaceCardFavorites
                        card={card}
                        key={card.id}
                      />
                    )
                  )}
                </div>
              </li>

              <li className="favorites__locations-items">
                <div className="favorites__locations locations locations--current">
                  <div className="locations__item">
                    <a className="locations__item-link" href="#">
                      <span>Cologne</span>
                    </a>
                  </div>
                </div>
                <div className="favorites__places">
                  {placeCardFavorites.map((card) =>
                    (
                      <PlaceCardFavorites
                        card={card}
                        key={card.id}
                      />
                    )
                  )}
                </div>
              </li>
            </ul>
          </section>
        </div>
      </main>
      <Footer/>
    </>
  );
}
