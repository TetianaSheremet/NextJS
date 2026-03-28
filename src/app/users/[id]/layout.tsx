import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'UserLayout metadata',
    description:'User layout description'
};

type Props = { children: React.ReactNode };

const UserLayout = ({ children }: Props) => {
  return (
    <>

        User Layout

        <hr/>

      {children}
    </>
  );
};

export default UserLayout;
