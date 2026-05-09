import React from 'react'
import Header from './_components/layout/header';
import { Footer } from './_components/layout/footer';

const AdminLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <main>
      <Header />
      {children}
      <Footer />
    </main>
  )
}

export default AdminLayout