import { Application } from "https://unpkg.com/@splinetool/runtime@latest";
import SplineRuntime from "@splinetool/runtime";


const canvas = document.getElementById("canvas3d");
const app = new Application(canvas);

// Load Spline scene
app.load("https://prod.spline.design/wMmuY9DUyPdg9XhJ/scene.splinecode").then(() => {
    // Fade in the 3D background once loaded
    canvas.style.opacity = "1";
});


// Show content after 3 seconds with animation
setTimeout(() => {
    const realityDiv = document.getElementById("reality");

    realityDiv.style.display="block"
    realityDiv.style.opacity = "1";
    realityDiv.style.transform = "translate(-50%, 0)"; // Slide up smoothly

 
}, 3000);
