import React from "react";
import { Route, Switch } from "react-router-dom";
import Products from "./components/Products";
import Login from "./components/Login";

import ipConfig from "./ipConfig.json";
import Register from "./components/Register";



export const config = {
   endpoint: `http://${ipConfig.workspaceIp}:8082/api/v1`,
  //endpoint: `http://${ipConfig.workspaceIp}:3000`,
};

function App() {
  return (
    <div className="App">
      <Switch>
        <Route exact path="/" component={Products} />
        <Route path="/login" component={Login} />
        <Route path="/register" component={Register} />
      </Switch>
    </div>
  );
}

export default App;
