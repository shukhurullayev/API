import React from 'react';
import {

  ProductOutlined,
  ShoppingCartOutlined,
  UserOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import {  Menu } from 'antd';
import { Link } from 'react-router-dom';

type MenuItem = Required<MenuProps>['items'][number];

const items: MenuItem[] = [
  { key: '1', icon: <ProductOutlined />, label: <Link className='text-18px' to={"/products"}>Products</Link> },
  { key: '2', icon: <UserOutlined />, label: <Link className='text-18px' to={"/users"}>Users</Link> },
  { key: '3', icon: <ShoppingCartOutlined />, label: <Link className='text-18px' to={"/cart"}>Cart</Link> },

];

const MenuCustom: React.FC = () => {

  return (
    <div style={{ width:"20%",height:"100vh", background:"#01152a"}}>
      <div className='border-b-1 border-white p-5'>
        <h1 className='text-white text-[25px] font-black'>Kamalak</h1>
      </div>
      <Menu
      className='h-[100%]'
        defaultSelectedKeys={['1']}
        defaultOpenKeys={['sub1']}
        mode="inline"
        theme="dark"
        items={items}
      />
    </div>
  );
};

export default MenuCustom;