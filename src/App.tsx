import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import Dashboard from '@/pages/Dashboard';
import RatioPlan from '@/pages/coal-blending/RatioPlan';
import CrushingFines from '@/pages/coal-blending/CrushingFines';
import ChargingRecord from '@/pages/charging-pushing/ChargingRecord';
import PushSchedule from '@/pages/charging-pushing/PushSchedule';
import OvenTemperature from '@/pages/carbonization/OvenTemperature';
import CokingTimeControl from '@/pages/carbonization/CokingTimeControl';
import WetQuench from '@/pages/quenching-screening/WetQuench';
import CokeGrading from '@/pages/quenching-screening/CokeGrading';
import RawGasExport from '@/pages/gas-purification/RawGasExport';
import TarAmmoniaSeparation from '@/pages/gas-purification/TarAmmoniaSeparation';
import AmmoniumSulfate from '@/pages/byproduct/AmmoniumSulfate';
import OvenCycle from '@/pages/scheduling/OvenCycle';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="coal-blending" element={<RatioPlan />} />
          <Route path="coal-blending/ratio" element={<RatioPlan />} />
          <Route path="coal-blending/fines" element={<CrushingFines />} />
          <Route path="charging-pushing" element={<ChargingRecord />} />
          <Route path="charging-pushing/record" element={<ChargingRecord />} />
          <Route path="charging-pushing/schedule" element={<PushSchedule />} />
          <Route path="carbonization" element={<OvenTemperature />} />
          <Route path="carbonization/temperature" element={<OvenTemperature />} />
          <Route path="carbonization/time-control" element={<CokingTimeControl />} />
          <Route path="quenching-screening" element={<WetQuench />} />
          <Route path="quenching-screening/wet-quench" element={<WetQuench />} />
          <Route path="quenching-screening/grading" element={<CokeGrading />} />
          <Route path="gas-purification" element={<RawGasExport />} />
          <Route path="gas-purification/raw-gas" element={<RawGasExport />} />
          <Route path="gas-purification/separation" element={<TarAmmoniaSeparation />} />
          <Route path="byproduct" element={<AmmoniumSulfate />} />
          <Route path="byproduct/ammonium-sulfate" element={<AmmoniumSulfate />} />
          <Route path="scheduling" element={<OvenCycle />} />
          <Route path="scheduling/oven-cycle" element={<OvenCycle />} />
        </Route>
      </Routes>
    </Router>
  );
}
