import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Timeline from './pages/Timeline';
import MapPage from './pages/MapPage';
import Sobre from './pages/Sobre';
import Batalhas from './pages/Batalhas';
import BatalhaDetalhe from './pages/BatalhaDetalhe';
import Pracinhas from './pages/Pracinhas';
import PracinhaDetalhe from './pages/PracinhaDetalhe';
import Personagens from './pages/Personagens';
import PersonagemDetalhe from './pages/PersonagemDetalhe';
import Equipamentos from './pages/Equipamentos';
import EquipamentoDetalhe from './pages/EquipamentoDetalhe';
import Armamentos from './pages/Armamentos';
import ArmamentoDetalhe from './pages/ArmamentoDetalhe';
import Veiculos from './pages/Veiculos';
import VeiculoDetalhe from './pages/VeiculoDetalhe';
import Arquivo from './pages/Arquivo';
import Documentos from './pages/Documentos';
import DocumentoDetalhe from './pages/DocumentoDetalhe';
import Cartas from './pages/Cartas';
import CartaDetalhe from './pages/CartaDetalhe';
import Fotografias from './pages/Fotografias';
import Jornais from './pages/Jornais';
import JornalDetalhe from './pages/JornalDetalhe';
import Biblioteca from './pages/Biblioteca';
import LivroDetalhe from './pages/LivroDetalhe';
import Fontes from './pages/Fontes';
import Pesquisa from './pages/Pesquisa';
import Metodologia from './pages/Metodologia';
import NotFound from './pages/NotFound';
import GuidedTour from './pages/GuidedTour';
import SoldierJourney from './pages/SoldierJourney';
import Memorial from './pages/Memorial';
import Exhibitions from './pages/Exhibitions';
import Experiencias from './pages/Experiencias';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/mapa" element={<MapPage />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/batalhas" element={<Batalhas />} />
        <Route path="/batalhas/:slug" element={<BatalhaDetalhe />} />
        <Route path="/pracinhas" element={<Pracinhas />} />
        <Route path="/pracinhas/:slug" element={<PracinhaDetalhe />} />
        <Route path="/personagens" element={<Personagens />} />
        <Route path="/personagens/:slug" element={<PersonagemDetalhe />} />
        <Route path="/equipamentos" element={<Equipamentos />} />
        <Route path="/equipamentos/:slug" element={<EquipamentoDetalhe />} />
        <Route path="/armamentos" element={<Armamentos />} />
        <Route path="/armamentos/:slug" element={<ArmamentoDetalhe />} />
        <Route path="/veiculos" element={<Veiculos />} />
        <Route path="/veiculos/:slug" element={<VeiculoDetalhe />} />
        <Route path="/arquivo" element={<Arquivo />} />
        <Route path="/documentos" element={<Documentos />} />
        <Route path="/documentos/:slug" element={<DocumentoDetalhe />} />
        <Route path="/cartas" element={<Cartas />} />
        <Route path="/cartas/:slug" element={<CartaDetalhe />} />
        <Route path="/fotografias" element={<Fotografias />} />
        <Route path="/jornais" element={<Jornais />} />
        <Route path="/jornais/:slug" element={<JornalDetalhe />} />
        <Route path="/biblioteca" element={<Biblioteca />} />
        <Route path="/biblioteca/:slug" element={<LivroDetalhe />} />
        <Route path="/fontes" element={<Fontes />} />
        <Route path="/pesquisa" element={<Pesquisa />} />
        <Route path="/metodologia" element={<Metodologia />} />
        <Route path="/visita-guiada" element={<GuidedTour />} />
        <Route path="/visita-guiada/:step" element={<GuidedTour />} />
        <Route path="/jornada/:slug" element={<SoldierJourney />} />
        <Route path="/memorial" element={<Memorial />} />
        <Route path="/exposicoes" element={<Exhibitions />} />
        <Route path="/experiencias" element={<Experiencias />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}