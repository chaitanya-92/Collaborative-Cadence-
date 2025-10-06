"use client";

import { Sidebar, SidebarItem, SidebarItemGroup, SidebarItems } from "flowbite-react";
import { Link } from "react-router-dom";
import "remixicon/fonts/remixicon.css";

export function AppSidebar() {
  return (
    <Sidebar aria-label="App sidebar" className="bg-ccnav h-[50%] m-2 rounded-lg p-4">
      <h2 className="text-white text-xl mb-6 w-full text-center">Menu</h2>

      <SidebarItems>
        <SidebarItemGroup className="bg-[#1F1F1F] w-full p-10 flex flex-col gap-4 rounded-lg">
          <SidebarItem
            as={Link}
            to="/"
            icon={() => <i className="ri-home-4-line text-lg"></i>}
            className="text-white hover:text-blue-400"
          >
            Home
          </SidebarItem>

          <SidebarItem
            as={Link}
            to="/artists"
            icon={() => <i className="ri-user-3-line text-lg"></i>}
            className="text-white hover:text-blue-400"
          > 
            Artists
          </SidebarItem>

          <SidebarItem
            as={Link}
            to="/beats"
            icon={() => <i className="ri-music-2-line text-lg"></i>}
            className="text-white hover:text-blue-400"
          >
            Beats
          </SidebarItem>

          <SidebarItem
            as={Link}
            to="/lyrics"
            icon={() => <i className="ri-sticky-note-line text-lg"></i>}
            className="text-white hover:text-blue-40"
          >0
            Lyrics
          </SidebarItem>
        </SidebarItemGroup>
      </SidebarItems>
    </Sidebar>
  );    
}
