import { Route, Routes } from "react-router-dom";
import ResearchInsights from './Components/Reasearch/Research'
import Home from "./Components/Home";
import TransformingSection from "./Components/Transforming/TransformingSection";

function Allrouter (){
    return(
        <Routes>
            <Route path="/" element = {<Home/>}/>
            <Route path="/research" element={<ResearchInsights/>}/>
            <Route path="/initiative" element = {<TransformingSection/>}/>
        </Routes>
    )
}
export default Allrouter;