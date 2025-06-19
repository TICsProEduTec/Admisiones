import React, { useState, useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import BusquedaProspecto from "./BusquedaProspecto";
import SeguimientoProspecto from "./SeguimientoProspecto";
import SeguimientoMatriculados from "./SeguimientoMatriculados";
import FormularioCosta from "@/app/formularios/formularioMatriculas/COSTA/page";
import FormularioPCEI from "@/app/formularios/formularioMatriculas/PCEI/page";
import FormularioSierra from "@/app/formularios/formularioMatriculas/SIERRA/page";
import FormularioPagos from "@/app/formularios/formalarioPagos/page";
import FormularioRegistro from "@/app/formularios/formularioRegistro/page";
import { useLocation } from "react-router-dom";
import * as serveFns from "@/server/gas";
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
import { MenuIcon, XIcon } from 'lucide-react'; 

// Define the data structure


const data = {
  navMain: [
    {
      title: 'Buscar Prospecto',
      url: '#',
      icon: SearchIcon,
      contentKey: 'BusquedaProspecto',
    },
    {
      title: 'Seguimiento Prospecto',
      url: '#',
      icon: FolderIcon,
      contentKey: 'SeguimientoProspecto',
    },
    {
      title: 'Seguimiento Matriculados',
      url: '#',
      icon: BarChartIcon,
      contentKey: 'SeguimientoMatriculados',
    },
    {
      title:'Formulario Pagos',
      url:"#",
      icon: BarChartIcon,
      contentKey: 'FormularioPagos',
    },
    {
      title:'Formulario M-Costa',
      url:"#",
      icon: BarChartIcon,
      contentKey: 'FormularioCosta',
    },
    {
      title:'Formulario M-PCEI',
      url:"#",
      icon: BarChartIcon,
      contentKey: 'FormularioPCEI',
    },
    {
      title:'Formulario M-Sierra',
      url:"#",
      icon: BarChartIcon,
      contentKey: 'FormularioSierra',
    },
    {
      title:'Formulario Registro P.',
      url:"#",
      icon: BarChartIcon,
      contentKey: 'FormularioRegistro',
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
      title: 'Configuración',
      url: '#',
      icon: SettingsIcon,
    },
    {
      title: 'Ayuda',
      url: '#',
      icon: HelpCircleIcon,
    },
  ],
  documents: [
    {
      name: 'Reportes',
      url: '#',
      icon: ClipboardListIcon,
    },
  ],
};

// Reusable NavItem component
interface NavItemProps {
  item: {
    title: string;
    url: string;
    icon: React.ComponentType<{ className?: string }>;
    contentKey?: string;
  };
  onClick?: (contentKey: string) => void;
  isActive?: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ item, onClick, isActive }) => (
  <li className="hover:bg-gray-800 rounded-md">
    <a
      href={item.url}
      className={`flex items-center p-2 text-sm font-medium ${isActive ? "text-white" : "text-gray-300"} hover:text-gray-100`}
      onClick={e => {
        e.preventDefault();
        if (onClick && item.contentKey) onClick(item.contentKey);
      }}
    >
      <item.icon className="mr-2 h-4 w-4" />
      {item.title}
    </a>
  </li>
);

// Reusable NavGroup component for main navigation
interface NavMainProps {
  items: {
    title: string;
    url: string;
    icon: React.ComponentType<{ className?: string }>;
    contentKey?: string;
  }[];
  onItemClick?: (contentKey: string) => void;
  activeContent?: string;
}

const NavMain: React.FC<NavMainProps> = ({ items, onItemClick, activeContent }) => (
  <div className="px-2 py-4">
    <ul>
      {items.map((item) => (
        <NavItem 
            key={item.title} 
            item={item} 
            onClick={onItemClick}
            isActive={activeContent === item.contentKey}
        />
      ))}
    </ul>
  </div>
);

// Reusable NavItem for documents
interface DocumentItemProps {
  item: {
    name: string;
    url: string;
    icon: React.ComponentType<{ className?: string }>;
  };
}

