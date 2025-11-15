'use client';

import {
  LayoutDashboard,
  FileText,
  PlusCircle,
  BarChart2,
  Settings,
  Users,
} from 'lucide-react';
import Link from 'next/link';

import { Dock, DockIcon, DockItem, DockLabel } from '@/components/ui/dock';
import type { MotionValue } from 'framer-motion';

const data = [
    {
      title: 'Dashboard',
      icon: <LayoutDashboard className='h-full w-full' />,
      href: '/dashboard',
    },
    {
      title: 'Proposals',
      icon: <FileText className='h-full w-full' />,
      href: '/proposals',
    },
    {
      title: 'Submit',
      icon: <PlusCircle className='h-full w-full' />,
      href: '/submit',
    },
    {
      title: 'Analytics',
      icon: <BarChart2 className='h-full w-full' />,
      href: '/analytics',
    },
    {
      title: 'Settings',
      icon: <Settings className='h-full w-full' />,
      href: '/settings',
    },
    {
        title: 'Admin',
        icon: <Users className='h-full w-full' />,
        href: '/admin',
      },
  ];

type LinkWrapperProps = {
  children: React.ReactNode;
  href: string;
  // These props are passed by DockItem but we don't want to pass them to Link
  isHovered?: MotionValue<number>;
  width?: MotionValue<number>;
};

const LinkWrapper = ({ children, href, ...props }: LinkWrapperProps) => {
  // We are stripping isHovered and width so they don't get passed to the Link component
  return <Link href={href} {...props}>{children}</Link>;
};


export function AppleStyleDock() {
  return (
    <div className='fixed bottom-2 left-1/2 z-50 max-w-full -translate-x-1/2'>
      <Dock className='items-end pb-3 bg-card-dark/80 backdrop-blur-sm border-border-dark'>
        {data.map((item, idx) => (
          <DockItem
            key={idx}
            className='aspect-square rounded-full bg-white/5'
          >
            <LinkWrapper href={item.href} className='flex h-full w-full items-center justify-center'>
              <DockLabel>{item.title}</DockLabel>
              <DockIcon>{item.icon}</DockIcon>
            </LinkWrapper>
          </DockItem>
        ))}
      </Dock>
    </div>
  );
}
