import { Link } from 'react-router-dom';
export default function Navbar(){
  return (
    <nav className="bg-green-700 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="font-bold text-xl">BlueCarbon MRV</Link>
        <div className="space-x-4">
          <Link to="/projects">Projects</Link>
          <Link to="/upload">Upload Event</Link>
          <Link to="/verify">Verify</Link>
          <Link to="/dashboard">Dashboard</Link>
        </div>
      </div>
    </nav>
  );
}
