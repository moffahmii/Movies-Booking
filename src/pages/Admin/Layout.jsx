import React from 'react'
import AdminNavBar from '../../components/Admin/AdminNavBar'
import AdminSidebar from '../../components/Admin/AdminSidebar'
import { Outlet } from 'react-router-dom'

export default function Layout() {
    return <>
        <AdminNavBar />
        <div className='flex'>
            <AdminSidebar />
            <div className='flex-1 px-4 py-10 md:px-h-[calc(100vh-64px)] overflow-y-auto'>
                <Outlet />
            </div>
        </div>
    </>
}
