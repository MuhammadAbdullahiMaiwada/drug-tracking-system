import { useState } from "react";
import './styles/index.css';

// Data
import { MOCK_DRUGS, MOCK_PATIENTS, MOCK_PROCUREMENTS, MOCK_DISTRIBUTIONS } from "./data/Mock";

// Utils
import { isExpired, isExpiringSoon } from "./utils/helpers";

// Components
import Login from "./components/Login";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import DrugInventory from "./components/DrugInventory";
import Procurement from "./components/Procurement";
import Distribution from "./components/Distribution";
import Patients from "./components/Patients";
import ExpiredDrugs from "./components/ExpiredDrugs";

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState('dashboard');

  // State for all data
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [drugs, setDrugs] = useState(MOCK_DRUGS);
  const [patients, setPatients] = useState(MOCK_PATIENTS);
  const [procurements, setProcurements] = useState(MOCK_PROCUREMENTS);
  const [distributions, setDistributions] = useState(MOCK_DISTRIBUTIONS);

  // Alert count for sidebar badge
  const alertCount =
    drugs.filter(d => isExpired(d.expiryDate)).length +
    drugs.filter(d => !isExpired(d.expiryDate) && isExpiringSoon(d.expiryDate)).length;

  // Show login if not authenticated
  if (!user) return <Login onLogin={setUser} />;

  return (
    <div className="app">
      <Sidebar
        page={page}
        setPage={setPage}
        user={user}
        onLogout={() => setUser(null)}
        alertCount={alertCount}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />

      <main className="main">
        {page === 'dashboard' && (
          <Dashboard
            drugs={drugs}
            patients={patients}
            procurements={procurements}
            distributions={distributions}
          />
        )}
        {page === 'inventory' && (
          <DrugInventory drugs={drugs} setDrugs={setDrugs} />
        )}
        {page === 'procurement' && (
          <Procurement procurements={procurements} setProcurements={setProcurements} drugs={drugs} />
        )}
        {page === 'distribution' && (
          <Distribution distributions={distributions} setDistributions={setDistributions} drugs={drugs} />
        )}
        {page === 'patients' && (
          <Patients patients={patients} setPatients={setPatients} />
        )}
        {page === 'expired' && (
          <ExpiredDrugs drugs={drugs} />
        )}
      </main>
    </div>
  );
}

export default App;