const NavDocumentItem: React.FC<DocumentItemProps> = ({ item }) => (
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

// Reusable NavDocuments component
interface NavDocumentProps {
  items: {
    name: string;
    url: string;
    icon: React.ComponentType<{ className?: string }>;
  }[];
}

const NavDocuments: React.FC<NavDocumentProps> = ({ items }) => (
  <div className="px-2 py-4">
    <h6 className="mb-2 px-1 text-xs font-semibold uppercase text-gray-500">
      Proximamente
    </h6>
    <ul>
      {items.map((item) => (
        <NavDocumentItem key={item.name} item={item} />
      ))}
    </ul>
  </div>
);

// Reusable NavSecondary component
interface NavSecondaryProps {
  items: {
    title: string;
    url: string;
    icon: React.ComponentType<{ className?: string }>;
  }[];
  className?: string;
}

const NavSecondary: React.FC<NavSecondaryProps> = ({ items, className }) => (
  <div className={`px-2 py-4 ${className}`}>
    <h6 className="mb-2 px-1 text-xs font-semibold uppercase text-gray-500">
      Más opciones
    </h6>
    <ul>
      {items.map((item) => (
        <NavItem key={item.title} item={item} />
      ))}
      <li className="hover:bg-gray-800 rounded-md">
        <button className="flex items-center p-2 text-sm text-gray-400 hover:text-gray-300 w-full">
          <BsThreeDotsVertical className="mr-2 h-4 w-4" />
          Más
        </button>
      </li>
    </ul>
  </div>
);

// Reusable NavUser component
interface UserProps {
  user: {
    name: string;
    email: string;
    avatar: string;
  };
}

const NavUser: React.FC<UserProps> = ({ user }) => (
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
//

export default function Dashboard({ className, ...props }: { className?: string; [key: string]: any }) {
    const location = useLocation();
    const {username} = location.state || {}; 
    const [nameUser, setNameUser] = useState("");
    const [user, setUser] = useState({
        name: 'Nombre del Asesor',
        email: '@colegiopceirafaelgaleth.com',
        avatar: '/avatars/shadcn.jpg',
    })
    const [currentContent, setCurrentContent] = useState("BusquedaProspecto");

    const handleCurrentContent = (content: string) => {
        setCurrentContent(content);
    };
    
    useEffect(() => {
        serveFns.getNameAsesor(username)
            .then(response => {
                if(response !== "FALSE"){
                    setUser(prev => ({
                        ...prev,
                        name: response
                    }));
                }
                setNameUser(response);
            })
            .catch(error => {
                console.log(error);
            });
    }, [username]);
    console.log("Nombre del asesor: ", username);

    const [sidebarOpen, setSidebarOpen] = useState(false); // Nuevo estado

    return (
        <div className="app-container bg-[#212121] flex">
            {/* Botón para abrir el sidebar en móvil */}
            <button
                className="md:hidden fixed top-4 left-4 z-50 bg-[#212121] text-white p-2 rounded-full shadow-lg"
                onClick={() => setSidebarOpen(true)}
                aria-label="Abrir menú"
            >
                <MenuIcon className="h-6 w-6" />
            </button>
            {/* Sidebar */}
            <aside
                className={`fixed h-full z-40 top-0 left-0 bg-[#212121] text-white shadow-md
                    transform transition-transform duration-300
                    ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
                    md:translate-x-0 md:flex
                    flex-col
                    ${className}`}
                {...props}
                >
                {/* Botón para cerrar en móvil */}
                <div className="md:hidden flex justify-end p-2">
                    <button
                        onClick={() => setSidebarOpen(false)}
                        aria-label="Cerrar menú"
                        className="text-white"
                    >
                        <XIcon className="h-6 w-6" />
                    </button>
                </div>  
                <div className="flex items-center justify-center py-4">
                    <a href="#" className="flex items-center text-lg font-semibold text-gray-100">
                    <ArrowUpCircleIcon className="mr-2 h-5 w-5" />
                    ProEduTec
                    </a>
                </div>

                <div className="flex-grow overflow-y-auto">
                    <NavMain 
                        items={data.navMain} 
                        onItemClick={handleCurrentContent}
                        activeContent={currentContent}    
                    />
                    <NavDocuments items={data.documents} />
                </div>

                <div className="border-t border-gray-800">
                    <NavSecondary items={data.navSecondary} className="mt-auto" />
                    <NavUser user={user} />
                </div>
            </aside>
            {/* Overlay para cerrar el sidebar en móvil */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-40 z-30 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}
            {/* Contenido principal */}
            <div className="content bg-black md:ml-64">
                {currentContent === "BusquedaProspecto" && <BusquedaProspecto nameAsesor={nameUser} />}
                {currentContent === "SeguimientoProspecto" && <SeguimientoProspecto nameAsesor={nameUser}/>}
                {currentContent === "SeguimientoMatriculados" && <SeguimientoMatriculados nameAsesor={nameUser}/>}
                {currentContent === "FormularioRegistro" && <FormularioRegistro />}
                {currentContent === "FormularioPagos" && <FormularioPagos />}
                {currentContent === "FormularioSierra" && <FormularioSierra/>}
                {currentContent === "FormularioPCEI" && <FormularioPCEI/>}
                {currentContent === "FormularioCosta" && <FormularioCosta/>}
            </div>
        </div>
    );
}