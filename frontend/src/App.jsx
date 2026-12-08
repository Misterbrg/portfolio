import { Routes, Route, Navigate } from 'react-router-dom'
import RPGLayout from './components/layout/RPGLayout'
import Home from './pages/Home'
import ProjetASCII from './pages/ProjetASCII'
import ProjetJDR from './pages/ProjetJDR'
import APropos from "./pages/APropos.jsx";
// TODO: Importer les futures pages quand elles seront créées :
// import APropos from './pages/APropos'
// import Competences from './pages/Competences'
// import Contact from './pages/Contact'

export default function App() {
    return (
        <Routes>
            <Route element={<RPGLayout />}>
                <Route path="/" element={<Navigate to="/Home" replace />} />
                <Route path="/Home" element={<Home />} />
                <Route path="/ProjetASCII" element={<ProjetASCII />} />
                <Route path="/ProjetJDR" element={<ProjetJDR />} />
                {/* TODO: Décommenter au fur et à mesure */}
                { <Route path="/APropos" element={<APropos />} />}
                {/* <Route path="/Competences" element={<Competences />} /> */}
                {/* <Route path="/Contact" element={<Contact />} /> */}
            </Route>
        </Routes>
    )
}
