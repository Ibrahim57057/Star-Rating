import { StrictMode} from "react";
import { createRoot } from "react-dom/client";
import Test from "./Test";
// import './index.css'
// import App from './App.jsx'

import StarRating from "./StarRating";


createRoot(document.getElementById("root")).render(

  <StrictMode>

    {/* <App /> */}
    <StarRating
      maxRating={5}
      messages={["Terrible", "Bad", "Okay", "Good", "Amazing"]}
    />
    <StarRating size={24} color="red" defaultRating={2} className="text" />
    <Test />
  </StrictMode>,
);
