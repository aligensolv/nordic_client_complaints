import { FC} from "react";
import { Navigate } from "react-router-dom";
import { checkAuthentication } from "../utils/authentication";

const RequireAuth: FC<{ children: React.ReactElement }> = ({ children }) => {
  const clientIsLogged = checkAuthentication();

  
  

  if (!clientIsLogged) {
     return <Navigate  to='/complaints/clients/login' replace={true}/>;
  }
  return children;
};


export default RequireAuth