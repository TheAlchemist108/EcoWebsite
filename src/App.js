import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import MyQuest from './pages/MyQuest';
import Treasure from './pages/Treasure';
import Projects from './pages/Projects';

import BritishLibrary from './pages/BritishLibrary';
import MyClicks from './pages/MyClicks';
import EcoVeterans from './pages/EcoVeterans';
import GlobalCambridge from './pages/GlobalCambridge';
import HeatLeavesAMark from './pages/HeatLeavesAMark';
import WhoSavesFromInsulation from './pages/WhoSavesFromInsulation';
import NextConceptModeling from './pages/NextConceptModeling';
import RoyalSociety from './pages/RoyalSociety';
import YogaOrphanages from './pages/YogaOrphanages';
import VoluntaryWork from './pages/VoluntaryWork';
import NagpurYoga from './pages/NagpurYoga';
import Blog from './pages/Blog';
import ChiaConference2026 from './pages/ChiaConference2026';
import CislCanopy2026 from './pages/CislCanopy2026';
import ExeterDragonsDen2026 from './pages/ExeterDragonsDen2026';
import InferenceEngineeringBook from './pages/InferenceEngineeringBook';
import MyResearch from './pages/MyResearch';
import Gratitude from './pages/Gratitude';
import SocialTippingPoints from './pages/SocialTippingPoints';
import WhereTheAnalogyBreaks from './pages/WhereTheAnalogyBreaks';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gratitude" element={<Gratitude />} />
        <Route path="/my-quest" element={<MyQuest />} />
        <Route path="/my-research" element={<MyResearch />} />
        <Route path="/my-research/social-tipping-points" element={<SocialTippingPoints />} />
        <Route path="/my-research/where-the-analogy-breaks" element={<WhereTheAnalogyBreaks />} />
        <Route path="/my-research/does-heat-leave-a-mark" element={<HeatLeavesAMark />} />
        <Route path="/my-research/who-saves-from-insulation" element={<WhoSavesFromInsulation />} />
        <Route path="/treasure" element={<Treasure />} />
        <Route path="/treasure/british-library" element={<BritishLibrary />} />
        <Route path="/treasure/royal-society" element={<RoyalSociety />} />
        <Route path="/treasure/my-clicks" element={<MyClicks />} />
        <Route path="/treasure/eco-veterans" element={<EcoVeterans />} />
        <Route path="/treasure/global-cambridge" element={<GlobalCambridge />} />
        <Route path="/voluntary-work" element={<VoluntaryWork />} />
        <Route path="/voluntary-work/nagpur" element={<NagpurYoga />} />
        <Route path="/voluntary-work/pune" element={<YogaOrphanages />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/chia-annual-conference-2026" element={<ChiaConference2026 />} />
        <Route path="/blog/cisl-canopy-2026" element={<CislCanopy2026 />} />
        <Route path="/blog/exeter-dragons-den-2026" element={<ExeterDragonsDen2026 />} />
        <Route path="/blog/why-read-inference-engineering" element={<InferenceEngineeringBook />} />
        <Route path="/blog/stop-typing-next-concept-modeling" element={<NextConceptModeling />} />
      </Routes>
    </Router>
  );
}

export default App;
