import {PlaceCard} from '../place-card/place-card.tsx';
import {TPlaceCard} from '../../types/place-card.ts';
import React from 'react';

type OfferProps = {
  places: TPlaceCard[];
};

export const Places = ({places}: OfferProps): JSX.Element => {
  const [activeId, setActiveId] = React.useState(1);
  return (
    <div className="cities__places-list places__list tabs__content">
      {places.map((place) => (
        <PlaceCard
          place={place}
          activeId={activeId}
          key={place.id}
          onEnter={() => setActiveId(place.id)}
          onLeave={() => setActiveId(-1)}
        />
      )
      )}
    </div>
  );
};
