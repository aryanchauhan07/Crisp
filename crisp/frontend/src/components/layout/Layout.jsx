import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

export default function Layout({ user, setUser }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar user={user} setUser={setUser} />
      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
