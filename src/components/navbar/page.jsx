import { routes } from "../../routes";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowUpCircleIcon,
  BarChartIcon,
  CameraIcon,
  ClipboardListIcon,
  DatabaseIcon,
  FileCodeIcon,
  FileIcon,
  FileTextIcon,
  FolderIcon,
  HelpCircleIcon,
  LayoutDashboardIcon,
  ListIcon,
  SearchIcon,
  SettingsIcon,
  UsersIcon,
} from 'lucide-react';
import { BsThreeDotsVertical } from 'react-icons/bs';

//Definiendo la estructura de la barra de navegación
// Define the data structure
const data = {
  user: {
    name: 'shadcn',
    email: 'm@example.com',
    avatar: '/avatars/shadcn.jpg', // You'll need to handle the actual image source
  },
  navMain: [
    {
      title: 'Dashboard',
      url: '#',
      icon: LayoutDashboardIcon,
    },
    {
      title: 'Lifecycle',
      url: '#',
      icon: ListIcon,
    },
    {
      title: 'Analytics',
      url: '#',
      icon: BarChartIcon,
    },
    {
      title: 'Projects',
      url: '#',
      icon: FolderIcon,
    },
    {
      title: 'Team',
      url: '#',
      icon: UsersIcon,
    },
  ],
  navClouds: [
    {
      title: 'Capture',
      icon: CameraIcon,
      isActive: true,
      url: '#',
      items: [
        {
          title: 'Active Proposals',
          url: '#',
        },
        {
          title: 'Archived',
          url: '#',
        },
      ],
    },
    {
      title: 'Proposal',
      icon: FileTextIcon,
      url: '#',
      items: [
        {
          title: 'Active Proposals',
          url: '#',
        },
        {
          title: 'Archived',
          url: '#',
        },
      ],
    },
    {
      title: 'Prompts',
      icon: FileCodeIcon,
      url: '#',
      items: [
        {
          title: 'Active Proposals',
          url: '#',
        },
        {
          title: 'Archived',
          url: '#',
        },
      ],
    },
  ],
  navSecondary: [
    {
      title: 'Settings',
      url: '#',
      icon: SettingsIcon,
    },
    {
      title: 'Get Help',
      url: '#',
      icon: HelpCircleIcon,
    },
    {
      title: 'Search',
      url: '#',
      icon: SearchIcon,
    },
  ],
  documents: [
    {
      name: 'Data Library',
      url: '#',
      icon: DatabaseIcon,
    },
    {
      name: 'Reports',
      url: '#',
      icon: ClipboardListIcon,
    },
    {
      name: 'Word Assistant',
      url: '#',
      icon: FileIcon,
    },
  ],
};

//Componente NavItem reutilizable
const NavItem = ({ item }) => (
  <li className="hover:bg-gray-800 rounded-md">
    <a
      href={item.url}
      className="flex items-center p-2 text-sm font-medium text-gray-300 hover:text-gray-100"
    >
      <item.icon className="mr-2 h-4 w-4" />
      {item.title}
    </a>
  </li>
);

//Componente NavGroup reutilizable para agrupar elementos
const NavMain = ({ items }) => (
  <div className="px-2 py-4">
    <ul>
      {items.map((item) => (
        <NavItem key={item.title} item={item} />
      ))}
    </ul>
  </div>
);

// NavItem para documentos
const NavDocumentItem = ({ item }) => (
  <li className="hover:bg-gray-800 rounded-md">
    <a
      href={item.url}
      className="flex items-center p-2 text-sm text-gray-400 hover:text-gray-300"
    >
      <item.icon className="mr-2 h-4 w-4" />
      {item.name}
    </a>
  </li>
);

// NavDocuments componente reutilizable
const NavDocuments = ({ items }) => (
  <div className="px-2 py-4">
    <h6 className="mb-2 px-1 text-xs font-semibold uppercase text-gray-500">
      Documents
    </h6>
    <ul>
      {items.map((item) => (
        <NavDocumentItem key={item.name} item={item} />
      ))}
    </ul>
  </div>
);

// NavSecondary componente reutilizable
const NavSecondary = ({ items, className }) => (
  <div className={`px-2 py-4 ${className}`}>
    <h6 className="mb-2 px-1 text-xs font-semibold uppercase text-gray-500">
      More
    </h6>
    <ul>
      {items.map((item) => (
        <NavItem key={item.title} item={item} />
      ))}
      <li className="hover:bg-gray-800 rounded-md">
        <button className="flex items-center p-2 text-sm text-gray-400 hover:text-gray-300 w-full">
          <BsThreeDotsVertical className="mr-2 h-4 w-4" />
          More
        </button>
      </li>
    </ul>
  </div>
);

// NavUser componente reutilizable
const NavUser = ({ user }) => (
  <div className="flex items-center justify-between p-2">
    <div className="flex items-center space-x-2">
      <div className="h-8 w-8 rounded-full bg-gray-700">
        {/* You might want to render the user's avatar here */}
      </div>
      <div className="text-sm">
        <p className="font-medium text-gray-200">{user.name}</p>
        <p className="text-gray-500">{user.email}</p>
      </div>
    </div>
    <BsThreeDotsVertical className="text-gray-500" />
  </div>
);


export const Navbar = ({ className, ...props }) => {
  const location = useLocation();

  return (
    <aside
      className={`flex flex-col h-screen w-64 bg-[#212121] text-white shadow-md ${className}`}
      {...props}
    >
      <div className="flex items-center justify-center py-4">
        <a href="#" className="flex items-center text-lg font-semibold text-gray-100">
          <ArrowUpCircleIcon className="mr-2 h-5 w-5" />
          ProEduTec.
        </a>
      </div>

      <div className="flex-grow overflow-y-auto">
        <NavMain items={data.navMain} />
        <NavDocuments items={data.documents} />
      </div>

      <div className="border-t border-gray-800">
        <NavSecondary items={data.navSecondary} className="mt-auto" />
        <NavUser user={data.user} />
      </div>
    {/*}
      <nav>
        <div className="flex justify-center items-center text-white">
          <h2>ProEduTec</h2>
        </div>
        <ul>
          {routes.map((route) => (
            <li key={route.title}>
              <Link
                to={route.url}
                className={location.pathname === route.url ? "active" : ""}
              >
                {route.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    */}
    </aside>
  );
};