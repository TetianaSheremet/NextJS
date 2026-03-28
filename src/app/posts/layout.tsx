import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'PostsLayout metadata',
  description:'Posts layout description'
};

type Props = { children: React.ReactNode };

const PostsLayout = ({ children }: Props) => {
  return (
    <>
      {children}
    </>
  );
};

export default PostsLayout;
