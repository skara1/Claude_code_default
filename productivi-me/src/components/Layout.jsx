import { Link, useLocation } from 'react-router-dom';
import {
  HomeIcon,
  CheckCircleIcon,
  TrophyIcon,
  AcademicCapIcon,
  LightBulbIcon,
  StarIcon,
  BriefcaseIcon,
  FireIcon,
  SparklesIcon,
  CalendarIcon,
  TableCellsIcon,
  Cog6ToothIcon,
} from '@heroicons/react/24/outline';

const navigation = [
  { name: 'Dashboard', href: '/', icon: HomeIcon },
  { name: 'To-Do Today', href: '/today', icon: CheckCircleIcon },
  { name: 'Dlouhodobé cíle', href: '/goals', icon: TrophyIcon },
  { name: 'Rozvojové plány', href: '/development', icon: AcademicCapIcon },
  { name: 'Vize & Motto', href: '/vision', icon: LightBulbIcon },
  { name: 'Silné stránky', href: '/strengths', icon: StarIcon },
  { name: 'CV & Úspěchy', href: '/achievements', icon: BriefcaseIcon },
  { name: 'Strategické aktivity', href: '/strategic', icon: FireIcon },
  { name: 'Bucket List', href: '/bucketlist', icon: SparklesIcon },
  { name: 'Hlídání termínů', href: '/deadlines', icon: CalendarIcon },
  { name: 'Buzerlístek', href: '/buzzer', icon: TableCellsIcon },
  { name: 'Nastavení', href: '/settings', icon: Cog6ToothIcon },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

export default function Layout({ children }) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 w-64 bg-white shadow-lg">
        {/* Logo */}
        <div className="flex items-center justify-center h-16 px-4 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-primary">ProductiviMe</h1>
        </div>

        {/* Navigation */}
        <nav className="mt-6 px-3 space-y-1 overflow-y-auto h-[calc(100vh-4rem)]">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={classNames(
                  isActive
                    ? 'bg-accent-blue text-primary font-semibold'
                    : 'text-text-secondary hover:bg-gray-100 hover:text-text-primary',
                  'group flex items-center px-3 py-2 text-sm rounded-md transition-colors'
                )}
              >
                <item.icon
                  className={classNames(
                    isActive ? 'text-primary' : 'text-gray-400 group-hover:text-text-primary',
                    'mr-3 h-5 w-5 flex-shrink-0'
                  )}
                  aria-hidden="true"
                />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Main content */}
      <div className="pl-64">
        <main className="min-h-screen">
          {children}
        </main>
      </div>
    </div>
  );
}
