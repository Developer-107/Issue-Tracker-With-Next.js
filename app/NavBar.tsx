'use client'

import { AiFillBug} from 'react-icons/ai'
import Link from 'next/link'
import React from 'react'
import { usePathname } from 'next/navigation'
import classNames from 'classnames'
import { useSession, signIn, signOut } from "next-auth/react";
import { Avatar, Box, Container, DropdownMenu, Flex , Text} from '@radix-ui/themes'
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

export default function NavBar() {

   
  return (
    <nav className=" border-b mb-5 px-5 py-3">
      <Container>
      <Flex justify={'between'}>
        <Flex align={'center'} gap={"3"}> 
          <Link href="/"><AiFillBug/></Link>
          <NavLinks/>
        </Flex>
        <AuthStatus/>
      </Flex>
      </Container>
       
        
    </nav>
  )
}


const NavLinks = () => {
 const currentPath = usePathname();

    const links =[
        {label: 'Dashboard', href: '/'},
        {label: 'Issues', href: '/issues/list'},
    ]

  return(
     <ul className="flex space-x-7">
            {links.map ((link) => (
              <li key={link.href}>
                <Link
            className={`${link.href === currentPath? 'text-zinc-900' : 'text-zinc-500'} hover:text-zinc-800 transition-colors`}
             href={link.href}>
            {link.label}</Link></li>
            ))}
        </ul>
  )
}

const AuthStatus = () => {
      const { status, data: session } = useSession();

      if (status === "loading") return <Skeleton width={"3rem"} />

  return (
        <Box>
          { status === 'authenticated' && 
          // 
          <DropdownMenu.Root>
            <DropdownMenu.Trigger>
              <Avatar src={session.user!.image!} fallback="?" size={"2"} radius='full' className='cursor-pointer' referrerPolicy="no-referrer" />
            </DropdownMenu.Trigger>
            <DropdownMenu.Content>
              <DropdownMenu.Label>
                <Text size={"2"}>
                  {session.user!.email}
                </Text>
              </DropdownMenu.Label>
              <DropdownMenu.Item>
                <Link href="/api/auth/signout"> Log out</Link>
              </DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Root>
          }
          { status === 'unauthenticated' && <Link className="text-zinc-500 hover:text-zinc-800 transition-colors" href="/api/auth/signin"> Log in</Link>}
        </Box>
  )
}
