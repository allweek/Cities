type LocationsProps = {
  count: number;
};

export const Locations = ({count}: LocationsProps): JSX.Element => {
  const locations = Array.from({length: count}, () => '');
  return (
    <ul className="locations__list tabs__list">
      {locations.map((_, index) => {
        const keyValue = `location- ${index}`;
        return (
          <li className="locations__item" key={keyValue}>
            <a className="locations__item-link tabs__item" href="#">
              <span>Paris</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
};
