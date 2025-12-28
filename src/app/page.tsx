import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import StatCard from '@/components/StatCard';
import ChartSection from '@/components/ChartSection';

export default function Home() {
  return (
    <div className="flex min-h-screen bg-white font-sans text-gray-900">
      <Sidebar />
      
      <main className="flex-1 p-8 overflow-y-auto h-screen">
        <div className="max-w-7xl mx-auto">
          <Header />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard 
              title="Total Customers" 
              value="2,500" 
              trend="60%" 
              active={true} 
            />
            <StatCard />
            <StatCard />
            <StatCard />
          </div>

          <ChartSection />
        </div>
      </main>
    </div>
  );
}
