import { createBrowserRouter } from "react-router";
import { Root } from "./components/root";
import { HomePage } from "./pages/home-page";
import { FilmCatalog } from "./pages/film-catalog";
import { Film } from "./pages/film-detail";
import { RetailCatalog } from "./pages/retail-catalog";
import { ProductDetail } from "./pages/product-detail";
import { ConstructionCatalog } from "./pages/construction-catalog";
import { Construction } from "./pages/construction-detail";
import { PhotographyCatalog } from "./pages/photography-catalog";
import { PhotographyDetail } from "./pages/photography-detail";
import { Cart } from "./pages/cart";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: "film", Component: FilmCatalog },
      { path: "film/watch/:id", Component: Film },
      { path: "retail", Component: RetailCatalog },
      { path: "retail/product/:id", Component: ProductDetail },
      { path: "cart", Component: Cart },
      { path: "construction", Component: ConstructionCatalog },
      { path: "construction/product/:id", Component: Construction },
      { path: "photography", Component: PhotographyCatalog },
      { path: "photography/service/:id", Component: PhotographyDetail },
    ],
  },
]);
