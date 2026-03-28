import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'PostLayout metadata',
    description:'Post Layout description'
};

type Props = { children: React.ReactNode };

const PostLayout = ({ children }: Props) => {
  return (
    <>
Post layout
        <hr/>
      {children}
    </>
  );
};

export default PostLayout;
