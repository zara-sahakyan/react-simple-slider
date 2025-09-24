/** @format */
import "./App.css";
import Slider from "./components/Slider/Slider";
import img1 from "./assets/images/city4.jpeg";
import img2 from "./assets/images/city5.jpeg";
import img3 from "./assets/images/city6.jpeg";
import img4 from "./assets/images/city8.jpeg";

function App() {
	const images = [img1, img2, img3, img4];
	return <Slider images={images} />;
}

export default App;
