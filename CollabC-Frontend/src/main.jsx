
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import "remixicon/fonts/remixicon.css";

import { Provider } from "react-redux";
import { store, persistor } from "./Redux/app/store.js"; // Redux store + persistor
import { BrowserRouter } from "react-router-dom";
import { PersistGate } from "redux-persist/integration/react"; // PersistGate

createRoot(document.getElementById("root")).render(

    <Provider store={store}>                 {/* Redux store */}
      <PersistGate loading={null} persistor={persistor}> {/* Wait for persisted state */}
        <BrowserRouter>                      {/* Router */}
          <App />
        </BrowserRouter>
      </PersistGate>
    </Provider>

);
