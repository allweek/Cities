import {Navigate} from 'react-router-dom';
import {AppRoute} from '../../shared/routes.ts';
import {AuthorizationStatus} from '../../shared/const.ts';

type PrivateRouteProps = { authorizationStatus: AuthorizationStatus; children: JSX.Element; }

function PrivateRoute(props: PrivateRouteProps): JSX.Element {
  const {authorizationStatus, children} = props;
  return (authorizationStatus === AuthorizationStatus.Auth ? children : <Navigate to={AppRoute.Login}/>);
}

export default PrivateRoute;
