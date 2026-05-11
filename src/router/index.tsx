
import { Routes, Route } from "react-router";
import Layout from "../views/layout/layout";
import System from "../views/system/system";
import Login from "../views/login/login";

export function GetRoutes() {

  return (<Routes>
    <Route index element={<Login />} />
    <Route element={<Layout />}>
      <Route path="system" element={<System />} />
    </Route>
  </Routes>)
}