import { useClerk, useUser } from '@clerk/nextjs'
import { usePathname } from 'next/navigation'
import React from 'react'
import { Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from '@/components/ui/sidebar'
import { BookOpen, Briefcase, DollarSign, Settings, User } from 'lucide-react'
import Loading from './Loading'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import Link from 'next/link'

const AppSidebar = () => {
  const { user, isLoaded } = useUser()
  const { signOut } = useClerk()
  const pathname = usePathname()
  const { toggleSidebar } = useSidebar()

  const navLinks = {
    student: [
      { icon: BookOpen, label: "دوره ها", href: "/user/courses" },
      { icon: Briefcase, label: "صورتحساب", href: "/user/billing" },
      { icon: User, label: "پروفایل", href: "/user/profile" },
      { icon: Settings, label: "تنظیمات", href: "/user/setting" },
    ],
    teacher: [
      { icon: BookOpen, label: "دوره ها", href: "/user/courses" },
      { icon: DollarSign, label: "صورتحساب", href: "/user/billing" },
      { icon: User, label: "پروفایل", href: "/user/profile" },
      { icon: Settings, label: "تنظیمات", href: "/user/setting" },
    ]
  }

  if (!isLoaded) return <Loading />
  if (!user) return <div>کاربر پیدا نشد.</div>


  const userType = (user.publicMetadata.userType as "student" | "teacher") || "student"

  const currentNavLinks = navLinks[userType]

  return (
    <Sidebar
      dir='rtl'
      collapsible='icon'
      className='bg-customgreys-primarybg border-none shadow-lg'
      style={{ height: '100vh' }}
    >
      <SidebarMenu className='mt-2 group-data-[collapsible=icon]:mt-2'>
        <SidebarMenuItem>
          <SidebarHeader className="border-b border-customgreys-secondarybg py-4">
            <SidebarMenuButton
              size="lg"
              onClick={toggleSidebar}
              className="w-full p-[26px] justify-start hover:bg-customgreys-secondarybg transition-colors"
            >
              <div className="flex items-center gap-3">
                <Image
                  src="/logo.svg"
                  alt="یاس لرن"
                  width={32}
                  height={32}
                  className="transition-transform duration-300"
                />
                <span className="text-xl font-bold text-white-50 group-data-[collapsible=icon]:hidden">
                  یاس لرن
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarHeader>
        </SidebarMenuItem>
      </SidebarMenu>
      <SidebarContent>
        <SidebarMenu className='mt-7 gap-0'>
          {currentNavLinks.map((link) => {
            const isActive = pathname.startsWith(link.href);
            return (
              <SidebarMenuItem
                key={link.href}
                className={cn(
                  "group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:py-4 hover:bg-customgreys-secondarybg",
                  isActive && "bg-gray-800"
                )}
              >
                <SidebarMenuButton
                  asChild
                  size="lg"
                  className={cn(
                    "gap-4 p-8 hover:bg-customgreys-secondarybg group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center",
                    !isActive && "text-customgreys-dirtyGrey"
                  )}
                >
                  <Link
                    href={link.href}
                    className="relative flex items-center"
                    scroll={false}
                  >
                    <link.icon
                      className={isActive ? "text-white-50" : "text-gray-500"}
                    />
                    <span
                      className={cn(
                        "font-medium text-md ml-4 group-data-[collapsible=icon]:hidden",
                        isActive ? "text-white-50" : "text-gray-500"
                      )}
                    >
                      {link.label}
                    </span>
                  </Link>
                </SidebarMenuButton>
                {isActive && <div className="absolute right-0 top-0 h-full w-[4px] bg-primary-750" />}
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  )
}

export default AppSidebar
