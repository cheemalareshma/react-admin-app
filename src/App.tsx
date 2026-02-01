import { Admin, Resource } from "react-admin";
import jsonServerProvider from "ra-data-json-server";
import PosterList from "./components/PosterList";
import PosterEdit from "./components/PosterEdit";
import PosterCreate from "./components/PosterCreate";
import CategoryEdit  from "./components/CategoryEdit";
import  CategoryList  from "./components/CategoryList";
import CategoryCreate from "./components/CategoryCreate"

const dataProvider = jsonServerProvider("http://localhost:3001");

const App = () => (
  <Admin dataProvider={dataProvider}>
    <Resource name="categories" list={CategoryList} edit={CategoryEdit} create={CategoryCreate}/>
    <Resource name="posters" list={PosterList} edit={PosterEdit} create={PosterCreate} />{/*we can you record representation */}
  </Admin>
);

export default App;
