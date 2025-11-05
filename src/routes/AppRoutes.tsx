import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import MainLayout from "../layouts/MainLayout.tsx";
import LoadingPage from "../components/ui/LoadingPage.tsx";

const AppsDiscovery = lazy(() => import("../pages/AppsDiscovery"));
const AppsInventory = lazy(() => import("../pages/AppsInventory"));
const Settings = lazy(() => import("../pages/Settings"));

const AppRoutes = () => {
  return (
    <Suspense fallback={<LoadingPage />}>
      <Routes>
        {/*Main Layout*/}
        <Route element={<MainLayout />}>
          <Route index element={<AppsDiscovery />}></Route>
          <Route path="apps-inventory" element={<AppsInventory />}></Route>
          <Route path="settings" element={<Settings />}></Route>
        </Route>
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
