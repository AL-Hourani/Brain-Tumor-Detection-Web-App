
import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenuButton,
  SidebarMenuAction,

} from "@/components/ui/sidebar"

import {Ellipsis} from "lucide-react"
import {BrainCircuit} from "lucide-react"


import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
 
} from "@/components/ui/dropdown-menu"



// Menu items.
const items = [
  {
    title: "20 / 7 / 2002 : 08:33:00",
    url: "#",
  },
  {
    title: "44  / 4 / 8888 : 66  : 03 " ,
    url: "#",

  },
  {
    title: "Calendar",
    url: "#",
  },
  {
    title: "Search",
    url: "#",
  },
  {
    title: "Settings",
    url: "#",
  },
]

const SidebarProjects = () => {
  return (
    <Sidebar  >
        <SidebarHeader className=" h-24 px-4 flex items-start justify-center flex-col">
            <SidebarMenu >
              <SidebarMenuItem>
                    <BrainCircuit size={44} />
              </SidebarMenuItem>
            </SidebarMenu>
           {/* <Separator  /> */}

        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
          <SidebarGroupLabel>Latest Analyses</SidebarGroupLabel>
            <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild className="">
                        <SidebarMenuAction>
                          {/* <MoreHorizontal /> */}
                          <Ellipsis />
                        </SidebarMenuAction>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent side="right" align="start">
                        <DropdownMenuItem>
                          <span className="text-blue-600">View Analysis</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <span className="text-red-600">Delete Analysis</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        </SidebarContent>
    </Sidebar>
  )
}

export default SidebarProjects